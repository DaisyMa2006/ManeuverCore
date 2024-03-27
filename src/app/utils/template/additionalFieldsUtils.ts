import { ActionsModel } from 'src/app/model/Actions.model';
import { environment } from 'src/environments/environment';
import { TypeValueModel } from 'src/app/model/TypeValue';
import { isNullOrUndefined } from 'util';
import { TypicalsActionsModel } from 'src/app/model/TypicalActions.model';
import Utils from '../utils';

export default class additionalFieldsUtils {
  utils = new Utils();
  clearFieldsInAction(action: ActionsModel, clearCauseOperational:boolean = true) {
    action.causeStatusId = null;
    action.consignmentId = null;
    action.causeChangeAvailabilityId = null;
    action.elementCausingId = null;
    action.espId = null
    action.espName = null
    action.espElementId = null
    action.fileDocumentNumber = null;
    if(clearCauseOperational){action.causeOperationalId = null; action.newAvailability = null}
    action.causeOrigin = null;
    action.causeDetailCno = null;
    action.additionalFieldsValue = null;
    return action;
  }
  

  clearFieldsInActionTypicalFlows(action: TypicalsActionsModel,clearCauseOperational:boolean = true) {
    action.causeStatusId = null;
    action.causeChangeAvailabilityId = null;
    action.elementCausingId = null;
    action.espId = null
    action.espName = null
    action.espElementId = null
    action.causeSuspendedExecutionId = null;
    action.fileDocumentNumber = null;
    if(clearCauseOperational){action.causeOperationalId = null; action.newAvailability = null}
    action.causeOrigin = null;

    return action;
  }

  removeEspInAction(action){
    action['espId'] = null;
    action['espName'] = null;
    return action;
  }

  setEsp(data, suplementarySchemes) {
    let additionalFields = data.slice(0)
    if (!isNullOrUndefined(additionalFields[3])) {
      if (additionalFields[3].length > 0) {
        let index = additionalFields[3].findIndex(list => list[1] == environment.type_values.esquemaSuplementario.description)
        if (index != -1) {
          additionalFields[3][index][0][0] = suplementarySchemes.length != 0 ? suplementarySchemes : ['']
        }
      }
    }
    return additionalFields;
  }


  deleteCNDInstructionFromList(list: Array<TypeValueModel>, actionTypeId) {
    let found = environment.actionsWithoutCNDInstruction.findIndex(item => item.id == actionTypeId);
    if (found != -1) {
      let index = list.findIndex(item => item.value == environment.type_values.causeToHide);
      if (index != -1) { list.splice(index, 1) }
    }
    return list;
  }

  clearEquipoCausante(action, actions, actionIsDeleted) {
    let deleteCausingElement;
    if (actionIsDeleted) {
      if ((action.actionTypeId == environment.type_values.cambioDisponibilidad.id || action.actionTypeId == environment.type_values.indisponible.id) && action.NewAvailability == 0 && action.index == -1) {
        deleteCausingElement = action.elementId;
      }

      let actionsWithCausingElement = actions.filter(item => item.elementCausingId == deleteCausingElement);
      actions.forEach(item => {
        if (actionsWithCausingElement.findIndex(actionIterated => actionIterated.id == item.id) != -1) {
          item.elementCausingId = null;
        }
      });
    }
    else {
      if (isNullOrUndefined(action.actionTypeId)) {
        let elementsInActions = actions.map(item => item.elementCausingId);
        if (isNullOrUndefined(elementsInActions)) { return actions }
        actions.forEach((actionIterated, i) => {
          if (actionIterated.elementCausingId != null) {
            let found = actions.findIndex(item => item.elementId == actionIterated.elementCausingId);
            if (found == -1) {
              actions[actionIterated.position].elementCausingId = null;
            }
          }
        });
      }
    }
    return actions;
  }

  setNumericProperties(min:number, max:number, strictMode:boolean, decimals:number, numberFieldProperties:object){
    numberFieldProperties['min'] = min;
    numberFieldProperties['max'] = max;
    numberFieldProperties['strictMode'] = strictMode;
    numberFieldProperties['decimals'] = decimals;
    return numberFieldProperties;
  }

  numericTextBoxProperties(description, numberFieldProperties) {
    description = description.replace(' ', '').normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace('[%]', '')
    switch (description) {
      case environment.fieldsTypeNumber[0].name:
        numberFieldProperties = this.setNumericProperties(numberFieldProperties.min, numberFieldProperties.max, true, 1, numberFieldProperties)
        break;
      case environment.fieldsTypeNumber[1].name:

      case environment.fieldsTypeNumber[2].name:
        numberFieldProperties =  this.setNumericProperties(-999999999999,999999999999,true,1,numberFieldProperties)
        break;

      case environment.fieldsTypeNumber[3].name:

      case environment.fieldsTypeNumber[4].name:
        numberFieldProperties =  this.setNumericProperties(numberFieldProperties.min,999999999999,true,0,numberFieldProperties)
        break;

      case environment.fieldsTypeNumber[5].name:
        const format = "#.#"
        numberFieldProperties =  this.setNumericProperties(0,999999999999,true,20,numberFieldProperties)
        numberFieldProperties['format'] = format;
        break;

      default:
        numberFieldProperties =  this.setNumericProperties(0,0,false,1,numberFieldProperties)
        break;
    }
    return numberFieldProperties
  }

  allowNullValue(description) {
    description = description.replace('[%]', '').replace(' ', '').normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    if (description == environment.fieldsTypeNumber[1].name || description == environment.fieldsTypeNumber[2].name || description == environment.fieldsTypeNumber[3].name || description == environment.fieldsTypeNumber[4].name) { return true; }
    return false
  }

  hideAssociateConsignment(actionList) {
    let positionField = actionList[3].findIndex(item => item[1].toLowerCase() == environment.type_values.associateConsignment.description.toLowerCase())
    if (positionField == -1) { return actionList; }
    actionList[3].splice(positionField, 1);
    return actionList;
  }

  hideOriginField(actionList) {
    let positionField = actionList[2].findIndex(item => item[0].description.toLowerCase() == environment.type_values.origin.description.toLowerCase())
    if (positionField == -1) { return actionList; }
    actionList[2].splice(positionField, 1);
    return actionList;
  }

  hideNewAvailability(actionList) {
    let positionField = actionList[1].findIndex(item => item[0].description.toLowerCase() == environment.type_values.newAvailability.description.toLowerCase())
    if (positionField == -1) { return actionList; }
    actionList[1].splice(positionField, 1);
    return actionList;
  }

  hideDetailedCause(actionList) {
    let positionField = actionList[3].findIndex(item => item[1].toLowerCase() == environment.type_values.detailedCause.label.toLowerCase())
    if (positionField == -1) { return actionList; }
    actionList[3].splice(positionField, 1);
    return actionList;
  }

  hideDocumentFiled(actionList) {
    let positionField = actionList[2].findIndex(item => item[0].description.toLowerCase() == environment.type_values.numeroRadicado.description.toLowerCase())
    if (positionField == -1) { return actionList; }
    actionList[2].splice(positionField, 1);
    return actionList;
  }

  hideEsp(actionList) {
    let positionField = actionList[3].findIndex(item => item[1].toLowerCase() == environment.type_values.esquemaSuplementario.description.toLowerCase())
    if (positionField == -1) { return actionList; }
    actionList[3].splice(positionField, 1);
    return actionList;
  }

  showDocumentFiled(actionList, fields){
    let textFieldsData
    let textFields
    let field

    textFieldsData = actionList[2].map(item => item[0]);
    if(textFieldsData.findIndex(item => item.fieldName == "FileDocumentNumber") != -1){ return actionList }
    textFields = fields[2].map(item => item[0]);
    field = textFields.find(item => item.fieldName == "FileDocumentNumber")
    if(!isNullOrUndefined(field)){
      actionList[2].push([field, null]);
    }
    return actionList;
  }

  showESP(actionList, fields){
    let field
    let exist = actionList[3].findIndex(item => item[1].toLowerCase() == environment.type_values.esquemaSuplementario.description.toLowerCase());
    if(exist != -1){ return actionList}

    field = fields[3].find(item => item[1].toLowerCase() == environment.type_values.esquemaSuplementario.description.toLowerCase())
    if(!isNullOrUndefined(field)){
      actionList[3].push(field);
    }

    return actionList;
  }

  changePositionCauseField(list) {
    if (list.length > 0) {      
      list = [...this.orderFieldsActions(list,environment.type_values.cause.toLowerCase(),'first')];
      list = [...this.orderFieldsActions(list,environment.type_values.configuration.toLowerCase(),'last')];
      list = [...this.orderFieldsActions(list,environment.type_values.thermalState.toLowerCase(),'last')];
      list = [...this.orderFieldsActions(list,environment.type_values.causeDetailCno.toLowerCase(),'last')];
    }
    return list;
  }

  orderFieldsActions(list: any, field: string, order:string): any {
    let positionField = list.findIndex(item => item[1] != undefined && item[1].toLowerCase() == field);
    if (positionField == -1) {
      return list;
    }else{
      let itemDeleted =list.splice(positionField, 1);
      order == 'last' ? list.push(itemDeleted[0]) : list.unshift(itemDeleted[0]);
    }
    return list;
  }

  changeListThermalConfigValue(list: any, dataThermal: any, dataConfig: any, configurationId: any, callLoad: boolean) {
    if (list.length > 0) {      
      list = [...this.setListThermalConfigFields(list,environment.type_values.configuration.toLowerCase(), dataConfig, configurationId, callLoad)];
      list = [...this.setListThermalConfigFields(list,environment.type_values.thermalState.toLowerCase(), dataThermal, configurationId, callLoad)];
    }
    return list;
  }

  setListThermalConfigFields(list: any, field: string, data: any, configurationId: any, callLoad: boolean): any {
    let positionField = list.findIndex(item => item[1] != undefined && item[1].toLowerCase() == field);
    if (positionField == -1) {
      return list;
    }else{
      if(field == environment.type_values.configuration.toLowerCase()) {
        list[positionField][0][0] = data;
        list[positionField][0][1] = configurationId;
      }else if(callLoad){
        list[positionField][0][1] = data;
    }
    }
    return list;
  }
  

  equipoCausante(actions, elements, positionAction?) {
    if (!isNullOrUndefined(positionAction)) {
      actions[positionAction].equiposCausantes = this.calculateEquipoCausante(actions.slice(0, positionAction + 1), elements, positionAction);
      // actions[positionAction].equiposCausantes = this.calculateEquipoCausante(actions, elements, positionAction);
    }
    else {
      actions.forEach((item, i) => {
        if (item.actionTypeId == environment.noOperativo) {
          item = this.calculateEquipoCausante(actions.slice(0, i + 1), elements, i)
          // item = this.calculateEquipoCausante(actions, elements, i)
        }
      });
    }
    return actions;
  }

  calculateEquipoCausante(actions: Array<any>, elements, positionAction?) {
    let equiposCausantes = [];
    if (isNullOrUndefined(elements)) { return; }
    if (elements.length != 0) {
      let actionToCompare = actions[positionAction].scheduledStartDate;
      let scheduledDateActualAction = this.utils.convertDateToNumber(actionToCompare);
      actions.forEach(action => {
        let actionFromActions = this.utils.convertDateToNumber(action.scheduledStartDate);
        scheduledDateActualAction = !isNullOrUndefined(action.typicalFlowId) ? actionFromActions : scheduledDateActualAction;
        if(isNullOrUndefined(action.newAvailability)) action.newAvailability = 0
        // if(typePanel == 'typicalsFlows' && isNullOrUndefined(action.newAvailability)) action.newAvailability = 0
        if ((action.actionTypeId == environment.type_values.cambioDisponibilidad.id || action.actionTypeId == environment.type_values.indisponible.id) && action.newAvailability == 0 && (scheduledDateActualAction >= actionFromActions) && action.index != -1) {
          let found = equiposCausantes.find(item => item.id == action.elementId);
          if (isNullOrUndefined(found) && !action.isNew) {
            let data = elements.filter(element => element.id == action.elementId);
            equiposCausantes.push({
              id: data[0].id,
              description: data[0].description,
              value: data[0].description,
              idAction: action.id,
              loadByModal: false
            });
          }
        }
      });
      return actions[positionAction].equiposCausantes = equiposCausantes;
    }
  }

  setCausesByAction(data, domain, matrixActionCause, action){
    let dataFiltered:Array<TypeValueModel> = [];
    let causesId:Array<any> 
    if(domain == environment.type_values.causaCambioOperativo && !isNullOrUndefined(matrixActionCause)){
      causesId =  matrixActionCause.filter(item => item.typeOriginId == action.actionTypeId).map(itemMap => {return itemMap.typeTargetId});
      for(let i=0; i<data.length; i++){
        let found = causesId.findIndex(item => item == data[i].id)
        if(found != -1){dataFiltered.push(data[i])} 
      }
    }
    return dataFiltered;
  }

  changeOptionEvent(fields, typeCause){
    if(typeCause == 'Causa Cambio Operativo Maniobra'){
      fields.forEach(item => {
        if(item.description == 'Evento'){
          item.description = 'Evento no programado';
          item.value = 'Evento no programado';
        }
      });
    }
    return fields;
  }

  setCausesByPanel(data, domain,causesActivedByPanel){
    let dataFiltered:Array<TypeValueModel> = [];
    if(domain == environment.type_values.causaCambioOperativo && !isNullOrUndefined(causesActivedByPanel)){
      for(let i=0; i<data.length; i++){
        let found = causesActivedByPanel.findIndex(item => item == data[i].id)
        if(found != -1){dataFiltered.push(data[i])} 
      }
    }
    return dataFiltered;
  }

  setDetailedCausesByElement(elementTypeId, detailedCauses, elementsType, detailedCausesActived){
    let detailedCausesByElementType = []
    if(isNullOrUndefined(elementsType)) {
      return detailedCausesByElementType;
    }
    detailedCauses.forEach(item => {
      let elementType = elementsType.find(itemElement => itemElement.description == elementTypeId);
      if(!isNullOrUndefined(elementType)){
        let index = detailedCausesActived.findIndex(itemFind => itemFind.typeOriginId == elementType.id && itemFind.typeTargetId == item.id)
        if(index != -1){
          detailedCausesByElementType.push(item);
        }
      }
    });
    return detailedCausesByElementType;
  }

  setDetailedCausesBySystem(elementId, detailedCauses, elements, systemsInDb, matrixDetailedCausesSystems){
    let detailedCausesBySystems = [];
    let system = null;
    let element = elements.find(item => item.id == elementId);
    if(!isNullOrUndefined(element) && !isNullOrUndefined(systemsInDb)){
      system = systemsInDb.find(item => item.description == element.system) 
      detailedCauses.forEach(detailedCause => {
        let systemAllowed = matrixDetailedCausesSystems.filter(item => item.typeOriginId == detailedCause.id)
                                                            .map(itemMap => {return itemMap.typeTargetId})
        let found = systemAllowed.find(item => item == (system == null ? null : system.id));
        if(!isNullOrUndefined(found)){
          detailedCausesBySystems.push(detailedCause);
        }
      });    
    }
    return detailedCausesBySystems;
  }

  setUnavailableElementByAction(data, unavailableElementByAction){
    let unavailableElementByActionCopy = unavailableElementByAction.slice(0); 
    data.forEach(element => {
      let found = unavailableElementByAction.findIndex(item => item.id == element.elementId)
      if(found == -1){
        unavailableElementByActionCopy.push({
          id: element.elementId,
          description: (element.elementName == null ? element.elementId : element.elementName),
          value: (element.elementName == null ? element.elementId : element.elementName)
        })
      }
    });
    return unavailableElementByActionCopy;
  }

  setDataInAction(array, action, label, data){
    array.forEach(item => {
      if (item.label == label) {
        let fieldName = item.fieldName.charAt(0).toLowerCase() + item.fieldName.slice(1)
        action[fieldName] = label != environment.type_values.cneZone.description ? data : data == 'Si' ? true : false;
      }
    })
    return action;
  }

  filterByStatus(actions: Array<ActionsModel>, status: Array<string>) {
    let invalidActions: Array<any> = []
    let validation: boolean;
    const validActions = actions.filter(item => {
      validation = status.some(s => s.toLowerCase() == item.statusTypeId.toLowerCase());

      if(!validation)  invalidActions.push({action: item, msg:'Estado invalido'})
      return validation
    })
    return {validActions, invalidActions}
  }

  filterByElementAndActionDifferentToNull(actions: Array<ActionsModel>) {
    let validation: boolean;
    let invalidActions: Array<any> = []
    let validActions = actions.filter(item => {
      validation = (item.elementId != null && item.actionTypeId != null)
      if(!validation) invalidActions.push({action: item, msg:'El elemento y acción no pueden ser nulos'})
      return validation
    })
    return {validActions, invalidActions}
  }

  filterActionsWithoutCauses(actions: Array<ActionsModel>, additionalFieldsByAction: Array<any>) {
    let validation: boolean;
    let invalidActions: Array<any> = []
    let validActions = actions.filter(item => {
      let hasAdditionalFields = additionalFieldsByAction.find(itemAction => itemAction.actionId == item.id);
      validation = item.causeOperationalId != null || !hasAdditionalFields.additionalFields;
      if(!validation && hasAdditionalFields.additionalFields)
        invalidActions.push({action: item, msg:'La causa no puede ser nula'})
      return validation
    })
    return {validActions, invalidActions}
  }

  filterActionsWithoutConsignment(actions: Array<ActionsModel>) {
    let validation: boolean;
    let invalidActions: Array<any> = []
    let actionsType = [environment.indisponible, environment.cambioDisponibilidad];
    let actionsId = actions.filter(item => (actionsType.some(a => a == item.actionTypeId) && item.causeOperationalId == environment.maneuver))
      .filter(a => a.consignmentId == null)

    let validActions = actions.filter(item => {
      validation = actionsId.every(s => s.id.toLowerCase() != item.id.toLowerCase());
      if(!validation) invalidActions.push({action: item, msg:'La consignación no puede ser nula'})
      return validation
    });
    return {validActions, invalidActions}
  }

  filterActionsWithoutElementCausing(actions: Array<ActionsModel>) {
    let validation: boolean;
    let invalidActions: Array<any> = []
    let validActions = actions.filter(item => {
      validation = ((item.actionTypeId == environment.noOperativo) == (item.elementCausingId != null))
      if(!validation) invalidActions.push({action: item, msg:'El equipo causante no puede ser nulo'})
      return validation
    })
    return {validActions, invalidActions};
  }

  filterActionsWithoutDates(actions: Array<ActionsModel>) {
    let actionsType = [environment.ce, environment.c];
    let validation: boolean;
    let invalidActions: Array<any> = []

    let validActions = actions.filter(item => {
      if (item.actionType == null) {
        invalidActions.push({action: item, msg:'La acción no puede ser nula'});
        return false;
      }
        validation = !(item.instructionTime == null && actionsType.every(a => a != item.actionType.typeId) && item.causeOperationalId == environment.maneuver && !item.withPriorAuthorization)
        if(!validation) invalidActions.push({action: item, msg:'El tiempo de instrucción no puede ser nulo'});
        return validation
    })
    validActions = validActions.filter(item => {
      validation = (item.occurrenceTime != null) && !(actionsType.every(a => a != item.actionType.typeId) && item.confirmationTime == null)
      if(!validation) invalidActions.push({action: item, msg:'Los tiempos no pueden ser nulos'});
      return validation
    });
    return {validActions, invalidActions};
  }

  filterActionsWithoutDetailedCauses(actions: Array<ActionsModel>) {
    let validation: boolean;
    let invalidActions: Array<any> = []
    let actionTypes = [environment.indisponible, environment.cambioDisponibilidad]

    let validActions =  actions.filter(item => {
      if(item.actionTypeId == null){ 
        invalidActions.push({action: item, msg:'La acción no puede ser nula'});
        return false;
      }
      validation = (actionTypes.some(a => a == item.actionTypeId) && item.causeOperationalId == environment.event) ? (item.causeOrigin != null) : true
      if(!validation) invalidActions.push({action: item, msg:'La causa detallada no puede ser nula'});
      return validation 
    })
    return {validActions, invalidActions}
  }

  filterActionsWithFiledDocumentNull(actions: Array<ActionsModel>){
    let validation: boolean;
    let invalidActions: Array<any> = []
    let detailedCauses = [environment.type_values.riesgoVidaHumana.description, environment.type_values.catastrofeNatural.description]

    let validActions = actions.filter(item => {
      if(item.actionTypeId == null){ 
        invalidActions.push({action: item, msg:'La acción no puede ser nula'});
        return false;
      }
      validation = (detailedCauses.some(d => d == item.causeOrigin)) ? item.fileDocumentNumber != null : true;
      if(!validation) invalidActions.push({action: item, msg:'El número raidcado no puede ser nulo'});
      return validation
    })
    return {validActions, invalidActions}
  }

  filterActionsWithEspNull(actions: Array<ActionsModel>){
    let validation: boolean;
    let invalidActions: Array<any> = []
    let validActions = actions.filter(item => {
      if(item.actionTypeId == null){ 
        invalidActions.push({action: item, msg:'La acción no puede ser nula'});
        return false;
      }
      validation = (item.causeOrigin == environment.type_values.esp) ? (item.espId != null) : true;
      if(!validation) invalidActions.push({action: item, msg:'El esquema suplementario no puede ser nulo'});
      return validation
    })
    return {validActions, invalidActions}
  }

  filterActionsWithoutAdditionalFieldsValue(actions: Array<ActionsModel>){
    let validation: boolean;
    let invalidActions: Array<any> = []
    let actionTypes= [environment.actionsWithFieldsValue.subirPotenciaActiva, 
                      environment.actionsWithFieldsValue.bajarPotenciaActiva,
                      environment.actionsWithFieldsValue.subirReactivos,
                      environment.actionsWithFieldsValue.bajarReactivos,
                      environment.actionsWithFieldsValue.subirSetPointVoltaje,
                      environment.actionsWithFieldsValue.bajarSetPointVoltaje,
                      environment.actionsWithFieldsValue.subirTap,
                      environment.actionsWithFieldsValue.bajarTap
                    ]

    let validActions = actions.filter(item => {
      if(item.actionTypeId == null){
        invalidActions.push({action: item, msg:'La acción no puede ser nula'});
        return false;
      }
      validation = !(actionTypes.some(a => a == item.actionTypeId) && item.additionalFieldsValue == null)
      if(!validation) invalidActions.push({action: item, msg:'El campo valor no puede ser nulo'});
      return validation
    })
    return {validActions, invalidActions}
  }

  validateActions(actions: Array<ActionsModel>, additionalFieldsByAction: Array<any>) {
    let statusToFilter = [environment.type_values.statusEditAction, environment.type_values.statusEjecutadaAction, environment.type_values.statusValidatedAction]
    let invalidActionsArray: Array<any> = []

    let resultObject = this.filterByStatus(actions, statusToFilter);
    invalidActionsArray.push(resultObject.invalidActions);
    resultObject = this.filterByElementAndActionDifferentToNull(resultObject.validActions);
    invalidActionsArray.push(resultObject.invalidActions);
    resultObject = this.filterActionsWithoutCauses(resultObject.validActions, additionalFieldsByAction);
    invalidActionsArray.push(resultObject.invalidActions);
    resultObject = this.filterActionsWithoutConsignment(resultObject.validActions);
    invalidActionsArray.push(resultObject.invalidActions);
    resultObject = this.filterActionsWithoutElementCausing(resultObject.validActions);
    invalidActionsArray.push(resultObject.invalidActions);
    resultObject = this.filterActionsWithoutDates(resultObject.validActions);
    invalidActionsArray.push(resultObject.invalidActions);
    resultObject = this.filterActionsWithoutDetailedCauses(resultObject.validActions);
    invalidActionsArray.push(resultObject.invalidActions);
    resultObject = this.filterActionsWithFiledDocumentNull(resultObject.validActions);
    invalidActionsArray.push(resultObject.invalidActions);
    resultObject = this.filterActionsWithEspNull(resultObject.validActions);
    invalidActionsArray.push(resultObject.invalidActions);
    resultObject = this.filterActionsWithoutAdditionalFieldsValue(resultObject.validActions);
    invalidActionsArray.push(resultObject.invalidActions);

    resultObject.invalidActions = invalidActionsArray;
    resultObject.validActions = resultObject.validActions.map(item => { 
      item.statusTypeId = environment.type_values.statusValidatedAction;
      return item;
    })
    return resultObject;
  }
  setCausesDetailCno(allCausesCno, data, domain){
    const dataFiltered:Array<TypeValueModel> = [];
    if(domain === environment.type_values.causeDetailCno && !isNullOrUndefined(allCausesCno)){
      return this.utils.filterArrayFromArrayAttributes(allCausesCno, data, 'id');
    }
    return dataFiltered;
  }
  showFieldAdditional(actionList, fields, positionActionList, valueToFind){
    const exist = actionList[positionActionList] != undefined ? actionList[positionActionList].findIndex(item => item[1].toLowerCase() === valueToFind.toLowerCase()) : 0;
    if(exist !== -1){
      return actionList;
    }
    const field = fields[positionActionList].find(item => item[1].toLowerCase() === valueToFind.toLowerCase())
    if(!isNullOrUndefined(field)){
      actionList[3].push(field);
    }
    return actionList;
  }
  hideFieldAdditional(actionList, positionActionList, valueToFind) {
    if(actionList[positionActionList] != undefined && actionList[positionActionList] != null && actionList[positionActionList] != undefined){
      const positionField = actionList[positionActionList].findIndex(item => item[1].toLowerCase() === valueToFind.toLowerCase());
      if (positionField === -1) { return actionList; }
      actionList[positionActionList].splice(positionField, 1);
    }
    return actionList;
  }
  setListInActionList(index, listCauseDetailCno, copyActionList, value){
    if (index !== -1) {
      copyActionList[3][index][0][0] = listCauseDetailCno;
      if(value != null){
        copyActionList[3][index][0][1] = value;
      }
    }
    return copyActionList;
  }
  validateShowFieldCauseDetailCno(action){
    const scheme = action.qualityScheme ? action.qualityScheme : action.system;
    return ((scheme === 'Str' || scheme === 'Stn')
    && (action.actionTypeId.toLowerCase() === environment.type_values.indisponible.id.toLowerCase() || action.actionTypeId === environment.cambioDisponibilidad.toLowerCase())
    && action.causeOperationalId && (action.causeOperationalId.toLowerCase() === environment.event.toLowerCase() || action.causeOperationalId.toLowerCase() === environment.maneuver.toLowerCase()));
  }
  setValueInList(ValueList, fields): string{
    if (!isNullOrUndefined(fields) && !isNullOrUndefined(ValueList)) {
      if (fields.length > 0) {
        const field = fields.filter(itemField => itemField.description.toLowerCase() === ValueList.toLowerCase());
        if (!isNullOrUndefined(field) && field.length > 0) {
          return field[0].id;
        }
        else { return null; }
      }
      else { return null; }
    }
  }
}