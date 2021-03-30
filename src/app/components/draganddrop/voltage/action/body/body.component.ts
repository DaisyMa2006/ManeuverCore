import { Component, OnInit, Input, Output, EventEmitter, AfterViewInit, SimpleChanges, OnChanges, ViewChild } from '@angular/core';
import { ActionsModel } from '../../../../../model/Actions.model'
import { environment } from '../../../../../../environments/environment'
import Utils from '../../../../../utils/utils'
import { isNullOrUndefined } from 'util';
import ElementsRestrictionsUtil from '../../../../../utils/template/elements-restrictions';
import { ElementActionTypeControllerService } from '../../../../../db/controller/elementactiontype.controller.service'
import { ElementsService } from 'src/app/api/services/sio/elements.service';
import { ErrorComponent } from '../error/error.component';
import { ComboboxComponent } from 'src/app/components/combobox/combobox.component';
import { NumericTextBox } from '@syncfusion/ej2-inputs';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import Utilities from 'src/app/utils/utilities';
import { SioNotification } from 'src/app/shared/interface/notification.interface';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';

declare var require: any
var $ = require('jquery');
@Component({
  selector: 'body-action-voltage',
  templateUrl: './body.component.html',
  styleUrls: ['./body.component.css']
})
export class BodyComponent implements OnInit, AfterViewInit, OnChanges {
  @Input() validated: Array<any>;
  @Input() action: ActionsModel
  @Input() elements: Array<any>
  @Input() transitions: Array<any>
  @Output() changeElement = new EventEmitter();
  @Output() changeTransition = new EventEmitter();
  @Output() changeInstructionTime = new EventEmitter();
  @Output() changeInstructionTimeChecked = new EventEmitter();
  @Output() changeOccurrenceTime = new EventEmitter();
  @Output() changeConfirmationTime = new EventEmitter();
  @Output() changeErrorTime = new EventEmitter();
  @Output() cleanErrorTime = new EventEmitter();
  @Output() checkedTimes = new EventEmitter();

  @ViewChild('comboElements') $comboboxElements: ComboboxComponent
  @ViewChild('errorvoltage') $error: ErrorComponent;
  @ViewChild('transitions') $comboboxTransitions: ComboboxComponent;
  @ViewChild('numericTextBox') $comboValue: NumericTextBox;

  utilities = new Utilities();
  private utils;
  elementsRestrictionsUtils
  disabledCheck
  elementCombobox;
  selectedAction: string;
  private ce: string = environment.ce;
  private co: string = environment.co;
  private ms: string = environment.ms;
  private c: string = environment.c;
  private pvq: string = environment.pvq;
  private cop: string = environment.cop;
  instructionTime: string;
  occurrenceTime: string;
  confirmationTime: string;
  selectedElement: string;
  activateComboAction: boolean = false;
  activateComboElement: boolean = false;
  comboboxTransitions: any;
  showInputValue: boolean = false;
  max = 9999.99;
  min = -9999.99;
  user: any;
  confirmationColor: string;
  instructionColor: string;
  constructor(private elementActionTypeControllerService: ElementActionTypeControllerService,
    private auth: AuthenticationService,
    private sioAlertService: SioAlertService,
    private elementsService: ElementsService) {
    this.utils = new Utils();
    this.elementsRestrictionsUtils = new ElementsRestrictionsUtil(elementActionTypeControllerService)
  }

  ngOnInit() {
    this.confirmationColor = environment.colors.confirmationColor;
    this.instructionColor = environment.colors.instructionColor;
    if (isNullOrUndefined(this.action.verificationNote)) { this.action.verificationNote = ''; }
    this.setElementAndAction()
    this.validateToShowInputValue();
  }
  ngAfterViewInit() {
    this.action.isVoltageControl = true;
    this.disabledEnabledValueInput();
  }

  disabledEnabledValueInput() {
    let inputNumber = $(`#${this.action.id}`)
    if (this.action.isNew && this.auth.hasUserPermissions(environment.permissions.CV_REGISTRAR_CAMPO_VALOR)) { inputNumber.removeAttr('disabled') }
    else { inputNumber.attr('disabled', 'disabled') }
  }

  validateToShowInputValue() {
    let value = environment.actionsWithInputValueInVoltage.findIndex(item => item == this.action.actionTypeId)
    this.showInputValue = (value != -1);
    this.user = this.auth.user();
    this.setElementAndAction();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['elements'] != undefined) {
      if (changes['elements'].currentValue != undefined) {
        this.validateCompanyInit();
        this.getElementByActionTypeId();
      }
    }

    if (changes['transitions'] != undefined) {
      if (changes['transitions'].currentValue != undefined) {
        this.setElementAndAction();
      }
    }

    if (changes['action'] != undefined) {
      this.disabledEnabledValueInput();
    }
  }

  keyup(event) {
    let valueTemp = event.srcElement.value;
    if (valueTemp < -9999.9 || valueTemp > 9999.9) {
      this.$comboValue.value = this.action.additionalFieldsValue = valueTemp.slice(0, - 1)
    }
  }

  valueChange(event) {
    this.action.additionalFieldsValue = event.value;
  }

  setElementAndAction() {
    let transitions = !isNullOrUndefined(this.transitions) && this.transitions.length > 0 ? this.transitions.find(item => item.actionType == this.action.actionType.typeId).transitions : undefined;
    let actionSelectect = !isNullOrUndefined(transitions) ? transitions.find(item => item.id == this.action.actionTypeId) : undefined;
    this.selectedAction = !isNullOrUndefined(actionSelectect) ? actionSelectect.value : 'Seleccione acción';
    this.selectedElement = !isNullOrUndefined(this.action.elementName) ? this.action.elementName : 'Seleccione elemento';
  }

  activateComboActions() {
    this.activateComboAction = !this.activateComboAction;
    this.activateComboElement = false;
  }

  activateComboElements() {
    this.activateComboAction = false;
    this.activateComboElement = !this.activateComboElement;
  }

  valueChangeTransition(event) {
    this.selectedAction = event.itemData.value;
    this.action.actionTypeId = event.itemData != null ? event.itemData.id : undefined;
    this.changeTransition.emit(this.action);
  }

  elementExistInList(data) {
    if (isNullOrUndefined(data.itemData)) { return false }
    let found = data.dataSource.findIndex(item => item.value == data.itemData.elementName);
    return (found != -1);
  }

  clearElement() {
    this.action.elementCompanyName = null;
    this.action.elementCompanyShortName = null;
    this.action.elementId = null;
    this.action.elementType = undefined;
    this.action.elementTypeId = null;
  }

  valueChangeElement(event) {
    this.selectedElement = event.itemData.value;
    if (!this.elementExistInList(event)) {
      this.$comboboxElements.clean();
      this.clearElement();
      return;
    }
    this.elementsService.getElementById(event.itemData.id)
      .then((data) => {
        this.action.elementName = data.name;
        this.action.elementTypeId = data.typeId;
        this.action.elementCompanyName = data.companyName;
        this.action.elementCompanyShortName = data.companyShortName;
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    this.action.elementId = event.itemData != null ? event.itemData.elementId : undefined;
    this.action.elementType = event.itemData != null ? event.itemData.elementType : undefined;
    this.changeElement.emit(this.action);
  }

  actionCompleteChangeCombobox(event: any, action: any): void {
    const elementIdAction = action.elementId;
    if (!isNullOrUndefined(event && event.result && elementIdAction)) {
      const elementDisabledByDefault = event.result.filter(value => value.id === elementIdAction && value.disabled === 'true');
      if (elementDisabledByDefault.length === 0) {
        event.result = event.result.filter(value => value.disabled !== 'true');
      } else {
        const elementsDisabled = event.result.filter(value => value.id !== elementDisabledByDefault[0].id && value.disabled === 'true');
        if (elementsDisabled.length !== 0) {
          event.result = event.result.filter((value: any) => elementsDisabled.indexOf(value) < 0);
        }
      }
    }
  }

  valueChangeInstructionTime(event) {
    if (event != undefined) {
      this.action.error = false;
      this.instructionTime = this.utils.convertDate(event);
    }
  }

  valueChangeOcurrenceTime(event) {
    if (event != undefined) {
      this.action.error = false;
      this.occurrenceTime = this.utils.convertDate(event);
    }
  }

  valueChangeConfirmationTime(event) {
    if (event != undefined) {
      this.action.error = false;
      this.confirmationTime = this.utils.convertDate(event);
    }
  }

  instructionTimeEvent() {
    if (this.action.elementId != undefined) {
      if (!this.action.error) {
        this.instructionTime = this.instructionTime != undefined ? this.instructionTime : this.utils.convertDate(new Date())
        this.action.instructionTime = this.instructionTime;
        this.action.scheduledStartDate = this.instructionTime;

        if (this.action.actionType.typeId == environment.co || this.action.actionType.typeId == environment.pvq ||
          this.action.actionType.typeId == environment.cop || this.action.actionType.typeId == environment.ms) { 
            this.action.statusTypeId = environment.type_values.statusEnEjecucionAction; 
        }
        this.changeInstructionTime.emit(this.action);
      }
      else {
        this.changeErrorTime.emit(1)
      }
    }
    else {
      this.changeErrorTime.emit(3)
    }
  }

  instructionTimeChecked() {
    this.action.instructionTimeChecked = true;
    this.changeInstructionTimeChecked.emit(this.action);
  }

  occurrenceTimeChecked() {
    this.instructionTime = this.action.instructionTime != null ? this.action.instructionTime : '0';
    this.occurrenceTime = this.occurrenceTime != undefined ? this.occurrenceTime : this.utils.convertDate(new Date())
    if (this.utils.convertDateToNumber(this.occurrenceTime) >= this.utils.convertDateToNumber(this.instructionTime)) {
      this.action.occurrenceTimeChecked = true;
      this.action.occurrenceTime = this.occurrenceTime;
      if (this.action.actionType.typeId == environment.ce  || this.action.actionType.typeId == environment.c) { this.action.statusTypeId = environment.type_values.statusEnEjecucionAction; }
      this.cleanErrorTime.emit(true);
      this.changeOccurrenceTime.emit(this.action);
    }
    else {
      this.changeErrorTime.emit(4)
    }

  }

  confirmationTimeChecked() {
    this.instructionTime = this.action.instructionTime != null ? this.action.instructionTime : '0';
    this.occurrenceTime = this.action.occurrenceTime != null ? this.action.occurrenceTime : this.instructionTime;
    this.confirmationTime = this.confirmationTime != undefined ? this.confirmationTime : this.utils.convertDate(new Date())

    if (this.utils.convertDateToNumber(this.confirmationTime) >= this.utils.convertDateToNumber(this.occurrenceTime)) {
      this.action.confirmationTimeChecked = true;
      this.action.confirmationTime = this.confirmationTime;
      this.action.occurrenceTime = this.action.occurrenceTime == null ? this.confirmationTime : this.action.occurrenceTime;
      this.action.occurrenceTimeChecked = this.action.occurrenceTime != null ? true : this.action.occurrenceTimeChecked;
      if (this.action.actionType.typeId == environment.co || this.action.actionType.typeId == environment.pvq ||
        this.action.actionType.typeId == environment.cop || this.action.actionType.typeId == environment.ms) { 
          this.action.statusTypeId = environment.type_values.statusEjecutadaAction; 
      }
      this.cleanErrorTime.emit(true);
      this.changeConfirmationTime.emit(this.action);
    }
    else {
      this.changeErrorTime.emit(5)
    }
  }

  getElementByActionTypeId() {
    this.elementsRestrictionsUtils.getActionByElementTypeByActionTypeId(this.action.actionTypeId)
      .then((actionsTypes) => {
        let filterElements = this.elements.filter(x => actionsTypes.some(y => y.elementType == x.elementType));
        this.elements = filterElements.filter(item => item.elementName.indexOf('(No Vigente)') < 0);
        //Carga de data para iconografia del tipo de elemento
        let elementsType = this.elements.find(item => item.elementId == this.action.elementId);
        if (!isNullOrUndefined(elementsType)) {
          this.action.elementType = elementsType.elementType;
        }
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  //Valida si el elemento pertenece al agente logueado
  validateCompanyInit() {
    this.user = isNullOrUndefined(this.user) ? this.auth.user() : this.user;
    if (this.elements.length > 0 && !isNullOrUndefined(this.action)) {
      let element = this.elements.find(item => item.id == this.action.elementId);
      //validación de edición de tiempos solo si el agente del usuario logueado es igual al agente del elemento
      if (!isNullOrUndefined(element)) { this.action.validationCompany = !isNullOrUndefined(this.user['companies'].find(item => item.companiaID == element.companyId)) ? true : false; }
    }
  }

  userMessages(type, message) {
    let notifications: SioNotification = new SioNotification();
    notifications.Message = message;
    notifications.Type = type;
    this.sioAlertService.notifications(notifications);
  }
}

