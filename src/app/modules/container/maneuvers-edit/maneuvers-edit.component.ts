import {Component, OnInit, ViewChild, OnDestroy, Output, EventEmitter} from '@angular/core';
import {ActionsServiceEvent} from 'src/app/events/actions.service.Event';
import {LoadingScreenService} from 'src/app/api/services/sio/loading-screen.service';
import {environment} from 'src/environments/environment';
import {ActivatedRoute, Router} from '@angular/router';
import {ActionsModel, CreateActionsParams} from 'src/app/model/Actions.model';
import {FlowService} from 'src/app/api/services/sio/flow.service';
import {FlowModel} from 'src/app/model/Flow.model';
import {FlowServiceEvent} from 'src/app/events/flow.service.Event';
import {SectionTimesComponent} from 'src/app/components/draganddrop/section-times/section-times.component';
import Utils from 'src/app/utils/utils';
import Utilities from 'src/app/utils/utilities';
import {AuthenticationService} from 'src/app/auth/authentication.service';
import {SignalRService} from 'src/app/events/signalr.service';
import {UserServiceEvent} from 'src/app/events/user.service.Event';
import {ElementControllerService} from 'src/app/db/controller/element.controller.service';
import {DraggableEditComponent} from '../../../components/draganddrop/edit/index/index.component';
import CreateUtils from '../../../utils/template/create';
import EditUtils from '../../../utils/template/edit';
import {ActionService} from 'src/app/api/services/sio/action.service';
import {EventsService} from 'src/app/api/services/sio/events.service';
import {ElementsService} from 'src/app/api/services/sio/elements.service';
import {FlowSelectableElementService} from 'src/app/api/services/sio/flowSelectableElement.service';
import {ConsignacionesModel} from '../../../model/consignaciones.model';
import {ManeuverStateTracker} from 'src/app/api/services/sio/maneuver-state-tracker.service';
import {EventManeuverServiceEvent} from 'src/app/events/events-maneuver.service.Event';
import {SioAlertService} from 'src/app/shared/services/sio-alerts.service';
import {TypicalFlowService} from 'src/app/api/services/sio/typical-flow.service';
import {TypicalFlowsModel} from 'src/app/model/TypicalFlows.model';
import {TypicalsActionsModel} from 'src/app/model/TypicalActions.model';
import {TypeValuesService} from 'src/app/api/services/sio/type-values.service';
import {TypeDependency} from 'src/app/model/typeDependency.model';
import {SioAlertModel} from 'src/app/shared/model/sio-alert.model';
import {TypeValuesModel} from 'src/app/model/type-values.model';
import {SioNotification} from 'src/app/shared/interface/notification.interface';
import additionalFieldsUtils from 'src/app/utils/template/additionalFieldsUtils';
import {CloneManeuverComponent} from 'src/app/components/clone-maneuver/clone-maneuver.component';
import {ModalActionsOperativesComponent} from 'src/app/components/modal-actions-operatives/modal-actions-operatives.component';
import {Subscription} from 'rxjs';
import CreateTypicalFlowsUtil from 'src/app/utils/template/createTypicalFlow';
import {ModalValidateActionComponent} from 'src/app/components/modal-validate-action/modal-validate-action.component';
import {ConsignmentSummaryComponent} from 'src/app/components/draganddrop/consignment-summary/consignment-summary.component';
import * as moment from 'moment';
import {TypeValuesControllerService} from 'src/app/db/controller/typevalues.controller.service';
import {ActionFieldService} from '@services/sio/action-filed.service';
import {ModalResultTextComponent} from '@components/modal-result-text/modal-result-text.component';
import UtilsSecuences from '@utils/utilsSecuences';

declare var require: any;
const $ = require('jquery');
declare const deepEqual: any;
const equal = require('deep-equal');

@Component({
  selector: 'maneuvers-edit',
  templateUrl: './maneuvers-edit.component.html',
  styleUrls: ['./maneuvers-edit.component.css']
})
export class ManeuversEditComponent implements OnInit, OnDestroy {
  @Output() validated: any;
  @Output() consignmentListEvent = new EventEmitter();
  disableSaveTemplate;
  typePanel: string;
  consignmentId: string;
  consignmentGroup: string;
  actualStatusConsignment: string;
  statusTypeId: string;
  endDateManeuver: string;
  statusTemplateTitle: string;
  userEditing: string = null;
  startDateManeuver: string;
  xmId: string;
  flowDescription: string;
  flowId: any;
  panelDash: any;
  dateFilter: any;
  inaction: any;
  approved: any;
  consignmentGroupData: any;
  utils: any;
  utilities: any;
  elementin: any;
  user = {
    name: '',
    company: '',
    rol: '',
    selectedCompany: ''
  };
  createUtils: any;
  createTypicalFlowsUtil: any;
  editUtils: any;
  actionsModelTimeAutomatic: any;
  rol: any;
  isEditing = false;
  changeFlow = false;
  actionIsEvent: boolean;
  showOptions: boolean = false;
  hiddenActionFilter: boolean = false;
  hiddenButtonEditCancel: boolean;
  error: boolean;
  switchWasClicked: boolean;
  enabledDelete: boolean;
  enableAcations: boolean;
  isCreatedStatus: boolean = false;
  PriorAuthorizationIsOn: boolean;
  changeStatusTimes: boolean = false;
  disableButtonCancel: boolean = true;
  checkValidationTime: boolean;
  realStartDateManeuver: Date = null;
  loadInitial: boolean = true;
  realEndDateManeuver: Date = null;
  initialFlow: any;
  flow: any;
  flowStatus = new FlowModel();
  flowData = new FlowModel();
  partnersElements = [];
  elements: Array<any> = [];
  typeStatus: Array<any>;
  elementsForPersistInDB: Array<any> = [];
  actions: Array<any> = [];
  consignmentList: Array<ConsignacionesModel>;
  initialActions: Array<any> = [];
  lastActions: Array<any> = [];
  idsLockedActions: Array<any> = [];
  links: Array<any> = [];
  sendDataStatusInEdit: { typeStatus: any[]; statusTypeId: string; };
  @ViewChild(SectionTimesComponent) $sectionTimes: SectionTimesComponent;
  @ViewChild(DraggableEditComponent) $draggableEdit: DraggableEditComponent;
  @ViewChild(CloneManeuverComponent) $cloneManeuver: CloneManeuverComponent;
  @ViewChild(ModalActionsOperativesComponent) $createActionsOperativesModal: ModalActionsOperativesComponent;
  @ViewChild(ModalValidateActionComponent) modalValidateLinks: ModalValidateActionComponent;
  @ViewChild(ConsignmentSummaryComponent) $consignmentSummary: ConsignmentSummaryComponent;
  @ViewChild(ModalResultTextComponent) modalResultText: ModalResultTextComponent;

  eventSubscription: any;

  typicalFlowId: string;
  typicalFlowTypeId: string;
  elementId: string;
  descriptionflowType: any;
  actionsGroup: Array<any> = [];
  actionsByGroupAction: Array<any> = [];
  openActionsByGroup: boolean = false;
  actionGroupSelected: Array<any> = [];
  numberActionSelected;
  additionalFieldsUtils = new additionalFieldsUtils();
  causesActivedByPanel: Array<TypeDependency> = [];
  matrixActionCause: Array<TypeDependency> = [];
  matrixDetailedCausesSystems: Array<TypeDependency> = [];
  systems: Array<TypeValuesModel> = [];
  allElements: Array<any>;
  saveNewActionsOperative: boolean = false;
  updateFlowSuscription: Subscription;
  allAdditionalFields = new Array<any>();
  utilsSecuences = new UtilsSecuences();

  public dataMessageUpdate = {
    'message': '',
    'class': '',
    'visibility': false
  };
  public dataMessageDelete = {
    'message': '',
    'class': '',
    'visibility': false
  };

  public enableButtonsUser = false;
  dataEvent: any;

  constructor(
    private actionsServiceEvent: ActionsServiceEvent,
    private loadingScreenService: LoadingScreenService,
    private route: ActivatedRoute,
    private flowService: FlowService,
    private flowServiceEvent: FlowServiceEvent,
    private signalRService: SignalRService,
    public userServiceEvent: UserServiceEvent,
    private elementControllerService: ElementControllerService,
    private eventsServices: EventsService,
    private elementsService: ElementsService,
    private auth: AuthenticationService,
    private actionService: ActionService,
    private maneuverStateTrackerService: ManeuverStateTracker,
    private router: Router,
    private flowSelectableElementService: FlowSelectableElementService,
    private readonly eventManeuverServiceEvent: EventManeuverServiceEvent,
    private readonly sioAlertService: SioAlertService,
    private typicalFlowService: TypicalFlowService,
    private typeValuesService: TypeValuesService,
    private typeValuesControllerService: TypeValuesControllerService,
    private actionFieldService: ActionFieldService,
  ) {
    this.utils = new Utils();
    this.utilities = new Utilities();
    this.createUtils = new CreateUtils(this.elementControllerService);
    this.createTypicalFlowsUtil = new CreateTypicalFlowsUtil(elementControllerService);
    this.editUtils = new EditUtils();
  }

  ngOnDestroy(): void {
    this.flowId = null;
    this.sioAlertService.closeAlert();
    this.eventSubscription.unsubscribe();
    this.updateFlowSuscription.unsubscribe();

  }

  getMatrixCausePanel(panel) {
    const idPanel = this.getPanelId(panel);
    this.typeValuesService.getDependenciesMatrix(environment.type_values.causePanel)
      .then(data => {
        this.causesActivedByPanel = data.filter(item => item.typeTargetId == idPanel).map(itemCause => itemCause.typeOriginId);
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  getSystems() {
    try {
      this.systems = this.typeValuesControllerService.typeValuesFilter(environment.type_values.system);
    } catch (error) {
      this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    }
  }

  getMatrixActionCause() {
    this.typeValuesService.getDependenciesMatrix(environment.type_values.actionCause)
      .then(data => {
        this.matrixActionCause = data;
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  getMatrixDetailedCausesSystems() {
    this.typeValuesService.getDependenciesMatrix(environment.type_values.detailedCausesSystem)
      .then(data => {
        this.matrixDetailedCausesSystems = data;
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  getPanelId(panel) {
    let id;
    switch (panel) {
      case 'maneuvers':
        id = environment.actionOriginPanelIdConsignments;
        break;
      case 'event':
        id = environment.actionOriginPanelIdEvents;
        break;
      case 'typicalsFlows':
        id = environment.actionOriginPanelIdTypicals;
        break;
      default:
        id = null;
        break;
    }
    return id;
  }

  loadAdditionalFileds() {
    this.actionFieldService.getActionFields()
      .then((data) => {
        this.allAdditionalFields = data;
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  ngOnInit() {
    this.changeTimes();
    this.getUser();
    this.validated = this.auth.objectPermissions();
    this.loadingScreenService.startLoading();
    this.typePanel = this.route.snapshot.paramMap.get('panel');
    this.getMatrixDetailedCausesSystems();
    this.getSystems();
    this.getMatrixCausePanel(this.typePanel);
    this.getMatrixActionCause();
    this.loadAdditionalFileds();
    this.enableButtonsUser = this.validated.PESTANA_SECUENCIA_PANEL_EVENTOS;
    this.panelDash = !this.utilities
      .isNullOrUndefined(this.route.snapshot.paramMap.get('dashboard')) ? this.route.snapshot.paramMap.get('dashboard') : null;
    // eliminar por que nunca llega al create desde el dash
    if (this.typePanel == 'maneuvers') {
      this.flow = new FlowModel();
      this.initialFlow = new FlowModel();
      this.consignmentId = this.route.snapshot.paramMap.get('id');
      this.consignmentGroup = this.route.snapshot.paramMap.get('consignmentGroup');
      this.flowId = this.route.snapshot.paramMap.get('flow');
      this.dateFilter = this.route.snapshot.paramMap.get('dateFilter');
      this.actualStatusConsignment = this.route.snapshot.paramMap.get('actualStatus');
      this.consignmentGroupData = {
        'consignmentId': this.consignmentId,
        'dateFilter': this.dateFilter,
        'flowId': this.flowId,
        'actualStatusConsignment': this.actualStatusConsignment,
        'consignmentGroup': this.consignmentGroup
      };
      this.inaction = environment.inaction;
      this.approved = environment.approved;
      if (this.route.snapshot.paramMap.get('actualStatus') === environment.canceladaId) {
        this.actualStatusConsignment = 'Cancelada';
      }
      this.setTemplateValues();
    } else if (this.typePanel == 'typicalsFlows') {
      this.flow = new TypicalFlowsModel();
      this.initialFlow = new TypicalFlowsModel();
      this.typicalFlowId = this.route.snapshot.paramMap.get('id');
      this.typicalFlowTypeId = this.route.snapshot.paramMap.get('typicalFlowTypeId');
      this.elementId = this.route.snapshot.paramMap.get('elementId');
      this.setTemplateValuesTypicals();
    } else {
      this.flow = new FlowModel();
      this.initialFlow = new FlowModel();
      this.actionIsEvent = true;
      this.flowId = this.route.snapshot.paramMap.get('id');
      this.setTemplateValuesEvent();
    }
    this.loadingScreenService.stopLoading();
    this.openModalSidebar();
    this.orderActionsGroup();
    this.updateFlowSuscriber();
  }

  changeTimes() {
    this.actionsServiceEvent.onChangeTime.subscribe({
      next: (data: any) => {
        this.setTemplateValuesStatus();
      }
    });
  }

  // se realiza el cambio de estado de la maniobra en tiempo real
  setTemplateValuesStatus() {
    if (!this.utilities.isNullOrUndefined(this.flowId)) {
      this.flowService.getFlowById(this.flowId).subscribe((data) => {
        this.changeStatusTimes = true;
        this.flowStatus = data;
        this.flowStatus.actions.forEach((action, index) => {
          this.flow.actions[index].statusType = action.statusType;
          this.flow.actions[index].statusTypeId = action.statusTypeId;
        });
        this.flowServiceEvent.changeStatusTypeId(this.flowStatus.statusTypeId);
        this.enableDisableDeleteButton(this.flowStatus.statusType.description);
        this.flow.realStartDate = this.flowStatus.realStartDate;
        this.flow.realEndDate = this.flowStatus.realEndDate;
        let startDateAndEndDate = {
          'startDateManeuver': this.flow.startDate,
          'endDateManeuver': this.flow.endDate,
          'realStartDate': this.flow.realStartDate,
          'realEndDate': this.flow.realEndDate
        };
        this.receiveInitialDatesEmit(startDateAndEndDate);
        this.statusTemplate(this.flowStatus.statusTypeId);
        this.isCreatedStatus = (this.flowStatus.statusTypeId == environment.initialStatusTemplate);
      });
    }
  }

  openModalSidebar() {
    this.eventSubscription = this.eventManeuverServiceEvent.peticionOpenModalEvent.subscribe({
      next: (url: any) => {
        this.buttonReturnBoardControl(true, url);
      }
    });
  }

  cancelOnSelectTree() {
    this.eventManeuverServiceEvent.cancelOnSelectTree('');
  }

  changeFieldsActions(event) {
    this.changeStatusTimes = false;
    this.compareChangesForm(false);
  }

  getUser() {
    const user = this.auth.user() as any;
    this.user.name = user.name;
    this.user.company = user.companies.length > 0 ? user.companies[0].nombre : 'No registra';
    this.user.selectedCompany = user.company?.sigla;
  }

  ngAfterViewInit() {
    this.signalRService.broadCastListener(`ReceiveFlowEditMode_${this.flowId}`, this.editModeListenerUser, this);
    this.signalRService.broadCastListener(`UserEditingFlow_${this.flowId}`, this.userEditingFlow, this);
    this.signalRService.broadCastListener(`UnlockedActions`, this.searchLockedActions, this);
    this.signalRService.broadCastListener('ConnectedUsers', this.connectedUsersListener, this);
  }

  editModeListenerUser(userEditing: any) {
    this.flow.userEditing = userEditing;
    this.typePanel == 'maneuvers' ? this.setTemplateValues() : this.setTemplateValuesEvent();
  }

  userEditingFlow(userEditingFlow: any) {
    this.flow.userEditing = userEditingFlow.userEditing;
    this.userEditing = this.flow.userEditing;
    this.disableButtonCancel = false;
    if (this.utilities.isNullOrUndefined(this.userEditing) || this.userEditing == '') {
      this.typePanel == 'maneuvers' ? this.setTemplateValues() : this.setTemplateValuesEvent();
    } else {
      this.isEditing = true;
      this.hiddenButtonEditCancel = false;
      this.disableButtonCancel = !this.hasPermission(environment.permissions.EDICION_AUTOMATICA_MANIOBRA);
    }
    if (this.user.name != userEditingFlow.userEditing) {
      this.isEditing = false;
    }

    this.utilsSecuences.refreshScreen();
  }

  searchLockedActions(data: any) {
    if (data.length == 0) {
      return;
    }
    let found;
    this.actions.forEach(action => {
      found = data.findIndex(item => item == action.id);
      if (found != -1) {
        action = this.unlockedActions(action);
      }
    });
    this.utilsSecuences.refreshScreen();
  }

  connectedUsersListener(connectedUsers: any) {
    this.userServiceEvent.updateConnectedUsers(connectedUsers);
  }

  valueChangeActions(actions: any) {
    this.actions = actions;
    this.actions.forEach(action => {
      action.daysBetween = !this.utilities.isNullOrUndefined(this.flow.startDate) ? this.utils.betweenTwoDates(this.flow.startDate, action.scheduledStartDate) : 0;
    });
    this.flow.actions = actions;
    this.actionsServiceEvent.change(this.actions);
  }

  valuechangeTimesActions(actions: any) {
    this.actions = actions;
    this.flow.actions = actions;
    actions.forEach(action => {
      let indexAction = this.initialActions.findIndex(itemAction => itemAction.id == action.id);
      if (indexAction != -1) {
        this.initialActions[indexAction].instructionTime = action.instructionTime;
        this.initialActions[indexAction].instructionTimeChecked = action.instructionTimeChecked;
        this.initialActions[indexAction].occurrenceTime = action.occurrenceTime;
        this.initialActions[indexAction].occurrenceTimeChecked = action.occurrenceTimeChecked;
        this.initialActions[indexAction].confirmationTime = action.confirmationTime;
        this.initialActions[indexAction].confirmationTimeChecked = action.confirmationTimeChecked;
      }
    });
  }

  disabledButtonSave(event: any) {
    this.disableSaveTemplate = event;
  }

  unlockedActions(action) {
    action.lockedByActionId = null;
    action.locked = false;
    return action;
  }

  //obtiene data del flujo de maniobra y realiza carga de valores iniciales
  setTemplateValues() {
    if (!this.utilities.isNullOrUndefined(this.flowId)) {
      this.flowService.getFlowById(this.flowId).subscribe((data) => {
          this.flowService.flowSubject.next(data);
          this.flow = data;
          this.flow.actions = data.actions.map((model: ActionsModel) => new ActionsModel().deserialize(model));
          this.flowServiceEvent.changeStatusTypeId(this.flow.statusTypeId);
          this.enableDisableDeleteButton(data.statusType.description);
          this.flow.actions.forEach((action, indC) => {
            let found = this.idsLockedActions.findIndex(item => item.id == action.id);
            if (found != -1) {
              action = this.unlockedActions(action);
            }
            this.flow.actions[indC].statusType = action.statusType;
            this.flow.actions[indC].statusTypeId = action.statusTypeId;
            action.order = indC;
            action.daysBetween = this.utils.betweenTwoDates(this.flow.startDate, action.scheduledStartDate);
            action.optionsAreVisible = false;
            action.error = false;
            action.deleted = false;
            action.selected = false;
            action.index = indC;
            action.position = indC.toString();
            action.active = (action.actionTypeId != environment.verification_action);
          });
          this.getTransitions();
          this.userEditing = this.flow.userEditing;
          this.disableButtonCancel = (!this.hasPermission(environment.permissions.EDICION_AUTOMATICA_MANIOBRA) && this.userEditing != '' && !this.utilities.isNullOrUndefined(this.userEditing));
          this.statusTypeId = this.flow.statusType.id;
          this.isCreatedStatus = (this.statusTypeId == environment.initialStatusTemplate);
          this.hiddenButtonEditCancel = this.isCreatedStatus ? false : !(!this.utilities.isNullOrUndefined(this.userEditing) && this.userEditing != '');
          this.isEditing = !this.hiddenButtonEditCancel;
          this.statusTemplate(this.statusTypeId);
          this.enableAcations = true;
          const index = this.flow.actions.findIndex(item => item.withPriorAuthorization);
          this.PriorAuthorizationIsOn = (index != -1);
          this.flow.removeTimeValidation = (this.statusTypeId == environment.approved || this.statusTypeId == environment.inaction);
          this.checkValidationTime = this.flow.removeTimeValidation;
          let startDateAndEndDate = {
            'startDateManeuver': this.flow.startDate,
            'endDateManeuver': this.flow.endDate,
            'realStartDate': this.flow.realStartDate,
            'realEndDate': this.flow.realEndDate
          };
          this.receiveInitialDatesEmit(startDateAndEndDate);
          if (this.utilities.isNullOrUndefined(this.flow.description)) {
            this.$sectionTimes.changeValueDescription(this.elementin);
          } else {
            this.$sectionTimes.changeValueDescription(this.flow.description);
          }
          let flowAndPanel = {'flow': this.flow, 'panelDash': this.panelDash, 'typePanel': this.typePanel};
          this.$sectionTimes.consecutive(flowAndPanel);
          this.initialFlow = JSON.parse(JSON.stringify(this.flow)); //si se va a setear algun valor a las acciones, hacerlo antes de esta linea (funcionalidad confirmar salir del panel sin guardar cambios)
          this.initialActions = JSON.parse(JSON.stringify(this.flow.actions)); //si se va a setear algun valor a las acciones, hacerlo antes de esta linea (funcionalidad confirmar salir del panel sin guardar cambios)
          this.actions = this.$draggableEdit.updateDragActions(this.isEditing, JSON.parse(JSON.stringify(this.flow.actions)));
          this.flowDescription = this.flow.description;
          this.utilsSecuences.refreshScreen();
        },
        error => {
          this.loadingScreenService.stopLoading();
          this.redirectLink();
        });
    }
  }

  //obtiene data del flujo de maniobras típicas y realiza carga de valores iniciales
  setTemplateValuesTypicals() {
    if (!this.utilities.isNullOrUndefined(this.typicalFlowId)) {
      this.disableButtonCancel = false;
      this.enabledDelete = true;
      this.loadingScreenService.startLoading();
      this.typicalFlowService.getTypicalFlowById(this.typicalFlowId).subscribe((data) => {
          this.typicalFlowService.flowSubject.next(data);
          this.flow = data;
          this.descriptionflowType = this.flow.flowType.description;
          this.flow.actions = data.actions.map((model: TypicalsActionsModel) => new TypicalsActionsModel().deserialize(model));
          this.flowServiceEvent.changeStatusTypeId(this.flow.statusTypeId);

          //carga de elementos para el flow
          const count = this.partnersElements.filter(element => element.id == this.flow.elementId).length;
          if (count < 1) {
            this.partnersElements = [...this.partnersElements, {
              id: this.flow.elementId,
              elementId: this.flow.elementId,
              value: this.flow.elementName,
              description: this.flow.elementName,
              elementType: this.flow.elementTypeId,
              company: this.flow.elementCompanyShortName,
              companyName: this.flow.elementCompanyName,
              companyId: this.flow.elementCompanyId,
              system: this.flow.system
            }];
          }

          this.flow.actions.forEach((action, indT) => {
            action.order = indT;
            action.error = false;
            action.isNew = false;
            action.daysBetween = 0;
            action.optionsAreVisible = false;
            action.selected = false;
            action.index = action.order;
            action.position = indT.toString();
            action.active = false;
            if (action.actionTypeId != environment.verification_action) {
              action.active = true;
            }
            //carga de elementos para las acciones
            const countPartnersElements = this.partnersElements.filter(element => element.id == action.elementId).length;
            if (countPartnersElements < 1) {
              this.partnersElements = [...this.partnersElements, {
                id: action.elementId,
                elementId: action.elementId,
                value: action.elementName,
                description: action.elementName,
                elementType: action.elementTypeId,
                company: action.elementCompanyShortName,
                companyName: action.elementCompanyName,
                companyId: action.elementCompanyId,
                system: action.system
              }];
            }
          });

          const index = this.flow.actions.findIndex(item => item.withPriorAuthorization);
          this.PriorAuthorizationIsOn = true;
          if (index == -1) {
            this.PriorAuthorizationIsOn = false;
          }
          this.getTransitions();

          this.initialFlow = JSON.parse(JSON.stringify(data));
          this.initialActions = JSON.parse(JSON.stringify(this.flow.actions));
          this.actions = JSON.parse(JSON.stringify(this.initialActions));
          this.loadingScreenService.stopLoading();
        },
        error => {
          this.loadingScreenService.stopLoading();
          this.redirectLink();
        });
    }
  }

  //obtiene data del flujo de maniobra en eventos y realiza carga de valores iniciales
  setTemplateValuesEvent() {
    if (!this.utilities.isNullOrUndefined(this.flowId)) {
      this.loadingScreenService.startLoading();
      this.flowService.getFlowById(this.flowId).subscribe((data) => {
          this.consultEventById(data.eventId);
          this.flowService.flowSubject.next(data);
          this.flow = data;
          this.flow.actions = data.actions.map((model: ActionsModel) => new ActionsModel().deserialize(model));
          this.flowServiceEvent.changeStatusTypeId(data.statusTypeId);
          this.enableDisableDeleteButton(data.statusType.description);
          this.flow.actions.forEach((action, indE) => {
            let found = this.idsLockedActions.findIndex(item => item.id == action.id);
            if (found != -1) {
              action = this.unlockedActions(action);
            }
            action.daysBetween = this.utils.betweenTwoDates(this.flow.startDate, action.scheduledStartDate);
            this.flow.actions[indE].statusType = action.statusType;
            this.flow.actions[indE].statusTypeId = action.statusTypeId;
            action.order = indE;
            action.optionsAreVisible = false;
            action.error = false;
            action.deleted = false;
            action.selected = false;
            action.index = indE;
            action.position = indE.toString();
            action.active = (action.actionTypeId != environment.verification_action);
          });

          this.getTransitions();
          this.userEditing = this.flow.userEditing;
          this.disableButtonCancel = (!this.hasPermission(environment.permissions.EDICION_AUTOMATICA_MANIOBRA) && this.userEditing != '');
          this.statusTypeId = this.flow.statusType.id;
          this.isCreatedStatus = (this.statusTypeId == environment.initialStatusTemplate);
          this.hiddenButtonEditCancel = this.isCreatedStatus ? false : !(!this.utilities.isNullOrUndefined(this.userEditing) && this.userEditing != '');
          this.isEditing = !this.hiddenButtonEditCancel;
          this.statusTemplate(this.flow.statusTypeId);
          this.enableAcations = true;
          const index = this.flow.actions.findIndex(item => item.withPriorAuthorization);
          this.PriorAuthorizationIsOn = (index != -1);
          this.flow.removeTimeValidation = (this.statusTypeId == environment.approved || this.statusTypeId == environment.inaction);
          this.checkValidationTime = this.flow.removeTimeValidation;
          let startDateAndEndDate = {
            'startDateManeuver': this.flow.startDate,
            'endDateManeuver': this.flow.endDate,
            'realStartDate': this.flow.realStartDate,
            'realEndDate': this.flow.realEndDate
          };
          this.receiveInitialDatesEmit(startDateAndEndDate);

          if (this.utilities.isNullOrUndefined(this.flow.description)) {
            this.$sectionTimes.changeValueDescription('');
          } else {
            this.$sectionTimes.changeValueDescription(this.flow.description);
          }
          let flowAndPanel = {'flow': this.flow, 'panelDash': this.panelDash, 'typePanel': this.typePanel};
          this.$sectionTimes.consecutive(flowAndPanel);
          this.getElementsAsociate();
          this.initialFlow = JSON.parse(JSON.stringify(this.flow)); //si se va a setear algun valor a las acciones hacerlo antes de esta linea (funcionalidad confirmar salir del panel sin guardar cambios)
          this.initialActions = JSON.parse(JSON.stringify(this.flow.actions)); //si se va a setear algun valor a las acciones hacerlo antes de esta linea (funcionalidad confirmar salir del panel sin guardar cambios)
          this.actions = this.$draggableEdit.updateDragActions(this.isEditing, JSON.parse(JSON.stringify(this.flow.actions)));
          this.flowDescription = this.flow.description;
          this.utilsSecuences.refreshScreen();
        },
        error => {
          this.loadingScreenService.stopLoading();
          this.redirectLink();
        });
    }
  }
  consultEventById(eventId: any) {
    this.eventsServices.getEventById(eventId).then((data) => {
      this.dataEvent = data;
    });
  }

  //obtiene transiciones por tipo de acción
  getTransitions() {
    this.flow.actions.forEach(action => {
      action.transitions = this.$draggableEdit.getTransitionsByAction(action.elementTypeId, action.actionType.typeId);
    });
  }

  //obtiene el elemento del evento
  getElementsAsociate() {
    this.getSubsystems();
    if (!this.utilities.isNullOrUndefined(this.flow.actions)) {
      this.flow.actions.forEach((item) => {
        let count = this.partnersElements.findIndex(element => element.id === item.elementId);
        if (count == -1) {
          this.partnersElements = [...this.partnersElements, {
            id: item.elementId,
            elementId: item.elementId,
            value: item.elementName,
            description: item.elementName,
            elementType: item.elementTypeId,
            company: item.elementCompanyShortName,
            companyName: item.elementCompanyName,
            companyId: item.elementCompanyId,
            system: item.system
          }];
        }
      });
    }
    this.setElementsForFlowOFDb();
  }

  //obtiene subsistemas para carga de elementos a partir de los subsistemas
  getSubsystems() {
    this.eventsServices.getEventById(this.flow.eventId)
      .then((data) => {
        if (data.elementId != null) {
          this.elementsService.getElementById(data.elementId)
            .then((elementForFlow) => {
              let index = this.partnersElements.findIndex(item => item.elementId == elementForFlow.id);
              if (index == -1) {
                this.partnersElements.push(this.createElementPartner(elementForFlow));
              }
              this.elementsService.getSubsystems(data.elementId)
                .then((element) => {
                  this.pushElementInPartners(element);
                })
                .catch((error) => {
                  this.loadingScreenService.stopLoading();
                  this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
                });
            })
            .catch((error) => {
              this.loadingScreenService.stopLoading();
              this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
            });
        } else {
          this.loadingScreenService.stopLoading();
        }
      })
      .catch((error) => {
        this.loadingScreenService.stopLoading();
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  pushElementInPartners(element) {
    if (element.length != 0) {
      element.forEach(subsystem => {
        subsystem.elements.forEach(elementItem => {
          let indexElement = this.partnersElements.findIndex(item => item.id == elementItem.id);
          if (indexElement == -1) {
            this.partnersElements.push(this.createElementPartner(elementItem));
          }
        });
      });
      this.setElementsInCurrentElements();
    } else {
      this.setElementsInCurrentElements();
    }
  }

  setElementsInCurrentElements() {
    this.$draggableEdit.elementsPartners = this.partnersElements;
    this.$draggableEdit.currentElements();
    this.loadingScreenService.stopLoading();
  }

  //obtiene transiciones a partir de las acciones
  getTransitionByAction(actions) {
    actions.forEach((action, index) => {
      action.transitions = [{'id': this.flow.actions[index].actionTypeId, 'value': this.flow.actions[index].actionType.value}];
    });
  }

  statusTemplate(status: any) {
    this.typeValuesService.getTemplateStatus(status)
      .then((data) => {
        this.typeStatus = data;
        this.statusTypeId = status;
        if (this.flow.statusTypeId == environment.cancelledStatus || this.flow.statusTypeId == environment.validated) {
          this.statusTypeId = this.flow.statusTypeId;
        }
        this.sendDataStatusInEdit = {
          'typeStatus': this.typeStatus,
          'statusTypeId': this.statusTypeId
        };
        this.$sectionTimes.onChangeTemplateStatusEdit(this.sendDataStatusInEdit);
        const tittleStatus = this.typeStatus.find(item => item.id == this.statusTypeId);
        this.statusTemplateTitle = !this.utilities.isNullOrUndefined(tittleStatus) ? tittleStatus.value : '';
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  //Valida roles, permisos y obtiene los permisos logeados
  get permissions() {
    return environment.permissions;
  }

  hasPermission(permission: any): boolean {
    return this.auth.hasUserPermissions(permission);
  }

  hasRole(role: any): boolean {
    return this.auth.hasUserRoles(role);
  }

  //fin rol
  //Comunicación entre paneles
  receiveDisabledButtonSaveAdd(event) {
    this.disableSaveTemplate = event;
  }

  //metodo que recibe la lista de elementos del componente consigment-group-grid
  receiveDataElementsEmit(event) {
    this.partnersElements = event;
    this.setElementsForFlowOFDb();
    this.$draggableEdit.elementsPartners = this.partnersElements;
    this.$draggableEdit.currentElements();
  }

  //metodo que recibe la data de las fechas inicia, final y fechas reales
  receiveInitialDatesEmit(event) {
    this.$sectionTimes.setStartDatesInEdit(event);
  }

  //obtiene cambios del campo descripción
  receiveDescription(event) {
    if (event != this.flow.description) {
      this.compareChangesInHeader(this.utilities.isNullOrUndefined(this.flow.description) ? '' : this.flow.description, event, false);
      this.flow.description = this.flowDescription = !this.utilities.isNullOrUndefined(event.value) ? event.value : event;
      this.compareChangesForm(false);
    }
  }

  //obtiene cambios en los campos fecha
  changeEndDate(event) {
    this.flow.endDate = this.utils.convertDate(event);
    this.$sectionTimes.setChangeEndDate(event);
  }

  receiveValueChangeStartDate(event) {
    this.$draggableEdit.valueChangeStartDate(event, event.index);
  }

  receiveValueChangeStartDateFlow(event) {
    this.$draggableEdit.valueChangeScheduledStartDateFlow(event);
  }

  receiveSendChangeDates(event) {
    this.compareChangesInHeader(this.flow, event, true);
    this.flow.startDate = moment(event.startDateManeuver).format('MM/DD/YYYY HH:mm');
    this.flow.endDate = moment(event.endDateManeuver).format('MM/DD/YYYY HH:mm');
    this.compareChangesForm(false);
  }

  receiveChangeEndDateTemplate() {
    setTimeout(() => {
      this.$draggableEdit.changeEndDateTemplate();
    }, 200);
  }

  receiveActionsTimeInEdit(event) {
    this.actionsModelTimeAutomatic = event;
  }

  receiveRealStartDateManeuver(event) {
    this.compareChangesInHeader(this.flow.realStartDate, event, false);
    this.flow.realStartDate = event;
    this.compareChangesForm(false);
  }

  receiveRealEndDateManeuver(event) {
    this.compareChangesInHeader(this.flow.realEndDate, event, false);
    this.flow.realEndDate = event;
    this.compareChangesForm(false);
  }

  //obtiene cambios en el campo estado
  receiveActualstatus(event) {
    let statusCurrent = this.changeStatusTimes ? event : this.flow.statusTypeId;
    this.flow.statusTypeId = event;
    this.compareChangesInHeader(statusCurrent, event, false);
    this.$draggableEdit.valueChangeFlowStatus(this.flow.statusTypeId);
    this.compareChangesForm(false);
  }

  compareChangesInHeader(valueBefore: any, valueAfter: any, compareDates) {
    if (this.statusTypeId != environment.initialStatusTemplate) {
      if (compareDates) {
        if ((moment(valueBefore.startDate).format('YYYY-MM-DDTHH:mm:ss') != moment(valueAfter.startDateManeuver).format('YYYY-MM-DDTHH:mm:ss')
          || moment(valueBefore.endDate).format('YYYY-MM-DDTHH:mm:ss') != moment(valueAfter.endDateManeuver).format('YYYY-MM-DDTHH:mm:ss')) && this.hiddenButtonEditCancel) {
          this.changeEditMode();
        }
      } else if (valueBefore != valueAfter && this.hiddenButtonEditCancel) {
        this.changeEditMode();
      }
    }
  }

  updateFlowSuscriber() {
    this.updateFlowSuscription = this.flowServiceEvent.updateFlowWhenLoadActionsEvent.subscribe({
      next: (data: any) => {
        this.updateFlow();
      }
    });
  }

  updateFlowByPanel() {
    if (this.typePanel != 'typicalsFlows') {
      this.createNewActionsOperativeOrNotOperative();
    } else {
      this.updateTypicalFlow();
    }

    this.$draggableEdit.indexAction = undefined; //despues de borrar y guardar una acción en el flow el indexAction no se reiniciaba
  }

  //Inicia actualización de la maniobra
  updateFlow() {
    this.$draggableEdit.saveFlagFlow = true;
    this.$draggableEdit.validateTransitionsWhenUpdateFlow()
      .then((actions: Array<any>) => {
        const actionError = actions.find(item => item.error);
        this.$draggableEdit.saveFlagFlow = false;
        if (actionError != undefined) {
          this.loadingScreenService.stopLoading();
          const transitionalert = new SioAlertModel(
            {
              type: 'error',
              text: 'Se ha producido un error de validación de transiciones. Soluciónelos e intente de nuevo.'
            }
          );
          this.sioAlertService.alert(transitionalert);
        } else {
          this.actions = this.utilities.isNullOrUndefined(this.actions) ? [] : this.actions;
          const actionsCompleted = this.createUtils.checkActionsCompleted(this.actions);
          this.actions = this.createUtils.onlyCompletedActions(actionsCompleted);
          this.flow.startDate = this.utils.convertDate(this.flow.startDate);
          this.flow.endDate = this.utils.convertDate(this.flow.endDate);
          this.flow.realStartDate = this.flow.realStartDate != null ? this.utils.convertDate(this.flow.realStartDate) : null;
          this.flow.realEndDate = this.flow.realEndDate != null ? this.utils.convertDate(this.flow.realEndDate) : null;
          this.flow.userEditing = '';
          this.flow.description = this.flowDescription;
          this.flow.actions = this.deleteActionNoActive();
          this.setStatusActionInflow();
          this.createUtils.checkCompletedField(this.actions)
            .then(() => {
              this.flow.actions = this.createNewActions(this.flow.actions);
              this.flow.actions = this.setConfigurationId(this.flow.actions);
              if (!this.utilities.isNullOrUndefined(this.elementsForPersistInDB) && this.elementsForPersistInDB.length > 0) {
                this.clearElementsForPersistInDB();
                let elementsMap = this.elementsForPersistInDB.map((elementId) => {
                  return {'flowId': this.flow.id, 'elementId': elementId};
                });
                this.flowSelectableElementService.createElementsForFlow(elementsMap)
                  .then((data) => {
                    this.elementsForPersistInDB = [];
                  });
              }

              this.flowService.update(this.flow, this.validated.USUARIO_CND, this.dateFilter)
                .then((response) => {
                  const data = {...response.flow};
                  this.workWithResponseFlowUpdate(data, response);
                })
                .catch((err) => {
                  this.loadingScreenService.stopLoading();
                  this.error = true;
                  this.dataMessageUpdate['visibility'] = true;
                  this.dataMessageUpdate.message = err.message;
                  this.dataMessageUpdate.class = 'alert alert-danger';
                });
            })
            .catch(() => {
              this.loadingScreenService.stopLoading();
              this.error = true;
              this.dataMessageUpdate.visibility = true;
              this.dataMessageUpdate.message = 'Se ha producido un error al guardar';
              this.dataMessageUpdate.class = 'alert alert-danger';
            });
        }
      })
      .catch((error) => {
        this.loadingScreenService.stopLoading();
      });
  }

  setConfigurationId(actions){
    actions.forEach((action,index) =>{
      if(this.utilities.isNullOrUndefined(action.configurationId) && (!this.utilities.isNullOrUndefined(action.configurationDesc) && action.configurationDesc != '')){
        action.configurationId = this.$draggableEdit.$content.find(content => content.action.id == action.id).$body.actionConfigurationId;
      }
    })
    return actions;
  }

  setStatusActionInflow() {
    if (this.flow.statusTypeId === environment.approved) {
      this.flow.actions.forEach(item => {
        item.statusTypeId = environment.type_values.statusApprovedAction;
      });
    }
    if (this.flow.statusTypeId === environment.inaction) {
      this.flow.realEndDate = this.$sectionTimes.lastStatus == environment.finished ? null : this.flow.realEndDate;
      this.flow.actions.forEach(item => {
        item.statusTypeId = item.statusTypeId == environment.type_values.statusCreateAction ? environment.type_values.statusApprovedAction : item.statusTypeId;
      });
    }
    if (this.flow.statusTypeId === environment.cancelledStatus) {
      this.flow.actions.forEach(item => {
        item.statusTypeId = environment.type_values.statusCanceladoAction;
      });
    }
    if (this.flow.statusTypeId === environment.validated) {
      if (!this.statusValidateInActionsBeforeSave(this.flow.actions)) {
        return false;
      }
    }
  }

  workWithResponseFlowUpdate(data, response) {
    this.flow = data;
    this.initialFlow = JSON.parse(JSON.stringify(data));
    this.initialActions = JSON.parse(JSON.stringify(this.flow.actions));
    this.statusTypeId = this.flow.statusTypeId;
    this.statusTemplate(this.statusTypeId);
    this.getTransitions();
    this.enableDisableDeleteButton(data.statusType.description);
    this.flow.actions = this.editUtils.setIndexActions(this.flow.actions);
    this.actions = this.flow.actions;
    this.loadingScreenService.stopLoading();
    this.saveNewActionsOperative = false;
    this.$draggableEdit.checkedAllActions = false;

    if (response.noUpdatesActions && response.noUpdatesActions.length > 0) {
      const restLinks = response.noUpdatesActions.filter(f => typeof (f) != 'string');
      if (restLinks && restLinks.length > 0) {
        this.links = restLinks;
        this.modalValidateLinks.open();
      } else {
        const restCND = response.noUpdatesActions.filter(f => typeof (f) == 'string');
        if (restCND && restCND.length > 0) {
          const successalert = new SioAlertModel(
            {
              type: 'error',
              text: restCND[0]
            }
          );

          this.sioAlertService.alert(successalert);
        }
      }
    } else {
      if (response['messageActionInMasterEvent'] != null && response['messageActionInMasterEvent'] != '') {
        this.showModalActionInEventMaster(response['messageActionInMasterEvent']);
      } else {
        const successalert = new SioAlertModel(
          {
            type: 'success',
            text: 'Maniobra guardada de forma exitosa.'
          }
        );
        this.sioAlertService.alert(successalert);
      }


    }
  }

  clearElementsForPersistInDB() {
    for (let action of this.flow.actions) {
      let indexActionElement = this.elementsForPersistInDB.findIndex(e => e == action.elementId);
      if (indexActionElement != -1) {
        this.elementsForPersistInDB.splice(indexActionElement, 1);
      }
    }
  }

  validateAction(event) {
    if (this.statusValidateInActionsBeforeSave([event])) {
      event.statusTypeId = environment.type_values.statusValidatedAction;
      this.$draggableEdit.updateFieldsService(event, false);
    }
  }

  statusValidateInActionsBeforeSave(actions: Array<any>) {
    let lastChar;
    let additionalFieldsByAction = this.setAdditionalFieldsList(actions);
    let respValidate = this.additionalFieldsUtils.validateActions(actions, additionalFieldsByAction);
    //Valida si cumple o no reglas de campos adicionales
    let messageStatus = '';
    let messageField = '';
    let message = '';
    let validate = false;

    respValidate.invalidActions.forEach(invalidAction => {
      validate = invalidAction.length != 0 ? true : validate;
      invalidAction.forEach(error => {
        if (error.msg == 'Estado invalido') {
          messageStatus = messageStatus + (parseInt(error.action.index) + 1) + ',';
        } else {
          messageField = messageField + (parseInt(error.action.index) + 1) + ',';
        }
      });
    });
    if (messageStatus != '') {
      lastChar = messageStatus.substr(messageStatus.length - 1);
      messageStatus = lastChar == ',' ? messageStatus.slice(0, -1) : messageStatus;
      message = 'Verificar el estado de las acciones ' + messageStatus + ' dado que no es posible validar la secuencia';
    } else {
      if (messageField != '') {
        lastChar = messageField.substr(messageField.length - 1);
        messageField = lastChar == ',' ? messageField.slice(0, -1) : messageField;
        message = 'Verificar los campos adicionales de las acciones ' + messageField + ' dado que no es posible validar la secuencia';
      }
    }
    this.setActionsIfOk(validate, message, actions, respValidate);
    if (this.$draggableEdit.indexActionForChangeCnd != -1) {
      this.flow.statusTypeId = environment.finished;
      this.flow.actions[this.$draggableEdit.indexActionForChangeCnd].statusTypeId = environment.type_values.statusEditAction;
    }
    return true;
  }

  setActionsIfOk(validate, message, actions, respValidate) {
    if (validate) {
      const alertModelerror = new SioAlertModel(
        {
          type: 'error',
          title: 'Secuencia de maniobra',
          text: message
        }
      );
      this.sioAlertService.alert(alertModelerror);
      this.loadingScreenService.stopLoading();
      return false;
    } else {
      if (actions.length > 1) {
        this.flow.actions = respValidate.validActions;
      }
    }
  }

  setAdditionalFieldsList(actions: Array<any>) {
    let additionalFieldsByAction = [];
    this.$draggableEdit.$content.forEach(content => {
      if (!this.utilities.isNullOrUndefined(content.$body.$additionalFieldsEdit.actionList)) {
        additionalFieldsByAction.push({
          actionId: content.action.id,
          additionalFields: content.$body.$additionalFieldsEdit.actionList.some(itemAdditionalField => itemAdditionalField.length > 0)
        });
      }
    });

    return additionalFieldsByAction;
  }

  updateTypicalFlow() {
    this.loadingScreenService.startLoading();
    this.actions.forEach(action => {
      action.transitions = this.$draggableEdit.actions.find(actionItem => actionItem.id == action.id).transitions;
      if (this.utilities.isNullOrUndefined(action.typicalFlowId)) {
        action.typicalFlowId = this.flow.id;
      }
    });
    this.flow.actions = this.actions;
    this.flow.actions = this.deleteActionNoActive();

    if (!this.utilities.isNullOrUndefined(this.elements)) {
      let element = this.elements.find(item => item.id == this.elementId);
      if (!this.utilities.isNullOrUndefined(element)) {
        this.flow.elementTypeId = element.typeId;
        this.flow.elementName = element.name;
        this.flow.elementSubstations = element.substations;
      }
    }

    this.createTypicalFlowsUtil.checkCompletedField(this.flow.actions)
      .then(() => {
        this.flow.actions = this.editUtils.setIndexActions(this.flow.actions);
        this.typicalFlowService.updateTypical(this.flow)
          .then((data) => {
            this.flow = data;
            this.initialFlow = JSON.parse(JSON.stringify(data));
            this.initialActions = JSON.parse(JSON.stringify(this.flow.actions));
            this.flowServiceEvent.changeStatusTypeId(this.flow.statusTypeId);
            this.getTransitions();
            this.flow.actions.forEach((item, index) => {
              item.index = index;
              item.position = index.toString();
            });
            this.loadingScreenService.stopLoading();
            this.actions = this.flow.actions;
            this.$draggableEdit.checkedAllActions = false;
            const successalert = new SioAlertModel(
              {
                type: 'success',
                text: 'Maniobra guardada de forma exitosa.'
              }
            );
            this.sioAlertService.alert(successalert);
          })
          .catch((err) => {
            this.loadingScreenService.stopLoading();
            this.error = true;
            this.dataMessageUpdate.visibility = true;
            this.dataMessageUpdate.message = err.message;
            this.dataMessageUpdate.class = 'alert alert-danger';
          });
      })
      .catch((error) => {
        this.loadingScreenService.stopLoading();
      });
  }

  showModalActionInEventMaster(message: string) {
    let dataAlert: any = {
      type: 'info',
      message: message
    };
    this.modalResultText.widthModalResult = '900px';
    this.modalResultText.titleModalResult = '';
    this.modalResultText.showModalResultText(dataAlert.type, dataAlert.message);
  }

  deleteActionNoActive() {
    if (this.flow.actions.length > 0) {
      this.flow.actions = this.flow.actions.filter(item => !item.deleted);
    }
    return this.flow.actions;
  }

  createNewActions(actions: Array<ActionsModel>) {
    actions = this.editUtils.setIndexActions(actions);
    actions = actions.map(action => {
      if (action.isNew) {
        action.id = '00000000-0000-0000-0000-000000000000';
        action.source = this.user.selectedCompany == 'XM' ? "CND" : "Agente"
      }
      action.system = this.utilities.isNullOrUndefined(action.system) ?
        this.allElements.find(itemElement => itemElement.id == action.elementId).system : action.system;
      return action;
    });
    return actions;
  }

  //Fin actualización Maniobra

  //limpiar formulario
  clearForm() {
    if (this.typePanel != 'typicalsFlows') {
      if (this.statusTypeId == environment.initialStatusTemplate || !this.hasPermission(environment.permissions.EDICION_AUTOMATICA_MANIOBRA)) {
        if (this.typePanel == 'maneuvers') {
          this.setTemplateValues();
        } else {
          this.setTemplateValuesEvent();
        }
      } else {
        this.changeEditMode();
      }
    } else {
      this.setTemplateValuesTypicals();
    }
  }

  //Is priorAuthorization
  isPriorAuthorization(event: any) {
    this.switchWasClicked = true;
    this.PriorAuthorizationIsOn = event.checked;
  }

  priorAuthorizationActionSelected(event: any) {
    this.switchWasClicked = false;
    this.PriorAuthorizationIsOn = event;
  }

  //Fin PriorAuthorization

  changeValidationTime(event: any) {
    this.checkValidationTime = event.checked;
    this.flow.removeTimeValidation = this.checkValidationTime;
  }

  consignmentListEmit(event) {
    this.consignmentList = event;
    this.$consignmentSummary.consigmentDatesForAffectation(this.consignmentList);
  }

  changeEditMode() {
    this.loadingScreenService.startLoading();
    this.isEditing = !this.isEditing;
    this.hiddenButtonEditCancel = !this.hiddenButtonEditCancel;
    if (!this.hiddenButtonEditCancel) {
      this.$draggableEdit.hideShowCardElements(false);
    }
    if ((this.utilities.isNullOrUndefined(this.flow.userEditing) || this.flow.userEditing == '' || this.flow.userEditing == this.user.name) &&
      (this.hasPermission(environment.permissions.EDICION_AUTOMATICA_MANIOBRA))) {
      let userEditingFlow = {'flowId': this.flow.id, 'userEditing': this.isEditing ? this.user.name : ''};
      this.flowService.setUserEditing(userEditingFlow)
        .then(() => {
          this.loadingScreenService.stopLoading();
          if (!this.utilities.isNullOrUndefined(this.actions)) {
            this.actions = this.$draggableEdit.updateDragActions(this.isEditing, this.actions);
          }
        })
        .catch((error) => {
          this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    } else {
      this.loadingScreenService.stopLoading();
    }
  }

  /**
   * habilita o deshabilita boton eliminar en edición de maniobras
   * @param status estado actual de la maniobra
   */
  enableDisableDeleteButton(status: any) {
    if (status == environment.statusScheduledFlow.creada ||
      status == environment.statusScheduledFlow.cancelada ||
      status == environment.statusScheduledFlow.solicitada) {
      this.enabledDelete = true;
    } else {
      this.enabledDelete = false;
    }
  }

  //Inicia compareChangesForm
  compareChangesForm(callFunction) {
    let changesInActions = true;
    let initialFlow = JSON.parse(JSON.stringify(this.initialFlow));
    let flow = JSON.parse(JSON.stringify(this.flow));
    //Unificación en formato de fechas para validación
    initialFlow.startDate = moment(initialFlow.startDate).format('YYYY-MM-DDTHH:mm:ss');
    initialFlow.endDate = moment(initialFlow.endDate).format('YYYY-MM-DDTHH:mm:ss');
    flow.startDate = moment(flow.startDate).format('YYYY-MM-DDTHH:mm:ss');
    flow.endDate = moment(flow.endDate).format('YYYY-MM-DDTHH:mm:ss');

    if (this.typePanel != 'typicalsFlows') {
      this.setDates();
      initialFlow.userEditing = '';
      flow.userEditing = '';
    }
    this.lastActions = JSON.parse(JSON.stringify(this.flow.actions));
    this.setNullActionValueToCompare();
    this.initialActions = this.deleteParametersOutOfModel(this.initialActions);
    this.lastActions = this.deleteParametersOutOfModel(this.lastActions);
    this.lastActions.forEach(action => {
      action.scheduledStartDate = moment(action.scheduledStartDate).format('YYYY-MM-DDTHH:mm:ss');
    });

    if (this.initialActions.length != this.lastActions.length) {
      changesInActions = false;
    } else {
      for (let index = 0; index < this.initialActions.length; index++) {
        changesInActions = this.validateIfChangeAction(index);
        if (!changesInActions) {
          break;
        }
      }
    }

    initialFlow.actions = null;
    flow.actions = null;
    let changesInTemplate = equal(initialFlow, flow);

    if (this.changeStatusTimes) {
      changesInActions = changesInTemplate = true;
    }

    changesInTemplate && changesInActions && ((this.elementsForPersistInDB.length == 0 || this.utilities.isNullOrUndefined(this.elementsForPersistInDB)) || (this.typePanel == 'typicalsFlows')) ? this.maneuverStateTrackerService.SetManeuverEditing(false) : this.maneuverStateTrackerService.SetManeuverEditing(true);

    if ((changesInTemplate && changesInActions && (this.elementsForPersistInDB.length == 0 || this.utilities.isNullOrUndefined(this.elementsForPersistInDB)) && callFunction)) {
      this.redirectLink();
      return false;
    } else {
      return true;
    }
  }

  validateIfChangeAction(index) {
    let changesInActions = true;
    for (const key in this.initialActions[index]) {
      if (typeof this.initialActions[index][key] != 'object') {
        if (this.initialActions[index][key] != this.lastActions[index][key]) {
          changesInActions = false;
        }
      }
    }
    return changesInActions;
  }

  buttonReturnBoardControl(stateButton, url) {
    if (this.compareChangesForm(stateButton)) {
      const texto = 'La secuencia de maniobra se ha modificado y los cambios no han sido guardados, usted puede continuar y perder los datos, o cancelar y retornar a la secuencia para finalizar la edición.';
      const alertquestion = new SioAlertModel(
        {
          type: 'question',
          title: 'Secuencia de maniobra',
          showConfirmButton: true,
          text: texto,
        }
      );
      this.sioAlertService.alert(alertquestion).then(result => {
        if (result.value) {
          if (!this.utilities.isNullOrUndefined(url)) {
            this.router.navigateByUrl('/maniobras/detalle-consignaciones', {state: url});
          } else {
            this.redirectLink(url);
          }
        }
      });
    } else {
      if (!this.utilities.isNullOrUndefined(url)) {
        this.router.navigateByUrl('/maniobras/detalle-consignaciones', {state: url});
      } else {
        this.redirectLink(url);
      }
    }
  }

  setDates() {
    this.flow.realStartDate = this.flow.realStartDate != null ? this.utils.convertDate(this.flow.realStartDate) : null;
    this.flow.realEndDate = this.flow.realEndDate != null ? this.utils.convertDate(this.flow.realEndDate) : null;

    this.initialFlow.startDate = this.utils.convertDate(this.initialFlow.startDate);
    this.initialFlow.endDate = this.utils.convertDate(this.initialFlow.endDate);
    this.initialFlow.realStartDate = this.initialFlow.realStartDate != null ?
      this.utils.convertDate(this.initialFlow.realStartDate) : null;
    this.initialFlow.realEndDate = this.initialFlow.realEndDate != null ? this.utils.convertDate(this.initialFlow.realEndDate) : null;
    this.flow = {...this.flow};
  }

  setNullActionValueToCompare() {
    this.initialActions.forEach(item => {
      this.compareManeuverActionTypicalActio(item);
    });

    this.lastActions.forEach(item => {
      this.compareManeuverActionTypicalActio(item);
    });
  }

  compareManeuverActionTypicalActio(item) {
    this.dataToCompareCommonAction(item);
    if (this.typePanel != 'typicalsFlows') {
      this.dataToCompareManeuverAction(item);
    } else {
      this.dataToCompareTypicalAction(item);
    }
  }

  dataToCompareCommonAction(item) {
    item.transitions = [];
    item.elementType = null;
    item.actionType = null;
    item.selected = false;
    item.error = false;
    item.errorIndex = null;
    item.disabledInstructionTime = false;
    item.isNew = false;
    item.index = null;
    item.type = null;
    item.equiposCausantes = [];
    item.validation = true;
    item.errorData = null;
    item.errorType = null;
    item.position = null;
    item.aditionalFieldIsVisible = false;
    item.optionsAreVisible = false;
    item.originPanel = null;
    item.active = true;
    item.blockTime = true;
    item.disabledAction = !(this.isEditing && this.hasPermission(environment.permissions.EDITAR_DRAGANDDROP));
    item.daysBetween = null;
  }

  dataToCompareManeuverAction(item) {
    item.statusType = null;
    item.validationCompany = false;
    item.flowConsecutive = null;
    item.timesLocked = false;
    item.completed = true;
    item.typeId = null;
    item.company = null;
    item.dateMin = null;
    item.instructionTime = null;
    item.occurrenceTime = null;
    item.confirmationTime = null;
  }

  dataToCompareTypicalAction(item) {
    item.locked = false;
    item.typeTimeAssociated = null;
    item.ControlVQ = null;
    item.causeStatus = null;
  }

  deleteParametersOutOfModel(array) {
    for (let value of array) {
      let propertiesObj = Object.keys(value);
      propertiesObj.forEach(function(property) {
        if (/^[A-Z]/.test(property)) {
          delete value[property];
        }
      });
    }
    return array;
  }

  redirectLink(url?) {
    if (this.utilities.isNullOrUndefined(url)) {
      if (this.typePanel == 'maneuvers' && this.panelDash == null) {
        this.router.navigate(['/maniobras/tablero-control-ejecuciones']);
      }
      if (this.typePanel == 'event' && this.panelDash == null) {
        this.router.navigate(['/maniobras/eventos']);
      }
      if (this.panelDash == 'dashboard') {
        this.router.navigate(['/maniobras/dashboard']);
      }
      if (this.typePanel == 'typicalsFlows' && this.panelDash == null) {
        this.router.navigate(['/maniobras/tipicas']);
      }
    }
  }

  // Fin compareChanges

  /**
   *  realiza la eliminación de un flujo de maniobra y emite respuesta del servicio.
   */

  deleteFlow() {
    const texto = '¿Desea eliminar esta maniobra?';
    const deletealert = new SioAlertModel(
      {
        type: 'question',
        title: 'Eliminar maniobra',
        text: texto,
        showConfirmButton: true
      }
    );
    this.sioAlertService.alert(deletealert).then(result => {
        if (result.value) {
          this.deleteFlowAlert();
        } else {
          // Opc: Cancelar
        }
      }
    );
  }

  deleteFlowAlert() {
    this.loadingScreenService.startLoading();
    let deleteFlowService = this.typePanel == 'typicalsFlows' ? this.typicalFlowService : this.flowService;
    let flowDelete = this.typePanel == 'typicalsFlows' ? this.flow : this.flow.id;

    deleteFlowService.deleteFlow(flowDelete)
      .then(() => {
        this.redirectLink();
        this.loadingScreenService.stopLoading();
      })
      .catch(err => {
        let mostrarError = false;
        try {
          const response = err.json();
          if (response.noUpdatesActions && response.noUpdatesActions.length > 0) {
            this.links = response.noUpdatesActions;
            this.modalValidateLinks.open();
            this.loadingScreenService.stopLoading();
          } else {
            mostrarError = true;
          }
        } catch (error) {
          mostrarError = true;
        }

        if (mostrarError) {
          if (err.status == 404) {
            this.redirectLink();
          } else {
            const texto = 'Se ha producido un error al eliminar. ' + err.statusText;
            const alerterrorModel = new SioAlertModel(
              {
                type: 'error',
                text: texto
              }
            );
            this.sioAlertService.alert(alerterrorModel).then();
          }
        }
        this.loadingScreenService.stopLoading();
      });
  }

  hiddenFilter(event) {
    this.hiddenActionFilter = event.checked;
    this.$draggableEdit.hiddenFilter();
  }

  elementsPersistInDb(event) {
    this.elementsForPersistInDB = event;
  }

  setElementsForFlowOFDb() {
    if (!this.utilities.isNullOrUndefined(this.flow.additionalElements) && this.flow.additionalElements.length > 0) {
      this.flow.additionalElements.forEach(element => {
        if (this.utilities.isNullOrUndefined(this.partnersElements.find(item => item.id == element.id))) {
          this.partnersElements = [...this.partnersElements, this.createElementPartner(element)];
        }
      });
    }
  }

  createElementPartner(item) {
    return {
      id: item.id,
      elementId: item.id,
      value: item.name,
      description: item.name,
      elementType: item.typeId,
      company: item.companyShortName,
      companyName: item.companyName,
      companyId: item.companyId,
      system: item.system
    };
  }

  onClickActionGroup(actionGroupId, numberActionSelected) {
    this.openActionsByGroup = (this.numberActionSelected != numberActionSelected);
    this.numberActionSelected = this.openActionsByGroup ? numberActionSelected : null;
    if (!this.utilities.isNullOrUndefined(this.numberActionSelected)) {
      this.actionGroupSelected = !this.utilities.isNullOrUndefined(actionGroupId) ? this.actionsByGroupAction.find(item => item.typeId == actionGroupId).actions : environment.type_values.actionsTypical;
    }
  }

  orderActionsGroup() {
    for (let i = 0; i <= environment.type_values.matrixTypeActions.length; i++) {
      if (i == 0) {
        this.actionsGroup.push(environment.type_values.groupActionTypical);
      } else {
        this.actionsGroup.push(environment.type_values.matrixTypeActions.find(item => item.order == i));
        this.getActionsByGroupAction(environment.type_values.matrixTypeActions[i - 1]);
      }
    }
  }

  getActionsByGroupAction(typeActionGroup) {
    try{
      let actionsByGroup = this.typeValuesControllerService.typeValuesFilter(typeActionGroup.name);
      let actionsGroupWithShortName = this.getActionsWithShortName(actionsByGroup);
      this.actionsByGroupAction.push({'typeId': typeActionGroup.id, 'actions': actionsGroupWithShortName});
    }
    catch (error) {
      this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    }
  }

  getActionsWithShortName(actionsByGroup) {
    actionsByGroup.forEach(action => {
      let shortNameActionWithBracket = action.description.match(/\[[a-zA-ZñÑáéíóúÁÉÍÓÚ\s-]+\]/g);
      if (!this.utilities.isNullOrUndefined(shortNameActionWithBracket)) {
        action.description = shortNameActionWithBracket[0].match(/[a-zA-ZñÑáéíóúÁÉÍÓÚ\s-]+/g)[0];
      }
    });
    return actionsByGroup;
  }

  hideShowElements() {
    this.$draggableEdit.hideShowCardElements(true);
  }

  userMessages(type, message) {
    let notifications: SioNotification = new SioNotification();
    notifications.Message = message;
    notifications.Type = type;
    this.sioAlertService.notifications(notifications);
  }

  cloneManeuver() {
    this.$cloneManeuver.matrices = this.$draggableEdit.matrices;
    this.$cloneManeuver.statusAction = this.$draggableEdit.statusAction;
    this.$cloneManeuver.show(this.typePanel, this.flow.startDate);
  }

  updateCneZoneEvent() {
    this.updateTypicalFlow();
  }

  allElementsInDbEvent(elements) {
    this.allElements = elements;
  }

  createNewActionsOperativeOrNotOperative() {
    this.loadingScreenService.startLoading();
    if (!this.utilities.isNullOrUndefined(this.actions)) {
      const resultGetActions = this.getActionsDisponibleIndisponible();
      let actionsDisponible = resultGetActions['actionsDisponible'];
      let actionsInDisponible = resultGetActions['actionsInDisponible'];
      if ((actionsDisponible.length > 0 || actionsInDisponible.length > 0) && !this.saveNewActionsOperative) {
        this.getDataForCreateActions(actionsDisponible, actionsInDisponible)
          .then((actionsOperatives: any) => {
            if (actionsOperatives.dataForOperativeAction.length > 0 || actionsOperatives.dataForNotOperativeAction.length > 0) {
              this.loadingScreenService.stopLoading();
              this.$createActionsOperativesModal.showModal(actionsOperatives);
            } else {
              this.flowServiceEvent.updateFlowWhenLoadActions(true);
            }
          });
      } else {
        this.flowServiceEvent.updateFlowWhenLoadActions(true);
      }
    } else {
      this.flowServiceEvent.updateFlowWhenLoadActions(true);
    }
  }

  getActionsDisponibleIndisponible() {
    let actionsDisponible = [];
    let actionsInDisponible = [];
    for (let action of this.actions) {
      if (action.actionTypeId == environment.type_values.disponible && action.index != -1 &&
        this.utilities.isNullOrUndefined(actionsDisponible.find(itemActionDisponible => itemActionDisponible.elementId == action.elementId))) {
        actionsDisponible.push(action);
      } else if (action.actionTypeId == environment.indisponible && this.utilities.isNullOrUndefined(actionsInDisponible.find(itemActionInDisponible => itemActionInDisponible.elementId == action.elementId)) &&
        (this.allElements.find(itemElement => itemElement.id == action.elementId)).cano != '' && action.index != -1) {
        actionsInDisponible.push(action);
      }
    }
    return {actionsDisponible: actionsDisponible, actionsInDisponible: actionsInDisponible};
  }

  getDataForCreateActions(actionsDisponible, actionsInDisponible) {
    return new Promise((resolve) => {
      var promises = [];
      let dataForCreateActions = {dataForOperativeAction: [], dataForNotOperativeAction: []};
      if (actionsDisponible.length > 0) {
        promises.push(
          this.actionService.filterActions({actionTypeIds: [environment.noOperativo, environment.operativo]})
            .then((dataActions) => {
              dataForCreateActions.dataForOperativeAction = this.setActionsOperative(dataActions, actionsDisponible);
            }));
      }

      if (actionsInDisponible.length > 0) {
        actionsInDisponible.forEach(actionInDisponible => {
          promises.push(
            this.elementsService.getSubsystems(actionInDisponible.elementId)
              .then((subSystems) => {
                let actionsToCreateByAction = this.setActionsNotOperative(actionInDisponible, subSystems);
                if (!this.utilities.isNullOrUndefined(actionsToCreateByAction) && actionsToCreateByAction.length > 0) {
                  dataForCreateActions.dataForNotOperativeAction.push({
                    idActionInDisponible: actionInDisponible.id,
                    actionsToCreate: actionsToCreateByAction
                  });
                }
              })
              .catch((error) => {
                this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
              }));
        });
      }

      Promise.all(promises).then(() => {
        resolve(dataForCreateActions);
      });

    });
  }

  setActionsOperative(actionsOperativeAndNotOperative, actionsDisponible) {
    let actionsOperativeByAction = [];
    let notOperativeActions = actionsOperativeAndNotOperative.filter(itemActionUnavailable => itemActionUnavailable.actionTypeId == environment.noOperativo);
    let operativeActions = actionsOperativeAndNotOperative.filter(itemActionUnavailable => itemActionUnavailable.actionTypeId == environment.operativo);
    actionsDisponible.forEach(actionDisponible => {
      let actionsNotOperative = notOperativeActions.filter(itemAction => (itemAction.elementCausingId == actionDisponible.elementId && itemAction.qualityScheme == actionDisponible.qualityScheme && !this.utilities.isNullOrUndefined(itemAction.qualityScheme)));
      if (!this.utilities.isNullOrUndefined(actionsNotOperative) && actionsNotOperative.length > 0) {
        const actionsOperative = this.pushActionsOperative(actionsNotOperative, operativeActions, actionDisponible);
        if (!this.utilities.isNullOrUndefined(actionsOperative) && actionsOperative.length > 0) {
          actionsOperativeByAction.push({idActionDisponible: actionDisponible.id, actionsToCreate: actionsOperative});
        }
      }
    });
    return actionsOperativeByAction;
  }

  pushActionsOperative(actionsNotOperative, operativeActions, actionDisponible) {
    let actionsOperative = [];
    actionsNotOperative.forEach(actionNotOperative => {
      let elementInfo = {
        elementId: actionNotOperative.elementId,
        elementName: actionNotOperative.elementName,
        elementTypeId: actionNotOperative.elementTypeId,
        elementCompanyName: actionNotOperative.elementCompanyName,
        elementCompanyShortName: actionNotOperative.elementCompanyShortName,
        elementCompanyId: actionNotOperative.elementCompanyId,
        system: actionNotOperative.system,
        esquemaCalidad: actionNotOperative.qualityScheme,
        cano: ''
      };
      let transitionsByAction = this.$draggableEdit.getTransitionsByAction(elementInfo.elementTypeId, environment.ce);
      if (operativeActions.length > 0) {
        let dateFilter = !this.utilities.isNullOrUndefined(actionNotOperative.occurrenceTime) ? actionNotOperative.occurrenceTime : actionNotOperative.scheduledStartDate;
        let actionOperativeFind = operativeActions.find(item => ((!this.utilities.isNullOrUndefined(item.occurrenceTime) && item.occurrenceTime >= dateFilter) || (!this.utilities.isNullOrUndefined(item.scheduledStartDate) && item.scheduledStartDate >= dateFilter)) && item.elementId == actionNotOperative.elementId);
        if (this.utilities.isNullOrUndefined(actionOperativeFind)) {
          actionsOperative.push(this.createNewActionModel(elementInfo, actionDisponible, environment.operativo, transitionsByAction));
        }
      } else {
        actionsOperative.push(this.createNewActionModel(elementInfo, actionDisponible, environment.operativo, transitionsByAction));
      }
    });
    return actionsOperative;
  }

  setActionsNotOperative(actionInDisponible, subSystems) {
    let actionsNotOperative = [];
    let elementsOfCneZone = this.allElements.filter(itemElement => itemElement.cano == (this.allElements.find(itemCneZone => itemCneZone.id == actionInDisponible.elementId)).cano);
    elementsOfCneZone.forEach(element => {
      let elementExistInSubSystem = undefined;
      for (let subSystem of subSystems) {
        elementExistInSubSystem = subSystem.elements.find(itemSubSystemElement => itemSubSystemElement.id == element.id);
        if (!this.utilities.isNullOrUndefined(elementExistInSubSystem)) {
          break;
        }
      }
      if (this.utilities.isNullOrUndefined(elementExistInSubSystem) && element.esquemaCalidad == actionInDisponible.qualityScheme && !this.utilities.isNullOrUndefined(actionInDisponible.qualityScheme)) {
        let elementInfo = {
          elementId: element.id,
          elementName: element.name,
          elementTypeId: element.typeId,
          elementCompanyName: element.companyName,
          elementCompanyShortName: element.companyShortName,
          elementCompanyId: element.companyId,
          system: element.system,
          esquemaCalidad: element.esquemaCalidad,
          cano: element.cano
        };
        let transitionsByAction = this.$draggableEdit.getTransitionsByAction(elementInfo.elementTypeId, environment.ce);
        if (!this.utilities.isNullOrUndefined(transitionsByAction) && transitionsByAction.length > 0) {
          actionsNotOperative.push(this.createNewActionModel(elementInfo, actionInDisponible, environment.noOperativo, transitionsByAction));
        }
      }
    });
    return actionsNotOperative;
  }

  createNewActionModel(element, actionGenerate, actionTypeId, transitions) {
    const actionsParams = new CreateActionsParams();
    actionsParams.elementId = element.elementId;
    actionsParams.elementName = element.elementName;
    actionsParams.elementTypeId = element.elementTypeId;
    actionsParams.elementCompanyId = element.elementCompanyId;
    actionsParams.elementCompanyName = element.elementCompanyName;
    actionsParams.elementCompanyShortName = element.elementCompanyShortName;
    actionsParams.system = element.system;
    actionsParams.qualityScheme = element.esquemaCalidad;
    actionsParams.PriorAuthorizationValue = false;
    actionsParams.order = this.actions.length;
    actionsParams.type = environment.ce;
    actionsParams.actionTypeId = actionTypeId;
    actionsParams.consignmentId = undefined;
    actionsParams.isNew = true;
    actionsParams.date = actionGenerate.scheduledStartDate;
    if (this.typePanel == 'event') {
      actionsParams.originPanelId = environment.actionOriginPanelIdEvents;
    } else if (this.typePanel == 'maneuvers') {
      actionsParams.originPanelId = environment.actionOriginPanelIdConsignments;
    }

    let action = this.createUtils.createActionModel(actionsParams);
    action.hidden = true;
    action.transitions = transitions;
    action.statusTypeId = environment.type_values.statusCreateAction;
    action.causeOperationalId = actionGenerate.causeOperationalId;
    action.elementCausingId = actionTypeId == environment.noOperativo ? actionGenerate.elementId : undefined;
    action.unavailableActionId = actionTypeId == environment.noOperativo ? actionGenerate.id : undefined;
    action.cneZone = actionTypeId == environment.noOperativo ? element.cano != '' : undefined;
    action.causeOperationalId = this.typePanel == 'maneuvers' ? environment.maneuver : environment.event;
    return action;
  }

  createActionsOperatives(actionsOperatives) {
    this.loadingScreenService.startLoading();
    if (!this.utilities.isNullOrUndefined(actionsOperatives)) {
      if (!this.utilities.isNullOrUndefined(actionsOperatives.dataForOperativeAction) && actionsOperatives.dataForOperativeAction.length > 0) {
        actionsOperatives.dataForOperativeAction.forEach(actionOperativeItem => {
          let indexActionDisponible = this.actions.findIndex(itemAction => itemAction.id == actionOperativeItem.idActionDisponible);
          actionOperativeItem.actionsToCreate.forEach(actionToCreateDisponible => {
            this.actions.splice(indexActionDisponible + 1, 0, actionToCreateDisponible);
            if (this.utilities.isNullOrUndefined(this.$draggableEdit.elements.find(itemElementPartner => itemElementPartner.id == actionToCreateDisponible.elementId))) {
              this.$draggableEdit.elements.push({
                id: actionToCreateDisponible.elementId,
                elementId: actionToCreateDisponible.elementId,
                value: actionToCreateDisponible.elementName,
                description: actionToCreateDisponible.elementName,
                elementType: actionToCreateDisponible.elementTypeId,
                company: actionToCreateDisponible.elementCompanyShortName,
                companyName: actionToCreateDisponible.elementCompanyName,
                companyId: actionToCreateDisponible.elementCompanyId,
                system: actionToCreateDisponible.system,
                esquemaCalidad: actionToCreateDisponible.qualityScheme,
                disabled: 'false'
              });
            }
          });
        });
      }
      this.makeDataForElement(actionsOperatives);
      this.$draggableEdit.elementsPartners = this.$draggableEdit.elements.slice();
      this.actions = this.changePositionActions(this.actions);
      this.$draggableEdit.actions = [...this.actions];
      this.saveNewActionsOperative = true;
    }
    this.flowServiceEvent.updateFlowWhenLoadActions(true);
  }

  makeDataForElement(actionsOperatives) {
    if (!this.utilities.isNullOrUndefined(actionsOperatives.dataForNotOperativeAction) && actionsOperatives.dataForNotOperativeAction.length > 0) {
      actionsOperatives.dataForNotOperativeAction.forEach(actionNotOperativeItem => {
        let indexActionInDisponible = this.actions.findIndex(itemAction => itemAction.id == actionNotOperativeItem.idActionInDisponible);
        actionNotOperativeItem.actionsToCreate.forEach(actionToCreateInDisponible => {
          this.actions.splice(indexActionInDisponible + 1, 0, actionToCreateInDisponible);
          if (this.utilities.isNullOrUndefined(this.$draggableEdit.elements.find(itemElementPartner => itemElementPartner.id == actionToCreateInDisponible.elementId))) {
            this.$draggableEdit.elements.push({
              id: actionToCreateInDisponible.elementId,
              elementId: actionToCreateInDisponible.elementId,
              value: actionToCreateInDisponible.elementName,
              description: actionToCreateInDisponible.elementName,
              elementType: actionToCreateInDisponible.elementTypeId,
              company: actionToCreateInDisponible.elementCompanyShortName,
              companyName: actionToCreateInDisponible.elementCompanyName,
              companyId: actionToCreateInDisponible.elementCompanyId,
              system: actionToCreateInDisponible.system,
              esquemaCalidad: actionToCreateInDisponible.qualityScheme,
              disabled: 'false'
            });
          }
        });
      });
    }
  }

  changePositionActions(actions) {
    let indexAction = 0;
    actions.forEach((action, indexArray) => {
      action.position = indexArray.toString();
      if (!action.deleted) {
        action.index = indexAction;
        action.order = indexAction;
        indexAction = indexAction + 1;
      } else {
        action.index = -1;
        action.order = indexArray;
      }
    });
    return actions;
  }
}
