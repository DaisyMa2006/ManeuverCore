import { TypicalsActionsModel, CreateTypicalsActionsParams } from 'src/app/model/TypicalActions.model';
import { TypeValueModel } from '../../model/TypeValue';
import { TypeModel } from '../../model/type.model';
import { ElementControllerService } from '../../db/controller/element.controller.service';
import { environment } from '../../../environments/environment';
import { Guid } from "guid-typescript";
import { isNullOrUndefined } from 'util';
import { errorTooltipModel } from 'src/app/model/error-tooltip.model';

export default class CreateTypicalFlowsUtil {
    elementControllerService: ElementControllerService;
    private matrixTransition = { number: undefined, name: undefined };
    public id: Guid;
    private transitionError: boolean;
    constructor(elementControllerService: ElementControllerService) {
        this.elementControllerService = elementControllerService;
    }

    createTypicalFlowAction(
        type, actionTypeId, elementId, index, isNew, PriorAuthorizationValue, order,
        parentTimeActionId, parentTypeTimeAssociatedId, typeTimeAssociatedId, idAction) {

        const typicalActionModel = new CreateTypicalsActionsParams();
        typicalActionModel.type = type;
        typicalActionModel.actionTypeId = actionTypeId;
        typicalActionModel.elementId = elementId;
        typicalActionModel.index = index;
        typicalActionModel.isNew = isNew;
        typicalActionModel.PriorAuthorizationValue = PriorAuthorizationValue;
        typicalActionModel.order = order;
        typicalActionModel.parentTimeActionId = parentTimeActionId;
        typicalActionModel.parentTypeTimeAssociatedId = parentTypeTimeAssociatedId;
        typicalActionModel.typeTimeAssociatedId = typeTimeAssociatedId;
        typicalActionModel.idAction = idAction;

        return this.createTypicalActionModel(typicalActionModel);
    }

    // Crea un modelo del objeto "ActionModel" a partir de un parametro del mismo objeto
    createTypicalActionModel(typicalActionModel: CreateTypicalsActionsParams) {
        const model = new TypicalsActionsModel();
        const typevaluemodel = new TypeValueModel();
        const typemodel = new TypeModel();
        typevaluemodel.type = typemodel;
        model.actionType = typevaluemodel;
        model.scheduledStartDate = "01-01-1900";// this.utils.convertDate(this.utils.getDateWithoutHours()).slice(0,10);// "1900-01-01 00:00:00.000";
        model.actionTypeId = typicalActionModel.actionTypeId != undefined ? typicalActionModel.actionTypeId : null;
        model.type = typicalActionModel.type;
        model.actionType.typeId = typicalActionModel.type;
        model.index = typicalActionModel.index;
        if (!isNullOrUndefined(model.index))
            model.position = typicalActionModel.index.toString();
        model.id = !isNullOrUndefined(typicalActionModel.idAction) ? typicalActionModel.idAction : Guid.create().toString();
        model.isNew = typicalActionModel.isNew;
        model.active = true;
        model.deleted = false;
        model.selected = false;
        model.aditionalFieldIsVisible = false;
        model.withPriorAuthorization = typicalActionModel.PriorAuthorizationValue;

        model.order = typicalActionModel.order;
        if (!isNullOrUndefined(typicalActionModel.parentTimeActionId)) {
            model.parentTimeActionId = typicalActionModel.parentTimeActionId;
            model.parentTypeTimeAssociatedId = typicalActionModel.parentTypeTimeAssociatedId;
            model.typeTimeAssociatedId = typicalActionModel.typeTimeAssociatedId;
        }

        // Modelo de elementos
        model.elementId = typicalActionModel.elementId;
        model.elementName = typicalActionModel.elementName;
        model.elementTypeId = typicalActionModel.elementTypeId;
        model.elementCompanyName = typicalActionModel.elementCompanyName;
        model.elementCompanyShortName = typicalActionModel.elementCompanyShortName;
        model.system = typicalActionModel.system;
        model.errorData = new errorTooltipModel();
        return model;
    }

    checkCompletedField(actions): Promise<any> {
        return new Promise((resolve, reject) => {
            actions.forEach((action) => {
                if (!action.deleted) {
                    if (/*action.scheduledStartDate == null || */action.actionTypeId == null || action.elementId == null)
                        action.completed = false;
                         reject(action.index);
                }
                action.completed = true;
            });
            resolve(true);
        });
    }

    removeAllErrorsTransitions(actions) {
        actions = actions.map(item => {item.error = false; item.errorIndex = undefined; return item});
        return actions;
    }

    checkTransition(actions, matrices) {
        return new Promise((resolve) => {
            for (let i = 0; i < actions.length - 1; i++) {
                if (actions[i].index === -1 || isNullOrUndefined(actions[i].elementId)) {
                    continue;
                }
                const father = actions[i];
                const childIndex = actions.findIndex(item => item.index > actions[i].index && item.index !== -1 && !isNullOrUndefined(item.elementId) && father.elementId == item.elementId);
                if (childIndex !== -1) {
                    this.searchInMatrices(father.actionTypeId, actions[childIndex].actionTypeId, matrices)
                    // .then((value) => {
                    actions[childIndex].error = !this.transitionError;
                    actions[childIndex].errorIndex = !this.transitionError ? father.index : actions[childIndex].errorIndex;
                    actions[childIndex] = !this.transitionError ? this.setErrorDataInAction(actions[childIndex]) : this.clearErrorDataInAction(actions[childIndex]);
                    // });
                }
            }
            resolve(actions);
        });
    }

    checkTransitionModify(matrices, actions, actionCheck) {
        // return new Promise((resolve) => { 
            let fatherError = null;
            for(let i = 0; i <= matrices.length - 1; i++){
                let findAction = matrices[i].matrix.find(action => action.typeOriginId === actionCheck.actionTypeId || action.typeTargetId === actionCheck.actionTypeId);
                if(matrices[i].matrix.length != 0 && !isNullOrUndefined(findAction)) {
                    fatherError = this.validateActionInMatrices(actionCheck, actions, matrices[i].matrix, matrices[i].id);
                    if(fatherError !== null) {
                        break;
                    }
                }
            }
            actionCheck.error = !isNullOrUndefined(fatherError);
            actionCheck.errorIndex = !isNullOrUndefined(fatherError) ? fatherError.index : actionCheck.errorIndex;
            actionCheck.errorType = !isNullOrUndefined(fatherError) ? 1 : null;
            actionCheck = !isNullOrUndefined(fatherError) ? this.setErrorDataInAction(actionCheck) : this.clearErrorDataInAction(actionCheck);
            actionCheck.errorData.errorInDB = (!isNullOrUndefined(fatherError) && !isNullOrUndefined(fatherError.matrixId));
            let actionAnalised = {'actionCheck': actionCheck, 'actionErrorInTransitions':  actionCheck.errorData.errorInDB ? [fatherError] : null};
            return actionAnalised;
        // });
    }

    validateActionInMatrices(actionCheck, actions, matrix, idMatrix) {
        let flowPreviousActions = actions.filter(item => item.index < actionCheck.index && item.index !== -1 && !isNullOrUndefined(item.elementId) && actionCheck.elementId == item.elementId);
        let previousAction = this.searchActionInMatrix(flowPreviousActions, matrix);
        if(!isNullOrUndefined(previousAction)) {
            let transitionIsValid = this.validateTrasitionInMatrix(previousAction, actionCheck, matrix);
            return transitionIsValid ? null : previousAction;
        }
        return null;
    }

    //devuelve la primera accion dentro del conjunto de acciones que se encuentre dentro de la matriz.
    //si no encuentra devuelve undefined.
    searchActionInMatrix(actions, matrix) {
        if(actions.length > 0) {
            let reversedActions = actions.reverse();
            for(let i = 0; i <= reversedActions.length - 1; i++){
                let previousAction = matrix.find(action => action.typeOriginId === reversedActions[i].actionTypeId || 
                    action.typeTargetId === reversedActions[i].actionTypeId);
                if(!isNullOrUndefined(previousAction)) {
                    return reversedActions[i];
                }
            }
        }
        return undefined;
    }

    // si la transición no es valida, devuelve false en caso contrario devuelve true
    validateTrasitionInMatrix(previousAction, actionCheck, matrix) {
        let found = matrix.filter(item => item.typeOrigin.id === previousAction.actionTypeId)
            .findIndex(item => item.typeTarget.id == actionCheck.actionTypeId);
        if (found == -1) {
            this.matrixTransition.name = matrix[0].dependencyGroup.value
            this.matrixTransition.number = matrix[0].dependencyGroup.order
        }
        
        return (found !== -1);
    }

    searchInMatrices(father, child, matrices) {
        this.transitionError = true
        this.matrixTransition = { number: undefined, name: undefined };
        let found: number;
        matrices.forEach((item, index) => {
            if (found != -1 && item.matrix.length != 0) {
                found = item.matrix.filter(item => item.typeOrigin.id === father)
                    .findIndex(item => item.typeTarget.id == child)
                if (found == -1) {
                    this.matrixTransition.name = item.matrix[0].dependencyGroup.value
                    this.matrixTransition.number = item.matrix[0].dependencyGroup.order
                    this.transitionError = false;
                }
                else if (index == matrices.length - 1) {
                    this.transitionError = true;
                }
            }
        });
    }

    moveAction(actions, start, end) {
        if (start == end) { return(actions); }

        let arrayHead = actions.slice(0, start);
        let arrayTail = actions.slice(start, actions.length);
        let actionToMove = arrayTail.shift();
        let reorderedActions = arrayHead.concat(arrayTail);
        reorderedActions.splice(end, 0, actionToMove);

        return reorderedActions;
    }

    moveAdditionalFields(additionalFields, start, end) {
        return new Promise((resolve) => {
            if (start == end) { resolve(additionalFields); }
            let arrayHead = additionalFields.slice(0, start);
            let arrayTail = additionalFields.slice(start, additionalFields.length);
            let actionToMove = arrayTail.shift();
            let reorderedFields = arrayHead.concat(arrayTail);
            reorderedFields.splice(end, 0, actionToMove);

            resolve(reorderedFields);
        })
    }

    private changeScheduleDateAction(actions: TypicalsActionsModel, start, end) {
        return new Promise((resolve) => {
            // let aux = actions[start].scheduledStartDate;
            // actions[start].scheduledStartDate = actions[end].scheduledStartDate;
            // actions[end].scheduledStartDate = aux;
            resolve(actions);
        });
    }

    moveActionIndex(actions) {
        return new Promise((resolve) => {
            for (let index = 0; index < actions.length; index++) {
                actions[index].index = index;
            }
            resolve(actions);
        });
    }

    checkIsFirstElementOfAction(actions, start) {
        return this.isFirstElementOfAction(actions, start);
    }

    private isFirstElementOfAction(actions, start) {
        let element = actions[start].elementId;
        let firstElement = actions.find(item => item.elementId == element && item.index != -1);

        if (!isNullOrUndefined(firstElement)) {
            if (firstElement.index === start) {
                return true;
            }
        }
        return false;
    }

    setOrderActions(actions: Array<TypicalsActionsModel>) {
        return new Promise((resolve) => {
            actions.forEach((action, index) => {
                action.order = index;
            });
            resolve(actions);
        });
    }

    changeOrderIndexAction(actions: Array<TypicalsActionsModel>) {
        // return new Promise((resolve) => {
            let index = 0;
            actions.forEach((action) => {
                if (!action.deleted) {
                    action.index = index;
                    action.order = index;
                    index = index + 1;
                }
                else {
                    action.index = -1;// Math.floor(Math.random() * 9999) + 1000;
                }
            });
            return actions;
        // });
    }

    orderByDateAction(actions, column) {
        return new Promise((resolve) => {
            actions.sort((a: any, b: any) => {
                let left = Number(new Date(a[column]));
                let right = Number(new Date(b[column]));
                return right - left;
            });
            resolve(actions);
        })
    }

    checkTransitionFirstAction(actions, action, matrices) {
        // return new Promise((resolve) => {
        if(!isNullOrUndefined(actions)){
            for (let i = 0; i <= actions.length - 1; i++) {
                if (actions[i].actionId != action.id && actions[i].actionId != null) {
                    this.searchInMatrices(actions[i].actionTypeId, action.actionTypeId, matrices)
                    // .then((value) => {
                    if (!this.transitionError) {
                        action.error = true;
                        action.errorIndex = i//action.index
                        action = this.setErrorDataInAction(action);
                    }
                    else {
                        action.error = false;
                        action.errorIndex = undefined;
                        action = this.clearErrorDataInAction(action);
                    }
                    // });
                }
                else
                return action;
                    // resolve(action);
            }
        }
        return action
        //     resolve(action)
        // });
    }

    changeOrderCreate(actions) {
        let aux = actions[0];
        actions[0] = actions[actions.length - 1];
        actions[actions.length - 1] = aux;
        return actions;
    }

    changeScheduleStartDateOtherActions(actions: Array<TypicalsActionsModel>, action: TypicalsActionsModel) {
        return new Promise((resolve) => {
            for (let index = action.index; index < actions.length; index++) {
                actions[index].scheduledStartDate = action.scheduledStartDate;
            }

            resolve(actions);
        })
    }

    checkActionsCompleted(actions) {
        actions.forEach(action => {
            if (action.scheduledStartDate == null || action.actionTypeId == null || action.elementId == null)
                action.completed = false;
        });
        return actions;
    }

    onlyCompletedActions(actions) {
        let items = actions.filter((action) => {
            if (action.completed) return true;
        })
        return items;
    }

    setErrorDataInAction(action) {
        if (action.errorData == undefined) {
            action.errorData = new errorTooltipModel()
        }
        action.errorData.matrixTransitionName = this.matrixTransition.name;
        action.errorData.matrixNumber = this.matrixTransition.number;
        action.errorData.numberAction = action.errorIndex + 1;
        return action;
    }

    clearErrorDataInAction(action) {
        if (action.errorData == undefined) {
            action.errorData = new errorTooltipModel()
        }
        action.errorData.matrixName = undefined;
        action.errorData.matrixNumber = undefined;
        action.errorData.errorInDB = false;
        action.errorData.status = undefined;
        action.errorData.numberAction = undefined
        return action;
    }
}