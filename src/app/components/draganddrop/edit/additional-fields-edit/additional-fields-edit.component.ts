import { Component, OnInit, Input, Output, EventEmitter, SimpleChanges, SimpleChange, ViewChildren, QueryList, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router'
import { ActionsModel } from '../../../../model/Actions.model'
import { environment } from "src/environments/environment";
import additionalFieldsUtils from '../../../../utils/template/additionalFieldsUtils';
import Utils from '../../../../utils/utils';

//Services
import { ElementsService } from '../../../../api/services/sio/elements.service';
import convertString from '../../../../utils/utilities';
import { ComboboxComponent } from 'src/app/components/combobox/combobox.component';
import { NumericTextBox } from '@syncfusion/ej2-inputs';
import Utilities from 'src/app/utils/utilities';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { Guid } from 'guid-typescript';
import { ActionsServiceEvent } from 'src/app/events/actions.service.Event';
import { Subscription } from 'rxjs';
import { ActionService } from '@services/sio/action.service';
import * as moment from 'moment';
import { isNullOrUndefined } from '@syncfusion/ej2-base';
import { DailyGenerationService } from '@services/sio/daily-generation.service';
import { LocalStorageService } from '@services/local-storage.service';
import { GeneralComponentsService } from '@services/general-components.service';
import { TypeValuesControllerService } from 'src/app/db/controller/typevalues.controller.service';

declare var require: any
var $ = require('jquery');
@Component({
  selector: 'additional-fields-edit',
  templateUrl: './additional-fields-edit.component.html',
  styleUrls: ['./additional-fields-edit.component.css']
})
export class AdditionalFieldsEditComponent implements OnInit {
  @Input() action: ActionsModel
  @Input() actions: Array<ActionsModel>
  @Input() additionalFieldsArray;
  @Input() consignmentsList;
  @Input() equiposCausantes;
  @Input() typePanel;
  @Input() matrixActionCause;
  @Input() causesActivedByPanel;
  @Input() allElements;
  @Input() allElementsInDb;
  @Input() allAdditionalFields;
  @Input() dataEvent: any;
  @Output() additionalFieldsData = new EventEmitter();
  @Output() disableInstructionTimeByCause = new EventEmitter();
  @Output() changeAvailability = new EventEmitter();
  @Output() openModalAdditionalFieldsConsignment = new EventEmitter();
  @Output() openModalAdditionalFieldsSettled = new EventEmitter();
  @Output() updateCneZone = new EventEmitter();
  @Output() selectedCauseChanged = new EventEmitter();
  @ViewChildren('combobox') private $combobox: QueryList<ComboboxComponent>;
  @ViewChild("numericTextBox") $numericTextBox: NumericTextBox;

  actionList: Array<any[4]> = [];
  private sioAlert: any
  originalActionList: Array<any[4]> = [];
  copyActionList: Array<any[4]> = [];
  convertString
  detailedCausesByElementType: Array<any>
  textFields = [];
  textFieldsBoolean: boolean = false;
  documentoRadicado;
  disableInstructionTime: boolean = false;
  dateFields = [];
  dateFieldsBoolean: boolean = false;
  text = [];
  numberFields: any[];
  numberFieldsBoolean: boolean = false;
  renderAdditionalFields: boolean = false;
  listFields = [];
  textFieldsList = [];
  number = [];
  list = [];
  listFieldBoolean: boolean = false;
  GroupConsignmentList = [];
  consignmentGroup
  enabledInput: boolean = false;
  emptyField: boolean = true;
  panel: string;
  additionalFieldsUtils;
  private utils: any;
  hasErrorNumericField: boolean = false;
  errorClass: string;
  valuesWereSetted = false;
  disableCause = false;
  consignmentListForCombo = [];
  suplementarySchemes = [];
  utilities = new Utilities();
  numberFieldProperties = {
    max: 0,
    min: 0,
    strictMode: false,
    decimals: 0
  }
  subsystemsNoOperative = { elementId: '', subSystems: [] };
  loadSubsystemsSuscription: Subscription;
  equiposCausantesForModal = [];
  availabalityValue = 0;
  actionsHistory = [];
  elementIdSearchAction : string = '';
  isGeneratorElement = false;
  disabledAvailabilityField = false;
  listThermanlState: any;
  listCausesDetailCno: any[];
  listCausesDetailCnoAll: any[];
  loadingScreenService : LoadingScreenService;
  sioAlertService: SioAlertService;

  constructor(
    private elementsService: ElementsService,
    private actionService: ActionService,
    private route: ActivatedRoute,
    private actionsServiceEvent: ActionsServiceEvent,
    private dailyGenerationService: DailyGenerationService,
    private generalComponentsService : GeneralComponentsService,
    private localStorageService : LocalStorageService,
    private typeValuesControllerService: TypeValuesControllerService
    ) {
    this.sioAlertService = this.generalComponentsService.getSioAlertService();
    this.sioAlert = new sioAlertMessage(this.sioAlertService);
    this.utils = new Utils();
    this.additionalFieldsUtils = new additionalFieldsUtils();
    this.convertString = new convertString();
    this.loadingScreenService = this.generalComponentsService.getLoadingScreenService();
  }

  ngOnInit() {
    if(this.action.causeOrigin == environment.type_values.esp) {
      this.loadSuplementarySchemes(this.action.elementId);
    }
    this.valuesWereSetted = false;
    this.actionList = [];
    if (this.action.actionTypeId == environment.noOperativo && this.action.system == environment.systemSTR) {
      this.getSubsystemsByElementOfSTR(this.action.elementId, 'ngOnInit');
    }
    this.loadConsignmentsByTypePanel();
    this.loadAdditionalFieldsByAction();
  }

  loadConsignmentsByTypePanel(){
    if (this.typePanel != "typicalsFlows") {
      this.GroupConsignmentList = [];
      this.panel = this.route.snapshot.paramMap.get("panel");
      this.consignmentListForCombo = !isNullOrUndefined(this.consignmentsList) ? this.consignmentsList.slice() : [];
      if ((this.consignmentListForCombo.length > 0 || !isNullOrUndefined(this.action.consignmentId) && this.action.consignmentId != '') && this.GroupConsignmentList.length == 0) {
        if (!isNullOrUndefined(this.action.consignmentId) && isNullOrUndefined(this.consignmentListForCombo.find(item => item.id == this.action.consignmentId))) {
          this.consignmentListForCombo.push({
            id: this.action.consignmentId,
            consecutive: this.action.consignmentId,
            elementId: this.action.elementId,
            maintenanceOrigin: this.action.causeOrigin
          });
        }
        this.loadConsignmentAsociated(this.consignmentListForCombo);
      }
    }
  }

  loadAdditionalFieldsByAction(){
    this.actionList = this.additionalFieldsArray;
    if (!isNullOrUndefined(this.allElements)) {
      if (this.allElements.length > 0) {
        if (isNullOrUndefined(this.loadSubsystemsSuscription)) {
          this.loadSubsystemsSuscription = this.actionsServiceEvent.onLoadSubSystems.subscribe({
            next: (subsystems: any) => {
              this.subsystemsNoOperative.subSystems = subsystems;
              this.stepsOnLoadSubsystems();
            }
          });
        }
        if ((this.action.actionTypeId == environment.noOperativo && this.action.system == environment.systemSTR && this.subsystemsNoOperative.subSystems.length > 0) ||
          (this.action.actionTypeId == environment.noOperativo && this.action.system != environment.systemSTR) || (this.action.actionTypeId != environment.noOperativo)) {
          this.actionsServiceEvent.loadSubSystems([]);
        }
      }
    }
  }

  stepsOnLoadSubsystems(){
    if (!isNullOrUndefined(this.loadSubsystemsSuscription)) {
      this.loadSubsystemsSuscription.unsubscribe();
    }

    if (this.action.isNew) {
      this.loadAditionalFields(this.action)
    }
    else {
      this.setAdditionalFields(this.action);
      this.valuesWereSetted = true;
    }
  }

  loadAdditionalFieldsWithElements(elements) {
    this.allElements = elements;
    if (!isNullOrUndefined(this.allElements) && this.allElements.length > 0) {
      if (this.action.isNew) { this.loadAditionalFields(this.action) }
      else {
        if (!this.valuesWereSetted) {
          this.setAdditionalFields(this.action);
        }
      }
    }
  }

  loadConsignmentAsociated(consignmentsList) {
    consignmentsList.forEach(item => {
      let found = this.GroupConsignmentList.findIndex(consignment => consignment.description == item.consecutive);
      if (found == -1) {
        this.GroupConsignmentList.push({
          id: item.id,
          description: item.consecutive,
          value: item.consecutive,
          element: item.elementId,
          maintenanceOrigin: item.maintenanceOrigin
        })
      }
    });
    this.GroupConsignmentList = JSON.parse(JSON.stringify(this.GroupConsignmentList));
  }

  ngOnChanges(changes: SimpleChanges) {
    let value: SimpleChange = changes.consignmentsList;
    if (!isNullOrUndefined(value) && !isNullOrUndefined(value.currentValue)) {
      this.consignmentsList.forEach(item => {
        let found = this.consignmentListForCombo.find(consignment => consignment.consecutive == item.consecutive)
        if (isNullOrUndefined(found)) {
          this.consignmentListForCombo.push({
            id: item.id,
            consecutive: item.consecutive,
            elementId: item.elementId,
            maintenanceOrigin: item.maintenanceOrigin
          })
        }
      });
      this.loadConsignmentAsociated(this.consignmentListForCombo);
    }

    let valueAllElements: SimpleChange = changes.allElements;
    if (!isNullOrUndefined(valueAllElements)) {
      if (!isNullOrUndefined(changes['allElements'].currentValue) && changes['allElements'].currentValue.length == 0) {
        this.loadAditionalFields(this.action);
      }
    }
  }

  setNumberField(action) {
    let ValueNewAvailability = 0;
    this.number.forEach(itemNumber => {
      this.getAvailabilityByActionType();
      this.numberFieldProperties = this.additionalFieldsUtils.numericTextBoxProperties(itemNumber.label, this.numberFieldProperties);
      itemNumber['numberFieldProperties'] = JSON.parse(JSON.stringify(this.numberFieldProperties));
      itemNumber = JSON.parse(JSON.stringify(itemNumber));
      let value = this.convertString.lowerCaseFirstLetter(itemNumber.fieldName)
      if (itemNumber.fieldName == environment.type_values.cambioDisponibilidad.name) {
        ValueNewAvailability = this.action.newAvailability;
        this.getMaxAvailability();
        this.setValueNumber(ValueNewAvailability, itemNumber.label);
        this.numberFields.push([itemNumber, ValueNewAvailability]);
      }else{
        ValueNewAvailability = action[value];
        this.numberFields.push([itemNumber, ValueNewAvailability]);
        this.setValueNumber(ValueNewAvailability, itemNumber.label);
      }
      setTimeout(() => {
        this.disabledNewAvailability(this.action.disableAvailabilityField);
      }, 1000);
    });
    this.number = JSON.parse(JSON.stringify(this.number));
  }

  getMaxAvailability(){
    let maxAvailability = this.action.actionTypeId == environment.cambioDisponibilidad ? 99 : 100;
    if(this.action.newAvailability > 100){
      maxAvailability = this.action.newAvailability;
    }
    this.numberFieldProperties.max = maxAvailability;
  }

  setValueText(data, label) {
    this.action = this.additionalFieldsUtils.setDataInAction(this.text, this.action, label, data)
  }

  loadAndSetTextFields() {
    let defaultValueText = '';
    this.text.forEach(itemText => {
      if (itemText.description != environment.type_values.cneZone.description) {
        defaultValueText = this.getDefaultValue(itemText.description,null);
        this.textFields.push([itemText, defaultValueText]);
        this.setValueText(defaultValueText, itemText.label);
      } else if (!isNullOrUndefined(this.action.elementId) && this.action.elementId !== '') {
        let elementAction = this.allElementsInDb.find(itemElement => itemElement.id == this.action.elementId);
        defaultValueText = elementAction.cano != '' ? 'Si' : 'No';
        this.textFields.push([itemText, defaultValueText]);
        this.setValueText(defaultValueText, itemText.label);
      }
    });
  }

  setTextField(action) {
    let textValue;
    this.textFields.forEach(item => {      
      let value = this.convertString.lowerCaseFirstLetter(item.fieldName);
      if (item.label != environment.type_values.numeroRadicado.description) {
        if(item.label != environment.type_values.cneZone.description)
          textValue =  action[value];
        else
          textValue = !action[value] ? 'No' : 'Si';

        this.textFieldsList.push([item, textValue]);
      }
    });
  }

  setListField(action) {
    var promises = [];
    return new Promise((resolve) => {
      this.list.filter(item => item.description.toLowerCase() == environment.type_values.consignacionAsociada
                        ||  item.description.toLowerCase() == environment.type_values.consignacion.toLowerCase())
        .forEach(itemList => {
          let fieldNameAction = this.convertString.lowerCaseFirstLetter(itemList.fieldName)
          let ValueList = action[fieldNameAction];
          let val = 'hide';
          this.listFields.push([[this.GroupConsignmentList, ValueList], itemList.label, val]);
        });

      promises = promises.concat(this.iterationListForSetFieldBySubsystem(action));
      this.list.filter(item => item.description.toLowerCase() == environment.type_values.esquemaSuplementario.label.toLowerCase())
        .forEach(itemList => {
          let valueList = this.action['espName'];
          this.listFields.push([[this.suplementarySchemes, valueList], itemList.label]);
        })
      this.showOrHideFieldCauseDetailCno(action, this.copyActionList, this.originalActionList);

      if(this.action.actionTypeId == environment.type_actions_id[0].enServicio)
        promises = promises.concat(this.loadThemralAndConfiguration(true, this.action['configurationId'], false));
      promises = promises.concat(this.iterationListForSetListField(action));
      Promise.all(promises).then(() => {
        if(this.action.actionTypeId == environment.type_actions_id[0].enServicio && this.action.elementTypeId != 'UnidadTermica')
          this.listFields = [...this.listFields.filter((list) => (list[1] != 'Configuración' && list[1] != 'Estado térmico'))];
        this.listFields = this.additionalFieldsUtils.changePositionCauseField(this.listFields);
        resolve(true);
      });
    });
  }

  iterationListForSetFieldBySubsystem(action){
    let promises = [];
    this.list.filter(item => item.description.toLowerCase() == environment.type_values.equipoCausante.description.toLowerCase())
      .forEach(itemList => {
        let fieldNameAction = this.convertString.lowerCaseFirstLetter(itemList.fieldName)
        let ValueList = action[fieldNameAction];
        this.searchAndSetEquiposCausantes(ValueList)
        let elementEquipoCausante = this.action.equiposCausantes?.filter(item => item.id == ValueList)[0];
        let descriptionEquipoCausante = !isNullOrUndefined(elementEquipoCausante) ? elementEquipoCausante.description : '';
        this.equiposCausantes = this.setUnavailableElements(this.action.equiposCausantes);
        this.equiposCausantes = this.localStorageService.getArrayUnavailableElements(this.equiposCausantes, 'unavailableElements', 'idAction');
        this.listFields.push([[this.equiposCausantes, descriptionEquipoCausante], itemList.label]);
        if (!isNullOrUndefined(elementEquipoCausante)) {
          promises.push(
            this.setFieldSubsystem(elementEquipoCausante.id)
              .then((dataSubSistems: Array<any>) => {
                if (dataSubSistems.length > 0) {
                  this.listFields.push(dataSubSistems);
                }
              }));
        }
      });
    return promises;
  }

  iterationListForSetListField(action){
    let promises = [];
    let valueInDB = null;
      this.list.forEach((item) => {
        let fieldNameAction = this.convertString.lowerCaseFirstLetter(item.fieldName)
        let ValueList = action[fieldNameAction];
        if (item.domainTypeId != null) {
          promises.push(new Promise((resolve) => {
            setTimeout(() => {
              try {
                let fields = this.typeValuesControllerService.typeValuesFilter(item.domainType.name);
                fields = fields.filter(itemFields => !itemFields.disabled);
                fields = [...this.additionalFieldsUtils.changeOptionEvent(fields, item.domainType.name)];
                this.listThermanlState = [...fields];
                this.setListsCausesDetail(item.domainType.name, fields);

                fields = this.additionalFieldsUtils.setCausesByPanel(fields, item.domainType.name, this.causesActivedByPanel);
                fields = this.additionalFieldsUtils.setCausesByAction(fields, item.domainType.name, this.matrixActionCause, this.action);
                if (item.description == environment.type_values.detailedCauses) {
                  ValueList = action['causeOrigin'];
                  fields = this.detailedCausesByElementType.filter(itemDetailedCauses => !itemDetailedCauses.disabled);
                  ValueList = this.setValueListWhenCausadetallada(ValueList, fields);
                }
                const resultValue = this.setValueCauseDetailCno(item, fields, action, ValueList);
                fields = resultValue.field;
                ValueList = resultValue.value;
                if (item.description == environment.type_values.detailedThermalState)
                  fields = this.listThermanlState;
                fields = this.additionalFieldsUtils.deleteCNDInstructionFromList(fields, action.actionTypeId);
                valueInDB = fields.filter(field => field.id == ValueList)[0];
                let description = '';
                let idValueDB = null;
                if (valueInDB != undefined) {
                  description = valueInDB.description;
                  idValueDB = valueInDB.id;
                }
                this.listFields.push([[fields, description], item.label]);
                this.setValueList(idValueDB, item.label);
                resolve(true);
              } catch (error) {
                this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
                resolve(false);
              }
            }, 400);
          }));
        }
      });
    return promises;
  }

  setValueListWhenCausadetallada(ValueList, fields): string{
    if (!isNullOrUndefined(fields) && !isNullOrUndefined(ValueList)) {
      if (fields.length > 0) {
        let field = fields.find(itemField => itemField.description.toLowerCase() == ValueList.toLowerCase());
        if (!isNullOrUndefined(field)) {
          return field.id;
        }
        else { return null; }
      }
      else { return null; }
    }
  }

  updateDataConsignment(action) {    
    let ConsignmentList = this.GroupConsignmentList.filter(consignment => consignment.element == action.elementId);
    let position = this.actionList[3].findIndex(item => item[1].toLowerCase() == environment.type_values.associateConsignment.description.toLowerCase());
    if (position != -1) {
      this.actionList[3][position][0][0] = ConsignmentList.length == 0 ? [''] : JSON.parse(JSON.stringify(ConsignmentList))
    }
    this.clearValue(action.position, "Consignacion")
  }

  updateDataDetailedCauses() {
    let position = this.actionList[3].findIndex(item => item[1].toLowerCase() == environment.type_values.detailedCause.label.toLowerCase());
    if (position != -1) {
      this.copyActionList[3][position][0][0] = this.detailedCausesByElementType.length == 0 ? [''] : JSON.parse(JSON.stringify(this.detailedCausesByElementType))
      if (!isNullOrUndefined(this.detailedCausesByElementType)) {
        let existCause = this.detailedCausesByElementType.find(item => item.description == this.action.causeOrigin)
        if (isNullOrUndefined(existCause)) {
          this.action['causeOrigin'] = null
          this.action = this.additionalFieldsUtils.removeEspInAction(this.action);
          this.copyActionList = this.additionalFieldsUtils.hideEsp(this.copyActionList);
        }
      }
      this.actionList = JSON.parse(JSON.stringify(this.copyActionList));
    }

    let positionOriginal = this.originalActionList[3].findIndex(item => item[1].toLowerCase() == environment.type_values.detailedCause.label.toLowerCase());
    if (positionOriginal != -1) {
      this.originalActionList[3][positionOriginal][0][0] = this.detailedCausesByElementType.length == 0 ? [''] : JSON.parse(JSON.stringify(this.detailedCausesByElementType));
    }
  }

  getOriginValueFromConsignment(consecutive) {
    if (isNullOrUndefined(consecutive) || consecutive == '') {
      $(`#Origendemantenimiento${this.action.position}`).val(null);
      this.setValueText(null, "Origen");
      this.clearValue(this.action.position, "Consignacion")
      return
    }
    let origin = this.GroupConsignmentList.find(item => item.id == consecutive).maintenanceOrigin;
    this.setValueText(origin, "Origen")
    $(`#Origendemantenimiento${this.action.position}`).val(origin)
  }

  trackListData(index, item) {
    if (!item) return null
    return item[1];
  }

  trackDateData(index, item) {
    if (!item) return null
    return item.description;
  }

  trackNumberData(index, item) {
    if (!item) return null
    return item[0].label;
  }

  trackTextData(index, item) {
    if (!item) return null
    return !isNullOrUndefined(item[0]) ? item[0].description : null;
  }

  initilizingVariables() {
    this.listFields = []
    this.numberFields = []
    this.list = []
    this.number = []
    this.dateFields = [];
    this.textFields = [];
  }

  setAdditionalFields(action) {
    action.position = action.index;
    this.initilizingVariables();
    let Fields = [];
    this.textFieldsList = []
    this.actionList = [];
    this.actions = this.additionalFieldsUtils.equipoCausante(this.actions, this.allElements)
    this.documentoRadicado = this.allAdditionalFields.filter(field => field.id == environment.type_values.numeroRadicado.id)[0];
    this.textFields = this.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == action.actionTypeId);
    this.filterAdditionalFieldsByAction(this.allAdditionalFields, action);
    this.setNumberField(action);
    this.setTextField(action);
    this.setListField(action)
      .then(() => {
        Fields = [this.dateFields, this.numberFields, this.textFieldsList, this.listFields];
        this.originalActionList = JSON.parse(JSON.stringify(Fields));
        this.actionList = Fields;
        this.copyActionList = JSON.parse(JSON.stringify(this.actionList))
        if (action.actionTypeId == environment.type_values.cambioDisponibilidad.id || action.actionTypeId == environment.type_values.indisponible.id) {
          let causePosition = this.actionList[3].findIndex(field => field[1] == environment.type_values.cause)
          if (causePosition != -1) {
            let value = this.actionList[3][causePosition][0][1]
            if (value.toLowerCase() == environment.type_values.maneuver.toLowerCase()) { action.causeOperationalId = environment.maneuver; }
            else if (value.toLowerCase() == environment.type_values.event.toLowerCase()) { action.causeOperationalId = environment.event }
            else if (value.toLowerCase() == environment.type_values.cndInstructionString.toLowerCase()) { action.causeOperationalId = environment.cndInstruction }
          }

          this.loadAdditionalFieldByCause(action.causeOperationalId, false);
          if (this.action.causeOrigin == environment.type_values.esp) {

            this.copyActionList = this.additionalFieldsUtils.showESP(this.copyActionList, this.originalActionList)
          }
        }
        else {
          this.validateEmptyFields(this.actionList, null);
        }
        if (this.typePanel != "typicalsFlows")
          this.isForceCause(this.action.causeOperationalId);
      })
  }

  loadAditionalFields(action) {
    this.initilizingVariables();
    let Fields = []
    this.action = this.additionalFieldsUtils.removeEspInAction(this.action);
    this.action['causeOrigin'] = null;
    if (this.typePanel != "typicalsFlows") {
      this.loadConsignmentAsociated(this.consignmentListForCombo);
    }
    else
      action = this.additionalFieldsUtils.clearFieldsInActionTypicalFlows(action);
    
    this.actions = this.additionalFieldsUtils.equipoCausante(this.actions, this.allElements)

    this.filterAdditionalFieldsByAction(this.allAdditionalFields, action);
    this.setIsGenerator();
    this.loadAndSetNumberFields();
    this.loadAndSetTextFields();
    this.loadAndSetListFields(action)
      .then(() => {
        //se guardan los campos adicionales en el siguiente orden: 1-Date, 2-number, 3-text, 4-list
        Fields = [this.dateFields, this.numberFields, this.textFields, this.listFields];
        this.originalActionList = JSON.parse(JSON.stringify(Fields));
        this.actionList = Fields;
        this.copyActionList = Fields
        let cause;

        switch (this.panel) {
          case "maneuvers":
            cause = environment.maneuver
            break;

          case "event":
            if(this.action.actionTypeId != environment.type_values.actionsTemporary[0].id && this.action.actionTypeId != environment.type_values.actionsTemporary[8].id)
              cause = environment.event;
            break;

          case "typicalsFlows":
            cause = null;
        }
        this.clearValue(this.action.position, 'Origen acción', cause)
        if (action.actionTypeId == environment.type_values.cambioDisponibilidad.id || this.action.actionTypeId == environment.type_values.indisponible.id) {
          this.loadAdditionalFieldByCause(cause, false);
        }
        setTimeout(() => {
          this.disabledNewAvailability(this.action.disableAvailabilityField);
        }, 1000);
        if (this.typePanel != "typicalsFlows")
          this.isForceCause(this.action.causeOperationalId);
        this.validateEmptyFields(this.actionList, null);
        if (isNullOrUndefined(this.action.elementId)) {
          this.disableCauseOperational(true);
        }
      })
  }

  loadSuplementarySchemes(elementId, setInAdditionalField?) {
    return new Promise((resolve) => {
      this.loadingScreenService.startLoading();
      this.suplementarySchemes = [];
      this.elementsService.getSuplementarySchemes(elementId)
        .then(data => {
          data.forEach(itemEsp => {
            let exist = this.suplementarySchemes.findIndex(itemArray => itemArray.id == itemEsp.id);
  
            if (exist == -1) {
              this.suplementarySchemes.push({
                id: itemEsp.id,
                value: itemEsp.name,
                description: itemEsp.name,
                protectedElementId: itemEsp.protectedElementId
              });
            }
          })
          if (this.copyActionList.length > 0 && this.actionList.length > 0) {
            this.copyActionList = this.additionalFieldsUtils.setEsp(this.copyActionList, this.suplementarySchemes)
            this.actionList = JSON.parse(JSON.stringify(this.copyActionList));
          }
          resolve(true);
          this.loadingScreenService.stopLoading();
        })
        .catch((error) => {
          this.loadingScreenService.stopLoading();
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    });
  }

  loadAndSetListFields(action) {
    return new Promise((resolve) => {
      let defaultValueList = null;
      var promises = [];
      let consignmentList = this.GroupConsignmentList.filter(consignment => consignment.element == action.elementId);

      this.listFilterByTypeValues(consignmentList, action);

      this.list.filter(item => item.domainTypeId != null).forEach(itemList => {
        promises.push(new Promise((resolve) => {
          setTimeout(() => {
            try {
              let fields = this.typeValuesControllerService.typeValuesFilter(itemList.domainType.name);
              //contenido
              fields = [...this.additionalFieldsUtils.changeOptionEvent(fields, itemList.domainType.name)];
              defaultValueList = this.typePanel == "maneuvers" ? this.getReturnDefaultValue() : this.getDefaultValue(itemList.actionType.description, itemList.label);
              this.listThermanlState = [...fields];
              this.setListsCausesDetail(itemList.domainType.name, fields);
              this.setListValuesRf(fields, itemList, action, defaultValueList);
              resolve(true);
            } catch (error) {
              this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
              resolve(false);
            }
          }, 400);
        }));
      });
      if(this.action.actionTypeId == environment.type_actions_id[0].enServicio && this.action.elementTypeId == 'UnidadTermica')
        promises.push(this.loadThemralAndConfiguration(false, null, true));

      Promise.all(promises).then(() => {
        if(this.action.actionTypeId == environment.type_actions_id[0].enServicio && this.action.elementTypeId != 'UnidadTermica')
          this.listFields = [...this.listFields.filter((list) => (list[1] != 'Configuración' && list[1] != 'Estado térmico'))];
        this.listFields = this.additionalFieldsUtils.changePositionCauseField(this.listFields);
        resolve(true);
      });
    })
  }

  loadThemralAndConfiguration(optionThermal, configurationId, callLoad){
    return new Promise((resolve) => {
      this.loadingScreenService.startLoading();
      this.dailyGenerationService.getThermalGeneratingUnitsByElement([this.action.elementId]).subscribe(data => {
        if(!this.utilities.isNullOrUndefined(data.thermalUnit.xmPlant) && !data.thermalUnit.xmPlant.isMinor){
          let listConfig: any = [];
          data.configurationUnit.thermalConfigurations.forEach(config => {
            listConfig.push({description: config.configurationNumber, value: config.configurationNumber});
          });
          if(optionThermal)
            this.listFields = this.additionalFieldsUtils.changeListThermalConfigValue(this.listFields,null,listConfig, configurationId, callLoad);
          else{
            this.defineThermalStateByOcurrencia(data.thermalUnit.xmThermalGeneratingUnitFuels).then(resp =>{
              this.listFields = this.additionalFieldsUtils.changeListThermalConfigValue(this.listFields,resp,listConfig, configurationId, callLoad);
              this.action.thermalStateId = environment.type_values.listThermalState.find(lt => lt.name === resp).id;
            });
          }
          // this.loadingScreenService.stopLoading();
          // resolve(true);
        }else{
          this.listFields = [...this.listFields.filter((list) => (list[1] != 'Configuración' && list[1] != 'Estado térmico'))];
        }
        this.loadingScreenService.stopLoading();
        resolve(true);
      })
    });
  }

 defineThermalStateByOcurrencia(xmThermalGeneratingUnitFuels) {
    return new Promise((resolve) => {
      const dateFrom = moment(this.action.occurrenceTime).subtract(1,'months').format('MM/DD/YYYY 00:00:00');
      const dateTo = moment(this.action.occurrenceTime).format('MM/DD/YYYY HH:mm:ss');
      let filtersActions = {
        "dateFrom": dateFrom,
        "dateTo": dateTo,
        "actionTypeIds": ["b4bbb793-8c24-4e2d-8159-e673580e1d0c"],
        "statusIds": [environment.type_values.statusEjecutadaAction, environment.type_values.statusValidatedAction],
        "sourceAgents": true,
        "sourceCND": true,
        "limitTo": 10000
      }
      this.actionService.filterActions(filtersActions).then(ActionsInService => {
        const resp = [...this.utilities.sortingByLessDate(ActionsInService, 'occurrenceTime')];
        if (ActionsInService.length > 0) {
          const t: any = moment(this.action.occurrenceTime).diff(moment(resp[ActionsInService.length - 1].ocurrrenceTime), 'hours');
          resolve(this.defineThermalState(t, xmThermalGeneratingUnitFuels));
        }else{
          resolve(environment.type_values.listThermalState[1].name);
        }
      },
        errorGetFilterActions => {
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(errorGetFilterActions));
        });
    });
  }

  defineThermalState(t, xmThermalGeneratingUnitFuels){
    let responseState: string = '';
    xmThermalGeneratingUnitFuels.forEach(xtg => {
      if(!this.utilities.isNullOrUndefined(xtg.coldStartTime)){
        if (this.getFormulaString(xtg.coldStartTime, t))
          responseState = environment.type_values.listThermalState[1].name;
      }
      if(!this.utilities.isNullOrUndefined(xtg.hotStartTime)){
        if (this.getFormulaString(xtg.hotStartTime, t))
          responseState = environment.type_values.listThermalState[0].name;
      }
      if(!this.utilities.isNullOrUndefined(xtg.warmStartTime)){
        if (this.getFormulaString(xtg.warmStartTime,t))
          responseState = environment.type_values.listThermalState[2].name;
      }
    });
    return responseState;
  }

  getFormulaString(formula, t){
    const t_formula = formula.replace('t', t);
    const numbers = t_formula.split(/\D/).filter(Boolean);//numbers
    const op = t_formula.split(/\d/).filter(Boolean);//operadores
    if(numbers.length == 3 && op.length == 2){
      const validExpOne = this.optionsOperators(numbers[0],op[0],numbers[1]);
      const validExpTwo = this.optionsOperators(numbers[1],op[1],numbers[2]);
      return (validExpOne && validExpTwo);
    }
    if(numbers.length == 2 && op.length == 1){
      return this.optionsOperators(numbers[0],op[0],numbers[1]);
    }
  }

  optionsOperators(x,o,y){
    let resultFormula: boolean = false;
    const opc = o.replace(/ /g, "");
    switch (opc) {
      case '<':
        resultFormula = parseInt(x) < parseInt(y);
        break;
      case '<=':
        resultFormula = parseInt(x) <= parseInt(y);
        break;
      case '>':
        resultFormula = parseInt(x) > parseInt(y);
        break;
      case '>=':
        resultFormula = parseInt(x) >= parseInt(y);
        break;
    }
    return resultFormula;
  }

  setListValuesRf(fields,itemList,action,defaultValueList){
    let defaultValueField = null;
    fields = [...this.additionalFieldsUtils.changeOptionEvent(fields, itemList.domainType.name)];
    fields = fields.filter(item => !item.disabled);
    fields = this.additionalFieldsUtils.setCausesByPanel(fields, itemList.domainType.name, this.causesActivedByPanel);
    fields = this.additionalFieldsUtils.setCausesByAction(fields, itemList.domainType.name, this.matrixActionCause, this.action)

    if (itemList.description == environment.type_values.detailedCauses)
      fields = this.detailedCausesByElementType;

    if (itemList.description == environment.type_values.detailedThermalState) 
      fields = this.listThermanlState;

    if (itemList.description == environment.type_values.causeDetailCno){
      const dataFilter = action.causeOperationalId === environment.event ? environment.detailCausesCno.event : environment.detailCausesCno.maintenance;
      fields = this.additionalFieldsUtils.setCausesDetailCno(this.listCausesDetailCnoAll, dataFilter, itemList.domainType.name);
    } 
    fields = this.additionalFieldsUtils.deleteCNDInstructionFromList(fields, action.actionTypeId)
    defaultValueField = defaultValueList != null ? fields.filter(field => field.id == defaultValueList)[0] : '';
    this.listFields.push([[fields, (defaultValueField != '' && !isNullOrUndefined(defaultValueField)) ? defaultValueField.description : defaultValueField], itemList.label])
    this.setValueList((defaultValueField != '' && !isNullOrUndefined(defaultValueField)) ? defaultValueField.id : null, itemList.label)
  }

  listFilterByTypeValues(consignmentList, action){
    this.list.filter(item => item.description.toLowerCase() == environment.type_values.consignacionAsociada.toLowerCase()
                              ||  item.description.toLowerCase() == environment.type_values.consignacion.toLowerCase())
        .forEach(itemList => {
          this.listFields.push([[consignmentList, isNullOrUndefined(action.consignmentId) ? '' : action.consignmentId], itemList.label]);
        });

      this.list.filter(item => item.description.toLowerCase() == environment.type_values.equipoCausante.description.toLowerCase())
        .forEach(itemList => {
          this.equiposCausantes = this.setUnavailableElements(this.action.equiposCausantes);
          this.listFields.push([[this.equiposCausantes, ''], itemList.label]);
        })

      this.list.filter(item => item.description.toLowerCase() == environment.type_values.esquemaSuplementario.label.toLowerCase())
        .forEach(itemList => {
          this.listFields.push([[this.suplementarySchemes, ''], itemList.label]);
        })
  }

  loadAndSetNumberFields() {
    let defaultValueNewAvailability = 0;
    this.number.forEach(itemNumber => {
      defaultValueNewAvailability = this.getDefaultValue(itemNumber.description,null);
      if(itemNumber.label == "Disponibilidad [%]" || itemNumber.label == "Disponibilidad [MW]"){
        this.getAvailabilityByActionType();
        defaultValueNewAvailability = this.availabalityValue;
        this.action.disableAvailabilityField = this.disabledAvailabilityField;
      }

      if(itemNumber.label == "DNA [MWh]"){
        defaultValueNewAvailability = 0;
      }
      this.numberFieldProperties = JSON.parse(JSON.stringify(this.additionalFieldsUtils.numericTextBoxProperties(itemNumber.label, JSON.parse(JSON.stringify(this.numberFieldProperties)))));
      itemNumber['numberFieldProperties'] = JSON.parse(JSON.stringify(this.numberFieldProperties));
      const validatePush = this.validatePushNumberField(itemNumber.label);
      if(validatePush){
        this.numberFields.push([itemNumber, defaultValueNewAvailability]);
        this.setValueNumber(this.action.actionTypeId == environment.finalizaCambioDisponibilidad ? this.availabalityValue : defaultValueNewAvailability, itemNumber.label);
      }
      setTimeout(() => {
        this.disabledNewAvailability(this.action.disableAvailabilityField)
      }, 1000);
    
    });
  }

  validatePushNumberField(label: string){
    let validate = true;
    if(this.action.system == "Generación" && label == "DNA [MWh]"){
      validate = false;
    }
    return validate;
  }

  filterAdditionalFieldsByAction(data, action) {
    this.dateFields = data.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == action.actionTypeId);
    this.number = data.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == action.actionTypeId);
    this.text = data.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == action.actionTypeId);
    this.list = data.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == action.actionTypeId);
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  updateEquipoCausante(listElementCausing) {
    if (!isNullOrUndefined(this.actionList[3])) {
      if (this.actionList[3].length > 0) {
        let index = this.actionList[3].findIndex(list => list[1] == environment.type_values.equipoCausante.label)
        if (index != -1) {
          this.getSubsystemsByElementOfSTR(this.action.elementId, 'update')
            .then(() => {
              let listElementCausingFilter = listElementCausing.length != 0 ? this.setUnavailableElements(listElementCausing) : [''];
              this.setListElementCausingFilter(listElementCausingFilter);
              this.actionList[3][index][0][0] = this.getListElementCausing(listElementCausingFilter);
              this.setActionList(index);
            });
        }
      }
    }
  }

  setActionList(index){
    let unavailableActionId = this.actionList[3][index][0][0].find(itemList => itemList.idAction == this.action.unavailableActionId);
    this.action.unavailableActionId = isNullOrUndefined(unavailableActionId) ? null : unavailableActionId.idAction;
    this.action.elementCausingId = isNullOrUndefined(this.action.unavailableActionId) ? null : this.action.elementCausingId;
    let indexField = this.actionList[3].findIndex(itemField => itemField[1] == environment.subSystemField);
    if (indexField != -1) {
      if (isNullOrUndefined(this.actionList[3][index][0][0].find(itemElement => itemElement.value == this.actionList[3][index][0][1]))) {
        this.actionList[3].splice(indexField, 1);
        this.action.subSystemUnavailableAction = undefined;
      }
    }
  }

  setListElementCausingFilter(listElementCausingFilter){
    this.equiposCausantesForModal.forEach(elementField => {
      if (isNullOrUndefined(listElementCausingFilter.find(itemListElement => itemListElement.id == elementField.id))) {
        let itemEmpty = listElementCausingFilter.findIndex(itemListEmpty => itemListEmpty == '');
        if(itemEmpty != -1)
         listElementCausingFilter[itemEmpty] = elementField;
        else
         listElementCausingFilter.push(elementField);
      }
    });
  }

  getListElementCausing(listElementCausingFilter) {
    if (listElementCausingFilter.length > 0) {
      return listElementCausingFilter[0] == '' ? [] : listElementCausingFilter;
    }
    return [];
  }

  async clearValue(position, id, value?) {
    if (value != null) {
      await this.sleep(1000);
    }

    let element = document.getElementById(`${id}${position}`)
    let comboboxDOM = isNullOrUndefined(element) ? null : element.textContent;
    if (this.$combobox != undefined) {
      this.setComboBox(comboboxDOM, value);
    }
  }

  setComboBox(comboboxDOM, value){
    this.$combobox.forEach(combobox => {
      if (!isNullOrUndefined(combobox.data)) {
        let found = combobox.data.findIndex(item => item.description == comboboxDOM);
        if (combobox.combobox.element.textContent == comboboxDOM && found != -1) {
          if (!isNullOrUndefined(value)) {
            let valueToSet = combobox.data.find(item => item.id == value)
            combobox.combobox.text = valueToSet.description
          }
          else {
            combobox.clean();
          }
        }
      }
    });
  }

  //se guardan los valores de los campos adicionales en cada acción para ser persistida en base de datos (valueChangeNumber(), valueChangeDate(), valueChangeText(), valueChangeList())
  /* istanbul ignore next */
  valueChangeNumber(event, item) {
    event.value = this.setValueByTypeActions(event.value);
    let value = event.value;
    if (!this.additionalFieldsUtils.allowNullValue(item.label)) {
      if (event.value == null || event.value == "") {
        /* istanbul ignore next */
        this.$numericTextBox.value = 0;
        /* istanbul ignore next */
        (<HTMLInputElement>document.getElementById(`${item.label.replace('[%]', '').replace(' ', '')}${this.action.position}`)).value = "0";
        /* istanbul ignore next */
        value = 0
      }
    }
    this.setValueNumber(value,item.label);
    this.setValueAvailability(value);
    this.$numericTextBox.element.value = value.toString();
    this.action[this.convertString.lowerCaseFirstLetter(item.fieldName)] = value;
    if (environment.nuevaDisponibilidad.description.toLowerCase() == item.description.toLowerCase()) {
      this.changeAvailability.emit();
    }
    this.validateEmptyFields(null, event);
  }

  setValueByTypeActions(value) {
    if(this.action.actionTypeId == environment.type_values.cambioDisponibilidad.id){
      if(value > 99)
        value = 99;
      if(value < 1)
        value = 1;
    } 
    return value;
  }

  setValueNumber(data, label) {
    this.action = this.additionalFieldsUtils.setDataInAction(this.number, this.action, label, data)
  }

  setValueList(data, label) {
    this.action = this.additionalFieldsUtils.setDataInAction(this.list, this.action, label, data)
  }

  valueChangeDate(event, label) {
    this.dateFields.forEach(item => {
      if (item.description == label)
        this.action[item.fieldName] = event.srcElement.value;
    })
    this.validateEmptyFields(null, event);
  }

  valueChangeText(event, item) {
    this.action[this.convertString.lowerCaseFirstLetter(item.fieldName)] = event.srcElement.value;
    this.validateEmptyFields(null, event);
  }

  isForceCause(cause) {
    this.disableInstructionTime = (cause == environment.eventCause);
    this.disableInstructionTimeByCause.emit(this.disableInstructionTime);
  }

  valueChangeList(event, label) {
    if (!event.isInteracted) { return }
    this.action = this.additionalFieldsUtils.removeEspInAction(this.action);
    let cause = isNullOrUndefined(event.itemData) ? null : event.itemData
    if (!isNullOrUndefined(cause) && this.typePanel != "typicalsFlows") { this.isForceCause(cause.id); }
    
    var filterData = this.list.filter(item => item.label == label);

    if (filterData != undefined) 
      this.setListByAction(filterData, event, label, cause);
    
    if (label == environment.thermalState) 
      this.action.thermalStateId = event.itemData.id;
    if (label == environment.type_values.configuration){
      this.action.configurationId = event.itemData.value;
      this.action.configurationDesc = event.itemData.description;
    } 

    if(label == 'Origen acción'){
      this.selectedCauseChanged.emit(event.itemData);
    }

    this.validateEmptyFields(null, event);
  }

  setListByAction(filterData, event, label, cause){
    filterData.forEach(field => {
      switch (label) {
        case environment.type_values.associateConsignment.description:
          let value = !isNullOrUndefined(event.itemData) ? event.itemData.description : null
          this.action[this.convertString.lowerCaseFirstLetter(field.fieldName)] = value;
          this.getOriginValueFromConsignment(value);
          break;

        case environment.type_values.esquemaSuplementario.description:

          this.action['espId'] = isNullOrUndefined(event.itemData) ? null : event.itemData.id;
          this.action['espName'] = isNullOrUndefined(event.itemData) ? null : event.itemData.description;
          this.action['espElementId'] = isNullOrUndefined(event.itemData) ? null : event.itemData.protectedElementId;

          break;

        case environment.type_values.detailedCause.label:
          if (event.itemData == null) { return }
          this.valueChangeListWhenCausaDetallada(event, cause);
          break;

        default:
          this.valueChangeListWhenDefault(event, field, label, cause);
          break;
      }
    });
  }

  setActionListForSubsystem(event, subSystemField){
    if (subSystemField.length > 0) {
      let indexEquiposCausantes = this.actionList[3].findIndex(list => list[1] == environment.type_values.equipoCausante.label)
      this.actionList[3][indexEquiposCausantes][0][1] = event.itemData.description;
      let indexField = this.actionList[3].findIndex(itemField => itemField[1] == environment.subSystemField);
      if(indexField != -1)
        this.actionList[3][indexField] = subSystemField;
      else
        this.actionList[3].push(subSystemField);

      this.actionList[3] = JSON.parse(JSON.stringify(this.actionList[3]));
      this.copyActionList = JSON.parse(JSON.stringify(this.actionList));
      this.compareValuesToReplace(this.originalActionList);
    } else {
      let indexField = this.actionList[3].findIndex(itemField => itemField[1] == environment.subSystemField);
      if (indexField != -1) {
        this.actionList[3].splice(indexField, 1);
      }
    }
  }

  valueChangeListWhenDefault(event, field, label,cause){
    this.action[this.convertString.lowerCaseFirstLetter(field.fieldName)] = isNullOrUndefined(event.itemData) ? null : event.itemData.id;
    if(field.description === environment.type_values.causeDetailCno){
      this.action.causeDetailCno = event.itemData.description;
    }
    if (this.action.actionTypeId == environment.type_values.cambioDisponibilidad.id || this.action.actionTypeId == environment.type_values.indisponible.id) {
      if (label.toLowerCase() == environment.type_values.cause.toLowerCase()) {
        this.copyActionList = JSON.parse(JSON.stringify(this.actionList));
      const dataFilter = this.action.causeOperationalId === environment.event ? environment.detailCausesCno.event : environment.detailCausesCno.maintenance;
      this.listCausesDetailCno = this.additionalFieldsUtils.setCausesDetailCno(this.listCausesDetailCnoAll, dataFilter, environment.type_values.causeDetailCno);
      const index = this.copyActionList[3].findIndex(list => list[1] === environment.type_values.detailedCauseCno.label);
      this.copyActionList = this.additionalFieldsUtils.setListInActionList(index, this.listCausesDetailCno, this.copyActionList);  
      this.compareValuesToReplace(this.originalActionList)
        this.loadAdditionalFieldByCause(cause.id, true);
      }
    }

    if (this.action.actionTypeId == environment.noOperativo) {
      this.action.unavailableActionId = label.toLowerCase() == environment.type_values.equipoCausante.label.toLowerCase() ? event.itemData.idAction : this.action.unavailableActionId;
      if (this.action.system == environment.systemSTR && label.toLowerCase() == environment.type_values.equipoCausante.label.toLowerCase()) {
        this.loadingScreenService.startLoading();
        this.setFieldSubsystem(event.itemData.id)
          .then((subSystemField: Array<any>) => {
            this.loadingScreenService.stopLoading();
            this.setActionListForSubsystem(event, subSystemField);
          });
      }
    }
  }

  valueChangeListWhenCausaDetallada(event, cause){
    this.action.causeOrigin = cause.description
    this.setValueText(cause.description, "Origen")
    if (((event.itemData.value == environment.type_values.riesgoVidaHumana.description) || (event.itemData.value == environment.type_values.catastrofeNatural.description) || (event.itemData.value == environment.type_values.ActoTerrorismo.description)) && this.action.actionTypeId != environment.type_values.indisponible.id) {
      this.copyActionList = this.additionalFieldsUtils.showDocumentFiled(this.copyActionList, this.originalActionList);
    }else if(((event.itemData.value == environment.type_values.catastrofeNatural.description) || (event.itemData.value == environment.type_values.ActoTerrorismo.description)) && this.action.actionTypeId == environment.type_values.indisponible.id){
      this.copyActionList = this.additionalFieldsUtils.showDocumentFiled(this.copyActionList, this.originalActionList);
    }else {
      this.copyActionList = this.additionalFieldsUtils.hideDocumentFiled(this.copyActionList);
    }
    if (cause.description == environment.type_values.esp) {
      this.loadSuplementarySchemes(this.action.elementId)
        .then(() => {
          this.copyActionList = this.additionalFieldsUtils.showESP(this.copyActionList, this.originalActionList);
          this.copyActionList = this.additionalFieldsUtils.setEsp(this.copyActionList, this.suplementarySchemes);
          this.actionList = JSON.parse(JSON.stringify(this.copyActionList));
        });
    }
    else {
      this.copyActionList = this.additionalFieldsUtils.hideEsp(this.copyActionList)
    }
    this.actionList = JSON.parse(JSON.stringify(this.copyActionList));
  }

  compareValuesToReplace(additionalFields) {
    if (!isNullOrUndefined(additionalFields) && additionalFields.length > 0) {
      let positionFiled;
      additionalFields[1].forEach((item) => {
        positionFiled = this.copyActionList[1].findIndex(field => field[0].description == item[0].description)
        if (positionFiled == -1) {
          this.copyActionList[1].push(item);
        }
      });

      additionalFields[3].forEach((item) => {
        positionFiled = this.copyActionList[3].findIndex(field => field[1] == item[1])
        if (positionFiled == -1) {
          this.copyActionList[3].push(item);
        }
      });
      this.copyActionList[3] = this.additionalFieldsUtils.changePositionCauseField(this.copyActionList[3])

      additionalFields[2].forEach(item => {
        positionFiled = this.copyActionList[2].findIndex(field => field[0].description == item[0].description)
        if (positionFiled == -1) {
          item[1] = null;
          this.copyActionList[2].push(item);
        }
      });
    }
  }

  getDefaultValue(description,itemList) {
    let res = null;
    res = environment.type_values.aditional_Fields_DefaultValue.filter(item => item.description == description)[0];
    if (this.utilities.isNullOrUndefined(res)) { return null; }
    switch (itemList) {
      case "Origen acción":
        return this.getReturnDefaultValue();
      case "Causa":
        if(this.action.actionTypeId == environment.type_values.cambioDisponibilidad.id || this.action.actionTypeId == environment.type_values.indisponible.id){
          this.action['causeOrigin'] = "Causa forzado";
          return res.defaultValue;
        }
        return null;
      default:
        if (!this.utilities.isNullOrUndefined(res.defaultValue)) { return res.defaultValue; }
        return this.getReturnDefaultValue();
    }
  }

  getReturnDefaultValue() {
    if (this.typePanel == "event") {
      if(this.action.actionTypeId == environment.type_values.actionsTemporary[0].id || this.action.actionTypeId == environment.type_values.actionsTemporary[8].id){
        return this.dataEvent.eventTypeId == '4d66f919-f674-40c8-acc7-3073330f8179' ? environment.cndInstruction : environment.eventCause;
      }else
        return (this.action.actionType.typeId == environment.ms) ? environment.cndInstruction : environment.type_values.default_Value_Panel.defaultValueEvent;
    }
    return this.typePanel == "maneuvers" ? environment.type_values.default_Value_Panel.defaultValueManeuver : environment.type_values.default_Value_Panel.defaultValueTypical;
  }

  loadAdditionalFieldByCause(cause, clearAction) {
    if (clearAction) {
      this.action = this.typePanel != "typicalsFlows" ? this.additionalFieldsUtils.clearFieldsInAction(this.action, false) : this.additionalFieldsUtils.clearFieldsInActionTypicalFlows(this.action, false);
      this.clearValue(this.action.position, "Causadetallada")
    }

    let disabledOriginInput;
    this.listFields = []
    this.numberFields = []
    this.dateFields = [];
    this.textFields = [];

    if (cause == environment.maneuver) {
      this.copyActionList = this.additionalFieldsUtils.hideDetailedCause(this.copyActionList);
      this.copyActionList = this.additionalFieldsUtils.hideDocumentFiled(this.copyActionList);
      this.copyActionList = this.additionalFieldsUtils.hideEsp(this.copyActionList);
      this.listCausesDetailCno = this.additionalFieldsUtils.setCausesDetailCno(this.listCausesDetailCnoAll, environment.detailCausesCno.maintenance, environment.type_values.causeDetailCno);
      const index = this.copyActionList[3].findIndex(list => list[1] === environment.type_values.detailedCauseCno.label);
      this.copyActionList = this.additionalFieldsUtils.setListInActionList(index, this.listCausesDetailCno, this.copyActionList); 
      if (this.action.actionTypeId == environment.type_values.cambioDisponibilidad.id || this.action.actionTypeId == environment.type_values.indisponible.id) {
        disabledOriginInput = true;
      }
    }
    else if (cause == environment.event) {
      this.copyActionList = this.additionalFieldsUtils.hideAssociateConsignment(this.copyActionList);
      this.copyActionList = this.additionalFieldsUtils.hideOriginField(this.copyActionList);
      this.copyActionList = this.additionalFieldsUtils.hideEsp(this.copyActionList);
      this.listCausesDetailCno = this.additionalFieldsUtils.setCausesDetailCno(this.listCausesDetailCnoAll, environment.detailCausesCno.event, environment.type_values.causeDetailCno);
      const index1 = this.copyActionList[3].findIndex(list => list[1] === environment.type_values.detailedCauseCno.label);
      this.copyActionList = this.additionalFieldsUtils.setListInActionList(index1, this.listCausesDetailCno, this.copyActionList); 
      if (this.action.actionTypeId == environment.type_values.cambioDisponibilidad.id) {
        disabledOriginInput = true;
        this.setCopyActionList();
      }
      if (this.action.actionTypeId == environment.type_values.indisponible.id) {
        this.setCopyActionList();
      }
    }
    else {
      this.copyActionList = this.additionalFieldsUtils.hideAssociateConsignment(this.copyActionList);
      this.copyActionList = this.additionalFieldsUtils.hideOriginField(this.copyActionList);
      this.copyActionList = this.additionalFieldsUtils.hideDetailedCause(this.copyActionList);
      this.copyActionList = this.additionalFieldsUtils.hideDocumentFiled(this.copyActionList);
      this.copyActionList = this.additionalFieldsUtils.hideNewAvailability(this.copyActionList);
      this.copyActionList = this.additionalFieldsUtils.hideEsp(this.copyActionList);
    }
    setTimeout(() => {
      this.validateEmptyFields(this.actionList, null);
      this.disabledOriginField(disabledOriginInput)
    }, 1000);
    this.showOrHideFieldCauseDetailCno(this.action, this.copyActionList, this.originalActionList);
    this.actionList = this.copyActionList;
  }

  setCopyActionList(){
    if ((this.action.causeOrigin == environment.type_values.riesgoVidaHumana.description) || (this.action.causeOrigin == environment.type_values.catastrofeNatural.description) || (this.action.causeOrigin == environment.type_values.ActoTerrorismo.description)) {
      this.copyActionList = this.additionalFieldsUtils.showDocumentFiled(this.copyActionList, this.originalActionList);
    }
    else {
      this.copyActionList = this.additionalFieldsUtils.hideDocumentFiled(this.copyActionList);
    }
  }

  disabledOriginField(status) {
    let inputOrigin = $(`#Origendemantenimiento${this.action.position}`)
    if (status) { inputOrigin.attr('disabled', 'disabled') }
    else { inputOrigin.removeAttr('disabled') }
  }

  disabledNewAvailability(status) {
    let inputNewAvailability = $(`#Disponibilidad${this.action.position} :input`)
    if (status) { inputNewAvailability.attr('disabled', 'disabled') }
    else { inputNewAvailability.removeAttr('disabled') }
  }

  disableCauseOperational(parameter) {
    let comboCause;
    setTimeout(() => {
      comboCause = $(`#Causa${this.action.position}div`)
      if (parameter) {
        comboCause.addClass("disabledAll");
      }
      else {
        comboCause.removeClass('disabledAll');
      }
    }, 1000);
  }

  validateEmptyFields(additionalField, event) {
    let emptyFieldCount;
    if (this.action.isNew && additionalField != null) {
      this.validateEmptyFieldsIfIsNew(additionalField);
    }
    else if (event != null && additionalField == null) {
      emptyFieldCount = 0;//contador de campos faltantes
      //Validacion de los campos tipo lista en campos adicionales dinamicos
      emptyFieldCount = this.validateEmptyFieldForList(emptyFieldCount, event);
      //Validacion de los campos de texto en campos adicionales dinamicos
      emptyFieldCount = this.validateEmptyFieldForText(emptyFieldCount, event);
      //Validacion de los campos tipo numerico en campos adicionales dinamicos
      emptyFieldCount = this.validateEmptyFieldForNumber(emptyFieldCount, event);
      this.emptyField = (emptyFieldCount != 0);
    }
    else {
      emptyFieldCount = 0;//contador de campos faltantes
      //Validacion de los campos tipo lista en campos adicionales dinamicos
      emptyFieldCount = this.validateEmptyFieldForListForDynamicFields(emptyFieldCount);

      //Validacion de los campos de texto en campos adicionales dinamicos
      emptyFieldCount = this.validateEmptyFieldForTextForDynamicFields(emptyFieldCount);
      //Validacion de los campos tipo numerico en campos adicionales dinamicos
      emptyFieldCount = this.validateEmptyFieldForNumberForDynamicFields(emptyFieldCount);
      this.emptyField = (emptyFieldCount != 0)
    }
    this.colorChange(this.emptyField);
  }

  validateEmptyFieldForList(emptyFieldCount, event){
    this.list.forEach(item => {
      if (this.action[this.convertString.lowerCaseFirstLetter(item.fieldName)] != null && this.action[this.convertString.lowerCaseFirstLetter(item.fieldName)] != undefined) {
        if (event.itemData != null && event.itemData != undefined) {
          this.emptyField = (event.itemData == null)
          emptyFieldCount = !this.emptyField ? emptyFieldCount : emptyFieldCount++;
        } else {
          this.emptyField = (this.action[item.fieldName] == null);
          emptyFieldCount = !this.emptyField ? emptyFieldCount : emptyFieldCount++;
        }
      } else { emptyFieldCount++; }
    })
    return emptyFieldCount;
  }
  validateEmptyFieldForListForDynamicFields(emptyFieldCount){
    this.list.forEach(item => {
      if (this.action[this.convertString.lowerCaseFirstLetter(item.fieldName)] != null && this.action[this.convertString.lowerCaseFirstLetter(item.fieldName)] != undefined) {
        this.emptyField = (this.action[this.convertString.lowerCaseFirstLetter(item.fieldName)] == null);
        emptyFieldCount = !this.emptyField ? emptyFieldCount : emptyFieldCount++;
      } else { emptyFieldCount++; }
    })
    return emptyFieldCount;
  }
  validateEmptyFieldForText(emptyFieldCount, event){
    this.textFields.forEach(item => {
      if (this.action[this.convertString.lowerCaseFirstLetter(item.fieldName)] != '' && this.action[this.convertString.lowerCaseFirstLetter(item.fieldName)] != undefined && this.action[this.convertString.lowerCaseFirstLetter(item.fieldName)] != null) {
        if (event.srcElement == undefined || event.srcElement == null) {
          this.emptyField = (this.action[item.fieldName] == '');
        } else {
          this.emptyField = (event.srcElement.value == '');
        }
        emptyFieldCount = this.emptyField ? emptyFieldCount++ : emptyFieldCount;
      } else { emptyFieldCount++; }
    });
    return emptyFieldCount;
  }

  validateEmptyFieldForTextForDynamicFields(emptyFieldCount){
    this.textFieldsList.forEach(item => {
      if (this.action[this.convertString.lowerCaseFirstLetter(item[0].fieldName)] != '' && this.action[this.convertString.lowerCaseFirstLetter(item[0].fieldName)] != undefined && this.action[this.convertString.lowerCaseFirstLetter(item[0].fieldName)] != null) {
        this.emptyField = (this.action[this.convertString.lowerCaseFirstLetter(item[0].fieldName)] == '');
        emptyFieldCount = this.emptyField ? emptyFieldCount++ : emptyFieldCount;
      } else {
        emptyFieldCount++;
      }
    });
    return emptyFieldCount;
  }

  validateEmptyFieldForNumber(emptyFieldCount, event){
    this.numberFields.forEach(item => {
      if (this.action[this.convertString.lowerCaseFirstLetter(item[0].fieldName)] != undefined && this.action[this.convertString.lowerCaseFirstLetter(item[0].fieldName)] != null) {
        if (event.srcElement == undefined || event.srcElement == null) {
          this.emptyField = this.action[this.convertString.lowerCaseFirstLetter(item[0].fieldName)] < 0;
        } else {
          this.emptyField = (event.srcElement.value.replace('%', '') == '');
        }
        if (this.emptyField) {
          emptyFieldCount++;
        }
      } else { emptyFieldCount++; }
    })
    return emptyFieldCount;
  }

  validateEmptyFieldForNumberForDynamicFields(emptyFieldCount){
    this.numberFields.forEach(item => {
      if (this.action[this.convertString.lowerCaseFirstLetter(item[0].fieldName)] != undefined && this.action[this.convertString.lowerCaseFirstLetter(item[0].fieldName)] != null) {
        this.emptyField = (this.action[this.convertString.lowerCaseFirstLetter(item[0].fieldName)].toString().length == 0);
        if (this.emptyField) {
          emptyFieldCount++;
        }
      } else { emptyFieldCount++; }
    })
    return emptyFieldCount;
  }

  validateEmptyFieldsIfIsNew(additionalField){
    additionalField.forEach((field, index) => {
      switch (index) {
        case 0:
          this.emptyField = field.some(arr => arr[1] == null)
          break;
        case 1:
          this.emptyField = field.some(arr => arr[1] == null)
          break;
        case 2:
          this.emptyField = field.some(arr => arr[1] == null)
          break;
        case 3:
          this.emptyField = field.some(arr => (arr[2] == null || arr[2] == ''))
          break;
        default:
          this.emptyField = false;
          break;
      }
    });
  }

  colorChange(emptyField) {
    if (emptyField) {
      $(`#errorCircle${this.action.index}`).addClass('adicionalFields');
      $(`#errorCircle${this.action.index}`).removeClass('default-color-circle');
    }
    else {
      $(`#errorCircle${this.action.index}`).addClass('default-color-circle');
      $(`#errorCircle${this.action.index}`).removeClass('adicionalFields');
    }
  }

  openModalsAdditionalFields(modalOpen, action) {
    this.openModalAdditionalFieldsConsignment.emit({ 'modal': modalOpen, 'action': action, 'panel': this.panel });
  }

  setNewConsignment(consignment) {
    let position = this.actionList[3].findIndex(item => item[1].toLowerCase() == environment.type_values.associateConsignment.description.toLowerCase());
    if (position != -1) {
      if (isNullOrUndefined(this.GroupConsignmentList.find(item => item.id == consignment.id))) {
        this.GroupConsignmentList.push({
          id: consignment.id,
          description: consignment.id,
          value: consignment.id,
          element: consignment.elementId,
          maintenanceOrigin: consignment.maintenanceOrigin
        });
        this.actionList[3][position][0][0] = JSON.parse(JSON.stringify(this.GroupConsignmentList));
      }
    }
  }

  setNewSettledNumber(settledNumber) {
    this.setValueText(settledNumber.number, "Radicado");
    $(`#Radicadodedocumento${this.action.position}`).val(settledNumber.number);
  }

  setElementUnavailable(actionUnavailable) {
    //insertar elemento de la accion.
    let element = {
      id: actionUnavailable.elementId,
      description: actionUnavailable.elementName,
      value: actionUnavailable.elementName,
      idAction: actionUnavailable.id,
      loadByModal: true
    }
    let index = this.actionList[3].findIndex(list => list[1] == environment.type_values.equipoCausante.label)
    if (index != -1) {
      let equiposCausante = this.actionList[3][index][0][0];
      if (isNullOrUndefined(equiposCausante.find(item => item.id == element.id))) { equiposCausante.push(element); }
      equiposCausante = this.setUnavailableElements(equiposCausante);
      const temporyDate = moment(new Date(), 'YYYY/MM/DD HH:mm:ss').add(12, 'hours').format('YYYY/MM/DD HH:mm:ss');
      this.localStorageService.create('unavailableElements', {unavailableElements : equiposCausante, tempory : temporyDate});
      this.equiposCausantesForModal = equiposCausante.filter(itemElementCausing => itemElementCausing.loadByModal);
      this.actionList[3][index][0][0] = JSON.parse(JSON.stringify(equiposCausante));
    }
    const index1 = this.copyActionList[3].findIndex(list => list[1] === environment.type_values.detailedCauseCno.label);
    this.copyActionList = this.additionalFieldsUtils.setListInActionList(index1, this.listCausesDetailCno, this.copyActionList);
  }

  getSubsystemsByElementId(elementId) {
    return new Promise((resolve) => {
      this.elementsService.getSubsystems(elementId)
        .then((data) => {
          let subsystems = data.filter(subSystem => subSystem.subsystemType == 'Subsistema');
          resolve(subsystems);
        })
        .catch((error) => {
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    });
  }

  getSubsystemsByElementOfSTR(elementId, callMethod?) {
    return new Promise((resolve) => {
      if (this.subsystemsNoOperative.elementId != elementId) {
        if (callMethod == 'update') { this.loadingScreenService.startLoading(); }
        this.subsystemsNoOperative.elementId = elementId
        this.getSubsystemsByElementId(elementId)
          .then((subsystems: Array<any>) => {
            this.subsystemsNoOperative.subSystems = subsystems;
            if (callMethod == 'update') {
              this.loadingScreenService.stopLoading();
            } else if (callMethod == 'ngOnInit') {
              setTimeout(() => {
                this.actionsServiceEvent.loadSubSystems(subsystems);
              }, 1000);
            }
            resolve(true);
          });
      } else {
        resolve(true);
      }
    });
  }

  searchAndSetEquiposCausantes(idElement) {
    if (!isNullOrUndefined(idElement)) {
      let element = this.allElementsInDb.find(itemElement => itemElement.id == idElement);
      let newEquipoCausante = {
        id: element.id,
        description: element.name,
        value: element.name,
        idAction: this.action.unavailableActionId,
        loadByModal: false
      }
      newEquipoCausante.loadByModal = isNullOrUndefined(this.actions.find(itemAction => itemAction.id == newEquipoCausante.idAction));
      if (newEquipoCausante.loadByModal) { this.equiposCausantesForModal.push(newEquipoCausante) }
      if (!isNullOrUndefined(this.action.equiposCausantes)) {
        if (isNullOrUndefined(this.action.equiposCausantes.find(itemElement => itemElement.id == newEquipoCausante.id))) {
          this.action.equiposCausantes.push(newEquipoCausante);
        }
      } else {
        this.action.equiposCausantes = [newEquipoCausante];
      }
    }
  }

  //filtra elementos indisponibles cuando la accion es no operativo y el elemento de la accion pertenece al sistema STR
  setUnavailableElements(equiposCausantes) {
    if (this.action.actionTypeId == environment.noOperativo && this.action.system == environment.systemSTR && this.subsystemsNoOperative.subSystems.length > 0) {
      this.subsystemsNoOperative.subSystems.forEach(subSystem => {
        subSystem.elements.forEach(elementSubSystem => {
          let elementIndex = equiposCausantes.findIndex(itemElement => itemElement.id == elementSubSystem.id);
          if (elementIndex != -1) {
            equiposCausantes.splice(elementIndex, 1);
          }
        });
      });
    }
    return equiposCausantes;
  }

  setFieldSubsystem(elementId) {
    return new Promise((resolve) => {
      this.getSubsystemsByElementId(elementId)
        .then((dataSubSistems: Array<any>) => {
          let subSistems = dataSubSistems.map(subSystem => {
            return {
              id: Guid.create().toString(), // id provicional mientras se soluciona el problema con el servicio de subsistemas que devuelve id null.
              description: subSystem.name,
              value: subSystem.name,
            }
          });
          let subSystemSelected = '';
          let subSystemField = [];
          if (subSistems.length > 0) {
            if (!isNullOrUndefined(this.action.subSystemUnavailableAction)) {
              let subSystemFind = subSistems.find(itemsubSystemField => itemsubSystemField.value == this.action.subSystemUnavailableAction);
              subSystemSelected = !isNullOrUndefined(subSystemFind) ? subSystemFind.value : subSistems[0].value;
            } else {
              subSystemSelected = subSistems[0].value;
            }
            this.action.subSystemUnavailableAction = subSystemSelected;
            subSystemField = [[subSistems, subSystemSelected], 'Subsistema'];
          } else {
            this.action.subSystemUnavailableAction = undefined;
          }
          resolve(subSystemField);
        });
    });
  }

  updateCneZoneField() {
    if (this.actionList.length > 0) {
      let elementAction = this.allElementsInDb.find(itemElement => itemElement.id == this.action.elementId);
      let defaultValueText = '';
      let textFieldIndex = !isNullOrUndefined(this.actionList[2]) ? this.actionList[2].findIndex(itemField => itemField[0].label == environment.type_values.cneZone.description) : -1;
      defaultValueText = elementAction.cano != '' ? 'Si' : 'No';
      this.setValueText(defaultValueText, environment.type_values.cneZone.description);
      if (textFieldIndex != -1) {
        this.actionList[2][textFieldIndex][1] = defaultValueText;
        this.actionList[2][textFieldIndex][1] = JSON.parse(JSON.stringify(this.actionList[2][textFieldIndex][1]));
      } else {
        let itemText = this.text.find(itemTextField => itemTextField.description == environment.type_values.cneZone.description);
        this.actionList[2].push([itemText, defaultValueText]);
      }
      this.copyActionList = JSON.parse(JSON.stringify(this.actionList));
      this.compareValuesToReplace(this.originalActionList);
    }
  }

  updateCneZoneEvent() {
    this.updateCneZone.emit(this.action);
  }

  getAvailabilityByActionType(){
    this.disabledAvailabilityField = false;
    switch (this.action.actionTypeId) {
      case environment.indisponible:
        this.availabalityValue = 0;
        this.disabledAvailabilityField = true;
        break;
      case environment.type_values.disponible:
        this.availabalityValue = 100;
        this.numberFieldProperties.max = 100;
        this.disabledAvailabilityField = true;
        break;
      case environment.cambioDisponibilidad:
        this.availabalityValue = this.panel == 'maneuvers' ? 1 : 50;
        this.numberFieldProperties.max = 99;
        this.numberFieldProperties.min = 1;
        break;
      case environment.finalizaCambioDisponibilidad:
        this.getAvailableByActionsHistory();
        break;
    }
    this.action.disableAvailabilityField = this.disabledAvailabilityField;
  }

  getAvailableByActionsHistory(){
    return new Promise((resolve)=>{
    const paramsActions = {
      elementIds : [this.action.elementId],
      limitTo : 1000,
      sourceCND : true
    }
      this.actionService.filterActions(paramsActions).then((data) => {
        this.actionsHistory = data;
        this.searchAvailability();
        this.loadingScreenService.stopLoading();
        resolve(true);
      })
      .catch((err) => {
        this.loadingScreenService.stopLoading();
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(err));
      });
    })
    
  }

  searchAvailability(){
    let timeSearch = this.action.occurrenceTime ? this.action.occurrenceTime : this.action.scheduledStartDate; 
    let actionsByElement = this.actionsHistory.filter(x=> moment(x.scheduledStartDate).isSameOrBefore(moment(timeSearch)) &&  x.elementId == this.action.elementId && x.actionTypeId == environment.cambioDisponibilidad);
    actionsByElement.sort((a, b) => (a.scheduledStartDate > b.scheduledStartDate ? -1 : 1));
    if(actionsByElement.length > 0){
      this.availabalityValue = actionsByElement[0].newAvailability;
      this.numberFieldProperties.max = this.availabalityValue;
      this.disabledAvailabilityField = true;
    }else{
      this.availabalityValue = 100;
    this.numberFieldProperties.max = 100;
    this.numberFieldProperties.min = 0;
    this.setIsGenerator();
      this.disabledAvailabilityField = this.isGeneratorElement ? false : true; 
    }
    this.action.disableAvailabilityField = this.disabledAvailabilityField;
    this.setValueAvailability();
    setTimeout(() => {
      this.disabledNewAvailability(this.action.disableAvailabilityField)
    }, 1000);
  }

  setValueAvailability(value : any = null){
    if(this.actionList && this.actionList.length > 0){
      const index = this.actionList[1].findIndex(x=>x[0].fieldName == "NewAvailability");
      if(index != -1){
        this.actionList[1][index][1] = value == null ? this.availabalityValue : value;
        this.actionList = [...this.actionList];
        this.copyActionList = [...this.actionList];
        if(this.numberFields.length > 0)
          this.numberFields[index][1] = this.actionList[1][index][1];
        this.setValueNumber(this.actionList[1][index][1], this.actionList[1][index][0].label);
      }
    }
  }

  setLabelAvailability(){
    if(this.actionList && this.actionList.length > 0){
      console.log("Lista",JSON.stringify(this.actionList))
      const index = this.actionList[1].findIndex(x=>x[0].label.includes("Disponibilidad ["));
      if(index != -1){
        this.actionList[1][index][0]["label"] = this.isGeneratorElement ? "Disponibilidad [MW]" : "Disponibilidad [%]"
        this.actionList = [...this.actionList];
        this.copyActionList = [...this.actionList];
      }
    }
    
  }
  setIsGenerator(){
    this.isGeneratorElement = this.utilities.getIsGeneretorElement(this.action.elementTypeId);
  }
  showOrHideFieldCauseDetailCno(action, actionList, fields){
    if (this.additionalFieldsUtils.validateShowFieldCauseDetailCno(action)){
      this.actionList = this.additionalFieldsUtils.showFieldAdditional(actionList, fields, 3, environment.type_values.causeDetailCno);
    }else{
      this.actionList = this.additionalFieldsUtils.hideFieldAdditional(actionList, 3, environment.type_values.causeDetailCno);
    }
  }
  setListsCausesDetail(item, fields){
    if(item === environment.type_values.causeDetailCno){
      this.listCausesDetailCnoAll = [...fields];
      this.listCausesDetailCno = [...fields];
    }
  }
  setValueCauseDetailCno(item, fields, action, ValueList){
    if (item.description == environment.type_values.causeDetailCno){
      ValueList = action['causeDetailCno'];
      const fieldsCausesDetailCno = action.causeOperationalId === environment.event ? environment.detailCausesCno.event : environment.detailCausesCno.maintenance;
      fields = this.additionalFieldsUtils.setCausesDetailCno(this.listCausesDetailCnoAll, fieldsCausesDetailCno, item.domainType.name);
      ValueList = this.additionalFieldsUtils.setValueInList(ValueList, fields);
    }
    return {field: fields, value: ValueList};
  }
}
