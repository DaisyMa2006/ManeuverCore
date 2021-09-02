import {
  Component, OnInit, Input, Output, AfterViewInit, EventEmitter,
  ViewChild, SimpleChanges, SimpleChange, OnChanges
} from '@angular/core';
import { ActionsModel } from '../../../../model/Actions.model';
import Utils from '../../../../utils/utils';
import EditUtils from '../../../../utils/template/edit';
import { environment } from 'src/environments/environment';
// Services
import { ElementsService } from 'src/app/api/services/sio/elements.service';
// Components
import { AdditionalFieldsEditComponent } from '../../edit/additional-fields-edit/additional-fields-edit.component';
import { DraggableFooterErrorsEditComponent } from '../error/error.component';
import { isNullOrUndefined } from 'util';
import { ComboboxComponent } from '../../../combobox/combobox.component'
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { Subscription } from 'rxjs';
import { FlowService } from 'src/app/api/services/sio/flow.service';
import { TypeValueModel } from 'src/app/model/TypeValue';
import { TypeDependency } from 'src/app/model/typeDependency.model';
import additionalFieldsUtils from 'src/app/utils/template/additionalFieldsUtils';
import Utilities from 'src/app/utils/utilities';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';

declare var require: any
var $ = require('jquery');
@Component({
  selector: 'draggable-body-edit',
  templateUrl: './body.component.html',
  styleUrls: ['./body.component.css']
})
export class DraggableContentBodyEditComponent implements OnInit, AfterViewInit, OnChanges {

  @Input() action: ActionsModel;
  @Input() elementsType;
  @Input() matrixActionCause;
  @Input() matrixDetailedCausesSystems;
  @Input() validated: any;
  @Input() systemsInDb: Array<any>;
  @Input() consignmentsList;
  @Input() actions: Array<ActionsModel>;
  @Input() detailedCausesActived: Array<TypeDependency>;
  @Input() detailedCauses: Array<any>;
  @Input() elements: Array<any> = [];
  @Input() allElementsInDb: Array<any>;
  @Input() additionalFieldsArray;
  @Input() equiposCausantes;
  @Input() causesActivedByPanel;
  @Input() typePanel;
  @Input() blockComponent;
  @Input() checkValidationTime: boolean;
  @Input() isEditing: boolean;
  @Input() isCreatedStatus: boolean;
  @Output() changeAction = new EventEmitter();
  @Output() changeElement = new EventEmitter();
  @Output() changeTransition = new EventEmitter();
  @Output() changeInstructionTime = new EventEmitter();
  @Output() changeOccurrenceTime = new EventEmitter();
  @Output() changeConfirmationTime = new EventEmitter();
  @Output() changeErrorTime = new EventEmitter();
  @Output() cleanErrorTime = new EventEmitter();
  @Output() additionalFieldsDataEmit = new EventEmitter();
  @Output() changeStartDate = new EventEmitter();
  @Output() restoredAction = new EventEmitter();
  @Output() changeAvailability = new EventEmitter();
  @Output() openModalAdditionalFieldsConsignment = new EventEmitter();
  @Output() openModalVerificationNoteEvent = new EventEmitter();
  @Output() updateCneZone = new EventEmitter();

  @ViewChild(AdditionalFieldsEditComponent, {static: false}) $additionalFieldsEdit: AdditionalFieldsEditComponent;
  @ViewChild(DraggableFooterErrorsEditComponent, {static: false}) $error: DraggableFooterErrorsEditComponent;
  @ViewChild('transitions', {static: false}) $comboboxTransitions: ComboboxComponent;
  utilities = new Utilities();
  editUtils
  utils;
  ce: string = environment.ce;
  co: string = environment.co;
  ms: string = environment.ms;
  c: string = environment.c;
  pvq: string = environment.pvq;
  cop: string = environment.cop;
  verification_action: string = environment.verification_action;
  agent: string;
  instructionTimeActionBefore: string;
  instructionTime: string;
  occurrenceTime: string;
  confirmationTime: string;
  flowSubscription: Subscription;
  flowSubscriptionInit: boolean = false;
  selectedAction: string;
  selectedElement: string;
  activateComboAction: boolean = false;
  activateComboElement: boolean = false;
  detailedCausesByElementType: Array<TypeValueModel> = [];
  comboboxTransitions: any;
  additionalFieldsUtils;
  showInstructionTime = environment.event;
  flow: any;
  permissionCopany: boolean;
  user: object;
  color: string;
  confirmationColor: any;
  instructionColor: string;
  agentTooltip: any;
  sioAlert: any
  constructor(
    private flowService: FlowService,
    private auth: AuthenticationService,
    private sioAlertService: SioAlertService,
    private elementsService: ElementsService) {
    this.utils = new Utils();
    this.sioAlert = new sioAlertMessage(sioAlertService);
    this.additionalFieldsUtils = new additionalFieldsUtils();
    this.editUtils = new EditUtils();
  }

  ngOnInit() {
    this.confirmationColor = environment.colors.confirmationColor;
    this.instructionColor = environment.colors.instructionColor;
    if (isNullOrUndefined(this.action.verificationNote)) { this.action.verificationNote = ''; }
    let actionSelectect = !isNullOrUndefined(this.action.transitions) ? this.action.transitions.find(item => item.id == this.action.actionTypeId) : undefined;
    this.selectedAction = !isNullOrUndefined(actionSelectect) ? actionSelectect.value : 'Seleccione acción';
    this.selectedElement = !isNullOrUndefined(this.action.elementName) ? this.action.elementName : 'Seleccione elemento';
    if(this.selectedAction == 'Seleccione acción') {
      this.action.actionTypeId = '';
    }
    this.setSubscribers();
    this.user = this.auth.user();//obtiene la información de loggin del usuario
   
  }
  //desusbcrición 
  ngOnDestroy(): void {
    if (!isNullOrUndefined(this.flowSubscription)) {
      this.flowSubscription.unsubscribe();
    }
  }
  //metodo para suscribir cambios en servicios flow
  setSubscribers(): void {
    this.flowSubscription = this.flowService.flowObservable.subscribe(
      (value) => {
        if (!isNullOrUndefined(value) && !this.flowSubscriptionInit) {
          this.flowSubscriptionInit = true;
          this.flow = value;
        }
      }
    );
  }
  /**
   * reglas de posicionamiento del scroll en acciones
   * @param flow flujo de acciones
   */
  validatePositionScroll(flow: any) {
    if (flow.statusTypeId == environment.inaction) {
      let arrayStatusEjecutadaAction = flow.actions.filter(item => item.statusTypeId == environment.type_values.statusEjecutadaAction);
      if (arrayStatusEjecutadaAction.length > 0) {
        let divContendor: string = 'draggablecontentedit' + arrayStatusEjecutadaAction[arrayStatusEjecutadaAction.length - 1].index;
        let positionNewAction = document.getElementById(divContendor);
        setTimeout(() => {
          positionNewAction.scrollIntoView();
        }, 500);
      } else {
        let arrayStatusEnEjecucionAction = flow.actions.filter(item => item.statusTypeId == environment.type_values.statusEnEjecucionAction);
        if (arrayStatusEnEjecucionAction.length > 0) {
          let divContendor: string = 'draggablecontentedit' + arrayStatusEnEjecucionAction[0].index;
          let positionNewAction = document.getElementById(divContendor);
          setTimeout(() => {
            positionNewAction.scrollIntoView();
          }, 500);
        }
      }
    }
  }
  /**
   * posiciona el scroll en siguiente posición tras dar por ejecutada una acción
   * @param index siguiente posición en el panel de acciones
   */
  validatePositionIndex(index) {
    if (index > environment.valueIndexScroll) {
      let divContendor: string = 'draggablecontentedit' + (index - 5);
      let positionNewAction = document.getElementById(divContendor);
      if (!isNullOrUndefined(positionNewAction)) {
        positionNewAction.scrollIntoView();
      }
    }
  }

  openModalVerificationNote() {
    this.openModalVerificationNoteEvent.emit(this.action);
  }

  //Valida roles, permisos y obtiene los permisos logeados
  get permissions() {
    return environment.permissions
  }
  hasPermission(permission): boolean {
    return this.auth.hasUserPermissions(permission);
  }

  hasRole(role): boolean {
    return this.auth.hasUserRoles(role);
  }

  ngAfterViewInit() {
    this.setDetailedCausesFromMatrix(this.action.elementTypeId, this.action.elementId)
    this.setCheckboxPriorAuthorization();
    if (!isNullOrUndefined(this.action)) {
      //Valida qu elas acciones esten cargadas y invoca función para posicionar scroll segun validaciones
      if (this.typePanel != 'typicalsFlows' && this.action.index == (this.actions.length - 1)) {
        this.validatePositionScroll(this.flow);
      }
      //Valida si la acción es nueva y si su posición es al final o en medio dos acciones ya creadas
      if (this.action.isNew && this.actions.length > environment.valueIndexScroll) {
        let divContendor: string;
        let positionNewAction;
        if ((this.action.index - 4) >= 0) {
          divContendor = 'draggablecontentedit' + (this.action.index - 4);
          positionNewAction = document.getElementById(divContendor);
          positionNewAction.scrollIntoView();
        } else {
          divContendor = 'draggablecontentedit0';
          positionNewAction = document.getElementById(divContendor);
          positionNewAction.scrollIntoView();
        }
      }
    }
  }

  valueChangeStartDate(event) {
    this.action.scheduledStartDate = this.utils.convertDate(event);
    this.changeStartDate.emit(this.action);
  }

  setCheckboxPriorAuthorization() {
    $(`#withPriorAuthorization${this.action.order}`).prop('checked', this.action.withPriorAuthorization);
  }

  valueChangeTransition(event) {
    if (!isNullOrUndefined(event.itemData)) {
      this.selectedAction = event.itemData.value;
      this.action.actionTypeId = event.itemData != null ? event.itemData.id : undefined;
      this.action.active = !isNullOrUndefined(event.itemData.id) ? event.itemData.id == this.verification_action ? false : true : true;
      this.action.instructionTimeChecked = this.action.active == false ? true : this.action.instructionTimeChecked;
      this.action.confirmationTimeChecked = this.action.active == false ? true : this.action.confirmationTimeChecked;
      this.changeTransition.emit(this.action);
      if (this.typePanel == 'maneuvers') {
        this.$additionalFieldsEdit.loadConsignmentAsociated(this.consignmentsList);
      }
      this.$additionalFieldsEdit.loadAditionalFields(this.action);
    }
  }

  valueChangeElement(event) {
    if (!this.editUtils.elementExistInList(event)) {
      return;
    }

    this.$additionalFieldsEdit.loadSuplementarySchemes(event.itemData.id, true);
    this.$additionalFieldsEdit.disableCauseOperational(false);
    event.itemData.value = event.item.innerText;
    this.selectedElement = event.itemData.value;
    this.elementsService.getElementById(event.itemData.id)
      .then((data) => {
        this.action.elementName = event.item.innerText;
        this.action.elementTypeId = data.typeId;
        this.agentTooltip = this.action.elementCompanyName = data.companyName;
        this.agent = this.action.elementCompanyShortName = data.companyShortName;        
      })
      .catch((error) =>{
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    this.action.elementId = event.itemData != null ? event.itemData.id : null;
    this.action.elementType = event.itemData != null ? event.itemData.elementType : undefined;
    this.setDetailedCausesFromMatrix(this.action.elementType, this.action.elementId);
    this.changeElement.emit(this.action);
    if (this.action.actionTypeId != null && this.typePanel != "typicalsFlows") {
      this.$additionalFieldsEdit.updateDataConsignment(this.action);
      this.$additionalFieldsEdit.updateDataDetailedCauses();
    }
  }

  setDetailedCausesFromMatrix(elementTypeId, elementId) {
    this.detailedCausesByElementType = this.additionalFieldsUtils.setDetailedCausesByElement(elementTypeId, this.detailedCauses, this.elementsType, this.detailedCausesActived);
    this.detailedCausesByElementType = this.additionalFieldsUtils.setDetailedCausesBySystem(elementId, this.detailedCausesByElementType, this.elements, this.systemsInDb, this.matrixDetailedCausesSystems);
    this.$additionalFieldsEdit.detailedCausesByElementType = this.detailedCausesByElementType;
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
    let option: any;
    for (option of event.result) {
      if (option.id === action.elementId) {
        option.value = action.elementName;
      } else {
        option.value = option.description;
      }
    }
  }

  collapseAction(index) {
      $(`#collapse-body${index}`).toggleClass("hidden-collpase-body");
      $(`#angle${index}`).toggleClass("rotate");
      this.actions[index].aditionalFieldIsVisible = isNullOrUndefined(this.actions[index].aditionalFieldIsVisible) ? true : !this.actions[index].aditionalFieldIsVisible;
      this.$additionalFieldsEdit.actionList = JSON.parse(JSON.stringify(this.$additionalFieldsEdit.actionList));
  }

  collapseBody(index) {
    return `#collapse-body${index}`;
  }

  //Valida si el elemento pertenece al agente logueado
  validateCompany() {
    this.user = isNullOrUndefined(this.user) ? this.auth.user() : this.user;
    if (this.elements.length > 0) {
      if (isNullOrUndefined(this.action.elementId)) { return this.permissionCopany = false; }
      let element = this.elements.find(item => item.id == this.action.elementId)
      //validación de edición de tiempos solo si el agente del usuario logueado es igual al agente del elemento
      this.permissionCopany = (this.user['companies'].companiaID == element.companyId);
      return this.permissionCopany;
    }
  }
  //Valida si el elemento pertenece al agente logueado
  validateCompanyInit() {
    this.user = isNullOrUndefined(this.user) ? this.auth.user() : this.user;
    if (this.elements.length > 0 && this.actions.length > 0) {
      this.actions.forEach(action => {
        let element = this.elements.find(item => item.id == action.elementId)
        //validación de edición de tiempos solo si el agente del usuario logueado es igual al agente del elemento
        if (!isNullOrUndefined(element)) { action.validationCompany = (this.user['companies'].companiaID == element.companyId)}
      });
    }
  }

  showOrHideOptions(index, showOptions) {
    if (this.actions[index].optionsAreVisible == !showOptions) {
      this.actions[index].optionsAreVisible = !this.actions[index].optionsAreVisible;
      $(`#options${index}`).click();
    }
    if (this.actions[index].aditionalFieldIsVisible && !showOptions) {
      $(`#angle${index}`).click();
    }
  }

  restoreAction(isDeleted) {
    this.action.selected = isDeleted ? true : !this.action.selected;
    if (isDeleted) {
      this.action.deleted = !this.action.deleted;
      this.restoredAction.emit(this.actions.indexOf(this.action));
    }
    else {
      this.action.optionsAreVisible = !this.action.optionsAreVisible;
    }
  }

  onChangeAvailability() {
    this.changeAvailability.emit();
  }

  openModalAdditionalFieldsConsignmentEvent(dataModal) {
    this.openModalAdditionalFieldsConsignment.emit(dataModal);
  }

  valueChangeInstructionTime(event) {
    if (event != undefined)
      this.instructionTime = this.utils.convertDate(event);
  }

  disableInstructionTimeByCause(event) {
    this.action.disabledInstructionTime = event;
    this.actions.forEach(element => {

      if ((element.typeTimeAssociatedId == environment.instructionTime && element.id == this.action.id) || (element.parentTypeTimeAssociatedId == environment.instructionTime && element.parentTimeActionId == this.action.id)) {
        element.order = element.parentTimeActionId = element.parentTypeTimeAssociatedId = element.typeTimeAssociatedId = undefined;
        this.colorButtonAssociatedTime();
      }
    });
  }

  colorButtonAssociatedTime() {
    this.actions.forEach(item => {
      if (item.parentTimeActionId == undefined) {
        $(`#asociatedTimeEmpty${item.index}`).css({ display: "none" });
        $(`#asociatedTimeFull${item.index}`).css({ display: "inline" });
      }
      else {
        $(`#asociatedTimeEmpty${item.index}`).css({ display: "inline" });
        $(`#asociatedTimeFull${item.index}`).css({ display: "none" });
      }
    });
  }

  valueChangeOcurrenceTime(event) {
    if (event != undefined)
      this.occurrenceTime = this.utils.convertDate(event);
  }

  valueChangeConfirmationTime(event) {
    if (event != undefined)
      this.confirmationTime = this.utils.convertDate(event);
  }

  validateInstructionTimeVisible() {
    if (this.action.disabledInstructionTime) {
      this.action.instructionTime = null;
    }
  }

  instructionTimeEvent() {
    this.instructionTime = this.instructionTime == undefined ? this.utils.convertDate(new Date()) : this.instructionTime;
    this.instructionTime = this.utils.convertDateFormatServer(this.instructionTime);
    if(!this.checkValidationTime) {
      if (this.actions[this.action.index - 1] != undefined)
        this.instructionTimeActionBefore = this.actions[this.action.index - 1].instructionTime != null ? this.actions[this.action.index - 1].instructionTime : '0';
        // this.confirmationTime = this.actions[this.action.index - 1].confirmationTime != null ? this.actions[this.action.index - 1].confirmationTime : '0';
      else
        this.instructionTimeActionBefore = '0';
        // this.confirmationTime = '0';
  
      this.instructionTimeActionBefore = this.instructionTimeActionBefore != '0' ? this.utils.convertDateFormatServer(this.instructionTimeActionBefore) : this.instructionTimeActionBefore;
      // this.confirmationTime = this.confirmationTime != '0' ? this.utils.convertDateFormatServer(this.confirmationTime) : this.confirmationTime;
  
      if (this.instructionTime != undefined || this.hasPermission(environment.permissions.MANEUVER_TIEMPO_INSTRUCCION)) {
        if (Date.parse(this.instructionTime) >= Date.parse(this.instructionTimeActionBefore)) {
        // if (Date.parse(this.instructionTime) >= Date.parse(this.confirmationTime)) {
          this.action.instructionTime = this.instructionTime;
          if (this.action.actionType.typeId == environment.co || this.action.actionType.typeId == environment.pvq ||
            this.action.actionType.typeId == environment.cop || this.action.actionType.typeId == environment.ms) {
              this.action.statusTypeId = environment.type_values.statusEnEjecucionAction;
          }
          this.cleanErrorTime.emit(true);
          this.changeInstructionTime.emit({action: this.action, instructionTimeChecked: false});
        }
        else{
          let timeMessage = (this.actions[this.action.index - 1].causeOperationalId == this.showInstructionTime && this.typePanel == 'event') || 
            this.actions[this.action.index - 1].withPriorAuthorization || this.actions[this.action.index - 1].actionType.typeId == environment.ce ||
            this.actions[this.action.index - 1].actionType.typeId == environment.co ||
            this.actions[this.action.index - 1].actionType.typeId == environment.verification_action ? 'ocurrencia' : 'instrucción';
          this.changeErrorTime.emit({ text: 'La hora de instrucción de esta acción debe ser mayor o igual a el tiempo de ' + timeMessage + ' de la acción anterior.', type: 3 })
          // this.changeErrorTime.emit({ text: 'La hora de instrucción de esta acción debe ser mayor o igual a la de confirmación de la acción anterior.', type: 3 })
        }
      }
    }else {
      this.changeInstructionTime.emit({action: this.action, dateTimeSelected: this.instructionTime, instructionTimeChecked: false});
    }
  }

  instructionTimeChecked() {
    if(this.checkValidationTime) {
      this.changeInstructionTime.emit({action: this.action, instructionTimeChecked: true})
    }else {
      this.action.instructionTimeChecked = true;
      this.changeInstructionTime.emit({action: this.action, instructionTimeChecked: false});
    }
  }

  ocurrenceTimeChecked() {
    this.instructionTime = this.action.instructionTime != null ? this.action.instructionTime : '0';
    this.instructionTime = this.instructionTime != '0' ? this.utils.convertDateFormatServer(this.instructionTime) : this.instructionTime;
    this.occurrenceTime = this.occurrenceTime == undefined ? this.utils.convertDate(new Date()) : this.utils.convertDateFormatServer(this.occurrenceTime);
    this.occurrenceTime = this.utils.convertDateFormatServer(this.occurrenceTime);
    if (Date.parse(this.occurrenceTime) >= Date.parse(this.instructionTime)) {
      if(!this.checkValidationTime) {

        if (this.actions[this.action.index - 1] != undefined)
          this.instructionTimeActionBefore = this.actions[this.action.index - 1].instructionTime != null ? this.actions[this.action.index - 1].instructionTime : this.utils.convertDate(new Date());
          // this.confirmationTime = this.actions[this.action.index - 1].confirmationTime != null ? this.actions[this.action.index - 1].confirmationTime : this.utils.convertDate(new Date());
        else
          this.instructionTimeActionBefore = '0';
          // this.confirmationTime = '0';
    
        this.instructionTimeActionBefore = this.instructionTimeActionBefore != '0' ? this.utils.convertDateFormatServer(this.instructionTimeActionBefore) : this.instructionTimeActionBefore;
        // this.confirmationTime = this.confirmationTime != '0' ? this.utils.convertDateFormatServer(this.confirmationTime) : this.confirmationTime;
        if (Date.parse(this.occurrenceTime) >= Date.parse(this.instructionTimeActionBefore)) {
        // if (Date.parse(this.occurrenceTime) >= Date.parse(this.confirmationTime)) {
          this.action.occurrenceTimeChecked = true;
          this.action.occurrenceTime = this.occurrenceTime;
          this.action.instructionTime = this.action.instructionTime == null ? this.occurrenceTime : this.action.instructionTime;
          this.action.instructionTimeChecked = this.action.instructionTime != null ? true : this.action.instructionTimeChecked;
          this.action.confirmationTime = this.action.actionType.typeId == environment.ce || this.action.actionType.typeId == environment.c || this.action.actionTypeId == this.verification_action ? this.occurrenceTime : null;
          this.action.confirmationTimeChecked = !isNullOrUndefined(this.action.confirmationTime);
          if (this.action.withPriorAuthorization && this.action.actionTypeId != this.verification_action && (this.action.actionType.typeId == environment.co || this.action.actionType.typeId == environment.pvq ||
            this.action.actionType.typeId == environment.cop || this.action.actionType.typeId == environment.ms)) {
            this.action.statusTypeId = environment.type_values.statusEnEjecucionAction;
          }
          if (this.action.actionType.typeId == environment.ce || this.action.actionType.typeId == environment.c || this.action.actionTypeId == this.verification_action) { this.action.statusTypeId = environment.type_values.statusEjecutadaAction; }
          this.cleanErrorTime.emit(true);
          this.validateInstructionTimeVisible();
          let positionActionLocked = this.editUtils.findLockedActionOrder(this.actions)
          this.actions = this.editUtils.lockActionTimes(this.actions, positionActionLocked)
          this.changeOccurrenceTime.emit({action: this.action});
        }
        else {
          let timeMessage = (this.actions[this.action.index - 1].causeOperationalId == this.showInstructionTime && this.typePanel == 'event') || 
            this.actions[this.action.index - 1].withPriorAuthorization || this.actions[this.action.index - 1].actionType.typeId == environment.ce ||
            this.actions[this.action.index - 1].actionType.typeId == environment.co ||
            this.actions[this.action.index - 1].actionType.typeId == environment.verification_action ? 'ocurrencia' : 'instrucción';
          this.changeErrorTime.emit({ text: 'La hora de ocurrencia de esta acción debe ser mayor o igual a el tiempo de ' + timeMessage + ' de la acción anterior.', type: 3 })
          // this.changeErrorTime.emit({ text: 'La hora de ocurrencia de esta acción debe ser mayor o igual a la de confirmación de la acción anterior.', type: 3 })
        }
      }else {
          this.changeOccurrenceTime.emit({action: this.action, dateTimeSelected: this.occurrenceTime, instructionTimeChecked: false});
      }
    }else {
      this.changeErrorTime.emit({ text: 'La hora de ocurrencia de esta acción debe ser mayor a la hora de instrucción.', type: 3 })
    }
  }

  confirmationTimeChecked() {
    this.confirmationTime = this.confirmationTime == undefined ? this.utils.convertDate(new Date()) : this.utils.convertDateFormatServer(this.confirmationTime);
    this.confirmationTime = this.action.confirmationTime == null ? this.utils.convertDateFormatServer(this.confirmationTime) : this.action.confirmationTime;
    this.instructionTime = this.action.instructionTime == null ? '0' : this.action.instructionTime;
    this.occurrenceTime = this.action.occurrenceTime == null ? '0' : this.action.occurrenceTime;
    let confirmationTimeBedore = this.actions[this.action.index - 1] != undefined ? this.actions[this.action.index - 1].confirmationTime != null ? 
      this.actions[this.action.index - 1].confirmationTime : '0' : '0';
    confirmationTimeBedore = confirmationTimeBedore != '0' ? this.utils.convertDateFormatServer(confirmationTimeBedore) : confirmationTimeBedore;

    if (Date.parse(this.confirmationTime) >= Date.parse(this.occurrenceTime) && Date.parse(this.confirmationTime) >= Date.parse(this.instructionTime)) {
      if(!this.checkValidationTime) {
        if(Date.parse(this.confirmationTime) >= Date.parse(confirmationTimeBedore)) {
          this.action.confirmationTimeChecked = true;
          this.action.confirmationTime = this.action.confirmationTime == null ? this.confirmationTime : this.action.confirmationTime;
          this.action.occurrenceTime = this.action.occurrenceTime == null ? this.confirmationTime : this.action.occurrenceTime;
          this.action.instructionTime = this.action.instructionTime == null ? this.confirmationTime : this.action.instructionTime;
          this.action.instructionTimeChecked = this.action.instructionTime != null ? true : this.action.instructionTimeChecked;
          this.action.occurrenceTimeChecked = this.action.occurrenceTime != null ? true : this.action.occurrenceTimeChecked;
          if (this.action.actionType.typeId == environment.co || this.action.actionType.typeId == environment.pvq ||
            this.action.actionType.typeId == environment.cop || this.action.actionType.typeId == environment.ms) {
              this.action.statusTypeId = environment.type_values.statusEjecutadaAction; 
          }
          this.cleanErrorTime.emit(true);
          this.validateInstructionTimeVisible();
          let positionActionLocked = this.editUtils.findLockedActionOrder(this.actions)
          this.actions = this.editUtils.lockActionTimes(this.actions, positionActionLocked);
          this.changeConfirmationTime.emit({action: this.action});
        }else {
          this.changeErrorTime.emit({ text: 'La hora de confirmación de esta acción debe ser mayor o igual a la de confirmación de la acción anterior.', type: 3 })
        }
      }else {
        this.changeConfirmationTime.emit({action: this.action, dateTimeSelected: this.confirmationTime, instructionTimeChecked: false});
      }
    }
    else
      this.changeErrorTime.emit({ text: 'La hora de confirmación de esta acción debe ser mayor o igual a la de ocurrencia o de instruccíon.', type: 3 })
  }

  additionalFieldsData(event) {
    this.additionalFieldsDataEmit.emit(event);
  }

  openTooltip(event) {
    if (this.agent == null || this.agent == undefined || this.agent == '') {
      event.cancel = true;
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    let value: SimpleChange = changes.elements;
    if (!isNullOrUndefined(value)) {
      if (!isNullOrUndefined(changes['elements'].currentValue) && changes['elements'].currentValue != '') {
        this.setAgent();
        let elementsType = this.elements.find(item => item.elementId == this.action.elementId);
        if (!isNullOrUndefined(elementsType)) {
          this.action.elementType = elementsType.elementType;
        }
        if (this.typePanel != "typicalsFlows") 
          this.validateCompanyInit();
      }
    }
    let actionSelectect = !isNullOrUndefined(this.action.transitions) ? this.action.transitions.find(item => item.id == this.action.actionTypeId) : undefined;
    this.selectedAction = !isNullOrUndefined(actionSelectect) ? actionSelectect.value : 'Seleccione acción';
    if (changes['actions'] != undefined) {
      if (changes['actions'].currentValue && (this.activateComboAction || this.activateComboElement)) {
        this.searchActionTypeId();
      }
    }
  }

  setAgent() {
    if (this.action != null && this.action.elementId != null) {
      let element = this.elements.find(item => item.elementId == this.action.elementId);
      this.agent = element != undefined ? element.company : '';
      this.agentTooltip = element != undefined ? element.companyName : '';
    }
  }

  searchActionTypeId() {
    if (!isNullOrUndefined(this.action.transitions)) {
      let position = this.actions.indexOf(this.action);
      let found: any = this.actions[position].transitions.findIndex(item => item.id == this.action.actionTypeId);

      this.action.actionTypeId = found != -1 ? this.action.actionTypeId : null;
      if (isNullOrUndefined(this.comboboxTransitions)) { this.comboboxTransitions = this.$comboboxTransitions }
      if (found == -1)
        if (!isNullOrUndefined(this.comboboxTransitions)) {
          this.comboboxTransitions.clean();
          this.comboboxTransitions.value = this.action.actionTypeId;
        }
      setTimeout(() => {
        $("draggable-content-edit").click();
      }, 1000);
    }

  }

  activateComboActions() {
    if (this.activateComboAction) {
      this.comboboxTransitions = this.$comboboxTransitions;
      this.searchActionTypeId();
    }
    this.activateComboAction = !this.activateComboAction;
    this.activateComboElement = false;
  }

  activateComboElements() {
    if (this.activateComboElement) {
      this.comboboxTransitions = this.$comboboxTransitions;
    }
    this.activateComboAction = false;
    this.activateComboElement = !this.activateComboElement;
  }

  updateCneZoneEvent(action) {
    this.updateCneZone.emit(action);
  }
}
