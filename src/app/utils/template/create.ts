import { ActionsModel, CreateActionsParams } from '../../model/Actions.model';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
import { Guid } from 'guid-typescript';
import Utils from '../utils';
import { TypeValueModel } from 'src/app/model/TypeValue';
import { TypeModel } from 'src/app/model/type.model';
import { environment } from 'src/environments/environment';
import { isNullOrUndefined } from 'util';
import { errorTooltipModel } from 'src/app/model/error-tooltip.model';

export default class CreateUtil {
    elementControllerService: ElementControllerService;
    private matrixTransition = {number:undefined, name: undefined};
    public id: Guid;
    private utils: any;
    private transitionError: boolean;
    private actionsDataDB: Array<any>
    constructor(
        elementControllerService: ElementControllerService) {
        this.elementControllerService = elementControllerService;
        this.utils = new Utils();
    }

    createAction(
        type, actionTypeId, elementId, date, index, consignmentId, isNew, PriorAuthorizationValue,
        order, parentTimeActionId, parentTypeTimeAssociatedId, typeTimeAssociatedId, idAction) {

        const actionModel = new CreateActionsParams();
        actionModel.type = type;
        actionModel.actionTypeId = actionTypeId;
        actionModel.elementId = elementId;
        actionModel.date = date;
        actionModel.index = index;
        actionModel.consignmentId = consignmentId;
        actionModel.isNew = isNew;
        actionModel.PriorAuthorizationValue = PriorAuthorizationValue;
        actionModel.order = order;
        actionModel.parentTimeActionId = parentTimeActionId;
        actionModel.parentTypeTimeAssociatedId = parentTypeTimeAssociatedId;
        actionModel.typeTimeAssociatedId = typeTimeAssociatedId;
        actionModel.idAction = idAction;

        return this.createActionModel(actionModel);
    }

    // Crea un modelo del objeto "ActionModel" a partir de un parametro del mismo objeto
    createActionModel(actionModel: CreateActionsParams) {
        const model = new ActionsModel();
        const typevaluemodel = new TypeValueModel();
        const typemodel = new TypeModel();
        typevaluemodel.type = typemodel;
        model.actionType = typevaluemodel;
        model.scheduledStartDate = actionModel.date;
        model.dateMin = actionModel.date;
        model.actionTypeId = actionModel.actionTypeId !== undefined ? actionModel.actionTypeId : null;
        model.type = actionModel.type;
        model.actionType.typeId = actionModel.type;
        model.instructionTimeChecked = (actionModel.type === environment.ce || actionModel.type === environment.c || actionModel.actionTypeId == environment.verification_action);
        model.confirmationTimeChecked = (actionModel.type === environment.ce || actionModel.type === environment.c);
        model.index = actionModel.index;
        if (!isNullOrUndefined(model.index)) {
            model.position = actionModel.index.toString();
        }
        model.consignmentId = actionModel.consignmentId;
        model.id = !isNullOrUndefined(actionModel.idAction) ? actionModel.idAction : Guid.create().toString();
        model.isNew = actionModel.isNew;
        model.active = true;
        model.deleted = false;
        model.selected = false;
        model.aditionalFieldIsVisible = false;
        model.withPriorAuthorization = actionModel.PriorAuthorizationValue;

        model.order = actionModel.order;
        if (!isNullOrUndefined(actionModel.parentTimeActionId)) {
            model.parentTimeActionId = actionModel.parentTimeActionId;
            model.parentTypeTimeAssociatedId = actionModel.parentTypeTimeAssociatedId;
            model.typeTimeAssociatedId = actionModel.typeTimeAssociatedId;
        }

        // Modelo de elementos
        model.elementId = actionModel.elementId;
        model.elementName = actionModel.elementName;
        model.elementTypeId = actionModel.elementTypeId;
        model.elementCompanyName = actionModel.elementCompanyName;
        model.elementCompanyShortName = actionModel.elementCompanyShortName;
        model.system = actionModel.system;
        model.errorData = new errorTooltipModel();

        //Origin panel
        model.originPanelId = actionModel.originPanelId;
        
        return model;
    }

    checkCompletedField(actions): Promise<any> {
        return new Promise((resolve, reject) => {
            actions.forEach((action) => {
                if (!action.deleted) {
                    if (action.scheduledStartDate == null || action.actionTypeId == null || action.elementId == null) {
                        action.completed = false;
                        reject(action.index);
                    }else {
                        action.completed = true;
                    }
                }
            });
            resolve(true);
        });
    }

    removeAllErrorsTransitions(actions) {
        actions = actions.map(item => {item.error = false; item.errorIndex = undefined; item.errorType = null; return item});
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

    checkTransitionModify(matrices, actions, actionCheck, actionsDb) {
        let fatherError = null
        this.actionsDataDB = [];
        for(let i = 0; i <= matrices.length - 1; i++){
            let findAction = matrices[i].matrix.find(action => action.typeOriginId === actionCheck.actionTypeId || action.typeTargetId === actionCheck.actionTypeId);
            if(matrices[i].matrix.length != 0 && !isNullOrUndefined(findAction)) {
                fatherError = this.validateActionInMatrices(actionCheck, actions, matrices[i].matrix, actionsDb,  matrices[i].id);
                if(!isNullOrUndefined(fatherError)) {
                    break;
                }
            }
        }
        actionCheck.error = !isNullOrUndefined(fatherError);
        actionCheck.errorIndex = !isNullOrUndefined(fatherError) ? fatherError.index : actionCheck.errorIndex;
        actionCheck.errorType = !isNullOrUndefined(fatherError) ? 1 : null;
        actionCheck = !isNullOrUndefined(fatherError) ? this.setErrorDataInAction(actionCheck) : this.clearErrorDataInAction(actionCheck);
        actionCheck.errorData.errorInDB = (!isNullOrUndefined(fatherError) && !isNullOrUndefined(fatherError.matrixId)) ? true : false;
        let actionAnalised = {'actionCheck': actionCheck, 'actionErrorInDb':  actionCheck.errorData.errorInDB ? [fatherError] : null};
        return actionAnalised;
    }

    validateActionInMatrices(actionCheck, actions, matrix, actionsDb, idMatrix) {
        let flowPreviousActions = actions.filter(item => item.index < actionCheck.index && item.index !== -1 && !isNullOrUndefined(item.elementId) && actionCheck.elementId == item.elementId);
        let previousAction = this.searchActionInMatrix(flowPreviousActions, matrix);
        if(isNullOrUndefined(previousAction)) {
            let actionValidOfDbindex = actionsDb.findIndex(item => item.matrixId == idMatrix && !isNullOrUndefined(item.action));
            if(actionValidOfDbindex == -1) {
                return null;
            }else {
                let actionValidOfDb = actionsDb[actionValidOfDbindex];
                actionValidOfDb['index'] = actionValidOfDbindex;
                let timePreviousAction = !isNullOrUndefined(flowPreviousActions[flowPreviousActions.length - 1].occurrenceTime) ? this.utils.convertDateFormatServer(flowPreviousActions[flowPreviousActions.length - 1].occurrenceTime): this.utils.convertDateFormatServer(flowPreviousActions[flowPreviousActions.length - 1].scheduledStartDate);
                let timeActionDb = !isNullOrUndefined(actionValidOfDb.action.occurrenceTime) ? this.utils.convertDateFormatServer(actionValidOfDb.action.occurrenceTime) : this.utils.convertDateFormatServer(actionValidOfDb.action.scheduledStartDate);
                let transitionIsValid = timeActionDb >= timePreviousAction ? this.validateTrasitionInMatrix(actionValidOfDb, actionCheck, matrix) : true;
                return transitionIsValid ? null : actionValidOfDb;
            }
        }else {
            let transitionIsValid = this.validateTrasitionInMatrix(previousAction, actionCheck, matrix);
            return transitionIsValid ? null : previousAction;
        }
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

    //

    searchInMatrices(father, child, matrices) {
        this.transitionError = true
        this.matrixTransition = { number: undefined, name: undefined };
        let found: number;
        matrices.forEach((item, index) => {
            if (found != -1 && item.matrix.length != 0 && this.searchActionsInMatrices(father, child, item.matrix)) {
                found = item.matrix.filter(item => item.typeOrigin.id === father)
                    .findIndex(item => item.typeTarget.id == child)
                if (found == -1) {
                    this.matrixTransition.name = item.matrix[0].dependencyGroup.value
                    this.matrixTransition.number = item.matrix[0].dependencyGroup.order
                    this.transitionError = false;
                }
                else if(index == matrices.length - 1) {
                    this.transitionError = true;
                }
            }
        });
    }

    searchActionsInMatrices(actionPreviousId, actionId, matrix) {
        let resultSearch = false;
        const findAction = matrix.find(action => action.typeOriginId === actionId || action.typeTargetId === actionId);
        const findActionPrevious = matrix.find(action => action.typeOriginId === actionPreviousId || action.typeTargetId === actionPreviousId);
        if(!isNullOrUndefined(findAction) && !isNullOrUndefined(findActionPrevious)){
            resultSearch = true;
        }
        return resultSearch;
    }

    checkIsFirstElementOfAction(actions, start) {
        if(!isNullOrUndefined(start) && start != - 1){
            return this.isFirstElementOfAction(actions, start)
        }
        return false;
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

    changeOrderIndexAction(actions: Array<ActionsModel>) {
        // return new Promise((resolve) => {
            let index = 0;
            actions.forEach((action) => {
                if (!action.deleted) {
                    action.index = index;
                    action.order = index;
                    index = index + 1;
                }
                else {
                    action.index = -1
                }
            });
            return actions;
            // resolve(actions);
        // });
    }

    setErrorDataInAction(action){
        if(action.errorData == undefined){
            action.errorData = new errorTooltipModel()
        }
        action.errorData.matrixTransitionName = this.matrixTransition.name;
        action.errorData.matrixNumber = this.matrixTransition.number;
        action.errorData.numberAction = action.errorIndex + 1;
        return action;
    }

    clearErrorDataInAction(action){
        if(action.errorData == undefined){
            action.errorData = new errorTooltipModel()
        }
        action.errorData.matrixName = undefined;
        action.errorData.matrixNumber = undefined;
        action.errorData.errorInDB = false;
        action.errorData.status = undefined;
        action.errorData.numberAction = undefined
        return action;  
    }

    checkTransitionFirstAction(actions, action, matrices, validateWithAfterAction?) {
        actions.forEach((actionDb, indexActionDb) => { 
            if (actionDb.actionId != action.id && actionDb.actionId != null) {
                let matrixAction = matrices.find(matrix => matrix.id == actionDb.matrixId);
                let findActionInMatrix = matrixAction.matrix.find(actionFind => actionFind.typeOriginId === action.actionTypeId || actionFind.typeTargetId === action.actionTypeId);
                if(!isNullOrUndefined(findActionInMatrix)) {
                    let previousAction = !isNullOrUndefined(validateWithAfterAction) ? action : actionDb.action;
                    let actionCheck = !isNullOrUndefined(validateWithAfterAction) ? actionDb.action : action;
                    if(!this.validateTrasitionInMatrix(previousAction, actionCheck, matrixAction.matrix)) {
                        action.error = true;
                        action.errorIndex = indexActionDb;
                        action.errorType = 1;
                        action = this.setErrorDataInAction(action);
                        action.errorData.idActionDB = actionDb.actionId;
                        return action;
                    }else {
                        action.error = false;
                        action.errorIndex = undefined;
                        action.errorType = null;
                        action = this.clearErrorDataInAction(action);
                    }
                }
            }
            else
                return action;
        });
        return action;
    }

    changeScheduleStartDateOtherActions(actions: Array<ActionsModel>, action: ActionsModel) {
        let dateToCompare = this.utils.convertDateToNumber(action.scheduledStartDate)
        return new Promise((resolve) => {
            actions[action.index].dateMin = action.scheduledStartDate
            const nextActiveAction = actions.findIndex(item => item.active && item.index > action.index);
            if (action.index < actions.length - 1) {
                if (nextActiveAction !== -1 && dateToCompare > this.utils.convertDateToNumber(actions[nextActiveAction].scheduledStartDate)) {
                    for (let index = action.index; index < actions.length; index++) {
                        if (this.utils.convertDateToNumber(actions[index].scheduledStartDate) <= this.utils.convertDateToNumber(action.scheduledStartDate)) {
                            actions[index].scheduledStartDate = action.scheduledStartDate
                            actions[index].dateMin = action.scheduledStartDate
                        } else {
                            break;
                        }
                    }
                }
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
            if (action.completed)
                return true;
        })
        return items;
    }
}