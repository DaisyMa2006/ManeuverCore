import { Component, OnInit, Input, EventEmitter, Output, SimpleChanges, SimpleChange, ViewChild, OnDestroy } from '@angular/core';
import { ActionsModel } from '../../model/Actions.model';
import Utils from '../../utils/utils';
import { isNullOrUndefined } from 'util';
import { CheckBox } from '@syncfusion/ej2-buttons';
import { ComboboxComponent } from '../combobox/combobox.component';
import { environment } from '../../../environments/environment';

//services
import { ElementActionTypeService } from 'src/app/api/services/sio/element-action-type';
import { ElementsService } from 'src/app/api/services/sio/elements.service';
import { TypeValuesService } from '../../api/services/sio/type-values.service'
import { ActionService } from '../../api/services/sio/action.service'
import { Guid } from 'guid-typescript';
import { AdditionalFieldsActionsComponent } from '../additional-fields-actions/additional-fields-actions.component';
import { DatetimeComponent } from '../datetime/datetime.component';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import { TypeValueModel } from 'src/app/model/TypeValue';
import { SioAlertModel } from 'src/app/shared/model/sio-alert.model';
import additionalFieldsUtils from 'src/app/utils/template/additionalFieldsUtils';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';

@Component({
  selector: 'create-action-historical',
  templateUrl: './create-action-historical.component.html',
  styleUrls: ['./create-action-historical.component.css']
})
export class CreateActionHistoricalComponent implements OnInit, OnDestroy {

  @Input() actionData: ActionsModel;
  @Input() allAdditionalFields;
  @Input() elementsType;
  @Input() systemsInDb;
  @Input() isCloned;
  @Input() matrixDetailedCausesSystems;
  @Input() matrixActionCause;
  @Input() causesActivedByPanel;
  @Input() detailedCausesActived;
  @Input() detailedCauses;
  @Output() modalError  = new EventEmitter();
  @Output() openModalAdditionalFieldsConsignment  = new EventEmitter();
  @Output() openModalAdditionalFieldsSettled = new EventEmitter();
  @ViewChild('checkbox') checkbox: CheckBox;
  @ViewChild('agentCombo') agentCombobox: ComboboxComponent;
  @ViewChild('substationCombo') substationCombobox: ComboboxComponent;
  @ViewChild('elementTypeCombo') elementTypeCombobox: ComboboxComponent;
  @ViewChild('elementsCombo') elementsCombobox: ComboboxComponent;
  @ViewChild('originCombo') originCombobox: ComboboxComponent;
  @ViewChild('actionCombo') actionCombobox: ComboboxComponent;
  @ViewChild('additionalFields') additionalFieldsComponent: AdditionalFieldsActionsComponent;
  @ViewChild('instructionTime') instructionTime: DatetimeComponent;
  @ViewChild('OcurrenceTime') occurrenceTime: DatetimeComponent;
  @ViewChild('confirmationTime') confirmationTime: DatetimeComponent;
  newAction: ActionsModel;
  errorTime: boolean = false;
  errorMessage: string = null;
  substation: Array<any>;
  elements: Array<any>;
  agents: Array<any>;
  elementType: Array<any>;

  substationFiltered: Array<any>;
  elementsFiltered: Array<any>;
  agentsFiltered: Array<any>;
  elementTypeFiltered: Array<any>;
  suplementarySchemes = [];

  originList: Array<any> = [];
  defaultValueOrigin;
  enableActionCombo: boolean = false;
  actionSelected: boolean = false;
  allTransitions: Array<any> = [];
  actionsList: Array<any> = [];
  unavailableElementByAction: Array<any> = [];
  detailedCausesByElementType: Array<TypeValueModel> = [];
  additionalFieldsUtils;

  private utils;
  constructor(private typeValuesService: TypeValuesService, 
    private elementActionTypeService: ElementActionTypeService,
    private elementsService: ElementsService,
    private loadingScreenService: LoadingScreenService,
    private sioAlertService: SioAlertService,
    private actionService: ActionService) { 
      this.additionalFieldsUtils = new additionalFieldsUtils();
      this.utils = new Utils();  
  }
  ngOnDestroy(): void {
    this.sioAlertService.closeAlert();
  }

  ngOnInit() {
    if(this.actionData == undefined){
      this.actionData = new ActionsModel();
    }
    this.getOriginPanel();
    this. getAllTransitions();
  }

  ngOnChanges(changes: SimpleChanges) {
    let value: SimpleChange = changes.actionData;
    if(!isNullOrUndefined(value)){
      if(!isNullOrUndefined(value.currentValue)){
        this.actionsList = this.getTransitionsByAction(this.actionData.elementTypeId);
      }
    }
  }

  setNewActionFromCloneActionButton(){
    this.setDetailedCausesByElement(this.actionData.elementTypeId);
    this.enableActionCombo = true;
    this.newAction = this.actionData;
    this.setDatesInNewAction();
    this.newAction.statusTypeId = environment.statusAction.ejecutada;
    this.newAction.id = Guid.create().toString();
    this.agentCombobox.defaultValue = this.actionData.elementCompanyName;
    let elementFound = this.searchSubstationByElementId(this.actionData.elementId);
    this.elementTypeCombobox.defaultValue = this.actionData.elementTypeId;
    this.elementsCombobox.defaultValue = this.actionData.elementId;
    this.substationCombobox.defaultValue = elementFound.substations;
    this.checkbox.checked = this.newAction.withPriorAuthorization = this.actionData.withPriorAuthorization;
    this.originCombobox.defaultValue = this.newAction.originPanelId = this.actionData.originPanelId;
    this.actionCombobox.defaultValue = this.newAction.actionTypeId = this.actionData.actionTypeId;
    this.setComboDataAfterLoadClonedAction(this.actionData, elementFound)
    this.setElementsInNewAction(elementFound)
  }

  setComboDataAfterLoadClonedAction(action, element){
    if(this.substation != undefined){
      this.substationCombobox.data = JSON.parse(JSON.stringify(this.substation.filter(item => item.name == element.substations)));
    }
    this.agentCombobox.data = JSON.parse(JSON.stringify(this.agents.filter(item => item.id == action.elementCompanyName)));
    this.elementTypeCombobox.data = JSON.parse(JSON.stringify(this.elementsType.filter(item => item.description == action.elementTypeId)));
    this.elementsCombobox.data = JSON.parse(JSON.stringify(this.elements.filter(item => item.id == this.actionData.elementId)))
  }

  setNewActionFromNewActionButton(){
    this.clearForm();
    this.newAction = new ActionsModel();
    if(isNullOrUndefined(this.actionData))  this.actionData = new ActionsModel();
    this.setDatesInNewAction();
    this.newAction.originPanelId = environment.historicalPanel;
    this.newAction.statusTypeId = environment.statusAction.ejecutada;
    this.newAction.id = Guid.create().toString();
    this.checkbox.checked = this.newAction.withPriorAuthorization;
    this.getUnavailableElements(this.newAction);
  }

  searchSubstationByElementId(elementId){
   let found = this.elements.find(item => item.id == elementId)
   if(!isNullOrUndefined(found)){ return found;}
   return null;
  }

  setDatesInNewAction(){
    let today = new Date();
    if(this.actionData.instructionTime == undefined && 
      this.actionData.occurrenceTime == undefined && 
      this.actionData.confirmationTime == undefined && 
      this.newAction.instructionTime == undefined){

        this.actionData.instructionTime = this.actionData.occurrenceTime = this.actionData.confirmationTime = this.actionData.scheduledStartDate = this.utils.convertDate(today)
    }
      this.newAction.instructionTime = this.utils.convertDate(this.actionData.instructionTime);
      this.newAction.occurrenceTime = this.utils.convertDate(this.actionData.occurrenceTime);
      this.newAction.confirmationTime = this.utils.convertDate(this.actionData.confirmationTime);
      this.newAction.scheduledStartDate = this.utils.convertDate(this.newAction.instructionTime);
  }

  getUnavailableElements(action){
    this.actionService.getUnavailableActionsByAction(action).subscribe((data => {
      this.unavailableElementByAction = this.additionalFieldsUtils.setUnavailableElementByAction(data, this.unavailableElementByAction)
      if(this.additionalFieldsComponent != null){
        this.additionalFieldsComponent.equiposCausantes= this.unavailableElementByAction;
        this.additionalFieldsComponent.equipoCausante(this.unavailableElementByAction);
      }
    }));    
  }

  clearForm(){
    this.enableActionCombo = false;
    this.elementTypeCombobox.clean();
    this.agentCombobox.clean();
    this.substationCombobox.clean();
    this.actionCombobox.clean();
    this.elementsCombobox.clean();
    this.agentsFiltered = this.agents;
    this.agentCombobox.data = JSON.parse(JSON.stringify(this.agents));
    this.elementTypeFiltered = this.elementType;
    this.elementTypeCombobox.data = JSON.parse(JSON.stringify(this.elementType));
    this.substationFiltered = this.substation == null ? [] : this.substation;
    this.substationCombobox.data = JSON.parse(JSON.stringify(this.substationFiltered));
    this.elementsFiltered = this.elements;
    this.elementsCombobox.data = JSON.parse(JSON.stringify(this.elements));
    this.newAction = new ActionsModel();
  if(this.instructionTime != null && this.occurrenceTime != null && this.confirmationTime != null){
    this.instructionTime.ngOnInit();
    this.occurrenceTime.ngOnInit();
    this.confirmationTime.ngOnInit();
  }
  }

  getAllTransitions(){
    this.elementActionTypeService.getElementActionType()
    .then((data) => {
      this.allTransitions = data;
    })
  }

  getOriginPanel(){
    this.typeValuesService.getbytype(environment.type_values.originType)
      .then(data => {
        this.originList = data.filter(item => item.id != environment.actionOriginPanelIdTypicals);
      })
  }

  validateNullDates(msg){
    this.errorTime = true;
    this.errorMessage = msg;
    this.modalError.emit(this.errorMessage)
  }

  valueChangeInstructionTime(event){
    if(event == null){
      let msg = "El tiempo de instrucción no puede ser nulo"
      this.validateNullDates(msg);
    }
    else{
      this.newAction.instructionTime = this.utils.convertDate(event);
      this.newAction.scheduledStartDate = this.utils.convertDate(event);
      this.validateDates();
    }
  }

  valueChangeOcurrenceTime(event){
    if(event == null){
      let msg = "El tiempo de ocurrencia no puede ser nulo.";
      this.validateNullDates(msg)
    }
    else{
      this.newAction.occurrenceTime = this.utils.convertDate(event);
      this.validateDates();
      this.getUnavailableElements(this.newAction);
    }
  }

  valueChangeConfirmationTime(event){
    if(event == null){
      let msg = "El tiempo de confirmación no puede ser nulo."
      this.validateNullDates(msg)
    }
    else{
      this.newAction.confirmationTime = this.utils.convertDate(event);
      this.validateDates();
    }
  }

  validateDates(){
    this.errorTime = true;
    if(this.utils.convertDateToNumber(this.newAction.occurrenceTime) < this.utils.convertDateToNumber(this.newAction.instructionTime)){
      this.errorMessage = "El tiempo de ocurrencia debe ser mayor o igual al tiempo de instrucción.";
    }
    else if(this.utils.convertDateToNumber(this.newAction.confirmationTime) < this.utils.convertDateToNumber(this.newAction.occurrenceTime)){
      this.errorMessage = "El tiempo de confirmación debe ser mayor o igual al tiempo de ocurrencia.";
    }
    else{ 
      this.errorTime = false;
      this.errorMessage = null;
    }
    this.modalError.emit(this.errorMessage)
  }

  

  validateBeforeSave(){
    let value = false;
    this.validateDates();
    if(this.errorMessage != null){return;}
    if((this.newAction.instructionTime == null || this.newAction.instructionTime == 'aN/aN/NaN aN:aN') || (this.newAction.occurrenceTime == null || this.newAction.occurrenceTime == 'aN/aN/NaN aN:aN' ) || (this.newAction.confirmationTime == null || this.newAction.confirmationTime == 'aN/aN/NaN aN:aN')){
      this.errorMessage = 'Los tiempos deben estar completamente diligenciados'
    }
    else if(this.newAction.elementId == null && this.newAction.actionTypeId == null){this.errorMessage = 'Los campos acción y elemento son obligatorios'}
    else if(this.newAction.elementId == null){this.errorMessage = 'El campo elemento es obligatorio'}
    else if(this.newAction.actionTypeId == null){this.errorMessage = 'El campo acción es obligatorio'}
    else{
      value = this.additionalFieldsComponent.validateEmptyFields();
      if(value){this.errorMessage = 'La información de detalle de estar completamente diligenciada.'}
      else{this.errorMessage = null;}
    }
    this.modalError.emit(this.errorMessage)
  }

  priorAuthorization(){
    this.newAction.withPriorAuthorization = !this.newAction.withPriorAuthorization;
    this.ErrorMessageIsNull();
  }

  valueChangeAgent(event){ 
    if(!event.isInteracted){return;}
    this.elementsFiltered = this.setElements();

    if(event.itemData == null){
      this.substationFiltered = this.substation;
      if(this.substationCombobox.combobox.value == null){ this.elementTypeFiltered = this.elementType}
      this.ErrorMessageIsNull();
      return;
    } 

    let substationsTemp = this.setSubstations(this.elementsFiltered);
    this.substationFiltered = this.valueIsNull(substationsTemp);

    let elementTypeTemp = this.setElementTypes(this.elementsFiltered);
    this.elementTypeFiltered = this.valueIsNull(elementTypeTemp);
    this.ErrorMessageIsNull();
    this.validateElementExistInElementCombo();
  }

  valueChangeSubestation(event){
    if(!event.isInteracted){return;}
    this.elementsFiltered = this.setElements();

    if(event.itemData == null){
      if(this.agentCombobox.combobox.value == undefined){
        this.agentsFiltered = this.agents;
        this.elementTypeFiltered = this.elementType;
      }
      this.ErrorMessageIsNull();
      return;
    }

    let agentsTemp = this.setAgents(this.elementsFiltered);
    this.agentsFiltered = this.valueIsNull(agentsTemp);

    let elementTypeTemp = this.setElementTypes(this.elementsFiltered);
    this.elementTypeFiltered = this.valueIsNull(elementTypeTemp);
    this.ErrorMessageIsNull();
  }

  valueChangeElementType(event){
    if(!event.isInteracted){return;}
    if(event.itemData == null){
      if(this.agentCombobox.combobox.value != null){
        let elementsTemp = this.elements.filter(element => element.companyName == this.agentCombobox.combobox.text);
        this.elementsFiltered = this.valueIsNull(elementsTemp);

        let substationsTempElment = this.setSubstations(this.elementsFiltered);
        this.substationFiltered = this.valueIsNull(substationsTempElment);

        this.ErrorMessageIsNull();
      }
      return;
    }
    this.elementsFiltered = this.setElements();

    let agentsTemp = this.setAgents(this.elementsFiltered);
    this.agentsFiltered = this.valueIsNull(agentsTemp);

    let substationsTemp = this.setSubstations(this.elementsFiltered);
    this.substationFiltered = this.valueIsNull(substationsTemp);
    this.ErrorMessageIsNull();
    this.validateElementExistInElementCombo();
  }

  valueIsNull(data){
    return data.length == 0 ? null : data
  }

  setDetailedCausesByElement(elementTypeId){
    this.detailedCausesByElementType = []
    this.detailedCauses.forEach((item,i) => {
      let elementType = this.elementsType.find(itemElement => itemElement.description == elementTypeId);
      if(!isNullOrUndefined(elementType)){
        let index = this.detailedCausesActived.findIndex(itemFind => itemFind.typeOriginId == elementType.id && itemFind.typeTargetId == item.id)
        if(index != -1){
          this.detailedCausesByElementType.push(item);
        }
      }
    });
  }


  loadSuplementarySchemes(elementId, setInAdditionalField?) {
    this.suplementarySchemes = [];
    this.elementsService.getSuplementarySchemes(elementId)
      .then(data => {
        data.forEach(itemEsp => {
          let exist = this.suplementarySchemes.findIndex(itemArray => itemArray.id == itemEsp.id);
          if (exist == -1) {
            this.suplementarySchemes.push({
              id: itemEsp.id,
              value: itemEsp.name,
              description: itemEsp.name
            })
          }
        })
        if(!isNullOrUndefined(this.additionalFieldsComponent)){
          this.additionalFieldsComponent.suplementarySchemes = JSON.parse(JSON.stringify(this.suplementarySchemes));
          let exist = this.suplementarySchemes.findIndex(item => item.description)
          if(exist == -1){
            this.newAction = this.additionalFieldsUtils.removeEspInAction(this.newAction);
          }
          if(setInAdditionalField){
            this.additionalFieldsComponent.copyActionList = this.additionalFieldsUtils.setEsp(this.additionalFieldsComponent.copyActionList, this.suplementarySchemes)
            this.additionalFieldsComponent.actionList = JSON.parse(JSON.stringify(this.additionalFieldsComponent.copyActionList));
          }
        }
      })
  }

  setDetailedCausesFromMatrix(elementTypeId,elementId){
    this.detailedCausesByElementType = this.additionalFieldsUtils.setDetailedCausesByElement(elementTypeId,this.detailedCauses,this.elementsType, this.detailedCausesActived);
    this.detailedCausesByElementType = this.additionalFieldsUtils.setDetailedCausesBySystem(elementId, this.detailedCausesByElementType, this.elements, this.systemsInDb, this.matrixDetailedCausesSystems);
   }

  valueChangeElements(event){
    if(!event.isInteracted){return;}
    if(event.itemData == null){
      this.clearForm();
      this.newAction.elementId = null;
      this.newAction.actionTypeId = null;
      this.ErrorMessageIsNull();
      return;
    }
    this.loadSuplementarySchemes( event.itemData.id,true)
    let agentsTemp = this.agents.filter(agent => agent.id == event.itemData.companyName)
    this.agentsFiltered = this.valueIsNull(agentsTemp);
    this.agentCombobox.combobox.value = this.agentsFiltered == null ? null : this.agentsFiltered[0].description;

    let substationsTemp = this.substation.filter(substation => substation.name == event.itemData.substations);
    this.substationFiltered = this.valueIsNull(substationsTemp);
    this.substationCombobox.combobox.value = this.substationFiltered == null ? null : this.substationFiltered[0].name;

    let elementType = this.elementType.filter(element => element.id == event.itemData.typeId);
    this.elementTypeFiltered = this.valueIsNull(elementType);
    this.elementTypeCombobox.combobox.value = this.elementTypeFiltered  == null ? null : this.elementTypeFiltered[0].description;
    this.setElementsInNewAction(event.itemData);
    this.setDetailedCausesFromMatrix(this.newAction.elementType, this.newAction.elementId)
    this.enableActionCombo = true;
    this.actionsList = this.getTransitionsByAction(event.itemData.typeId);
    this.ErrorMessageIsNull();
  }

  setElementsInNewAction(element){
    if(element == null){return;}
    this.newAction.elementTypeId = element.typeId;
    this.newAction.elementType = element.typeId;
    this.newAction.elementName = element.name;
    this.newAction.elementId = element.id;
    this.newAction.elementCompanyName = element.companyName;
    this.newAction.elementCompanyShortName = element.companyShortName;
  }

  valueChangeOrigin(event){
    if(!event.isInteracted){return;}
    this.newAction.originPanelId = event.itemData.id; 
    this.ErrorMessageIsNull();
  }

  setAgents(elementsFiltered){
    let agentsTemp
    let agentsFiltered: Array<any> = [];
    let found;
    elementsFiltered.forEach(element => {
      agentsTemp = this.agents.find(agent => agent.id == element.companyName)
      found = agentsFiltered.findIndex(item => item == agentsTemp);
      if(found == -1){
        agentsFiltered.push(agentsTemp);
      }
    })
    return agentsFiltered.sort();
  }

  setSubstations(elementsFiltered){
    let substationTemp
    let substationsFiltered: Array<any> = [];
    let found;
    if(this.substation == null){return substationsFiltered;}
    elementsFiltered.forEach(element => {
      substationTemp = this.substation.find(function(e){
        let temp = element.substationList.find(item => item.id == e.id);
        if(!isNullOrUndefined(temp)){return temp}
      })
      found = substationsFiltered.findIndex(item => item == substationTemp);
      if(found == -1){
        substationsFiltered.push(substationTemp);
      }
    })
    return substationsFiltered.sort();
  }

  setElementTypes(elementsFiltered){
    let elementTemp
    let elementTypeFiltered: Array<any> = [];
    let found;
    elementsFiltered.forEach(element => {
      elementTemp = this.elementType.find(elementType => elementType.id == element.typeId)
      found = elementTypeFiltered.findIndex(item => item == elementTemp);
      if(found == -1){
        elementTypeFiltered.push(elementTemp);
      }
    })
    return elementTypeFiltered.sort();
  }

  setDefaultValuesCombos(){
    if(isNullOrUndefined(this.agentCombobox.combobox.value) && isNullOrUndefined(this.substationCombobox.combobox.value) && isNullOrUndefined(this.elementTypeCombobox.combobox.value)){
      this.agentsFiltered = this.agents;
      this.substationFiltered = this.substation;
      this.elementTypeFiltered = this.elementType;
    }
  }

  ErrorMessageIsNull(){
    if(this.errorMessage != null){
      this.errorMessage = null;
      this.modalError.emit(this.errorMessage)
    }
  }

  valueChangeAction(event){
    if(!event.isInteracted){return;}
    if(event.itemData != null){
      this.actionSelected = true;
      this.newAction.actionTypeId = event.itemData.id;
      
      this.ErrorMessageIsNull();
    }
    else{
      this.actionSelected = false;
    }
    
    this.additionalFieldsComponent.equiposCausantes= this.unavailableElementByAction;
    this.additionalFieldsComponent.equipoCausante(this.unavailableElementByAction);
    this.additionalFieldsComponent.suplementarySchemes = this.suplementarySchemes;
    this.additionalFieldsComponent.loadAditionalFields(this.newAction);
    this.additionalFieldsComponent.detailedCausesByElementType = this.detailedCausesByElementType;
  }

  setElements(){
    let elements = this.elements;

    if(this.agentCombobox.combobox.value != null){
      elements = elements.filter(element => element.companyName == this.agentCombobox.combobox.text);
    }
    if(this.substationCombobox.combobox.value != null){
      let combo = this.substationCombobox.combobox;
      elements = elements.filter(function(e){
        let found = e.substationList.findIndex(item => item.id == combo.value)
        if(found != -1){return e}
      });
    }
    if(this.elementTypeCombobox.combobox.value != null){
      elements = elements.filter(element => element.typeId == this.elementTypeCombobox.combobox.value);
    }
    return elements;
  }

  validateElementExistInElementCombo(){
    if(this.elementsCombobox.combobox.text == null){return;}
    let found = this.elementsFiltered.findIndex(element => element.name == this.elementsCombobox.combobox.text);
    if(found == -1){
      this.elementsCombobox.combobox.value = null;
      this.enableActionCombo = false;
    }
  }

  setDefaultOriginValue(){
    if(this.originCombobox.combobox.value != undefined){return;}
    let value = this.originList.find(item => item.id == environment.historicalPanel.toLowerCase())
    this.originCombobox.combobox.value = value.value;
  }

  saveAction(){
    return new Promise((resolve, reject) => {
      let actionIsSaved;
        actionIsSaved = true;
      this.actionService.saveActions(this.newAction)
        .then(data =>{
          let message = this.isCloned ? 'El registro se ha clonado de forma exitosa' : 'El registro se ha creado de forma exitosa'
          const alertModel = new SioAlertModel(
            {
              type: "success",
              title: "",
              text: message
            }
          );
          this.sioAlertService.alert(alertModel);
          resolve(actionIsSaved);
        })
        .catch(err =>{
          
          let msg = "La acción no se pudo guardar: (" + err.status + ": " + err.statusText +  ")";
          const alertModel = new SioAlertModel(
            {
              type: "error",
              title: "Secuencia de maniobra",
              text: msg
            }
          );
          //this.errorMessage = "La acción no se pudo guardar: (" + err.status + ": " + err.statusText +  ")";
          this.sioAlertService.alert(alertModel).then(result => {
            if (result.value) {
              actionIsSaved = false;
              resolve(actionIsSaved);
            } else {
              // Opc: Cancelar
            }
          });
          this.loadingScreenService.stopLoading();
          reject();
        })   
    })
  }

  getTransitionsByAction(elementTypeId) {
    let transitions = this.allTransitions.filter(e => e.elementType == elementTypeId)
      .map(e => e.actionType);
    if (transitions.length > 0) {
      return transitions;
    }
    else
      return undefined;
  }
  setNullErrorMessageEvent(){
    this.errorMessage = null;
    this.modalError.emit(this.errorMessage)
  }

  openModalAdditionalFieldsConsignmentEvent(action) {
    action.panel = 'create';
    this.openModalAdditionalFieldsConsignment.emit(action);
  }

  openModalAdditionalFieldsSettledEvent(action) {
    action.panel = 'create';
    this.openModalAdditionalFieldsSettled.emit(action);
  }
}
