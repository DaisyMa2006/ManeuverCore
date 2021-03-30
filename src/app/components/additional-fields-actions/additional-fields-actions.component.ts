import { Component, OnInit, QueryList, ViewChild, Input, ViewChildren, Output, EventEmitter } from '@angular/core';
import { ActionsModel } from 'src/app/model/Actions.model';
import { NumericTextBox } from '@syncfusion/ej2-inputs';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { ActivatedRoute } from '@angular/router';
import additionalFieldsUtils from 'src/app/utils/template/additionalFieldsUtils';
import convertString from 'src/app/utils/utilities';
import { environment } from 'src/environments/environment';
import { isNullOrUndefined } from 'util';
import { DropdownlistComponent } from '../dropdownlist/dropdownlist.component';
import { ElementsService } from 'src/app/api/services/sio/elements.service';
import { ActionsServiceEvent } from 'src/app/events/actions.service.Event';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import Utilities from 'src/app/utils/utilities';
import  sioAlertMessage  from 'src/app/utils/template/sioAlertMessage';

declare var require: any
var $ = require('jquery');

@Component({
  selector: 'additional-fields-actions',
  templateUrl: './additional-fields-actions.component.html',
  styleUrls: ['./additional-fields-actions.component.css']
})
export class AdditionalFieldsActionsComponent implements OnInit {
  @Input() action: ActionsModel
  @Input() detailedCausesActived
  @Input() matrixDetailedCausesSystems
  @Input() isOnlyRead: boolean;
  @Input() systemsInDb
  @Input() matrixActionCause;
  @Input() elementsType;
  @Input() causesActivedByPanel;
  @Input() actions: Array<ActionsModel>
  @Input() allAdditionalFields;
  @Input() consignmentsList;
  @Input() equiposCausantes: Array<any> = [];
  @Input() allElements;
  @Input() detailedCausesByElementType;
  @Output() setNullErrorMessage = new EventEmitter();
  @Output() setDetailedCauses = new EventEmitter();
  @Output() loadEquiposCausantes = new EventEmitter();
  @Output() openModalAdditionalFieldsConsignment = new EventEmitter();
  @Output() openModalAdditionalFieldsSettled = new EventEmitter();
  @ViewChildren('combobox') private combobox: QueryList<DropdownlistComponent>;
  @ViewChild("numericTextBox") $numericTextBox: NumericTextBox;
  utilities = new Utilities();
  actionList: Array<any[4]> = [];
  originalActionList: Array<any[4]> = [];
  private sioAlert: any
  copyActionList: Array<any[4]> = [];
  convertString
  textFields = [];
  textFieldsBoolean: boolean = false;
  disableInstructionTime: boolean = false;
  detailedCause: Array<any> = []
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
  causeComboboxData: Array<any> = [];
  enabledInput: boolean = false;
  emptyField: boolean = true;
  panel: string;
  suplementarySchemes = [];


  consignmentStringName = environment.type_values.associateConsignment.description
  numberFieldProperties = {
    max: 0,
    min: 0,
    strictMode: false,
    decimals: 0
  }
  private additionalFieldsUtils;


  constructor(private typeValuesService: TypeValuesService,
    private elementsService: ElementsService,
    private route: ActivatedRoute,
    private sioAlertService: SioAlertService,
    private actionsServiceEvent: ActionsServiceEvent,) {
      this.sioAlert = new sioAlertMessage(sioAlertService);
    this.additionalFieldsUtils = new additionalFieldsUtils();
    this.convertString = new convertString()
  }

  ngOnInit() {
    this.setDetailedCausesFromMatrix(this.action.elementTypeId, this.action.elementId)
    this.actionList = [];
    this.GroupConsignmentList = [];
    this.panel = this.route.snapshot.paramMap.get("panel")
    if(this.suplementarySchemes.length == 0){
      this.loadSuplementarySchemes(this.action.elementId)
    }
    this.setAdditionalFields(this.action)
    this.actionsServiceEvent.onChangeAditionalFields.subscribe({
      next: (res: any) => {
        this.addConsignmentAdditionalFieldsEvent(res);
      }
    });
  }

  setDetailedCausesFromMatrix(elementTypeId,elementId){
    this.detailedCausesByElementType = this.additionalFieldsUtils.setDetailedCausesByElement(elementTypeId,this.detailedCausesByElementType,this.elementsType, this.detailedCausesActived);
    this.detailedCausesByElementType = this.additionalFieldsUtils.setDetailedCausesBySystem(elementId, this.detailedCausesByElementType, this.allElements, this.systemsInDb, this.matrixDetailedCausesSystems);
   }

  loadSuplementarySchemes(elementId) {
    this.suplementarySchemes = [];
    this.elementsService.getSuplementarySchemes(elementId)
      .then(suplementarySchemes => {
        suplementarySchemes.forEach(item => {
          let found = this.suplementarySchemes.findIndex(itemArray => itemArray.id == item.id);
          if (found == -1) {
            this.suplementarySchemes.push({
              description: item.name,
              value: item.name,
              id: item.id
            })
          };
        })
        if(this.copyActionList[3] != undefined){
          this.copyActionList = this.additionalFieldsUtils.setEsp(this.copyActionList, this.suplementarySchemes)
          this.actionList = JSON.parse(JSON.stringify(this.copyActionList));
        }
      })
      .catch((error) =>{
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  setNumberField(action) {
    let ValueNewAvailability;
    this.number.forEach(itemNumber => {
      this.numberFieldProperties = this.additionalFieldsUtils.numericTextBoxProperties(itemNumber.label, this.numberFieldProperties);
      let value = this.convertString.lowerCaseFirstLetter(itemNumber.fieldName)
      if (itemNumber.fieldName == environment.type_values.cambioDisponibilidad.name) {
        ValueNewAvailability = action[value]
        this.numberFields.push([itemNumber, ValueNewAvailability]);
      }
      if (itemNumber.fieldName == environment.type_values.additionalFieldsValue) {
        this.numberFields.push([itemNumber, action[value]]);
      }
      if (this.action.actionTypeId == environment.type_values.disponible || this.action.actionTypeId == environment.finalizaCambioDisponibilidad) {
        setTimeout(() => {
          this.disabledNewAvailability(true)
        }, 1000);
      }
    });
  }

  setValueText(data, label) {
    this.action = this.additionalFieldsUtils.setDataInAction(this.text, this.action, label, data)
  }

  loadAndSetTextFields() {
    let defaultValueText = '';
    this.text.forEach(itemText => {
      defaultValueText = this.getDefaultValue(itemText.label);
      this.textFields.push([itemText, defaultValueText]);
      this.setValueText(defaultValueText, itemText.label)
    });
  }

  setTextField(action) {
    let textValue;
    this.textFields.forEach(item => {
      let value = this.convertString.lowerCaseFirstLetter(item.fieldName)
      if (item.label != environment.type_values.numeroRadicado.description) {
        textValue = action[value];
        this.textFieldsList.push([item, textValue]);
      }
    });
  }

  setListField(action) {
    var promises = [];
    return new Promise((resolve) => {

      this.list.filter(item => item.description.toLowerCase() == environment.type_values.consignacionAsociada.toLowerCase())
        .forEach(itemList => {
          let fieldNameAction = this.convertString.lowerCaseFirstLetter(itemList.fieldName)
          let ValueList = action[fieldNameAction];
          if(!isNullOrUndefined(ValueList))
            this.GroupConsignmentList.push({ value: ValueList, description: ValueList, id: ValueList })
          else
            this.GroupConsignmentList = [];
          let val = this.isOnlyRead ? 'show' : 'hide';
          this.listFields.push([[this.GroupConsignmentList, ValueList], itemList.label, val]);
        });

      this.list.filter(item => item.description.toLowerCase() == environment.type_values.equipoCausante.description.toLowerCase())
        .forEach(itemList => {
          let fieldNameAction = this.convertString.lowerCaseFirstLetter(itemList.fieldName)
          let ValueList = action[fieldNameAction];
          let elementEquipoCausante = this.equiposCausantes.filter(item => item.id == ValueList)[0];
          let descriptionEquipoCausante = !isNullOrUndefined(elementEquipoCausante) ? elementEquipoCausante.description : ''
          this.listFields.push([[this.equiposCausantes, descriptionEquipoCausante], itemList.label, 'show']);
        })

      this.list.filter(item => item.description.toLowerCase() == environment.type_values.esquemaSuplementario.label.toLowerCase())
        .forEach(itemList => {
          let valueList = this.action['espName'];
          this.listFields.push([[this.suplementarySchemes, valueList], itemList.label]);
        })

      let valueInDB = null;
      this.list.forEach((item) => {
        let fieldNameAction = this.convertString.lowerCaseFirstLetter(item.fieldName)
        let ValueList = action[fieldNameAction];
        if (item.domainTypeId != null) {
          promises.push(
            this.typeValuesService.getbytype(item.domainType.name)
              .then((fields) => {
                fields = fields.filter(item => !item.disabled);
                fields = this.additionalFieldsUtils.setCausesByPanel(fields, item.domainType.name, this.causesActivedByPanel);
                fields = this.additionalFieldsUtils.setCausesByAction(fields, item.domainType.name, this.matrixActionCause, this.action)

                if (item.description == environment.type_values.detailedCauses) {
                  ValueList = action['causeOrigin'];
                  fields = this.detailedCausesByElementType.filter(item => !item.disabled);
                  if (!isNullOrUndefined(fields) && !isNullOrUndefined(ValueList)) {
                    if (fields.length > 0) {
                      let field = fields.find(itemField => itemField.description.toLowerCase() == ValueList.toLowerCase());
                      if (!isNullOrUndefined(field)) {
                        ValueList = field.id;
                      }
                      else { ValueList = null; }
                    }
                    else { ValueList = null; }
                  }
                }
                fields = this.additionalFieldsUtils.deleteCNDInstructionFromList(fields, action.actionTypeId)
                valueInDB = fields.filter(field => field.id == ValueList)[0]
                if (valueInDB != undefined) {
                  this.listFields.push([[fields, valueInDB.description], item.label])
                  this.setValueList(valueInDB.id, item.label)
                }
                else {
                  this.listFields.push([[fields, ''], item.label])
                  this.setValueList(null, item.label)
                }
              })      
              .catch((error) =>{
                this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
              }));
        }
      });
      Promise.all(promises).then(() => {
        this.listFields = this.additionalFieldsUtils.changePositionCauseField(this.listFields);
        resolve(true);
      });
    });
  }

  getOriginValueFromConsignment(consecutive) {
    if (isNullOrUndefined(consecutive) || consecutive == '') {
      $(`#Origendemantenimiento`).val(null);
      this.setValueText(null, "Origen");
      return
    }
    let origin = this.GroupConsignmentList.find(item => item.id == consecutive).maintenanceOrigin;
    this.setValueText(origin, "Origen")
    $("#Origendemantenimiento").val(origin);
    $("#Origendemantenimiento").attr('disabled', 'disabled');
  }

  trackList(index, item) {
    if (!item) return null
    return item[1];
  }

  trackDate(index, item) {
    if (!item) return null
    return item.description;
  }

  trackNumber(index, item) {
    if (!item) return null
    return item[0].label;
  }

  trackText(index, item) {
    if (!item) return null
    return item[0].description;
  }

  setAdditionalFields(action) {
    action.position = action.index;
    this.listFields = []
    this.numberFields = []
    this.textFieldsList = []
    this.list = []
    this.number = []
    let Fields = [];
    this.dateFields = [];
    this.textFields = [];
    this.actionList = [];
    this.setDataComboElementCausing();

    this.dateFields = this.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == action.actionTypeId);
    this.number = this.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == action.actionTypeId);
    this.textFields = this.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == action.actionTypeId);
    this.list = this.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == action.actionTypeId);
    this.text = this.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == action.actionTypeId);
    this.setNumberField(action);
    this.setTextField(action);
    this.setListField(action)
      .then(() => {
        Fields = [this.dateFields, this.numberFields, this.textFieldsList, this.listFields];
        this.originalActionList = JSON.parse(JSON.stringify(Fields));
        this.actionList = Fields;
        this.copyActionList = JSON.parse(JSON.stringify(this.actionList))
        if (action.actionTypeId == environment.type_values.cambioDisponibilidad.id || action.actionTypeId == environment.type_values.indisponible.id) {
          let cause = this.panel == "maneuvers" ? environment.maneuver : environment.event;
          let causePosition = this.actionList[3].findIndex(field => field[1] == environment.type_values.cause)
          if (causePosition != -1) {
            let value = this.actionList[3][causePosition][0][1]
            if (value.toLowerCase() == environment.type_values.maneuver.toLowerCase()) { cause = environment.maneuver; }
            else if (value.toLowerCase() == environment.type_values.event.toLowerCase()) { cause = environment.event }
            else if (value.toLowerCase() == environment.type_values.cndInstructionString.toLowerCase()) { cause = environment.cndInstruction }
          }
          this.loadAdditionalFieldByCause(cause, false);
          if (this.action.causeOrigin == environment.type_values.esp) {
            this.copyActionList = this.additionalFieldsUtils.showESP(this.copyActionList, this.originalActionList)
          }
        }
      })
      .catch((error) =>{
        console.error('error of method setListField', error);
      });
  }

  updateData(data) {
      this.detailedCausesByElementType = JSON.parse(JSON.stringify(data));
      let position = this.actionList[3].findIndex(item => item[1].toLowerCase() == environment.type_values.detailedCause.label.toLowerCase());
      if (position != -1) {
        this.copyActionList[3][position][0][0] = data.length == 0 ? [''] : JSON.parse(JSON.stringify(data));
        this.actionList = JSON.parse(JSON.stringify(this.copyActionList));
      }
  }

  loadAndSetListFields(action) {
    return new Promise((resolve) => {
      let defaultValueField = null;
      let defaultValueList = null;
      var promises = [];
      let consignmentList = this.GroupConsignmentList.filter(consignment => consignment.element == action.elementId);

      this.list.filter(item => item.description.toLowerCase() == environment.type_values.consignacionAsociada.toLowerCase())
        .forEach(itemList => {
          let val = this.isOnlyRead ? 'show' : 'hide';
          this.listFields.push([[consignmentList, isNullOrUndefined(action.consignmentId) ? '' : action.consignmentId], itemList.label, val]);
        });

      this.list.filter(item => item.description.toLowerCase() == environment.type_values.equipoCausante.description.toLowerCase())
        .forEach(itemList => {
          this.listFields.push([[this.equiposCausantes, ''], itemList.label, 'show']);
        })

      this.list.filter(item => item.description.toLowerCase() == environment.type_values.esquemaSuplementario.label.toLowerCase())
        .forEach(itemList => {
          this.listFields.push([[this.suplementarySchemes, ''], itemList.label]);
        })

      this.list.filter(item => item.domainTypeId != null)
        .forEach(itemList => {
          defaultValueList = this.getDefaultValue(itemList.actionType.description);
          promises.push(
            this.typeValuesService.getbytype(itemList.domainType.name)
              .then((fields) => {
                fields = fields.filter(item => !item.disabled);
                fields = this.additionalFieldsUtils.setCausesByPanel(fields, itemList.domainType.name, this.causesActivedByPanel);
                fields = this.additionalFieldsUtils.setCausesByAction(fields, itemList.domainType.name, this.matrixActionCause, this.action)

                if (itemList.description == environment.type_values.detailedCauses) {
                  fields = this.detailedCausesByElementType.filter(item => !item.disabled);
                }
                fields = this.additionalFieldsUtils.deleteCNDInstructionFromList(fields, action.actionTypeId)
                defaultValueField = defaultValueList != null ? fields.filter(field => field.id == defaultValueList)[0] : '';
                this.listFields.push([[fields, (defaultValueField != '' && !isNullOrUndefined(defaultValueField)) ? defaultValueField.description : defaultValueField], itemList.label, 'show'])
                this.setValueList((defaultValueField != '' && !isNullOrUndefined(defaultValueField)) ? defaultValueField.id : null, itemList.label)
              })      
              .catch((error) =>{
                this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
              }));
        });
      Promise.all(promises).then(() => {
        this.listFields = this.additionalFieldsUtils.changePositionCauseField(this.listFields);
        resolve(true);
      });
    })
  }

  loadAndSetNumberFields() {
    let defaultValueNewAvailability = 0;
    this.number.forEach(itemNumber => {
      this.numberFieldProperties = this.additionalFieldsUtils.numericTextBoxProperties(itemNumber.label, this.numberFieldProperties);
      defaultValueNewAvailability = this.getDefaultValue(itemNumber.description);
      if (this.action.actionTypeId == environment.finalizaCambioDisponibilidad || this.action.actionTypeId == environment.type_values.disponible) { defaultValueNewAvailability = 100 }
      else { this.enabledInput = false; }
      this.numberFields.push([itemNumber, defaultValueNewAvailability]);
      this.setValueNumber(defaultValueNewAvailability, itemNumber.label)
    });
  }

  filterAdditionalFieldsByAction(data, action) {
    this.dateFields = data.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == action.actionTypeId);
    this.number = data.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == action.actionTypeId);
    this.text = data.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == action.actionTypeId);
    this.list = data.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == action.actionTypeId);
  }

  loadAditionalFields(action) {
    this.listFields = []
    this.numberFields = []
    this.list = []
    this.number = []
    let Fields = [];
    this.dateFields = [];
    this.textFields = [];
    action = this.additionalFieldsUtils.clearFieldsInAction(action);
    this.filterAdditionalFieldsByAction(this.allAdditionalFields, action);
    this.loadAndSetNumberFields();
    this.loadAndSetTextFields();
    this.loadAndSetListFields(action)
      .then(() => {
        //se guardan los campos adicionales en el siguiente orden: 1-Date, 2-number, 3-text, 4-list
        Fields = [this.dateFields, this.numberFields, this.textFields, this.listFields];
        this.originalActionList = JSON.parse(JSON.stringify(Fields));
        this.actionList = Fields;
        this.copyActionList = Fields
        this.clearValue('Causa')
        if (action.actionTypeId == environment.type_values.cambioDisponibilidad.id || this.action.actionTypeId == environment.type_values.indisponible.id) {
          let cause = this.panel == null ? null : (this.panel == "maneuvers" ? environment.maneuver : environment.event);
          this.loadAdditionalFieldByCause(cause, false);
        }
        if (this.action.actionTypeId == environment.indisponible || this.action.actionTypeId == environment.finalizaCambioDisponibilidad || this.action.actionTypeId == environment.type_values.disponible) {
          setTimeout(() => {
            this.disabledNewAvailability(true)
          }, 1000);
        }
      })
      .catch((error) =>{
        console.error('error of method loadAndSetListFields', error);
      });
  }

  equipoCausante(unavailableElementByAction) {
    unavailableElementByAction = JSON.parse(JSON.stringify(unavailableElementByAction))
    if (!isNullOrUndefined(this.actionList[3])) {
      if (this.actionList[3].length > 0) {
        let index = this.actionList[3].findIndex(list => list[1] == environment.type_values.equipoCausante.label)
        if (index != -1) {
          this.actionList[3][index][0][0] = unavailableElementByAction.length != 0 ? unavailableElementByAction : ['']
        }
      }
    }
  }

  setDataComboElementCausing() {
    this.equiposCausantes = [];
    let data = this.allElements.filter(element => element.id == this.action.elementCausingId);
    if (!isNullOrUndefined(data)) {
      if (data.length > 0) {
        this.equiposCausantes.push({
          id: data[0].id,
          description: data[0].name,
          value: data[0].name
        });
      }
    }
  }


  clearValue(id) {
    let element = document.getElementById(`${id}`)
    let comboboxDOM = isNullOrUndefined(element) ? null : element.textContent
    this.combobox.forEach(combobox => {
      let found = combobox.data.findIndex(item => item.description == comboboxDOM);
      if (combobox.combobox.element.textContent == comboboxDOM && found != -1) {
        combobox.clean();
      }
    });
  }

  //se guardan los valores de los campos adicionales en cada acción para ser persistida en base de datos (valueChangeNumber(), valueChangeDate(), valueChangeText(), valueChangeList())
  valueChangeNumber(event, item) {
    this.setNullErrorMessage.emit();
    let value = event.value;
    if (!this.additionalFieldsUtils.allowNullValue(item.label)) {
      if (event.value == null || event.value == "") {
        /* istanbul ignore next */
        this.$numericTextBox.value = 0;
        /* istanbul ignore next */
        (<HTMLInputElement>document.getElementById(`${item.label.replace('[%]', '').replace(' ', '')}`)).value = "0";
        value = 0
      }
    }

    this.action[this.convertString.lowerCaseFirstLetter(item.fieldName)] = value;
  }

  setValueNumber(data, label) {
    this.action = this.additionalFieldsUtils.setDataInAction(this.number, this.action, label, data);
  }

  setValueList(data, label) {
    this.action = this.additionalFieldsUtils.setDataInAction(this.list, this.action, label, data)
  }

  valueChangeDate(event, label) {
    this.setNullErrorMessage.emit();
    this.dateFields.forEach(item => {
      if (item.description == label)
        this.action[item.fieldName] = event.srcElement.value;
    })
  }

  valueChangeText(event, label) {
    this.setNullErrorMessage.emit();
    this.text.forEach(item => {
      if (item.description == label) {
        this.action[this.convertString.lowerCaseFirstLetter(item.fieldName)] = event.srcElement.value;
      }
    })
  }

  valueChangeList(event, label) {
    if (!event.isInteracted) { return; }
    this.setNullErrorMessage.emit();
    this.action = this.additionalFieldsUtils.removeEspInAction(this.action);
    let cause = isNullOrUndefined(event.itemData) ? null : event.itemData;
    this.list.filter(item => item.label == label)
      .forEach(field => {
        switch (label) {
          case environment.type_values.associateConsignment.description:
            let value = !isNullOrUndefined(event.itemData) ? event.itemData.description : null
            this.action[this.convertString.lowerCaseFirstLetter(field.fieldName)] = value;
            this.copyActionList = JSON.parse(JSON.stringify(this.actionList));
            setTimeout(() => {
              this.getOriginValueFromConsignment(this.action.consignmentId);
            },1000);
            break;

          case environment.type_values.detailedCause.label:
            this.action.causeOrigin = cause == null ? null : cause.description;
            this.setValueText(cause.description, "Origen")
            if ((event.itemData.value == environment.type_values.riesgoVidaHumana.description) || (event.itemData.value == environment.type_values.catastrofeNatural.description)) {
              this.copyActionList = this.additionalFieldsUtils.showDocumentFiled(this.copyActionList, this.originalActionList);
            }
            else {
              this.copyActionList = this.additionalFieldsUtils.hideDocumentFiled(this.copyActionList);
            }
            if (cause.description == environment.type_values.esp) {
              this.copyActionList = this.additionalFieldsUtils.showESP(this.copyActionList, this.originalActionList);
              this.copyActionList = this.additionalFieldsUtils.setEsp(this.copyActionList, this.suplementarySchemes);
            }
            else {
              this.copyActionList = this.additionalFieldsUtils.hideEsp(this.copyActionList)
            }
            break;

          case environment.type_values.esquemaSuplementario.description:
            this.action['espId'] = isNullOrUndefined(event.itemData) ? null : event.itemData.id;
            this.action['espName'] = isNullOrUndefined(event.itemData) ? null : event.itemData.description;
            break;

          default:
            this.action[this.convertString.lowerCaseFirstLetter(field.fieldName)] = isNullOrUndefined(event.itemData) ? null : event.itemData.id;
            if (this.action.actionTypeId == environment.type_values.cambioDisponibilidad.id || this.action.actionTypeId == environment.type_values.indisponible.id) {
              if (label.toLowerCase() == environment.type_values.cause.toLowerCase()) {
                this.GroupConsignmentList = [];
                this.copyActionList = JSON.parse(JSON.stringify(this.actionList));
                this.compareValuesToReplace(this.originalActionList)
                let causeId = cause == null ? null : cause.id;
                this.loadAdditionalFieldByCause(causeId, true);
              }
            }
            break;
        }
      });
      this.actionList = JSON.parse(JSON.stringify(this.copyActionList));
  }

  compareValuesToReplace(additionalFields) {
    let positionFiled;
    additionalFields[1].forEach(item => {
      positionFiled = this.copyActionList[1].findIndex(field => field[0].description == item[0].description)
      if (positionFiled == -1) {
        this.copyActionList[1].push(item);
      }
    });

    additionalFields[3].forEach(item => {
      positionFiled = this.copyActionList[3].findIndex(field => field[1] == item[1])
      if (positionFiled == -1) {
        this.copyActionList[3].push(item);
      }
    });
    this.copyActionList[3] = this.additionalFieldsUtils.changePositionCauseField(this.copyActionList[3])

    additionalFields[2].forEach(item => {
      positionFiled = this.copyActionList[2].findIndex(field => field[0].description == item[0].description)
      if (positionFiled == -1) {
        this.copyActionList[2].push(item);
        if(this.action.causeOperationalId == environment.maneuver) {
          let position = this.copyActionList[2].findIndex(itemData => itemData[0].fieldName == 'CauseOrigin');
          if(position != -1) 
            this.copyActionList[2][position][1] = null;
        }
      }
    });
  }

  getDefaultValue(description) {
    let res = null;
    res = environment.type_values.aditional_Fields_DefaultValue.filter(item => item.description == description)[0];
    if (isNullOrUndefined(res)) { return null; }
    if (this.panel == null) { return res.defaultValue; }
    return this.panel == "event" ? res.defaultValueEvent : res.defaultValueManeuver
  }

  loadAdditionalFieldByCause(cause, clearAction) {
    if (clearAction) {
      this.action = this.additionalFieldsUtils.clearFieldsInAction(this.action, false)
    }
    let disabledOriginInput;
    let disabledNewAvailability;
    this.listFields = []
    this.numberFields = []
    this.dateFields = [];
    this.textFields = [];

    switch (cause) {
      case environment.maneuver:
        this.copyActionList = this.additionalFieldsUtils.hideDetailedCause(this.copyActionList);
        this.copyActionList = this.additionalFieldsUtils.hideDocumentFiled(this.copyActionList);
        this.copyActionList = this.additionalFieldsUtils.hideEsp(this.copyActionList);
        if (this.action.actionTypeId == environment.type_values.cambioDisponibilidad.id) {
          disabledOriginInput = true
          disabledNewAvailability = false;
        }
        if (this.action.actionTypeId == environment.type_values.indisponible.id) {
          disabledOriginInput = true
          disabledNewAvailability = true;
        }
        break;

      case environment.event:
        this.copyActionList = this.additionalFieldsUtils.hideAssociateConsignment(this.copyActionList);
        this.copyActionList = this.additionalFieldsUtils.hideOriginField(this.copyActionList);
        this.copyActionList = this.additionalFieldsUtils.hideEsp(this.copyActionList);
        if (this.action.actionTypeId == environment.type_values.cambioDisponibilidad.id) {
          disabledOriginInput = true
          disabledNewAvailability = false;
          if (this.action.causeOrigin == environment.type_values.riesgoVidaHumana.description || this.action.causeOrigin == environment.type_values.catastrofeNatural.description) {
            this.copyActionList = this.additionalFieldsUtils.showDocumentFiled(this.copyActionList, this.originalActionList);
          }
          else {
            this.copyActionList = this.additionalFieldsUtils.hideDocumentFiled(this.copyActionList);
          }
        }
        if (this.action.actionTypeId == environment.type_values.indisponible.id) {
          disabledNewAvailability = true;
          if ((this.action.causeOrigin == environment.type_values.riesgoVidaHumana.description) || (this.action.causeOrigin == environment.type_values.catastrofeNatural.description)) {
            this.copyActionList = this.additionalFieldsUtils.showDocumentFiled(this.copyActionList, this.originalActionList);
          }
          else {
            this.copyActionList = this.additionalFieldsUtils.hideDocumentFiled(this.copyActionList);
          }
        }
        break;

      default:
        this.copyActionList = this.additionalFieldsUtils.hideDetailedCause(this.copyActionList);
        this.copyActionList = this.additionalFieldsUtils.hideDocumentFiled(this.copyActionList);
        this.copyActionList = this.additionalFieldsUtils.hideAssociateConsignment(this.copyActionList);
        this.copyActionList = this.additionalFieldsUtils.hideOriginField(this.copyActionList);
        this.copyActionList = this.additionalFieldsUtils.hideNewAvailability(this.copyActionList);
        this.copyActionList = this.additionalFieldsUtils.hideEsp(this.copyActionList);

        break;
    }

    setTimeout(() => {
      this.disabledOriginField(disabledOriginInput)
      this.disabledNewAvailability(disabledNewAvailability)
    }, 1000);
    this.actionList = JSON.parse(JSON.stringify(this.copyActionList));
  }

  disabledOriginField(status) {
    let inputOrigin = $("#Origendemantenimiento")
    if (status) { inputOrigin.attr('disabled', 'disabled') }
    // else { inputOrigin.removeAttr('disabled') }
  }

  disabledNewAvailability(status) {
    let inputNewAvailability = $("#NuevaDisponibilidad")
    if (status) { inputNewAvailability.attr('disabled', 'disabled') }
    else { inputNewAvailability.removeAttr('disabled') }
  }

  validateEmptyFields() {
    let emptyFieldCount;
    emptyFieldCount = 0

    this.actionList[3].forEach(item => {
      let fieldName = this.list.filter(listItem => listItem.label == item[1])[0].fieldName;
      switch (fieldName) {
        case "CauseChangeAvailabilityId":
          fieldName = "causeOrigin";
          break;
        case "ESPValue":
          fieldName = "espId"
          break;

        default:
          break;
      }
      fieldName = fieldName == "CauseChangeAvailabilityId" ? "causeOrigin" : fieldName;
      if (fieldName == "ConsignmentId") { return }
      if (isNullOrUndefined(this.action[this.convertString.lowerCaseFirstLetter(fieldName)])) { emptyFieldCount++; }
    })

    this.actionList[2].forEach(item => {
      if (item[0].description.toLowerCase() == environment.type_values.numeroRadicado.description.toLowerCase()
        && this.action.causeOrigin != environment.type_values.riesgoVidaHumana.description
        && this.action.causeOrigin != environment.type_values.catastrofeNatural.description) {
        return;
      }

      if ((this.action.actionTypeId == environment.type_values.cambioDisponibilidad.id || this.action.actionTypeId == environment.type_values.indisponible.id) && item[0].fieldName == "CauseOrigin") {
        return;
      }
      if (!(this.action[this.convertString.lowerCaseFirstLetter(item[0].fieldName)] != '' && !isNullOrUndefined(this.action[this.convertString.lowerCaseFirstLetter(item[0].fieldName)]))) { emptyFieldCount++; }
    })

    this.actionList[1].forEach(item => {
      if (isNullOrUndefined(this.action[this.convertString.lowerCaseFirstLetter(item[0].fieldName)])) {
        emptyFieldCount++;
      }
    })
    this.emptyField = (emptyFieldCount != 0);
    return this.emptyField;
  }

  openModalConsignments(action) {
    this.openModalAdditionalFieldsConsignment.emit({ 'action': action, 'panel': undefined });
  }

  openModalSettled(action) {
    this.openModalAdditionalFieldsSettled.emit({'action': action, 'panel': undefined});
  }

  addConsignmentAdditionalFieldsEvent(consignmentSelected) {
    let position = this.actionList[3].findIndex(item => item[1].toLowerCase() == environment.type_values.associateConsignment.description.toLowerCase());
    if (position != -1) {
      if (isNullOrUndefined(this.GroupConsignmentList.find(item => item.id == consignmentSelected.consignment.id))) {
        this.GroupConsignmentList.push({
          id: consignmentSelected.consignment.id,
          description: consignmentSelected.consignment.id,
          value: consignmentSelected.consignment.id,
          element: consignmentSelected.consignment.elementId,
          maintenanceOrigin: consignmentSelected.consignment.maintenanceOrigin
        });
        this.actionList[3][position][0][0] = JSON.parse(JSON.stringify(this.GroupConsignmentList));
        this.updateConsignmentCombo();
      }
    }
  }

  updateConsignmentCombo() {
    let element = document.getElementById(`Consignacion​​​​`)
    let comboboxDOM = isNullOrUndefined(element) ? null : element.textContent;
    this.combobox.forEach(itemCombo => {​​
      if (itemCombo.combobox.element.textContent == comboboxDOM) {​​
        let found = itemCombo.data.findIndex(item => item.description == comboboxDOM);
        if (found != -1) {​​
          itemCombo.data = JSON.parse(JSON.stringify(this.GroupConsignmentList));
        }​​
      }​​
    }​​);
  }

  setNewSettledNumber(settledNumberSelected) {
    this.setValueText(settledNumberSelected.settledNumber.number, "Radicado");
    $(`#Radicadodedocumento`).val(settledNumberSelected.settledNumber.number);
  }
}
