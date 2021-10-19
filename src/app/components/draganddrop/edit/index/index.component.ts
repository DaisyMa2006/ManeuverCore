import { Component, OnInit, Input, Output, ViewChild, ViewChildren, QueryList, EventEmitter, AfterViewInit, ElementRef, SimpleChanges, SimpleChange, OnDestroy } from '@angular/core';
import { ActionsModel, CreateActionsParams } from '../../../../model/Actions.model';
import { ElementControllerService } from '../../../../db/controller/element.controller.service';
import { MatrixControllerService } from '../../../../db/controller/matrix.controller.service';
import { ElementActionTypeControllerService } from '../../../../db/controller/elementactiontype.controller.service';

import ShowHideOptions from '../../../../utils/template/ShowHideOptions';
import { FlowServiceEvent } from '../../../../events/flow.service.Event';
import { DragManeuverServiceEvent } from '../../../../events/drag-maneuver.service.Event';
import { ActionsServiceEvent } from '../../../../events/actions.service.Event'
import { LocalStorageService } from '../../../../api/services/local-storage.service';
import { SignalRService } from '../../../../events/signalr.service';
import { ActionService } from '../../../../api/services/sio/action.service';

import Utils from '../../../../utils/utils';
import CreateUtils from '../../../../utils/template/create';
import EditUtils from '../../../../utils/template/edit';
import ElementsResctrictionsUtils from '../../../../utils/template/elements-restrictions';
import MultiSortableUtils from '../../../../utils/multisortable';
import { environment } from '../../../../../environments/environment';
import { Subscription } from 'rxjs';

import { LockedEditComponent } from '../locked-edit/locked-edit.component';
import { DraggableContentEditComponent } from '../content/content.component';
import { DraggableElementsEditComponent } from '../elements/elements.component';
import { TimeAutomaticComponent } from '../../../time-automatic/time-automatic.component';
import { ConsignacionesModel } from 'src/app/model/consignaciones.model';
import { Guid } from "guid-typescript";
import { isNullOrUndefined } from 'util';
import { LoadingScreenService } from '../../../../api/services/sio/loading-screen.service';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { ElementModel } from '../../../../model/element.model'
import { ElementsService } from 'src/app/api/services/sio/elements.service';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { DatePipe } from '@angular/common';
import { FlowService } from 'src/app/api/services/sio/flow.service';
import { ElementActionTypeService } from 'src/app/api/services/sio/element-action-type';
import additionalFieldsUtils from 'src/app/utils/template/additionalFieldsUtils';
import { errorTooltipModel } from 'src/app/model/error-tooltip.model';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { CreateTypicalsActionsParams } from 'src/app/model/TypicalActions.model';
import CreateTypicalFlowsUtil from '../../../../utils/template/createTypicalFlow';
import { TypicalFlowService } from 'src/app/api/services/sio/typical-flow.service';
import { TypeValueModel } from 'src/app/model/TypeValue';
import { SidebarComponent } from '@syncfusion/ej2-angular-navigations';
import { AdditionalFieldsConsignmentComponent } from 'src/app/components/additional-fields-consignment/additional-fields-consignment.component';
import { AdditionalFieldsSettledComponent } from 'src/app/components/additional-fields-settled/additional-fields-settled.component';
import Utilities from 'src/app/utils/utilities';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import { ModalEditTimesComponent } from '../../modal-edit-times/modal-edit-times.component';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';
import { AdditionalFieldsUnavailabilityComponent } from 'src/app/components/additional-fields-unavailability/additional-fields-unavailability.component';
import { CneZoneService } from 'src/app/api/services/sio/cne-zone.service';
import * as moment from 'moment';
import { IndexedDbServiceEvent } from 'src/app/events/indexedDb.service.Event';
import { FiltersZoneModel } from 'src/app/model/filters-zone.model';
import { ModalValidateActionComponent } from 'src/app/components/modal-validate-action/modal-validate-action.component';

declare var require: any;
var $ = require('jquery');

declare const deepEqual: any;
const equal = require('deep-equal');

@Component({
  selector: 'draggable-edit',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class DraggableEditComponent implements OnInit, AfterViewInit, OnDestroy {
  public id: Guid;
  @Input() private flowId: string;
  @Input() elementsPartners: Array<any> = [];
  @Input() typePanel: string;
  @Input() validated: any;

  private _actions: Array<any>;
  statusCompare: string;
  user: object;
  flow: any;
  get actions(): Array<any> {
    return this._actions;
  }
  @Input() set actions(actions: Array<any>) {
    this._actions = this.editUtils.blockTimesOrder(actions);
  }

  private _date: string;
  get date(): string {
    return this._date;
  }
  @Input() set date(date: string) {
    this._date = this.utils.convertDate(date);
  }

  private _endDate: string;
  get endDate(): string {
    return this._endDate;
  }
  @Input() set endDate(date: string) {
    this._endDate = this.utils.convertDate(date);
  }
  @Input() private PriorAuthorizationValue = false;
  @Input() flowStatus;
  @Input() private switchWasClicked: boolean;
  @Input() consignmentListData: Array<ConsignacionesModel>;
  @Input() checkValidationTime: boolean;
  @Input() isEditing;
  @Input() isCreatedStatus = true;
  @Input() dateFilterConsignment;
  @Input() openActionsByGroup;
  @Input() actionGroupSelected;
  @Input() causesActivedByPanel;
  @Input() matrixActionCause;
  @Input() matrixDetailedCausesSystems;
  @Input() systemsInDb;
  @Input() actionsByGroupAction;
  @Output() onValidateAction = new EventEmitter();
  @Output() originalActions = new EventEmitter();
  @Output() sendActionsTimeToEdit = new EventEmitter();
  @Output() private changeStartDateEvent = new EventEmitter();
  @Output() priorAuthorizationWasClickedIndex = new EventEmitter();
  @Output() changeActions = new EventEmitter();
  @Output() private changeFieldsActions = new EventEmitter();
  @Output() private disabledButtonSave = new EventEmitter();
  @Output() sendDisabledButtonSaveAddCreate = new EventEmitter();
  @Output() private elementsPersistInDb = new EventEmitter();

  @Output() private onChangeEndDate = new EventEmitter();
  @Output() updateCneZone = new EventEmitter();
  @Output() allElementsInDb = new EventEmitter();
  @ViewChild('liactions', {static: false}) $liactions: ElementRef;
  @ViewChild('associatedTimes', {static: false}) $associatedTimes: TimeAutomaticComponent;
  @ViewChild(ModalEditTimesComponent, {static: false}) $timeActionModal: ModalEditTimesComponent;
  @ViewChild('actionLocked', {static: false}) $actionLocked: LockedEditComponent;
  @ViewChild(AdditionalFieldsConsignmentComponent, {static: false}) $additionalfieldsconsignment: AdditionalFieldsConsignmentComponent;
  @ViewChild(AdditionalFieldsSettledComponent, {static: false}) $additionalfieldsSettledNumbers: AdditionalFieldsSettledComponent;
  @ViewChild(AdditionalFieldsUnavailabilityComponent, {static: false}) $additionalFieldsUnavailability: AdditionalFieldsUnavailabilityComponent;
  @ViewChild(DraggableContentEditComponent, {static: false}) $contentEditFuntions: DraggableContentEditComponent;
  @ViewChildren(DraggableContentEditComponent) public $content: QueryList<DraggableContentEditComponent>;
  @ViewChildren(DraggableElementsEditComponent) private $elements: QueryList<DraggableElementsEditComponent>;
  @ViewChild('sidebar', { static: false }) sidebar: SidebarComponent;
  @ViewChild(ModalValidateActionComponent, { static: false }) modalValidateLinks: ModalValidateActionComponent;

  private utils: any;
  createUtils: any;
  private editUtils: any;
  private elementsResctrictionsUtils: any;
  private multiSortableUtils: any;
  selectedElements: Array<any> = [];
  private elementsCollapsed = false;
  private loadInit: boolean = false;
  private showHideOptions: any;
  private cndChangeTime = false;
  private actionCND: ActionsModel;
  private templateStatusTypeId: string;
  blockComponent = false;
  private additionalFiledsUtils: any;
  matrices: Array<any> = [];
  links: Array<any> = [];
  sioAlert: any
  additionalField: Array<Array<any[4]>> = [];
  hiddenActionFilter = false;
  panels;
  showOptions = false;
  private ce = environment.ce;
  private co = environment.co;
  private ms = environment.ms;
  private c = environment.c;

  public type: string = 'Over';
  public width: string = '290px';
  public height: string = '290px';
  public position: string = 'Right';

  selectedAction = false;
  selectedActionArray: Array<boolean> = [];
  actionsModelTimeAutomatic: any;

  actionsSelected: any;
  statusTypeValues: any;
  selectedActionIndex: Array<number> = [];
  indexAction: number;
  allElements: Array<ElementModel>;
  initialActions: Array<any> = [];
  elements: Array<any> = [];
  elementsForPersistInDB: Array<any> = [];
  allTransitions: Array<any> = [];
  statusAction;
  lastActionsInDb: Array<any> = [];
  detailedCausesActived: Array<any> = [];
  detailedCauses: Array<TypeValueModel> = [];
  elementsType: Array<TypeValueModel> = [];
  callTypicalsOrHistoricals: boolean = false;
  endValidateTransitions: boolean = true;
  disabledDragActions: boolean = false;
  valueChangeSuscriptionFlow: any = undefined;
  numberActionSelected: boolean = false;
  openElements: boolean = false;
  utilities = new Utilities();
  flowSubscription: Subscription;
  indexedDbSuscription: Subscription;
  updateAdditionalFields: Subscription;
  saveFlagFlow: boolean = false;
  private createTypicalFlowsUtil;
  indexActionForChangeCnd: any = -1;
  verificationNoteValue = '';
  indexActionForVerificationNote;
  verificationAction = environment.verification_action;
  statusActionCompareStatus: string = environment.type_values.statusValidatedAction;
  checkedAllActions: boolean = false;

  constructor(
    private typeValuesService: TypeValuesService,
    private datePipe: DatePipe,
    private sioAlertService: SioAlertService,
    private maneuverService: ManeuversService,
    private elementControllerService: ElementControllerService,
    private matrixControllerService: MatrixControllerService,
    private elementsService: ElementsService,
    private localStorageService: LocalStorageService,
    private elementActionTypeControllerService: ElementActionTypeControllerService,
    private signalRService: SignalRService,
    private actionService: ActionService,
    private flowServices: FlowService,
    private flowServiceEvent: FlowServiceEvent,
    private dragManeuverServiceEvent: DragManeuverServiceEvent,
    private actionsServiceEvent: ActionsServiceEvent,
    private loadingScreenService: LoadingScreenService,
    private elementActionTypeService: ElementActionTypeService,
    private typicalFlowService: TypicalFlowService,
    private auth: AuthenticationService,
    private cneZoneService: CneZoneService,
    private indexedDbServiceEvent: IndexedDbServiceEvent,) {
    this.createTypicalFlowsUtil = new CreateTypicalFlowsUtil(elementControllerService);
    this.utils = new Utils();
    this.additionalFiledsUtils = new additionalFieldsUtils;
    this.showHideOptions = new ShowHideOptions();
    this.createUtils = new CreateUtils(elementControllerService);
    this.editUtils = new EditUtils();
    this.elementsResctrictionsUtils = new ElementsResctrictionsUtils(this.elementActionTypeControllerService);
    this.multiSortableUtils = new MultiSortableUtils();
    this.sioAlert = new sioAlertMessage(sioAlertService);
  }

  ngOnDestroy(): void {
    if (!isNullOrUndefined(this.flowSubscription)) {
      this.flowSubscription.unsubscribe();
    }
    if (!isNullOrUndefined(this.indexedDbSuscription)) {
      this.indexedDbSuscription.unsubscribe();
    }
  }

  ngOnInit() {
    this.getElementsType();
    this.onChangeStatusTypeId();
    this.getDependencies();
    this.getDetailedCauses();
    this.multiSortableUtils.load();
    this.loadingScreenService.startLoading();

    this.typeValuesService.getbytype(environment.type_values.statusAction).then((data => {
      this.statusTypeValues = data;
    }))
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    this.typeValuesService.getbytype(environment.type_values.statusAction)
      .then((data) => {
        this.statusAction = data;
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    this.elementActionTypeService.getElementActionType()
      .then((data) => {
        this.allTransitions = data;
        this.actionsServiceEvent.transitionsActions('getAllTransitions');
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    this.typeValuesService.getbytype(environment.type_values.originType).then((data) => {
      this.panels = data;
    })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });

    this.actionsServiceEvent.onchangeValidateTransitions.subscribe({
      next: (data: any) => {
        if (data == "validateTransitionsInit") {
          this.validationTransitionAllActions();
        }
      }
    });
    this.statusCompare = environment.created;
    let flowServiceByPanel = this.typePanel != "typicalsFlows" ? this.flowServices : this.typicalFlowService;
    this.setSuscribes(flowServiceByPanel);
    this.user = this.auth.user();//obtiene la información de loggin del usuario
  }

  getDependencies() {
    this.typeValuesService.getDependenciesMatrix(environment.type_values.elementDetailedCause)
      .then(data => {
        this.detailedCausesActived = data;
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  getElementsType() {
    this.typeValuesService.getbytype(environment.type_values.elementsType).then(data => {
      this.elementsType = data;
    })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  getDetailedCauses() {
    this.typeValuesService.getbytype(environment.type_values.detailedCauses)
      .then(data => {
        this.detailedCauses = data.filter(item => !item.disabled);
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  validationTransitionAllActions() {
    if (this.actions.length > 0) {
      this.actions = this.createUtils.removeAllErrorsTransitions(this.actions);
      this.actions.forEach((action, i) => { this.validateTransitions(action, action.index, i); });
    }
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
    this.getAllElements();
    this.blockTimesOrder();
  }

  //metodo que se subscribe a cambios en el flujo de maniobra inicialmente
  setSuscribes(flowServiceByPanel) {
    this.flowSubscription = flowServiceByPanel.flowObservable.subscribe((value) => {
      if (value != null) {
        this.flow = value;
      }
      let compareChangeSuscriptionFlow = equal(this.valueChangeSuscriptionFlow, value);
      if (!isNullOrUndefined(value) && (!this.loadInit || !compareChangeSuscriptionFlow)) {
        this.valueChangeSuscriptionFlow = value;
        this.loadInit = true;
        this.loadInitial(value);
      }
    })
  }

  loadInitial(flow) {
    this.actionsServiceEvent.onchangeTransitionsActions.subscribe({
      next: (data: any) => {
        if (data == 'getAllTransitions') {
          this.actions = JSON.parse(JSON.stringify(flow.actions));
          this.getMatrixByCollectionIndexWithTargets()
          this.setTransitionWhenLoadActions()
          if (this.typePanel != "typicalsFlows") {
            this.signalRService.broadCastListener(`EditActions_${this.flowId}`, this.editModeListenerAction, this);
            this.signalRService.broadCastListener(`UnlockedActions`, this.searchLockedActions, this);
            this.actions.forEach((action, i) => {
              action.position = i.toString();
            })
            this.actions = this.disabledDragActions ? this.actions.map(item => { item.disabledAction = true; return item }) : this.actions;
          }
          setTimeout(() => {
            let positionActionLocked = this.editUtils.findLockedActionOrder(this.actions)
            this.actions = this.editUtils.lockActionTimes(this.actions, positionActionLocked)
            this.initialActions = JSON.parse(JSON.stringify(this.actions));
            this.originalActions.emit(this.initialActions);
          }, 100);
        }
      }
    });
  }

  searchLockedActions(data: any) {
    if (data.length == 0) { return; }
    let found;
    this.actions.forEach(action => {
      found = data.findIndex(item => item == action.id)
      if (found != -1) {
        action = this.unlockedActions(action)
      }
    })
  }

  unlockedActions(action) {
    action.lockedByActionId = null;
    action.locked = false;
    return action
  }

  setTransitionWhenLoadActions() {
    this.actions.forEach(action => {
      if (!isNullOrUndefined(action.elementId) || !isNullOrUndefined(action.actionTypeId)) {
        let transitions = this.getTransitionsByAction(action.elementTypeId, action.actionType.typeId);
        if (transitions !== undefined) {
          action.transitions = transitions;
        }
      }
    });
  }

  valueChangeStartDate(event: any, index: any) {
    if (event.index === 0) {
      this.valueChangeScheduledStartDateFirstAction(event);
    }
    this.createUtils.changeScheduleStartDateOtherActions(this.actions, event)
      .then((otherActions: any) => {
        this.actions = otherActions;
        this.valueChangeScheduledStartDate(this.actions)
          .then((actions: Array<ActionsModel>) => {
            this.actions = actions;
            if (this.actions[event.index - 1] !== undefined) {
              const changedAction = this.actions.find(item => item.id == event.id);
              const changedUpperAction = [...this.actions].reverse().find(item => item.index < event.index && item.index !== -1);
              this.valueChangeScheduledDateBefore(changedUpperAction, changedAction);
            }
            
            if(isNullOrUndefined(this.updateAdditionalFields)) {
              this.setElementCausingByAction();
            }
            this.actionsServiceEvent.aditionalFields(index);
          })
      })
  }

  valueChangeFlowStatus(flowStatusTypeId) {
    if (this.flowStatus != flowStatusTypeId) {
      this.flowStatus = flowStatusTypeId;
      this.getLastActionsByElements("changeStatus");
    }
  }

  valueChangeScheduledStartDateFlow(ScheduledStartDate) {
    this.date = ScheduledStartDate;
    this.getLastActionsByElements("changeDate");
  }

  valueChangeScheduledStartDateFirstAction(action: ActionsModel) {
    this.dragManeuverServiceEvent.dateChangeScheduleStart(action.scheduledStartDate);
    this.endDate = this.utils.convertDateToNumber(action.scheduledStartDate) > this.utils.convertDateToNumber(this.endDate) ? moment(action.scheduledStartDate).add(5, 'm').format('MM/DD/YYYY HH:mm:ss') : this.endDate;
    this.date = action.scheduledStartDate;
  }

  valueChangeScheduledStartDate(actions: Array<ActionsModel>) {
    return new Promise((resolve, reject) => {
      this.removeErrors();
      this.actions = this.createUtils.removeAllErrorsTransitions(this.actions);
      this.actionsServiceEvent.onchangeValidateTransitions.subscribe({
        next: (data: any) => {
          let errorAction = this.actions.find(item => item.error);
          if (data == "changeScheduledStartDate" && isNullOrUndefined(errorAction)) {
            this.actions.forEach((action, i) => { this.validateTransitions(action, action.index, i) });
            this.actionsServiceEvent.showTransitionsErrors(true);
          }
        }
      });
      this.getLastActionsByElements("changeDate");
      this.validateScheduledStartDateForAllActions();
      const endDate = this.utils.convertDateToNumber(this.endDate);
      this.actions.forEach(action => {
        const date = this.utils.convertDateToNumber(action.scheduledStartDate);
        if (date > endDate) {
          this.onChangeEndDate.emit(action.scheduledStartDate);
        }
      });
      resolve(actions);
    });
  }

  valueChangeScheduledDateBefore(antionBefore: ActionsModel, action: ActionsModel) {
    const dateBefore = this.utils.convertDateToNumber(antionBefore.scheduledStartDate);
    const dateNow = this.utils.convertDateToNumber(action.scheduledStartDate);
    const actionIndex = this.actions.findIndex(item => item.id == action.id);
    if (dateNow < dateBefore) {
      action.error = true;
      this.disabledEnabledButtonSave();
      const data = 4
      this.searchErrorComponent(data, actionIndex, this.actions[actionIndex].id);
    } else {
      this.disabledEnabledButtonSave();
    }
  }

  validateScheduledStartDateForAllActions() {
    if (this.actions.length == 1) {
      return
    }
    this.actions.forEach((action, i) => {
      if (i > 0) {
        let actionsReverse = this.actions.map(actionItem => actionItem).reverse();
        const upperActiveAction = actionsReverse.find(item => item.index < this.actions[i].index && item.index != -1);
        if (upperActiveAction) {
          this.valueChangeScheduledDateBefore(upperActiveAction, action);
        }
      }
    });
  }

  editModeListenerAction(actions: any) {
    this.actionsServiceEvent.changeTime(true);
    actions.forEach(action => {
      let selectedAction = this.actions[action.order].selected;
      this.actions[action.order] = action;
      this.actions[action.order].daysBetween = this.utils.betweenTwoDates(this.flow.startDate, action.scheduledStartDate);
      this.actions[action.order].selected = selectedAction;
      this.unlockedAction(action);
      this.validateCompanyInit(action.order);
      this.actions[action.order].statusType = this.statusTypeValues.filter(item => item.id == action.statusTypeId)[0];//No borrar funcionalidad de estados en acciones
      let transitions = this.getTransitionsByAction(this.actions[action.order].elementTypeId, this.actions[action.order].actionType.typeId);
      if (!isNullOrUndefined(transitions)) {
        this.actions[action.order].transitions = transitions;
      }

    });
    this.actions = this.editUtils.blockTimesOrder(this.actions);
    if (this.cndChangeTime) {
      this.actionCNDchange();
      this.cndChangeTime = false;
    }
    //valida la acción en estado ejecutada y obtiene siguiente posición para posicionar scroll
    let arrayStatusEjecutadaAction = actions.filter(item => item.statusTypeId == environment.type_values.statusEjecutadaAction);
    if (arrayStatusEjecutadaAction.length > 0) {
      this.$contentEditFuntions.$body.validatePositionIndex(arrayStatusEjecutadaAction[0].order + 1);
    }
    this.actions.forEach((action, i) => {
      action.index = i;
    })
    const orderActionLocked = this.editUtils.findLockedActionOrder(this.actions);
    this.actions = this.editUtils.lockActionTimes(this.actions, orderActionLocked);
  }

  //Valida si el elemento pertenece al agente logueado
  validateCompanyInit(order) {
    if (this.elements.length > 0 && this.actions.length > 0) {
      let element = this.elements.find(item => item.id == this.actions[order].elementId);
      //validación de edición de tiempos solo si el agente del usuario logueado es igual al agente del elemento
      this.actions[order].validationCompany = (this.user['companies'].companiaID == element.companyId);
    }
  }

  clone(event: any) {
    let lastIndexActions = this.actions.length - 1;
    let actionsIndexArray = this.getIndexManyActions(this.actions.findIndex(actionIndex => actionIndex.index == event));
    actionsIndexArray.forEach(indexAction => {
      let actionToClone = Object.assign({}, this.actions[indexAction]);
      actionToClone.occurrenceTime = null;
      actionToClone.occurrenceTimeChecked = false;
      actionToClone.instructionTime = null;
      actionToClone.instructionTimeChecked = false;
      actionToClone.confirmationTime = null;
      actionToClone.confirmationTimeChecked = false;
      actionToClone.id = Guid.create().toString();
      actionToClone.isNew = true;
      actionToClone.selected = false;
      actionToClone.error = false
      actionToClone.errorData = undefined;
      actionToClone.errorIndex = undefined;
      actionToClone.errorType = null;
      this.actions.push(actionToClone);
    });
    this.changeActionIndex(lastIndexActions);
    this.actions.forEach((action, index) => {
      action.position = index.toString();
      this.validateTransitions(action, action.index, index);
    });

    // let indexAction = this.actions.findIndex(actionIndex => actionIndex.index == event);
    // if (indexAction != - 1) {
    //   let actionToClone = Object.assign({}, this.actions[indexAction]);
    //   actionToClone.occurrenceTime = null;
    //   actionToClone.occurrenceTimeChecked = false;
    //   actionToClone.instructionTime = null;
    //   actionToClone.instructionTimeChecked = false;
    //   actionToClone.confirmationTime = null;
    //   actionToClone.confirmationTimeChecked = false;
    //   this.actions.splice((indexAction + 1), 0, actionToClone);
    //   this.actions[indexAction + 1].id = Guid.create().toString();
    //   this.actions[indexAction + 1].isNew = true;
    //   this.actions[indexAction + 1].selected = false;
    //   this.changeActionIndex(indexAction);
    // }
  }

  getIndexManyActions(indexInit) {
    let actionsIndex = [];
    actionsIndex.push(indexInit);
    this.actions.forEach((action, i) => {
      if(action.selected && isNullOrUndefined(actionsIndex.find(actionIndex => actionIndex == i))) {
        actionsIndex.push(i);
      }
    });
    actionsIndex.sort(function(a, b) { return a - b; });
    return actionsIndex
  }

  changeActionIndex(position: any) {
    for (let i = position + 1; i < this.actions.length; i++) {
      this.actions[i].index = i;
      this.actions[i].order = this.actions[i].index;
    }
  }

  createActionWithDiferentElements(type: any, actionTypeId: any, consigmentId: any) {
    if (!isNullOrUndefined(this.selectedElements) && this.selectedElements.length > 0) {
      let selectedElements = !isNullOrUndefined(this.indexAction) ? this.selectedElements.slice().reverse() : this.selectedElements;
      selectedElements.forEach(element => {
        this.createAction(type, actionTypeId, consigmentId, element);
      });
    } else {
      this.createAction(type, actionTypeId, consigmentId, undefined);
    }
  }

  createAction(type: any, actionTypeId: any, consigmentId: any, elementSelected) {
    const actionsParams = this.typePanel == 'typicalsFlows' ? new CreateTypicalsActionsParams() : new CreateActionsParams();
    actionsParams.elementId = elementSelected;
    actionsParams.PriorAuthorizationValue = this.PriorAuthorizationValue;
    actionsParams.order = this.actions.length;
    actionsParams.type = type;
    actionsParams.actionTypeId = actionTypeId;
    actionsParams.consignmentId = consigmentId;
    actionsParams.isNew = true;
    if (this.typePanel == 'event')
      actionsParams.originPanelId = environment.actionOriginPanelIdEvents;
    else if (this.typePanel == 'maneuvers')
      actionsParams.originPanelId = environment.actionOriginPanelIdConsignments;

    // Consulta de elementos
    this.setElementsById(actionsParams);

    let transitions = this.actionsByGroupAction.find(item => item.typeId == type).actions;
    const length = !isNullOrUndefined(this.indexAction) ? this.indexAction + 1 : this.actions.length;

    if (this.typePanel != 'typicalsFlows') {
      let selectedActionPosition = this.actions.findIndex(item => item.selected);
      actionsParams.date = this.getActionDate(selectedActionPosition !== -1 ? selectedActionPosition : this.actions.length - 1);
    }
    actionsParams.index = length;

    // Llena el ActionModel incluyendo los elementos
    let action = this.typePanel == 'typicalsFlows' ? this.createTypicalFlowsUtil.createTypicalActionModel(actionsParams) : this.createUtils.createActionModel(actionsParams);
    action = this.validateTypeActionToHide(action, type);
    action.transitions = transitions;
    action.validation = false;
    action.statusTypeId = environment.type_values.statusCreateAction;
    !isNullOrUndefined(this.indexAction) ? this.actions.splice(length, 0, action) : this.actions = [...this.actions, action];
    if (!isNullOrUndefined(elementSelected)) {
      this.actions[action.index].elementType = this.elements.find(item => item.elementId === elementSelected).elementType;
    }
    this.actions = this.typePanel == 'typicalsFlows' ? this.createTypicalFlowsUtil.changeOrderIndexAction(this.actions) : this.createUtils.changeOrderIndexAction(this.actions);
    this.actions.forEach((actionItem, index) => {
      actionItem.position = index.toString();
      $(`#withPriorAuthorization${actionItem.index}`).prop('checked', actionItem.withPriorAuthorization);
    });
    this.removeErrors();
    if (isNullOrUndefined(this.updateAdditionalFields) && !isNullOrUndefined(this.indexAction)) {
      this.setElementCausingByAction();
    }

    if (this.endValidateTransitions)
      this.validateTransitionsNewActions();
    //Valida compañia al crear nuevas acciones
    this.validateCompanyInit(actionsParams.order);
    this.changeActions.emit(this.actions);
  }

  validateTransitionsNewActions() {
    do {
      this.validateTransitionsActions(this.actions.slice());
    } while (this.actions.find(item => !item.validation));
  }

  validateTransitionsActions(actions) {
    this.endValidateTransitions = false;
    actions.forEach((action, i) => {
      this.validateTransitions(action, action.index, i);
      if (i == this.actions.length - 1) {
        this.endValidateTransitions = true;
      }
    });
  }

  // Consulta de los elementos
  setElementsById(actionsParams: any) {
    if (!isNullOrUndefined(actionsParams.elementId)) {
      let data = this.elementsPartners.find(item => item.elementId == actionsParams.elementId);
      actionsParams.elementName = data.value;
      actionsParams.elementTypeId = data.elementType;
      actionsParams.elementCompanyName = data.companyName;
      actionsParams.elementCompanyShortName = data.company;
      actionsParams.system = data.system;
    }
    return actionsParams;
  }

  showActionOptions(event: any) {
    this.showOptions = event.checked;
    this.$content.forEach((content, i) => {
      content.$body.showOrHideOptions(i, this.showOptions);
    });
    this.showOptions = this.showHideOptions.validateStateButtonShowOptions(this.actions);
  }

  validateTypeActionToHide(data: any, type: any) {
    data.hidden = !(type === environment.co || type === environment.ms)
    return data;
  }

  changeAditionalElements(event: any) {
    if (this.typePanel != "typicalsFlows") {
      let elementsForPersistInDB = this.elementsForPersistInDB;
      let elements = this.elementsPartners;
      event.forEach(element => {
        const elementNew = elements.find(item => item.id == element.id);
        if (isNullOrUndefined(elementNew)) {
          elementsForPersistInDB.push(element.elementId);
        }
      });
      this.elementsPersistInDb.emit(this.elementsForPersistInDB);
      this.getLastActionsByElements(undefined);
    }
    this.elements = event;
    this.elementsPartners = this.elements.slice();
  }

  setPriorAuthorization(index: any) {
    this.actions.forEach(item => {
      $(`#withPriorAuthorization${item.index}`).prop('checked', item.withPriorAuthorization);
    })
  }

  disabledEnabledButtonSave() {
    const index = this.actions.findIndex(item => item.error);
    const transitionIsOk = (index != -1)
    this.disabledButtonSave.emit(transitionIsOk);
  }

  valueChangeTransition(event: any, index: any) {
    this.removeErrors();
    this.actions = this.createUtils.removeAllErrorsTransitions(this.actions);
    this.actions[index] = event;
    this.actions.forEach((action, i) => { this.validateTransitions(action, action.index, i); });
    if(isNullOrUndefined(this.updateAdditionalFields)) {
      this.setElementCausingByAction();
    }
  }

  valueChangeElement(event: any, index: any) {
    this.matrixControllerService.getTransitionsByTypeTransitions(event.actionType.typeId)
      .then((transitions) => {
        this.actions[index].transitions = transitions;
        this.removeErrors();
        this.actions = this.createUtils.removeAllErrorsTransitions(this.actions);
        this.actions[index].elementId = event.elementId;
        this.actions.forEach((action, i) => {
          this.validateTransitions(action, action.index, i);
          this.validateActionToBeElement();
          if (index == event.position && isNullOrUndefined(this.actions[index].actionTypeId)) {
            this.actions[index] = this.additionalFiledsUtils.clearFieldsInAction(this.actions[index]);
          }
        });
        if(isNullOrUndefined(this.updateAdditionalFields)) {
          this.setElementCausingByAction();
        }
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  valueChangeContentEmit(event) {
    this.actionsServiceEvent.aditionalFields(undefined);
    this.actionsServiceEvent.showTransitionsErrors(true);
  }

  onChangeAvailability() {
    if(isNullOrUndefined(this.updateAdditionalFields)) {
      this.setElementCausingByAction();
    }
    this.actionsServiceEvent.aditionalFields(undefined);
  }

  openModalAdditionalFieldsConsignmentEvent(dataModal) {
    switch (dataModal.modal) {
      case 'Consignación': this.$additionalfieldsconsignment.show(dataModal.action, dataModal.panel);
        break;

      case 'Elemento Indisponible': this.$additionalFieldsUnavailability.show(dataModal.action);
        break;

      case 'settled': this.$additionalfieldsSettledNumbers.show(dataModal.action);
        break;
    }
  }

  valueChangePosition(event: any) {
    this.changePositionActionsSelected(event.start, event.end);
    this.removeErrors();
    this.changeTimeAssociatedPosition();
    this.actions = this.typePanel == "typicalsFlows" ? this.createTypicalFlowsUtil.changeOrderIndexAction(this.actions) : this.createUtils.changeOrderIndexAction(this.actions);
    this.actions = this.createUtils.removeAllErrorsTransitions(this.actions);
    this.actions.forEach((action, i) => {
      action.position = i.toString();
      this.validateTransitions(action, action.index, i);
    });
    this.actionsServiceEvent.showTransitionsErrors(true);
    if (this.typePanel == "typicalsFlows")
      this.actions[event.start].locked = false;
    else {
      const orderActionLocked = this.editUtils.findLockedActionOrder(this.actions);
      this.actions = this.editUtils.lockActionTimes(this.actions, orderActionLocked);
    }
    if(isNullOrUndefined(this.updateAdditionalFields)) {
      this.setElementCausingByAction();
    }
  }

  changePositionActionsSelected(startIndex, endIndex) {
    let selectedActions = this.actions.filter(actionSelected => actionSelected.selected || actionSelected.id == this.actions[endIndex].id);
    selectedActions.sort(function(a, b) { return a.index - b.index; });
    if(selectedActions.length > 1 && startIndex != endIndex) {
      let actionsPrevious = this.actions.slice(0, endIndex);
      actionsPrevious = actionsPrevious.filter(actionPrevious => !actionPrevious.selected);
      let actionsNext = this.actions.slice(endIndex + 1);
      actionsNext = actionsNext.filter(actionNext => !actionNext.selected);
      this.actions = actionsPrevious.concat(selectedActions.concat(actionsNext));
    }
  }

  setElementCausingByAction() {
    this.updateAdditionalFields = this.actionsServiceEvent.onChangeAditionalFields.subscribe({
      next: (position: any) => {
        if (isNullOrUndefined(position)) {
          this.actions = this.additionalFiledsUtils.equipoCausante(this.actions, this.elements);
        }
        else if (this.actions[position].actionTypeId == environment.noOperativo) {
          this.actions = this.additionalFiledsUtils.equipoCausante(this.actions, this.elements, position);
        }
        this.$content.forEach((content, index) => {
          if (this.actions[index].actionTypeId == environment.noOperativo) {
            content.$body.$additionalFieldsEdit.updateEquipoCausante(this.actions[index].equiposCausantes);
            content.$body.$additionalFieldsEdit.updateCneZoneField();
          }
        });
      }
    });
  }

  changeTimeAssociatedPosition() {
    let i = 0;
    let j = 1;
    for (i; i < this.actions.length; i++) {
      j = i + 1;
      for (j; j < this.actions.length; j++) {
        if (this.actions[i].parentTimeActionId == this.actions[j].id) {
          this.actions[i].order = this.actions[i].parentTimeActionId = this.actions[i].parentTypeTimeAssociatedId
            = this.actions[i].typeTimeAssociatedId = undefined;
          this.colorButtonAssociatedTimeAction(this.actions[i]);
        }
      }
    }
  }

  colorButtonAssociatedTimeAction(item: any) {
    if (isNullOrUndefined(item.parentTimeActionId)) {
      $(`#asociatedTimeEmpty${item.index}`).css({ display: 'none' });
      $(`#asociatedTimeFull${item.index}`).css({ display: 'inline' });
    } else {
      $(`#asociatedTimeEmpty${item.index}`).css({ display: 'inline' });
      $(`#asociatedTimeFull${item.index}`).css({ display: 'none' });
    }
  }

  additionalFieldsEmit(event) {
  }

  ngOnChanges(changes: SimpleChanges) {
    const value: SimpleChange = changes.PriorAuthorizationValue;
    if (this.switchWasClicked) {
      this.setAllPriorAuthorizationActions(value);
    }
    const elementsAdded: SimpleChange = changes.elements;
    if (elementsAdded != null) {
      this.elements = elementsAdded.currentValue;
    }
    
    if (changes['actions'] != undefined) {
      if (changes['actions'].currentValue) {
        this.actions = this.actions.map(actionItem => {actionItem.disabledAction = this.disabledDragActions; return actionItem});
      }
    }
  }

  setAllPriorAuthorizationActions(value: any) {
    this.actions.forEach(item => {
      if (!isNullOrUndefined(value)) {
        item.withPriorAuthorization = value.currentValue;
        $(`#withPriorAuthorization${item.order}`).prop('checked', item.withPriorAuthorization);
      }
    });
  }

  deleteAction(event) {
    this.removeErrors();
    let actionsIndexArray = this.getIndexManyActions(this.actions.findIndex(item => item.id == event.id));
    actionsIndexArray.forEach(position => {
      this.actions[position].active = false;
      this.actions[position].deleted = true;
      this.actions[position].selected = false;
      this.actions[position].locked = false;
    });

    const actionsDeleted = this.actions.filter(item => item.deleted);
    this.actions = this.typePanel == "typicalsFlows" ? this.createTypicalFlowsUtil.changeOrderIndexAction(this.actions) : this.createUtils.changeOrderIndexAction(this.actions);
    this.actions = this.createUtils.removeAllErrorsTransitions(this.actions);
    this.searchActionWithPriorAuthorization(this.actions);
    this.actions.forEach((action, index) => {
      if (!isNullOrUndefined(action.parentTimeActionId) && !isNullOrUndefined(actionsDeleted.find(actionDeleted => actionDeleted.id == action.parentTimeActionId))) {
        this.deleteAssociatedTimeInActions(action);
      }
      action.position = index.toString();
      this.validateTransitions(action, action.index, index);
    });

    // this.actions.forEach((action, index) => {
    //   action.position = index.toString();
    //   this.validateTransitions(action, action.index, index);
    // });
    this.actionsServiceEvent.showTransitionsErrors(true);
    this.changeActions.emit(this.actions);
    this.disabledEnabledButtonSave();

    this.actions = this.additionalFiledsUtils.equipoCausante(this.actions, this.elements);
    this.clearEquipoCausante(actionsDeleted);
    // this.actions = this.clearEquipoCausante(actionsDeleted);
    if (this.typePanel != "typicalsFlows")
      this.actions = this.editUtils.lockActionTimes(this.actions);
  }
  
  // deleteAction(event) {
  //   this.removeErrors();
  //   let position = this.actions.findIndex(item => item.id == event.id);

  //   this.actions[position].active = false;
  //   this.actions[position].deleted = true;
  //   this.actions[position].selected = false;
  //   this.actions[position].locked = false;

  //   const actionDeleted = this.actions.filter(item => item.deleted && item.id == event.id)[0];
  //   this.actions = this.typePanel == "typicalsFlows" ? this.createTypicalFlowsUtil.changeOrderIndexAction(this.actions) : this.createUtils.changeOrderIndexAction(this.actions);
  //   this.actions = this.createUtils.removeAllErrorsTransitions(this.actions);
  //   this.searchActionWithPriorAuthorization(this.actions);
  //   this.actions.forEach(action => {
  //     if (!isNullOrUndefined(action.parentTimeActionId) && action.parentTimeActionId === actionDeleted.id) {
  //       this.deleteAssociatedTimeInActions(action);
  //     }
  //   });

  //   this.actions.forEach((action, index) => {
  //     action.position = index.toString();
  //     this.validateTransitions(action, action.index, index);
  //   });
  //   this.actionsServiceEvent.showTransitionsErrors(true);
  //   this.changeActions.emit(this.actions);
  //   this.disabledEnabledButtonSave();

  //   this.actions = this.additionalFiledsUtils.equipoCausante(this.actions, this.elements);
  //   this.actions = this.additionalFiledsUtils.clearEquipoCausante(this.actions[position], this.actions, true);
  //   if (this.typePanel != "typicalsFlows")
  //     this.actions = this.editUtils.lockActionTimes(this.actions);
  // }

  validateAction(event){
    this.onValidateAction.emit(event);
  }

  searchActionWithPriorAuthorization(actions: any) {
    const withPriorAuth = actions.findIndex(item => item.withPriorAuthorization && item.active);
    if (withPriorAuth == -1) {
      this.priorAuthorizationWasClickedIndex.emit(false);
    }
  }

  deleteAssociatedTimeInActions(action: any) {
    action.order = action.parentTimeActionId = action.parentTypeTimeAssociatedId = action.typeTimeAssociatedId = undefined;
    this.colorButtonAssociatedTime();
  }

  clearEquipoCausante(actionsDelete) {
    actionsDelete.forEach(actionDelete => {
      this.actions = this.additionalFiledsUtils.clearEquipoCausante(actionDelete, this.actions, true);
    });
  }

  hiddenFilter() {
    this.hiddenActionFilter = !this.hiddenActionFilter;
  }

  priorAuthorizationIndex() {
    const index = this.actions.findIndex(item => item.withPriorAuthorization);
    if (index != -1) {
      this.priorAuthorizationWasClickedIndex.emit(true);
    } else {
      this.priorAuthorizationWasClickedIndex.emit(false);
    }
  }

  getTransitionsByCollectionIndex(typeId) {
    return new Promise((resolve) => {
      let id: string;
      switch (typeId) {
        case 'ce':
          id = environment.ce;
          break;
        case 'co':
          id = environment.co;
          break;
        case 'ms':
          id = environment.ms;
          break;
        case 'c':
          id = environment.c;
          break;
      }
      this.matrixControllerService.getTransitionsByTypeTransitions(id)
        .then((transitions) => {
          resolve(transitions);
        })
        .catch((error) => {
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    });
  }

  getTransitionsByCollectionIndexTypeId(typeId) {
    return new Promise((resolve) => {
      this.matrixControllerService.getTransitionsByTypeTransitions(typeId)
        .then((transitions) => {
          resolve(transitions);
        })
        .catch((error) => {
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    });
  }

  getMatrixByCollectionIndexWithTargets() {
    this.matrixControllerService.index()
      .then((matrixResponse: Array<any>) => {
        this.indexedDbSuscription = this.indexedDbServiceEvent.onLoadMatrix.subscribe({
          next: () => {
            const ids: Array<any> = this.localStorageService.getMatrixIds();
            ids.forEach((id, index) => {
              this.matrixControllerService.getMatrixByCollectionIndexWithTargets(index)
                .then((data) => {
                  this.matrices = [...this.matrices, { id, matrix: data }];
                })
                .catch((error) => {
                  this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
                });
            });
          }
        });

        if (matrixResponse.length > 0) {
          this.indexedDbServiceEvent.loadMatrix(true);
        }
      });
  }

  getActionDate(position) {
    if (position > 1 || isNaN(position)) {
      let actionsReverse = this.actions.map(i => i).reverse();
      const lastActiveAction = actionsReverse.find(item => item.index !== -1);
      if (lastActiveAction && isNaN(position)) {
        return lastActiveAction.scheduledStartDate;
      }
      const lastActiveActionIndex = this.actions.findIndex(item => item.id == lastActiveAction.id);
      if (position - 1 == lastActiveActionIndex) {
        return lastActiveAction.scheduledStartDate;
      }
      const upperAction = actionsReverse.find(item => item.index < this.actions[position].index && item.index !== -1);
      if (upperAction) {
        return upperAction.scheduledStartDate;
      }
    }
    return this.utils.convertDate(this.date);
  }

  showErrorsTransitions() {
    this.actionsServiceEvent.onChangeShowTransitionsErrors.subscribe({
      next: (data: any) => {
        for (let index = 0; index < this.actions.length; index++) {
          if(!isNullOrUndefined(this.actions[index].errorData)) {
            if (this.actions[index].error && !this.actions[index].errorData.errorInDB) {
              this.actions[index].errorData.errorInDB = false;
              let statusValue = this.statusAction.find(item => item.id == this.actions[index].statusTypeId);
              if (statusValue != undefined) {
                this.actions[index].errorData.status = statusValue.value
              }
              this.searchErrorComponent(this.actions[index].errorType, index, this.actions[index].id);
            } else if (this.actions[index].error && this.actions[index].errorData.errorInDB || this.actions[index].errorType == 3) {
              this.searchErrorComponent(this.actions[index].errorType, index, this.actions[index].id);
            }
          }
        }
      }
    });
  }

  showSpecificErrorsTransitions(dataError: any) {
    this.actionsServiceEvent.onChangeShowTransitionsErrors.subscribe({
      next: (data: any) => {
        for (let index = 0; index < this.actions.length; index++) {
          if (this.actions[index].error) {
            this.searchErrorComponent(dataError, index, this.actions[index].id);
          }
        }
      }
    });
  }

  searchErrorComponent(data: any, index: any, idAction: any) {
    const actionContent = this.$content.find(content => content.action.id == idAction);
    if (!isNullOrUndefined(actionContent)) {
      actionContent.$body.$error.onError(data);
    }
  }

  validateActionToBeElement() {
    setTimeout(() => {
      this.$content.forEach((content) => {
        content.$body.comboboxTransitions = content.$body.$comboboxTransitions;
        content.$body.searchActionTypeId();
      });
    }, 150);
  }

  removeErrors() {
    this.$content.forEach((content) => {
      content.action.errorType = null;
      content.$body.$error.clean();
    });
  }

  valueChangeElementSelected(elementId: any) {
    //codigo para seleccion de multiples elementos
    if (isNullOrUndefined(this.selectedElements.find(elementSelectedId => elementSelectedId == elementId))) {
      //agrego seleccion de card y pusheo al array de elements
      this.selectedElements.push(elementId);
    } else {
      //quito seleccion de card y borro elemento del array de elements
      this.selectedElements.splice(this.selectedElements.findIndex(elementSelectedId => elementSelectedId == elementId), 1);
    }
  }

  drop(event: CdkDragDrop<string[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
      this.valueChangePosition({ start: event.previousIndex, end: event.currentIndex });
    }
  }

  findElements(event: any) {
    let elementNew = false;
    event.forEach(elementItem => {
      const index = this.elements.findIndex(item => item.elementId == elementItem.elementId);
      if (index == -1) {
        elementNew = true;
        this.elements.push({
          elementId: elementItem.id,
          elementType: elementItem.elementType,
          value: elementItem.value,
          description: elementItem.description,
          company: elementItem.company,
          companyName: elementItem.companyName,
          system: elementItem.system,
          id: elementItem.id,
          disabled: 'false'
        });
      }
    });
    this.elements = JSON.parse(JSON.stringify(this.elements));
    this.elementsPartners = this.elements.slice();
    elementNew && this.typePanel != "typicalsFlows" ? this.getLastActionsByElements(undefined) : this.actionsServiceEvent.validateTransitions("validateActionsTypicalsOrHistoricals");
  }

  historicalsElementsReceive(event: any) {
    this.findElements(event);
  }

  typicalsElementsReceive(event: any) {
    this.findElements(event);
  }

  subsystemsElementsReceive(event: any) {
    this.findElements(event);
    this.loadingScreenService.stopLoading(); //inicia en subsystem.
  }

  getContentIndex(index: any, checkAllActions?) {
    if (index == -1 || isNullOrUndefined(index)) {
      return;
    }
    let positionActionToSelect = this.actions.findIndex(item => item.index == index);
    const value = this.actions[positionActionToSelect].selected;
    this.actions[positionActionToSelect].selected = !isNullOrUndefined(checkAllActions) ? checkAllActions : !value;
    this.indexAction = this.actions[positionActionToSelect].selected ? positionActionToSelect : undefined;
  }

  receiveActionsHistoricals(actionsElementsHistorical: any) {
    this.createActionTypicalsOrHistoricals(actionsElementsHistorical.actions);
    this.findElements(actionsElementsHistorical.elements);
  }

  receiveActionsTypicals(actionsElementsTypicals: any) {
    this.createActionTypicalsOrHistoricals(actionsElementsTypicals.actions);
    this.findElements(actionsElementsTypicals.elements);
  }

  receiveDisabledButtonSaveAddCreate(event: any) {
    this.sendDisabledButtonSaveAddCreate.emit(event);
  }

  createActionTypicalsOrHistoricals(typicalsOrHistoricals: any) {
    this.loadingScreenService.startLoading();
    this.actions = this.createUtils.removeAllErrorsTransitions(this.actions);
    this.callTypicalsOrHistoricals = true;
    this.addTipicalsOrHistoricals(typicalsOrHistoricals);

    this.actions = this.typePanel == "typicalsFlows" ? this.createTypicalFlowsUtil.changeOrderIndexAction(this.actions) : this.createUtils.changeOrderIndexAction(this.actions);
    this.actionsServiceEvent.onchangeValidateTransitions.subscribe({
      next: (data: any) => {
        if (data == 'validateActionsTypicalsOrHistoricals') {
          this.callTypicalsOrHistoricals = false;
          this.actions.forEach((action, i) => {
            this.validateTransitions(action, action.index, i);
          });
          this.loadingScreenService.stopLoading();
        }
      }
    });

    if(isNullOrUndefined(this.updateAdditionalFields)) {
      this.setElementCausingByAction();
    }
    this.actionsServiceEvent.aditionalFields(undefined);
    this.changeActions.emit(this.actions);
  }

  addTipicalsOrHistoricals(typicalsOrHistoricals: any) {

    typicalsOrHistoricals.forEach((action: any, index: any) => {
      this.indexAction = !isNullOrUndefined(this.indexAction) ? this.indexAction : this.actions.length - 1;
      const position = this.indexAction + index + 1;
      $(`#withPriorAuthorization${action.index}`).prop('checked', action.withPriorAuthorization);
      let elementAction = this.allElements.find(element => element.id == action.elementId);
      let transitions = this.getTransitionsByAction(elementAction.typeId, action.actionType.typeId);
      action = this.typePanel == "typicalsFlows" ? this.createTypicalFlowsUtil.createTypicalFlowAction(action.actionType.typeId,
        action.actionType.id, action.elementId, position, false, action.priorAuthorization,
        action.order, action.parentTimeActionId, action.parentTypeTimeAssociatedId,
        action.typeTimeAssociatedId, action.idAction) :
        this.createUtils.createAction(action.actionType.typeId, action.actionType.id,
          action.elementId, this.getActionDate(position), position, action.consigmentId,
          true, action.withPriorAuthorization, position, action.parentTimeActionId,
          action.parentTypeTimeAssociatedId, action.typeTimeAssociatedId, action.idAction);
      action.elementName = elementAction.name;
      action.elementTypeId = elementAction.typeId;
      action.elementCompanyName = elementAction.companyName;
      action.elementCompanyShortName = elementAction.companyShortName;
      action.system = elementAction.system;
      action = this.validateTypeActionToHide(action, action.actionType.typeId);
      action.transitions = transitions;
      action.deleted = false;
      if (this.typePanel != "typicalsFlows")
        action.statusTypeId = environment.type_values.statusCreateAction;
      if (action.actionTypeId == environment.verification_action) {
        action.description = typicalsOrHistoricals[index].description;
      }
      this.actions.splice(position, 0, action);
    });
  }

  valueChangeAssociatedTime(event) {
    this.$associatedTimes.showAssociationTimes(event);
  }

  receiveActionsInDraggableEdit(event) {
    this.actionsModelTimeAutomatic = event;
    this.sendActionsTimeToEdit.emit(this.actionsModelTimeAutomatic);
    let position = this.actions.findIndex(item => item.id == event.id);
    if (position == -1 && position != event.order)
      position = event.order;
    if (!isNullOrUndefined(this.actionsModelTimeAutomatic) && this.actions.length > 0) {
      this.actions[position].parentTimeActionId = this.actionsModelTimeAutomatic.parentTimeActionId;
      this.actions[position].parentTypeTimeAssociatedId
        = this.actionsModelTimeAutomatic.parentTypeTimeAssociatedId;
      this.actions[position].typeTimeAssociatedId = this.actionsModelTimeAutomatic.typeTimeAssociatedId;
      this.colorButtonAssociatedTime();
    }
    this.changeFieldsActions.emit(this.actions);
  }

  colorButtonAssociatedTime() {
    this.actions.forEach(item => {
      this.colorButtonAssociatedTimeAction(item);
    });
  }

  actionLockedModal(event: any) {
    this.$actionLocked.showModal(event);
  }

  valueChangeInstructionTime(event) {
    if (this.checkValidationTime) {
      let positionActionInArray = this.actions.findIndex(itemAction => itemAction.id == event.action.id);
      this.setTimesActions(positionActionInArray, event, 'instructionTime');
    } else {
      this.updateFieldsService(event.action, false);
    }
  }

  valueChangeOccurrenceTime(event) {
    if (this.checkValidationTime) {
      let positionActionInArray = this.actions.findIndex(itemAction => itemAction.id == event.action.id);
      this.setTimesActions(positionActionInArray, event, 'occurrenceTime');
    } else {
      if (event.action.causeOperationalId == environment.event && this.typePanel == 'event' && (event.action.actionType.typeId == environment.co || event.action.actionType.typeId == environment.pvq ||
        event.action.actionType.typeId == environment.cop || event.action.actionType.typeId == environment.ms)) {
        event.action.instructionTime = event.action.occurrenceTime;
        event.action.instructionTimeChecked = true;
        event.action.statusTypeId = environment.type_values.statusEnEjecucionAction;
      }
      this.updateFieldsService(event.action, false);
    }
  }

  valueChangeConfirmationTime(event) {
    if (this.checkValidationTime) {
      let positionActionInArray = this.actions.findIndex(itemAction => itemAction.id == event.action.id);
      this.setTimesActions(positionActionInArray, event, 'confirmationTime');
    } else {
      this.updateFieldsService(event.action, false);
    }
  }

  setTimesActions(positionActionInArray, infoActionToSet, timeSet) {
    let actionsToSetTime = this.actions.filter(actionSelected => actionSelected.selected);
    actionsToSetTime.push(infoActionToSet.action);
    actionsToSetTime.forEach(actionToSetTime => {
      if (infoActionToSet.instructionTimeChecked) {
        actionToSetTime.instructionTimeChecked = true;
      } else {
        this.cleanErrorInActions(actionToSetTime.id);
        switch (timeSet) {
          case 'instructionTime':
            if ((!actionToSetTime.disabledInstructionTime || (actionToSetTime.disabledInstructionTime && actionToSetTime.causeOperationalId == environment.event && this.typePanel == 'event')) && isNullOrUndefined(actionToSetTime.instructionTime)) {
              actionToSetTime.instructionTime = infoActionToSet.dateTimeSelected;
              actionToSetTime.statusTypeId = this.setStatusActionWhenSetTimes(timeSet, actionToSetTime);
              this.updateFieldsService(actionToSetTime, false);
            }
            break;
          case 'occurrenceTime':
            if (isNullOrUndefined(actionToSetTime.occurrenceTime)) {
              actionToSetTime.occurrenceTime = infoActionToSet.dateTimeSelected;
              actionToSetTime.occurrenceTimeChecked = true;
              actionToSetTime.confirmationTime = actionToSetTime.actionType.typeId == environment.ce || actionToSetTime.actionType.typeId == environment.c || actionToSetTime.actionTypeId == environment.verification_action ? actionToSetTime.occurrenceTime : null;
              actionToSetTime.confirmationTimeChecked = !isNullOrUndefined(actionToSetTime.confirmationTime);
              actionToSetTime.instructionTimeChecked = true;
              actionToSetTime.instructionTime = isNullOrUndefined(actionToSetTime.instructionTime) ? actionToSetTime.occurrenceTime : actionToSetTime.instructionTime;
              actionToSetTime.statusTypeId = this.setStatusActionWhenSetTimes(timeSet, actionToSetTime);
              let positionActionLocked = this.editUtils.findLockedActionOrder(this.actions);
              this.actions = this.editUtils.lockActionTimes(this.actions, positionActionLocked);
              this.updateFieldsService(actionToSetTime, false);
            }
            break;
          case 'confirmationTime':
            if (isNullOrUndefined(actionToSetTime.confirmationTime)) {
              actionToSetTime.confirmationTimeChecked = true;
              actionToSetTime.confirmationTime = infoActionToSet.dateTimeSelected;
              actionToSetTime.occurrenceTime = actionToSetTime.occurrenceTime == null ? actionToSetTime.confirmationTime : actionToSetTime.occurrenceTime;
              actionToSetTime.occurrenceTimeChecked = actionToSetTime.occurrenceTime != null ? true : actionToSetTime.occurrenceTimeChecked;
              actionToSetTime.instructionTime = isNullOrUndefined(actionToSetTime.instructionTime) ? actionToSetTime.confirmationTime : actionToSetTime.instructionTime;
              actionToSetTime.instructionTimeChecked = actionToSetTime.instructionTime != null ? true : actionToSetTime.instructionTimeChecked;
              actionToSetTime.statusTypeId = this.setStatusActionWhenSetTimes(timeSet, actionToSetTime);
              let positionActionLocked = this.editUtils.findLockedActionOrder(this.actions)
              this.actions = this.editUtils.lockActionTimes(this.actions, positionActionLocked);
              this.updateFieldsService(actionToSetTime, false);
            }
            break;
        }
      }
    });
    

    // for (let i = 0; i <= positionActionInArray; i++) {
    //   if (infoActionToSet.instructionTimeChecked) {
    //     this.actions[i].instructionTimeChecked = true;
    //   } else {
    //     this.cleanErrorInActions(i);
    //     switch (timeSet) {
    //       case 'instructionTime':
    //         if ((!this.actions[i].disabledInstructionTime || (this.actions[i].disabledInstructionTime && this.actions[i].causeOperationalId == environment.event && this.typePanel == 'event')) && isNullOrUndefined(this.actions[i].instructionTime)) {
    //           this.actions[i].instructionTime = infoActionToSet.dateTimeSelected;
    //           this.actions[i].statusTypeId = this.setStatusActionWhenSetTimes(timeSet, this.actions[i]);
    //           this.updateFieldsService(this.actions[i], false);
    //         }
    //         break;
    //       case 'occurrenceTime':
    //         if (isNullOrUndefined(this.actions[i].occurrenceTime)) {
    //           this.actions[i].occurrenceTime = infoActionToSet.dateTimeSelected;
    //           this.actions[i].occurrenceTimeChecked = true;
    //           this.actions[i].confirmationTime = this.actions[i].actionType.typeId == environment.ce || this.actions[i].actionType.typeId == environment.c || this.actions[i].actionTypeId == environment.verification_action ? this.actions[i].occurrenceTime : null;
    //           this.actions[i].confirmationTimeChecked = !isNullOrUndefined(this.actions[i].confirmationTime);
    //           this.actions[i].instructionTimeChecked = true;
    //           this.actions[i].instructionTime = isNullOrUndefined(this.actions[i].instructionTime) ? this.actions[i].occurrenceTime : this.actions[i].instructionTime;
    //           this.actions[i].statusTypeId = this.setStatusActionWhenSetTimes(timeSet, this.actions[i]);
    //           let positionActionLocked = this.editUtils.findLockedActionOrder(this.actions);
    //           this.actions = this.editUtils.lockActionTimes(this.actions, positionActionLocked);
    //           this.updateFieldsService(this.actions[i], false);
    //         }
    //         break;
    //       case 'confirmationTime':
    //         if (isNullOrUndefined(this.actions[i].confirmationTime)) {
    //           this.actions[i].confirmationTimeChecked = true;
    //           this.actions[i].confirmationTime = infoActionToSet.dateTimeSelected;
    //           this.actions[i].occurrenceTime = this.actions[i].occurrenceTime == null ? this.actions[i].confirmationTime : this.actions[i].occurrenceTime;
    //           this.actions[i].occurrenceTimeChecked = this.actions[i].occurrenceTime != null ? true : this.actions[i].occurrenceTimeChecked;
    //           this.actions[i].instructionTime = isNullOrUndefined(this.actions[i].instructionTime) ? this.actions[i].confirmationTime : this.actions[i].instructionTime;
    //           this.actions[i].instructionTimeChecked = this.actions[i].instructionTime != null ? true : this.actions[i].instructionTimeChecked;
    //           this.actions[i].statusTypeId = this.setStatusActionWhenSetTimes(timeSet, this.actions[i]);
    //           let positionActionLocked = this.editUtils.findLockedActionOrder(this.actions)
    //           this.actions = this.editUtils.lockActionTimes(this.actions, positionActionLocked);
    //           this.updateFieldsService(this.actions[i], false);
    //         }
    //         break;
    //     }
    //   }
    // }
  }

  cleanErrorInActions(idAction) {
    const actionContent = this.$content.find(content => content.action.id == idAction);
    actionContent.$body.$error.clean();
  }

  setStatusActionWhenSetTimes(timeSet, action, setStatusForOtherActions?) {
    let status = action.statusTypeId;
    if (timeSet == 'occurrenceTime') {
      if ((action.actionTypeId != environment.verification_action &&
        (action.actionType.typeId == environment.co || action.actionType.typeId == environment.pvq ||
          action.actionType.typeId == environment.cop || action.actionType.typeId == environment.ms)) || (action.causeOperationalId == environment.event && this.typePanel == 'event')) {
        status = environment.type_values.statusEnEjecucionAction;
      }
      if (action.actionType.typeId == environment.ce || action.actionType.typeId == environment.c ||
        action.actionTypeId == environment.verification_action) {
        status = environment.type_values.statusEjecutadaAction;
      }
    } else {
      if (action.actionType.typeId == environment.co || action.actionType.typeId == environment.pvq ||
        action.actionType.typeId == environment.cop || action.actionType.typeId == environment.ms) {
        status = timeSet == 'instructionTime' ? environment.type_values.statusEnEjecucionAction : environment.type_values.statusEjecutadaAction;
      }
    }
    return status;
  }

  unlockedAction(action) {
    let idFinishedAction = action.id;
    let found = this.actions.findIndex(item => item.lockedByActionId == idFinishedAction);
    if (found == -1) { return; }
    let validationTypeActionCeC = (action.actionType.typeId == environment.ce || action.actionType.typeId == environment.c) && action.occurrenceTimeChecked;
    let validationTypeActionCoMs = (action.actionType.typeId == environment.co || action.actionType.typeId == environment.ms) && action.confirmationTimeChecked;

    if (validationTypeActionCeC || validationTypeActionCoMs) {
      this.actions = this.setActionLockedParameter(this.actions, found)
    }
  }

  setActionLockedParameter(actions, position) {
    actions[position].locked = false;
    actions[position].lockedByActionId = null;
    return actions;
  }

  blockTimesOrder() {
    this.actions = this.typePanel == "typicalsFlows" ? this.editUtils.blockTimesOrderTypicalFlows(this.actions) : this.editUtils.blockTimesOrder(this.actions);
  }

  editAction(index: any) {
    let selectedActions = this.actions.filter(actionSelected => actionSelected.selected && actionSelected.id != this.actions[index].id);
    this.$timeActionModal.showModal(this.actions[index], selectedActions);
  }

  valueChangeTimeAction(action: any) {
    this.indexActionForChangeCnd = -1;
    this.actions[action.index] = action;
    this.actionCND = action;
    this.actionCNDchange();
    if (action.statusType.id == environment.type_values.statusValidatedAction) {
      this.indexActionForChangeCnd = action.index;
    }
  }

  updateFieldsService(action, changeTimeModal) {
    this.loadingScreenService.startLoading();
    this.actionService.updateFields(action, action.id)
      .then(() => {
        this.loadingScreenService.stopLoading();
        if (changeTimeModal) {
          this.cndChangeTime = true;
          this.actionCND = action;
          this.actionCNDchange();
        }
      })
      .catch((error) => {
        // TODO: Validar
        try {
          const response = error.json();
          if (response.data && response.data.length > 0) {
            this.links = response.data;
            this.modalValidateLinks.open();
            this.loadingScreenService.stopLoading();
          } else {
            this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
          }
        } catch (errorTry) {
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(errorTry));
        }
        this.loadingScreenService.stopLoading();

      });
  }

  actionCNDchange() {
    const data = 2;
    this.searchErrorComponent(data, this.actionCND.index, this.actionCND.id);
  }

  onChangeStatusTypeId() {
    this.flowServiceEvent.onChangeStatusTypeId.subscribe({
      next: (id: string) => {
        this.templateStatusTypeId = id;
        this.disableSortable();
      }
    });
  }

  disableSortable() {
    if (this.templateStatusTypeId === environment.approved || this.templateStatusTypeId === environment.inaction || this.templateStatusTypeId === environment.requested) {
      this.blockComponent = true;
      if (!this.hasPermission(environment.permissions.MANEUVER_EDITAR)) {
        this.actions = this.updateDragActions(this.isEditing, this.actions);
        this.blockComponent = true;
      } else {
        this.actions = this.updateDragActions(this.isEditing, this.actions);
      }
    } else {
      this.actions = this.updateDragActions(this.isEditing, this.actions);
      this.blockComponent = false;
    }
  }

  hideElements() {
    this.elementsCollapsed = !this.elementsCollapsed;
    if (this.elementsCollapsed) {
      $('#elementsBody').css({ display: 'none' });
    } else {
      $('#elementsBody').css({ display: 'block' });
    }
  }

  getLastAcionsTransitionsByElements(ElementsByAction: Array<any>, dateForConsult, flowStatusTypeId, flowId) {
    return new Promise((resolve) => {
      this.actionService.getLastAcionsTransitionsByElementsByScheduleStartDate(ElementsByAction, dateForConsult, flowStatusTypeId, flowId)
        .then((transitions) => {
          resolve(transitions);
        })
        .catch((error) => {
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    });
  }

  restoredAction(index: any) {
    this.actions[index].active = true;
    this.actions[index].deleted = false;
    this.actions[index].selected = true;
    this.removeErrors();
    this.actions = this.createUtils.removeAllErrorsTransitions(this.actions);
    this.actions = this.typePanel == "typicalsFlows" ? this.createTypicalFlowsUtil.changeOrderIndexAction(this.actions) : this.createUtils.changeOrderIndexAction(this.actions);
    this.actions.forEach((action, i) => { this.validateTransitions(action, action.index, i) });
    this.actionsServiceEvent.showTransitionsErrors(true);
    if (this.typePanel != "typicalsFlows") {
      let actionsReverse = this.actions.map(i => i).reverse();
      const changedUpperAction = actionsReverse.find(item => item.index < this.actions[index].index && item.index !== -1);
      const changedLowerAction = this.actions.find(item => item.index > this.actions[index].index && item.index !== -1);
      if (changedUpperAction) {
        this.valueChangeScheduledDateBefore(changedUpperAction, this.actions[index]);
      }

      if (changedLowerAction) {
        this.valueChangeScheduledDateBefore(this.actions[index], changedLowerAction);
      }
    }

    this.actions = this.additionalFiledsUtils.equipoCausante(this.actions, this.elements);
  }

  validateTransitions(event: any, index: any, positionActionInArray) {
    if (index == -1) {
      let positionAction = this.actions.findIndex(item => item.id == event.id);
      if (positionAction == this.actions.length - 1 && this.saveFlagFlow) {
        this.actionsServiceEvent.validateTransitionsWhenUpdateFlow(true);
      } else if (positionActionInArray == this.actions.length - 1) {
        this.showErrorsTransitions();
      }
      return;
    }
    if (!isNullOrUndefined(event.elementId)) {
      let _action = this.actions.find(action => action.id === event.id);
      const elementType = event.elementId !== undefined ? (_action !== undefined ? !isNullOrUndefined(_action.elementType) ? _action.elementType : _action.elementTypeId : null) : null;
      let positionInActions = this.actions.findIndex(item => item.id === event.id);
      let transitions = this.getTransitionsByAction(elementType, this.actions[positionInActions].actionType.typeId);
      this.actions[positionInActions].transitions = transitions;
      this.actions[positionInActions].actionTypeId = isNullOrUndefined(transitions) ? undefined : this.actions[positionInActions].actionTypeId;
      if (this.createUtils.checkIsFirstElementOfAction(this.actions, index)) {
        let actionsTypeFirstActions = this.lastActionsInDb.find(item => item.element == event.elementId);
        this.validateTransitionsByFirstActions(this.typePanel != "typicalsFlows" ? actionsTypeFirstActions.actionsDB : transitions, event, index, positionActionInArray);
      } else {
        if (event.index != -1 || !isNullOrUndefined(event.elementId)) {
          let actionsDB = !isNullOrUndefined(this.lastActionsInDb) && this.lastActionsInDb.length > 0 ? this.lastActionsInDb.find(item => item.element == event.elementId).actionsDB : undefined;
          this.validateTransitionByOtherActions(event, actionsDB, index, positionActionInArray);
        }
      }
    } else {
      event.validation = true;
      event.errorType = 3;
      this.actions[index].error = true;
      if (positionActionInArray == this.actions.length - 1) { this.showErrorsTransitions(); }
      this.disabledEnabledButtonSave();
      return Promise.resolve(true);
    }
  }

  validateTransitionsWhenUpdateFlow() {
    return new Promise((resolve) => {
      if (!isNullOrUndefined(this.actions) && this.actions.length > 0) {
        this.actionsServiceEvent.onchangeValidateTransitions.subscribe({
          next: (data: any) => {
            if (data == "validateTransitionsWhenUpdateFlow") {
              this.actionsServiceEvent.onchangeValidateTransitionsWhenUpdateFlow.subscribe({
                next: (dataRequest: any) => {
                  this.actionsServiceEvent.showTransitionsErrors(true);
                  resolve(this.actions);
                }
              });

              this.actions.forEach((action, i) => {
                this.validateTransitions(action, action.index, i);
              });
            }
          }
        });
        this.getLastActionsByElements('validateTransitionsWhenUpdateFlow');
      } else {
        resolve(this.actions);
      }
    });
  }

  validateTransitionsByFirstActions(actionsTypeFirstActions, actionCheck, index, positionActionInArray) {
    let action = this.createUtils.checkTransitionFirstAction(actionsTypeFirstActions, actionCheck, this.matrices);
    let position = this.actions.findIndex(item => item.id == action.id);
    action.validation = true;
    this.actions[position] = action;
    if (action.error) {
      if (this.typePanel != "typicalsFlows") {
        let actionErrorDB = actionsTypeFirstActions.find(actionDB => actionDB.actionId == action.errorData.idActionDB);
        this.validationErrorTooltip(position, [actionErrorDB], index);
      }
    }
    if (positionActionInArray == this.actions.length - 1) { this.showErrorsTransitions(); }
    this.disabledEnabledButtonSave();
    this.changeActions.emit(this.actions);
    this.changeFieldsActions.emit(this.actions);
    let positionAction = this.actions.findIndex(item => item.id == actionCheck.id);
    if (positionAction == this.actions.length - 1 && this.saveFlagFlow) {
      this.actionsServiceEvent.validateTransitionsWhenUpdateFlow(true);
    }
    return Promise.resolve(true);
  }

  validateTransitionByOtherActions(actionCheck, actionsDB, index, positionActionInArray) {
    let newAction = this.typePanel != "typicalsFlows" ? this.createUtils.checkTransitionModify(this.matrices, this.actions, actionCheck, actionsDB) :
      this.createTypicalFlowsUtil.checkTransitionModify(this.matrices, this.actions, actionCheck);
    let position = this.actions.findIndex(item => item.id == newAction.actionCheck.id);
    newAction.actionCheck.validation = true;
    this.actions[position] = newAction.actionCheck;
    let errorInDbOrInTransitions = this.typePanel != "typicalsFlows" ? newAction.actionErrorInDb : newAction.actionErrorInTransitions;
    if (errorInDbOrInTransitions !== null) {
      if (this.typePanel != "typicalsFlows") {
        this.validationErrorTooltip(position, newAction.actionErrorInDb, index);
      }
    }
    if (positionActionInArray == this.actions.length - 1) { this.showErrorsTransitions(); }
    this.disabledEnabledButtonSave();
    this.changeFieldsActions.emit(this.actions);
    this.changeActions.emit(this.actions);
    let positionAction = this.actions.findIndex(item => item.id == actionCheck.id);
    if (positionAction == this.actions.length - 1 && this.saveFlagFlow) {
      this.actionsServiceEvent.validateTransitionsWhenUpdateFlow(true);
    }
    return Promise.resolve(true);
  }

  validationErrorTooltip(position, matrixValidationInDB, index) {
    let statusValue = this.statusAction.find(item => item.id == matrixValidationInDB[0].action.statusTypeId);
    if (statusValue != undefined) {
      if (this.actions[index].errorData == undefined) { this.actions[index].errorData = new errorTooltipModel(); }
      this.actions[index].errorData.status = statusValue.value
    }

    this.actions[position].errorData.errorInDB = true;
    this.actions[position].errorData.scheduledDate = matrixValidationInDB[0].action.scheduledStartDate;
    this.actions[position].errorData.instruction = matrixValidationInDB[0].action.instructionTime;
    this.actions[position].errorData.ocurrence = matrixValidationInDB[0].action.occurrenceTime;
    this.actions[position].errorData.transition = matrixValidationInDB[0].action.actionType.value;
    this.actions[position].errorData.flowConsecutive = !isNullOrUndefined(matrixValidationInDB[0].action.flow) ? matrixValidationInDB[0].action.flow.consecutive : null;

    if (matrixValidationInDB[0].action.originPanelId == environment.actionOriginPanelIdEvents) {
      this.actions[position].errorData.route = "event/" + matrixValidationInDB[0].action.flowId;
    }
    else if (matrixValidationInDB[0].action.originPanelId == environment.actionOriginPanelIdConsignments) {
      let filter = { "consecutive": matrixValidationInDB[0].action.flow.consignmentId }
      this.maneuverService.get(filter)
        .then(dataService => {
          let consignmentGroupNumber = dataService[0].groupNumber == undefined ? '0' : dataService[0].groupNumber
          this.actions[position].errorData.route = "maneuvers/" + dataService[0].consecutive + "/" + matrixValidationInDB[0].action.flowId + "/" + consignmentGroupNumber + "/" + dataService[0].actualStatusId + "/" + this.datePipe.transform(this.dateFilterConsignment, "MM-dd-yyyy");
        })
        .catch((error) => {
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    }
    else if (matrixValidationInDB[0].action.originPanelId == environment.actionOriginPanelIdHistorical) {
      let panelName = ''
      if (this.panels != null) {
        panelName = this.panels.filter(item => item.id == environment.actionOriginPanelIdHistorical)[0].value;
      }
      this.actions[index].errorData.route = panelName;
      this.actions[index].errorData.flowConsecutive = null
    }
    else if (matrixValidationInDB[0].action.originPanelId == environment.actionOriginPanelIdVoltageControl) {
      let panelName = ''
      if (this.panels != null) {
        panelName = this.panels.filter(item => item.id == environment.actionOriginPanelIdVoltageControl)[0].value;
      }
      this.actions[index].errorData.route = panelName;
      this.actions[index].errorData.flowConsecutive = null
    }
    const data = 1;
  }

  showIncompleteDataAction(index, idAction) {
    this.actionsServiceEvent.onChangeShowTransitionsErrors.subscribe({
      next: (dataError: any) => {
        const data = 3;
        this.searchErrorComponent(data, index, idAction);
      }
    });
  }

  changeEndDateTemplate() {
    this.valueChangeScheduledStartDate(this.actions);
  }

  getAllElements() {
    if (isNullOrUndefined(this.allElements)) {
      this.elementControllerService.index()
        .then((data) => {
          if (!isNullOrUndefined(data) && data.length > 0) {
            data[0].forEach(function (element) {
              if (element.substation == null) {
                element.substation = { name: '' };
              }
            });
          }
          this.allElements = data[0];
          this.currentElements();
          this.allElementsInDb.emit(this.allElements);
        })
        .catch((error) => {
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    } else {
      this.currentElements();
    }
  }

  currentElements() {
    if (!isNullOrUndefined(this.allElements)
      && !isNullOrUndefined(this.elementsPartners) && this.elementsPartners.length > 0) {
      const allElements = this.allElements;
      let _partnersElements = [];

      this.elementsPartners.forEach(element => {
        const elementPatner = allElements.filter(item => item.id === element.id);
        if (elementPatner.length !== 0) {
          element.system = elementPatner[0].system
          element.disabled = 'false';
          _partnersElements = _partnersElements.concat(element);
        }
      });
      for (const action of this.actions) {
        const element = _partnersElements.filter(e => e.id === action.elementId);
        if (element.length !== 0) {
          element[0].value = action.elementName;
        } else {
          _partnersElements = [..._partnersElements, {
            id: action.elementId,
            elementId: action.elementId,
            value: action.elementName,
            description: action.elementName,
            elementType: action.elementTypeId,
            company: action.elementCompanyShortName,
            companyName: action.elementCompanyName,
            system: action.system,
            disabled: 'true'
          }];
        }
      }
      this.elements = this.typePanel != 'typicalsFlows' ? this.addComapnyId(_partnersElements) : _partnersElements;
      this.elementsPartners = this.elements.slice();
      if (!isNullOrUndefined(this.elements) && this.elements.length > 0) {
        if (this.typePanel != 'typicalsFlows')
          this.getLastActionsByElements("loadInit");
        this.loadAdditionalFieldsWithElements(this.elements);
      }
    }
  }

  //agrega campo companyId a data de elementos
  addComapnyId(_partnersElements) {
    _partnersElements.forEach(element => {
      let elementFind = this.allElements.find(item => item.id == element.id)
      if (!isNullOrUndefined(elementFind)) {
        element.companyId = elementFind.companyId;
      }
    });
    return _partnersElements;
  }

  loadAdditionalFieldsWithElements(elements) {
    this.$content.forEach(content => {
      content.$body.$additionalFieldsEdit.loadAdditionalFieldsWithElements(elements)
    })
  }

  getTransitionsByAction(elementTypeId, actionTypeId) {
    let transitions = this.allTransitions.filter(e => e.elementType == elementTypeId && e.actionType.typeId.toLocaleLowerCase() == actionTypeId.toLocaleLowerCase())
      .map(e => e.actionType);
    if (transitions.length > 0) {
      return transitions;
    }
    else
      return undefined;
  }

  getLastActionsByElements(valueChangeOfParam) {
    let elementsForDateConsult = [];
    if ((!isNullOrUndefined(this.actions) && this.actions.length > 0) && (!isNullOrUndefined(this.elements) && this.elements.length > 0)) {
      let elements: Array<any> = this.elements;
      this.actions.forEach(actionItem => {
        if (!isNullOrUndefined(actionItem.elementId)) {
          const elementForDateConsult = elementsForDateConsult.findIndex(item => item.dateForConsult == this.utils.convertDate(actionItem.scheduledStartDate));
          elements = elements.filter(element => element.elementId != actionItem.elementId);
          if (!isNullOrUndefined(elementForDateConsult) && elementForDateConsult != - 1) {
            if (isNullOrUndefined(elementsForDateConsult[elementForDateConsult].elements.find(itemElement => itemElement == actionItem.elementId))) {
              elementsForDateConsult[elementForDateConsult].elements.push(actionItem.elementId);
            }
          } else {
            elementsForDateConsult.push({ 'elements': [actionItem.elementId], 'dateForConsult': this.utils.convertDate(actionItem.scheduledStartDate) });
          }
        }
      });

      if (!isNullOrUndefined(elements) && elements.length > 0) {
        elements.forEach(element => {
          const elementForDateConsult = elementsForDateConsult.findIndex(item => item.dateForConsult == this.date);
          if (!isNullOrUndefined(elementForDateConsult) && elementForDateConsult != - 1) {
            elementsForDateConsult[elementForDateConsult].elements.push(element.elementId);
          } else {
            elementsForDateConsult.push({ 'elements': [element.elementId], 'dateForConsult': this.date });
          }
        });
      }
      this.getLastActionsByElementsDb(elementsForDateConsult, valueChangeOfParam);
    } else if (!isNullOrUndefined(this.elements) && this.elements.length > 0) {
      elementsForDateConsult = [{ "elements": this.elements.map(item => item.elementId), "dateForConsult": this.date }];
      this.getLastActionsByElementsDb(elementsForDateConsult, valueChangeOfParam);
    }
  }

  getLastActionsByElementsDb(dataConsult, valueChangeOfParam) {
    let cont = 0;
    this.lastActionsInDb = [];
    dataConsult.forEach(item => {
      this.getLastAcionsTransitionsByElements(item.elements, item.dateForConsult, this.flowStatus, this.flowId)
        .then((actionsTypeFirstActions: Array<any>) => {
          cont++;
          let lastActionsInDb = item.elements.map(elementId => {
            let elementsActions = actionsTypeFirstActions.filter(itemFilter => itemFilter.elementId == elementId);
            return { "element": elementId, 'actionsDB': elementsActions };
          });
          this.lastActionsInDb = this.lastActionsInDb.concat(lastActionsInDb);
          if ((this.callTypicalsOrHistoricals || valueChangeOfParam == 'changeDate' || valueChangeOfParam == 'loadInit' || valueChangeOfParam == 'validateTransitionsWhenUpdateFlow') && (cont == dataConsult.length)) {
            this.actionsServiceEvent.validateTransitions(valueChangeOfParam == 'changeDate' ? 'changeScheduledStartDate' : valueChangeOfParam == 'loadInit' ? 'validateTransitionsInit' : valueChangeOfParam == 'validateTransitionsWhenUpdateFlow' ? 'validateTransitionsWhenUpdateFlow' : 'validateActionsTypicalsOrHistoricals');
          }
        })
    });
  }

  mouseOverActions(posicion) {
    this.numberActionSelected = posicion;
  }

  mouseOutActions() {
    this.numberActionSelected = undefined;
  }

  hideShowCardElements(hideShowElements) {
    if (!hideShowElements) {
      this.elements = this.elements.map(element => { element.selected = false; return element });
      if (this.selectedElements !== null && this.selectedElements.length > 0) {
        this.selectedElements.length = 0;
      }
    }
    this.openElements = hideShowElements;
  }

  addConsignmentAdditionalFieldsEvent(event) {
    this.$content.forEach((content, i) => {
      if (i == event.positionAction) {
        content.$body.$additionalFieldsEdit.setNewConsignment(event.consignment);
      }
    });
  }

  addSettledNumberOfAdditionalFieldsEvent(event) {
    this.$content.forEach((content, i) => {
      if (i == event.positionAction) {
        content.$body.$additionalFieldsEdit.setNewSettledNumber(event.settledNumber);
      }
    });
  }

  addActionAdditionalFieldsEvent(event) {
    this.$content.forEach((content, i) => {
      if (i == event.positionAction) {
        content.$body.$additionalFieldsEdit.setElementUnavailable(event.action);
      }
    });
  }

  openModalVerificationNote(action) {
    this.indexActionForVerificationNote = this.actions.findIndex(actionFind => actionFind.id == action.id);
    this.verificationNoteValue = !isNullOrUndefined(this.indexActionForVerificationNote) && this.indexActionForVerificationNote != -1 ?
      this.actions[this.indexActionForVerificationNote].verificationNote : '';
    $('#verificationNoteModal').modal('show');
    //Move modal of position
    $('#verificationNoteModal').draggable({ handle: ".modal-header" });
  }

  createVerificationNote(event) {
    if (!isNullOrUndefined(this.indexActionForVerificationNote) && this.indexActionForVerificationNote != -1) {
      this.actions[this.indexActionForVerificationNote].verificationNote = event;
    }
  }

  updateCneZoneEvent(action: ActionsModel) {
    let date = !isNullOrUndefined(action.occurrenceTime) ? action.occurrenceTime : action.scheduledStartDate;
    let filtersExcludedZones: FiltersZoneModel = new FiltersZoneModel();
    filtersExcludedZones.dateFrom = moment(date).format('YYYY/MM/DD HH:mm');
    filtersExcludedZones.dateTo = moment(date).format('YYYY/MM/DD HH:mm');
    filtersExcludedZones.elementId = action.elementId;
    this.cneZoneService.filterZones(filtersExcludedZones)
      .then((data) => {
        if (this.typePanel != "typicalsFlows") {
          // action.cneZone = data.length > 0; //aqui es donde se debe hacer la actualizacion con lo que retorne el servicio
          this.updateFieldsService(action, false);
        } else {
          // action.cneZone = data.length > 0; //aqui es donde se debe hacer la actualizacion con lo que retorne el servicio
          let actionIndex = this.actions.findIndex(itemAction => itemAction.id == action.id);
          this.actions[actionIndex] = action;
          this.changeActions.emit(this.actions);
          this.updateCneZone.emit();
        }
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  updateDragActions(isEditing, actions) {
    this.disabledDragActions = !((isEditing && this.hasPermission(environment.permissions.EDITAR_DRAGANDDROP)) || (this.flow.statusTypeId == this.statusCompare));
    if(!isNullOrUndefined(this.actions)) {
      this.actions = [...actions.map(item => { item.disabledAction = this.disabledDragActions; return item })];
    }
    return this.actions;
  }

  /* istanbul ignore next */
  selectOrDeselectAllActions(event) {
    event.preventDefault();
    if(!isNullOrUndefined(this.actions)) {
      this.checkedAllActions = !this.checkedAllActions;
      this.actions.forEach(action => {
        this.getContentIndex(action.index, this.checkedAllActions)
      });
    }
  }

  selectedOnActionEvent(action) {
    this.getContentIndex(action.index)
    this.checkedAllActions = this.actions.filter(actionFilter => actionFilter.selected).length == this.actions.length;
  }
}
