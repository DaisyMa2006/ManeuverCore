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
        model.instructionTimeChecked = (actionModel.type === environment.ce || actionModel.type === environment.c);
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

    checkCompletedFieldVoltage(actions): Promise<any> {
        return new Promise((resolve, reject) => {
            actions.forEach((action) => {
                if (action.actionTypeId == null || action.elementId == null || action.error != false) {
                    action.completed = false;
                    reject(action.index);
                }else {
                    action.completed = true;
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
        // return new Promise((resolve) => { 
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
        // });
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
                let transitionIsValid = this.validateTrasitionInMatrix(actionValidOfDb, actionCheck, matrix);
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

    moveAction(actions, start, end) {
        // return new Promise((resolve) => {
            if (start == end) { return(actions); }
            let scheduleStartDates = actions.map(item => item.scheduledStartDate);
            let datesMin = actions.map(item => item.dateMin);

            let arrayHead = actions.slice(0, start);
            let arrayTail = actions.slice(start, actions.length);
            let actionToMove = arrayTail.shift();
            let reorderedActions = arrayHead.concat(arrayTail);
            reorderedActions.splice(end, 0, actionToMove);

            //se reordenan las fechas programadas al mover una acción
            reorderedActions.forEach((item, index) => {
                item.scheduledStartDate = scheduleStartDates[index]
                item.dateMin = datesMin[index]
            });
            let positionActionIsLocked = reorderedActions.findIndex(item => item.locked)
            if(positionActionIsLocked == -1){
                // resolve(reorderedActions);
                return reorderedActions;
            }
            let positionActionToDoLocked = reorderedActions.findIndex(item => item.id == reorderedActions[positionActionIsLocked].lockedByActionId)
            if (positionActionToDoLocked != -1 && positionActionIsLocked != -1) {
                if (positionActionToDoLocked > positionActionIsLocked) {
                    reorderedActions = this.validateLockedAction(reorderedActions, positionActionIsLocked);
                }
            }
            return reorderedActions;
            // resolve(reorderedActions);
        // });
    }

    validateLockedAction(actions, position) {
        return new Promise((resolve) => {
            actions[position].locked = false
            actions[position].lockedByActionId = null
            resolve(actions)
        })
    }

    moveActionIndex(actions) {
        return new Promise((resolve) => {
            for (let index = 0; index < actions.length; index++) {
                actions[index].index = index;
            }
            resolve(actions);
        });
    }

    moveActionIndexVoltage(actions) {
        return new Promise((resolve) => {
            this.newOrderArrayVoltage(actions)
                .then((array: Array<any>) => {
                    for (let index = 0; index < array.length; index++) {
                        array[index].index = index;
                        if (index == array.length - 1)
                            resolve(array);
                    }
                });
        });
    }

    newOrderArrayVoltage(actions: Array<ActionsModel>) {
        return new Promise((resolve) => {
            let a = [];
            let b = [];

            for (let index = 0; index < actions.length; index++) {
                if (actions[index].instructionTime != undefined)
                    a.push(actions[index])
                else
                    b.push(actions[index])
            }
            for (let index = 0; index < a.length; index++) {
                b.push(a[index]);
            }
            // b.concat(a);
            resolve(b);
        });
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

    setOrderActions(actions: Array<ActionsModel>) {
        return new Promise((resolve) => {
            actions.forEach((action, index) => {
                action.order = index;
            });
            resolve(actions);
        });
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

    checkTransitionFirstAction(actions, action, matrices) {
            for (let i = 0; i <= actions.length - 1; i++) {
                if (actions[i].actionId != action.id && actions[i].actionId != null) {
                    let matrixAction = matrices.find(matrix => matrix.id == actions[i].matrixId);
                    let findActionInMatrix = matrixAction.matrix.find(actionFind => actionFind.typeOriginId === action.actionTypeId || actionFind.typeTargetId === action.actionTypeId);
                    if(!isNullOrUndefined(findActionInMatrix)) {
                        if(!this.validateTrasitionInMatrix(actions[i].action, action, matrixAction.matrix)) {
                            action.error = true;
                            action.errorIndex = i;
                            action.errorType = 1;
                            action = this.setErrorDataInAction(action);
                            action.errorData.idActionDB = actions[i].actionId;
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
            }
            return action;
    }

    changeOrderCreate(actions) {
        let aux = actions[0];
        actions[0] = actions[actions.length - 1];
        actions[actions.length - 1] = aux;
        return actions;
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

    checkTransitionsInHistoryActions(actionsDb, actionCheck, matrices) {
        let transitionIsValid = null;
        for(let i = 0; i <= matrices.length - 1; i++){
            let findAction = matrices[i].matrix.find(action => action.typeOriginId === actionCheck.actionTypeId || action.typeTargetId === actionCheck.actionTypeId);
            if(matrices[i].matrix.length != 0 && !isNullOrUndefined(findAction)) {
                let actionDbBefore = actionsDb.lastActionsBefore.find(item => item.matrixId == matrices[i].id && !isNullOrUndefined(item.action) && item.actionId != actionCheck.id);
                let actionDbAfter = actionsDb.lastActionsAfter.find(item => item.matrixId == matrices[i].id && !isNullOrUndefined(item.action) && item.actionId != actionCheck.id);
                if(!isNullOrUndefined(actionDbBefore)) {
                    if(!(this.validateTrasitionInMatrix(actionDbBefore, actionCheck, matrices[i].matrix))) {
                        transitionIsValid = {"matrixNumber": matrices[i].matrix[0].dependencyGroup.order, "actiondB": actionDbBefore.action, "actionError": 'anterior'};
                        // transitionIsValid = this.setErrorForHistoryActions(actionDbBefore, matrices[i].matrix[0].dependencyGroup.order);
                        break;
                    }
                }

                if(!isNullOrUndefined(actionDbAfter)) {
                    if(!(this.validateTrasitionInMatrix(actionCheck, actionDbAfter, matrices[i].matrix))){
                        transitionIsValid = {"matrixNumber": matrices[i].matrix[0].dependencyGroup.order, "actiondB": actionDbAfter.action, "actionError": 'posterior'};
                        // transitionIsValid = this.setErrorForHistoryActions(actionDbAfter, matrices[i].matrix[0].dependencyGroup.order);
                        break;
                    }
                }
            }
        }
        return transitionIsValid;
    }

    checkTransitionsInHistoryPanelWhenDeleteActions(actionsDb, matrices, actionsToValidate) {
        let transitionIsValid = {"actionsWithoutError":[], "actionsWithError": []};
        let actionsDbGrouped = this.groupedItemsOfArray(actionsDb, "actionId");
        actionsDbGrouped.forEach(actionDb => {
            for(let i = 0; i <= matrices.length - 1; i++){
                let actionOfMatrix = actionDb.objectsOfGroup.find(actionFind => actionFind.matrixId == matrices[i].id);
                let backAction = !isNullOrUndefined(actionOfMatrix) ? actionOfMatrix.backAction : undefined;
                let nextAction = !isNullOrUndefined(actionOfMatrix) ? actionOfMatrix.nextAction : undefined;
                if(!isNullOrUndefined(backAction) && !isNullOrUndefined(nextAction)) {
                    if(!(this.validateTrasitionInMatrix(backAction, nextAction, matrices[i].matrix))) {
                        transitionIsValid.actionsWithError.push({"matrixNumber": matrices[i].matrix[0].dependencyGroup.order, 
                            "actiondB": backAction, "actionError": actionsToValidate.find(action => action.id == actionDb.id)});
                            break;
                    }else if(i == matrices.length - 1){
                        transitionIsValid.actionsWithoutError.push({"actiondB": backAction, "actionToDelete": actionsToValidate.find(actionFindDelete => actionFindDelete.id == actionDb.id)});
                    }
                }else if(i == matrices.length - 1){
                    transitionIsValid.actionsWithoutError.push({"actiondB": backAction, "actionToDelete": actionsToValidate.find(actionFindDelete => actionFindDelete.id == actionDb.id)});
                }
            }
        });
        transitionIsValid.actionsWithoutError = this.removeActionsToDeleteInHistoryPanel(transitionIsValid);
        return transitionIsValid;
    }

    //remueve las acciones seleccionadas a borrar cuando existe error de validacion con otra accion del mismo elemento.
    removeActionsToDeleteInHistoryPanel(actionsValidated) {
        let actionsDelete = [];
        actionsValidated.actionsWithoutError.forEach(actionValidated => {
            if(!(actionsValidated.actionsWithError.some(itemFind => itemFind.actionError.elementId == actionValidated.actionToDelete.elementId))) {
                actionsDelete.push(actionValidated);
            }
        });
        return actionsDelete;
    }
    

    //Agrupa objetos de un array en un nuevo array
    groupedItemsOfArray(arrayToGroup, parameterGroup) {
        let arrayGrouped = [];
        arrayToGroup.forEach(itemGroup => {
            let arrayGroupedIndex = arrayGrouped.findIndex(item => item.id == itemGroup[parameterGroup]);
            if(arrayGroupedIndex != -1) {
                arrayGrouped[arrayGroupedIndex].objectsOfGroup.push(itemGroup);
            }else {
                arrayGrouped.push({id: itemGroup[parameterGroup], objectsOfGroup: [itemGroup]});
            }
        });
        return arrayGrouped;
    }

}