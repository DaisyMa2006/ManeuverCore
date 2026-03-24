import { Component, Input, NgZone, OnInit, ViewChild } from '@angular/core';
import { DatetimeComponent } from '@components/datetime/datetime.component';
import { environment } from '@environments/environment';
import { FlowModel } from '@models/Flow.model';
import { LocalStorageService } from '@services/local-storage.service';
import { ActionService } from '@services/sio/action.service';
import { FlowService } from '@services/sio/flow.service';
import { LoadingScreenService } from '@services/sio/loading-screen.service';
import { TypeValuesService } from '@services/sio/type-values.service';
import { SioAlertModel } from '@shared/model/sio-alert.model';
import { SioAlertService } from '@shared/services/sio-alerts.service';
import { GridComponent } from '@syncfusion/ej2-angular-grids';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';
import sioAlertMessage from '@utils/template/sioAlertMessage';
import { Guid } from 'guid-typescript';
import { map } from 'lodash';
import * as moment from 'moment';
import { Subscription } from 'rxjs';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
import Utilities from 'src/app/utils/utilities';
import CreateUtils from '../../../utils/template/create';
import { ModalNotificationValidatedComponent } from '../modal-notification-validated/modal-notification-validated.component';
import MatrixUtils from '@utils/template/matrix';
import { EventsService } from '@services/sio/events.service';
import { TypeValuesControllerService } from 'src/app/db/controller/typevalues.controller.service';

@Component({
  selector: 'create-maneuver-automatic',
  templateUrl: './create-maneuver-automatic.component.html',
  styleUrls: ['./create-maneuver-automatic.component.scss']
})
export class CreateManeuverAutomaticComponent implements OnInit {
  @Input() validated;

  /**Define propiedades en modal */
  @ViewChild('modalManeuverAutomatic', { static: false }) public modalManeuverAutomatic: DialogComponent;
  public widthModalManeuverAutomatic = '50%';
  public animationSettingsManeuverAutomatic = { effect: 'None' };
  public showCloseIconManeuverAutomatic = true;
  public position: object = { X: 'center', Y: 'top' };
  public isModalManeuverAutomatic: boolean = true;
  public titleModal = 'Nueva Secuencia';

  /**ViewChilds*/
  @ViewChild('dateCreateManeuver', { static: false }) public dateCreateManeuver: DatetimeComponent;
  @ViewChild('grid', { static: false }) public grid: GridComponent;
  @ViewChild('modalValidated', {static: false}) public modalValidated: ModalNotificationValidatedComponent

  /**Variables Globales */
  dateManeuver: string;
  dateManeuverMessage: string = '';
  valueDescription: string = '';
  descriptionMessage: string = '';
  dataEvent: any;
  actionsEvent: Array<any> = [];
  flows: Array<any> = [];
  utilities = new Utilities();
  enableDate: boolean = true;
  descriptionFlow: string;
  descriptionFlowAditional: string;
  eventCause = environment.event;
  actionCE = environment.ce;
  actionC = environment.c;
  errorTimes: string = '';
  height = {
    newFlow: 160
  };
  sioAlert: any;
  flowSelected: FlowModel;
  user: any;
  createUtils: any;
  indexedDbSuscription: Subscription;
  matrices: Array<any> = [];
  actionsError: Array<any> = [];
  matrixUtil: any;

  constructor(
    private flowService: FlowService,
    private ngZone: NgZone,
    private sioAlertService: SioAlertService,
    private eventManerversControllerService: EventsService,
    private loadingScreenService: LoadingScreenService,
    private elementControllerService: ElementControllerService,
              private typeValuesControllerService: TypeValuesControllerService,
              private actionService: ActionService,
    private localStorageService: LocalStorageService,
    private typeValuesService: TypeValuesService) { 
      this.sioAlert = new sioAlertMessage(sioAlertService);
      this.createUtils = new CreateUtils(this.elementControllerService);
      this.matrixUtil = new MatrixUtils();
    }

  ngOnInit(): void {
    this.getMatrixByCollectionIndexWithTargets();
  }

  showModal(dataEvent) {
    this.clearFields();
    this.dataEvent = JSON.parse(JSON.stringify(dataEvent));
    this.mapDataModal();
    this.modalManeuverAutomatic.width = '800px';
    this.modalManeuverAutomatic.show();
  }

  mapDataModal() {
    this.actionsEvent = this.setActionsModal(this.dataEvent.actionsTemporary);
    this.dateManeuver = this.actionsEvent.length > 0 ? this.setLessDateOfActions(this.actionsEvent) : moment(new Date()).format("MM/DD/YYYY HH:mm");
    this.dateCreateManeuver.setValue(moment(this.dateManeuver).toDate());
    this.flows = this.dataEvent.flows.length > 0 ? this.dataEvent.flows.map(itemFlow => {itemFlow.selected = false; return itemFlow}) : [];
    this.valueDescription = this.setDescription();
  }

  setActionsModal(actionsFather: Array<any>) {
    let actionsSort = []
    actionsFather.forEach(actionsChild => {
      let actionsFilter = actionsChild.filter(itemActionChild => !this.utilities.isNullOrUndefined(itemActionChild.actionTypeId));
      if(!actionsFilter[0].isNew) {
        let actionsToConcat = actionsFilter.map(itemActionToConcat => {
          itemActionToConcat.causeOperationalId = environment.cndInstruction;
          if(itemActionToConcat.actionTypeId == environment.type_values.actionShot.id) {
            itemActionToConcat.actionTypeId = environment.type_values.actionsTemporary[0].id;
            itemActionToConcat.causeOperationalId = this.eventCause;
          }
          return itemActionToConcat;
        })
        actionsSort = actionsSort.concat(actionsToConcat);
        if(!this.utilities.isNullOrUndefined(actionsChild[0].available)) {
          actionsSort.push(this.setActionAvailableOrUnavailable(JSON.parse(JSON.stringify(actionsChild[0])),environment.type_values.disponible, actionsChild[0].available));
        }
        if(!this.utilities.isNullOrUndefined(actionsChild[0].unavailable)) {
          actionsSort.push(this.setActionAvailableOrUnavailable(JSON.parse(JSON.stringify(actionsChild[0])),environment.indisponible, actionsChild[0].unavailable));
        }
      }
    });

    actionsSort = this.setActionType([...this.sortActions(actionsSort)]);
    actionsSort = actionsSort.map(action => {
      if (this.utilities.isNullOrUndefined(action.instructionTime) && !this.utilities.isNullOrUndefined(action.occurrenceTime)) {
        action.instructionTime = action.occurrenceTime;
      }
      return action;
    });
    return actionsSort;
  }

  setActionAvailableOrUnavailable(action: any, typeAction, timeAction): any {
    action.id = Guid.create().toString();
    action.actionTypeId = typeAction;
    action.instructionTime = timeAction;
    action.instructionTimeChecked = true;
    action.occurrenceTime = timeAction;
    action.occurrenceTimeChecked = true;
    action.confirmationTime = timeAction;
    action.confirmationTimeChecked = true;
    return action;
  }

  sortActions(actionsSort) {
    let actionsWithOccTime = actionsSort.filter(itemAction => !this.utilities.isNullOrUndefined(itemAction.occurrenceTime));
    let actionsWithInsT = actionsSort.filter(itemAction => !this.utilities.isNullOrUndefined(itemAction.instructionTime) && this.utilities.isNullOrUndefined(itemAction.occurrenceTime));
    let actionsWithOutTimes = actionsSort.filter(itemAction => this.utilities.isNullOrUndefined(itemAction.instructionTime) && this.utilities.isNullOrUndefined(itemAction.occurrenceTime));
    let actionsOccTSort =  this.utilities.sortingByLessDate(actionsWithOccTime, 'occurrenceTime')
    let actionsInsTSort =  this.utilities.sortingByLessDate(actionsWithInsT, 'instructionTime')
    return actionsOccTSort.concat(actionsInsTSort, actionsWithOutTimes);
  }

  setActionType(actions) {
    actions.forEach(itemAction => {
      itemAction.actionType = environment.type_values.actionsTemporary.find(actionTypical => actionTypical.id == itemAction.actionTypeId);
      this.setCauses(itemAction);
    });
    return actions;
  }

  setCauses(action){
    if(action.actionTypeId == environment.type_values.actionsTemporary[0].id || action.actionTypeId == environment.type_values.actionsTemporary[8].id){
      action.causeOperationalId = this.dataEvent.eventTypeId == '4d66f919-f674-40c8-acc7-3073330f8179' ? environment.cndInstruction : environment.eventCause ;
    }
    if(action.actionTypeId == environment.type_values.actionsTemporary[3].id){
      action.causeOperationalId = environment.eventCause;
      action.causeOrigin = 'Causa forzado';
      action.newAvailability = 0;
      action.disableAvailabilityField = true;
      action.dna = 0;
    }
    if(action.actionTypeId == environment.type_values.actionsTemporary[7].id){
      action.causeOperationalId = environment.eventCause;
      action.newAvailability = 100;
      action.disableAvailabilityField = true;
    }
    if(action.actionTypeId == environment.type_values.actionsTemporary[4].id){
      action.causeOperationalId = environment.eventCause;
      action.causeOrigin = 'Causa forzado';
      action.newAvailability = 50;
    }
  }

  setLessDateOfActions(actions): string {
    let actionsFilter = actions.filter(itemAction => !this.utilities.isNullOrUndefined(itemAction.instructionTime));
    let date = moment(new Date()).format("MM/DD/YYYY HH:mm");
    if(actionsFilter.length > 0) {
      let actionsSort = this.utilities.sortingByLessDate([...actionsFilter], 'instructionTime');
      date = moment(actionsSort[0].instructionTime).format("MM/DD/YYYY HH:mm");
      this.enableDate = false;
    }
    return date;
  }

  setDescription() {
    let description = '';
    if(this.actionsEvent.length > 0) {
      let actionIndisponible = this.actionsEvent.find(itemAction => itemAction.actionTypeId == environment.indisponible);
      if(!this.utilities.isNullOrUndefined(actionIndisponible)) {
        description = actionIndisponible.elementName;
      }else {
        description = this.actionsEvent[0].elementName;
      }
    }else if(!this.utilities.isNullOrUndefined(this.dataEvent.description) && this.dataEvent.description != '') {
      description = this.dataEvent.description.slice(0, 50);
    }
    return description;
  }

  openTooltip(description) {
    this.descriptionFlow = '';
    this.descriptionFlowAditional = '';

    if (!this.utilities.isNullOrUndefined(description)) {
      this.descriptionFlow = description.length > 40 ? description.slice(0, 40) : description;
      this.descriptionFlowAditional = description.length > 40 ? description.slice(40, description.length) : '';
    }
  }

  onChangeDate(event) {
    this.dateManeuver = moment(event).format("MM/DD/YYYY HH:mm");
    this.dateManeuverMessage = '';
  }

  selectFlow(position) {
    let indexFlowSelected = this.flows.findIndex(itemFlow => itemFlow.selected);
    this.flows[position].selected = !this.flows[position].selected;
    if(indexFlowSelected != -1 && indexFlowSelected != position)
      this.flows[indexFlowSelected].selected = false;

    this.getFlowById();
  }

  getFlowById() {
    let flowSelected = this.flows.find(itemFlow => itemFlow.selected);
    if(!this.utilities.isNullOrUndefined(flowSelected)) {
      this.loadingScreenService.startLoading();
      this.flowService.getFlowById(flowSelected.flowId).subscribe((flow: FlowModel) => {
        this.loadingScreenService.stopLoading();
        this.flowSelected = flow;
      });
    }else {
      this.flowSelected = undefined;
    }
  }

  onChangeDescription(event) {
    this.valueDescription = event.target.value;
    this.descriptionMessage = '';
  }

  onChangeInstructionTime(event, actionId) {
    let indexAction = this.actionsEvent.findIndex(itemAction => itemAction.id == actionId);
    this.actionsEvent[indexAction].instructionTime = !this.utilities.isNullOrUndefined(event) ? moment(event).format("MM/DD/YYYY HH:mm") : null;
    if(this.utilities.isNullOrUndefined(this.actionsEvent[indexAction].instructionTime)) {
      this.actionsEvent[indexAction].occurrenceTime = null;
      this.actionsEvent[indexAction].confirmationTime = null;
    }
    this.actionsEvent = [...this.actionsEvent];
    this.errorTimes = '';
  }

  onChangeOccurrenceTime(event, actionId) {
    let indexAction = this.actionsEvent.findIndex(itemAction => itemAction.id == actionId);
    this.actionsEvent[indexAction].occurrenceTime = !this.utilities.isNullOrUndefined(event) ? moment(event).format("MM/DD/YYYY HH:mm") : null;
    if(this.actionsEvent[indexAction].withPriorAuthorization ||
      this.actionsEvent[indexAction].actionType.typeId == this.actionCE || this.actionsEvent[indexAction].actionType.typeId == this.actionC ||
      this.utilities.isNullOrUndefined(this.actionsEvent[indexAction].instructionTime)) {
        this.actionsEvent[indexAction].instructionTime = this.actionsEvent[indexAction].occurrenceTime;
    }
    if(this.actionsEvent[indexAction].actionType.typeId == this.actionCE || this.actionsEvent[indexAction].actionType.typeId == this.actionC ||
      this.utilities.isNullOrUndefined(this.actionsEvent[indexAction].occurrenceTime)) {
      this.actionsEvent[indexAction].confirmationTime = this.actionsEvent[indexAction].occurrenceTime;
    }
    this.actionsEvent = [...this.actionsEvent];
    this.errorTimes = '';
  }

  onChangeConfirmationTime(event, actionId) {
    let indexAction = this.actionsEvent.findIndex(itemAction => itemAction.id == actionId);
    this.actionsEvent[indexAction].confirmationTime = !this.utilities.isNullOrUndefined(event) ? moment(event).format("MM/DD/YYYY HH:mm") : null;
    this.actionsEvent[indexAction].instructionTime = this.utilities.isNullOrUndefined(this.actionsEvent[indexAction].instructionTime) ? 
      this.actionsEvent[indexAction].confirmationTime : this.actionsEvent[indexAction].instructionTime;
    this.actionsEvent[indexAction].occurrenceTime = this.utilities.isNullOrUndefined(this.actionsEvent[indexAction].occurrenceTime) ? 
      this.actionsEvent[indexAction].confirmationTime : this.actionsEvent[indexAction].occurrenceTime;
    this.actionsEvent = [...this.actionsEvent];
    this.errorTimes = '';
  }

  deleteAction(action) {
    let indexActionDelete = this.actionsEvent.findIndex(itemAction => itemAction.id == action.id);
    this.actionsEvent.splice(indexActionDelete, 1);
    this.actionsEvent = [...this.actionsEvent];
  }

  createOrEditManeuver() {
    if(this.validateForm()) {
      this.loadingScreenService.startLoading();
      let flow = this.utilities.isNullOrUndefined(this.flowSelected) ? this.setModelFlow() : this.setModelFlowSelected();
      this.validateTransitions(flow)
        .then(() => {
          if(this.utilities.isNullOrUndefined(this.flowSelected)) {
            flow.id = undefined;
            this.createFlow(flow);
          }else {
            this.updateFlow(flow);
          }
        })
        .catch(() => {
          this.modalValidated.showModal('Las siguientes acciones no cumplen con las matrices de transición.',this.actionsError);
        });
    }
  }

  validateForm() {
    if(this.actionsEvent.length > 0) {
      for(let i = 0; i < this.actionsEvent.length; i++) {
        if(moment(this.actionsEvent[i].instructionTime).isAfter(this.actionsEvent[i].occurrenceTime)) {
          this.errorTimes = 'La hora de ocurrencia de la acción ' + (i + 1) + ' debe ser mayor o igual que la de instrucción.';
          break;
        }else if(moment(this.actionsEvent[i].occurrenceTime).isAfter(this.actionsEvent[i].confirmationTime)) {
          this.errorTimes = 'La hora de confirmación de la acción ' + (i + 1) + ' debe ser mayor o igual que la de ocurrencia o de instrucción.';
          break;
        }
      }
    }
    return this.errorTimes == '';
  }

  setModelFlow() {
    let flow = new FlowModel();
    flow.id = Guid.create().toString();
    flow.actions = this.actionsEvent.length > 0 ? this.setActionsToCreate() : [];
    flow.consignmentId = this.dataEvent.consecutive;
    flow.startDate = this.dateManeuver;
    flow.endDate = this.actionsEvent.length > 0 ? this.setEndDateFlow(flow.actions) : moment(flow.startDate).add(5, 'm').format('MM/DD/YYYY HH:mm:ss');
    flow.eventId = this.dataEvent.id;
    flow.flowTypeId = environment.FlowType.programada;
    flow.statusTypeId = this.setStatusFlow(flow.actions);
    flow.userEditing = flow.statusTypeId == environment.approved ? this.user['name'] : '';
    flow.realStartDate = flow.statusTypeId == environment.inaction || flow.statusTypeId == environment.finished ? this.setLessDateOfActions(flow.actions) : null;
    flow.realEndDate = flow.statusTypeId == environment.finished ? flow.endDate : null;
    flow.description = this.valueDescription;
    flow.statusAuthorizationId = environment.type_values.statusAuthorizationNeither;
    return flow;
  }

  setModelFlowSelected() {
    let flow = JSON.parse(JSON.stringify(this.flowSelected));
    flow.actions = this.mergeActionsWithFlow(flow.actions);
    flow.statusTypeId = this.setStatusFlow(flow.actions);
    flow.userEditing = flow.statusTypeId == environment.approved ? this.user['name'] : '';
    flow.startDate = flow.statusTypeId == environment.inaction || flow.statusTypeId == environment.finished ? flow.actions[0].scheduledStartDate : flow.startDate;
    flow.endDate = flow.statusTypeId == environment.inaction || flow.statusTypeId == environment.finished ? flow.actions[flow.actions.length - 1].scheduledStartDate : flow.endDate;
    flow.realStartDate = flow.statusTypeId == environment.inaction || flow.statusTypeId == environment.finished ? this.setLessDateOfActions(flow.actions) : null;
    flow.realEndDate = flow.statusTypeId == environment.finished ? this.setEndDateFlow(flow.actions) : null;
    return flow
  }

  setActionsToCreate() {
    this.actionsEvent.forEach((action, i) => {
      action.id = Guid.create().toString();
      action.originPanelId = environment.actionOriginPanelIdEvents;
      action.scheduledStartDate = !this.utilities.isNullOrUndefined(action.instructionTime) ? action.instructionTime : this.dateManeuver;
      action.instructionTimeChecked = !this.utilities.isNullOrUndefined(action.instructionTime);
      action.occurrenceTimeChecked = !this.utilities.isNullOrUndefined(action.occurrenceTime);
      action.confirmationTimeChecked = !this.utilities.isNullOrUndefined(action.confirmationTime);
      action.statusTypeId = environment.type_values.statusApprovedAction;
      action.source = this.user.company.sigla == 'XM' ? "CND" : "Agente"
      if(!this.utilities.isNullOrUndefined(action.confirmationTime)){
        action.statusTypeId = environment.type_values.statusEjecutadaAction;
      }else if(!this.utilities.isNullOrUndefined(action.instructionTime) || !this.utilities.isNullOrUndefined(action.occurrenceTime)){
        action.statusTypeId = environment.type_values.statusEnEjecucionAction
      }      
      action.verificationNote = action.causeOperationalId == this.eventCause ? action.description : null;
      action.description = null;
    });
    this.actionsEvent = this.utilities.sortingByLessDate(this.actionsEvent, 'scheduledStartDate');
    this.actionsEvent = this.actionsEvent.map((itemAction, i) => { itemAction.order = itemAction.index = i; return itemAction });
    return this.actionsEvent;
  }

  mergeActionsWithFlow(actionsFlow) {
    let actionsNew = this.setActionsToCreate()
    actionsNew = actionsNew.map(actionNew => {actionNew.id = '00000000-0000-0000-0000-000000000000'; return actionNew});
    let actionsMerge = this.utilities.sortingByLessDate(actionsFlow.concat(actionsNew), 'scheduledStartDate');
    actionsMerge = actionsMerge.map((itemAction, i) => { itemAction.order = itemAction.index = i; return itemAction });
    return actionsMerge;
  }

  setEndDateFlow(actions) {
    let dateMajor = '';
    actions.forEach((itemAction,i) => {
      if(i == 0) {
        dateMajor = this.getDateMajor(itemAction);
      }else {
        dateMajor = this.getDateMajorIsBefore(itemAction, dateMajor);
      }
    });
    return moment(dateMajor).format("MM/DD/YYYY HH:mm");
  }

  getDateMajor(itemAction){
    let dateMajor = itemAction.scheduledStartDate;
    if(!this.utilities.isNullOrUndefined(itemAction.confirmationTime)){
      dateMajor = itemAction.confirmationTime;
    }else if(!this.utilities.isNullOrUndefined(itemAction.occurrenceTime)){
      dateMajor = itemAction.occurrenceTime
    }else if(!this.utilities.isNullOrUndefined(itemAction.instructionTime)){
      dateMajor = itemAction.instructionTime;
    }
    return dateMajor;
  }

  getDateMajorIsBefore(itemAction, dateMajor){
    if(moment(dateMajor).isBefore(itemAction.confirmationTime)){
      dateMajor = itemAction.confirmationTime;
    }else if(moment(dateMajor).isBefore(itemAction.occurrenceTime)){
      dateMajor = itemAction.occurrenceTime;
    }else if(moment(dateMajor).isBefore(itemAction.instructionTime)){
      dateMajor = itemAction.instructionTime;
    }else{
      dateMajor = moment(dateMajor).isBefore(itemAction.scheduledStartDate) ? itemAction.scheduledStartDate : dateMajor;
    }
    return dateMajor;          
  }

  setStatusFlow(actions) {
    let status = environment.approved;
    let contActions = 0;
    for (let action of actions) {
      if(!this.utilities.isNullOrUndefined(action.confirmationTime)) {
        contActions++
        status = environment.inaction;
      }else if(!this.utilities.isNullOrUndefined(action.instructionTime) || !this.utilities.isNullOrUndefined(action.occurrenceTime)) {
        status = environment.inaction;
        break;
      }
    }

    status = contActions == actions.length ? environment.finished : status;
    return status;
  }

  validateTransitions(flow) {
    return new Promise((resolve, reject) => {
      this.actionsError = [];
      if(flow.actions.length > 0) {
        this.getActionsDb(this.setFirstActions(flow.actions), flow.statusTypeId, flow.id)
        .then((actionsDbByElement: Array<any>) => {
          for(let i = 0; i< flow.actions.length; i++) {
            if (this.createUtils.checkIsFirstElementOfAction(flow.actions, i)) {
              let actionsTypeFirstActions = actionsDbByElement.find(item => item.element == flow.actions[i].elementId);
              let action = this.createUtils.checkTransitionFirstAction(!this.utilities.isNullOrUndefined(actionsTypeFirstActions) ? actionsTypeFirstActions.actionsDB : [], flow.actions[i], this.matrices);
              if(action.error) {
                let actionErrorDB = actionsTypeFirstActions.actionsDB.find(actionDB => actionDB.actionId == action.errorData.idActionDB);
                this.setValidationError(action, actionErrorDB.action, true);
              }
            } else {
              if (flow.actions[i].index != -1 || !this.utilities.isNullOrUndefined(flow.actions[i].elementId)) {
                let actionsDBElement = actionsDbByElement.length > 0 ? actionsDbByElement.find(item => item.element == flow.actions[i].elementId) : undefined;
                let action = this.createUtils.checkTransitionModify(this.matrices, flow.actions, flow.actions[i], !this.utilities.isNullOrUndefined(actionsDBElement) ? actionsDBElement.actionsDB : []);
                if(action.actionCheck.error) {
                  let actionError = !this.utilities.isNullOrUndefined(action.actionErrorInDb) ? action.actionErrorInDb : flow.actions[action.actionCheck.errorData.numberAction - 1];
                  actionError.flow = this.utilities.isNullOrUndefined(action.actionErrorInDb) && !this.utilities.isNullOrUndefined(this.flowSelected) ? this.flowSelected : actionError.flow;
                  this.setValidationError(action.actionCheck, actionError, (!this.utilities.isNullOrUndefined(action.actionErrorInDb) || !this.utilities.isNullOrUndefined(this.flowSelected)));
                }
              }
            }
          }
          if(this.actionsError.length == 0)
            resolve(true);
          else
            reject();
        });
      }else {
        resolve(true);
      }
    });
  }

  setFirstActions(actions) {
    let firstActions = [];
    for(let i = 0; i < actions.length; i++) {
      if(this.createUtils.checkIsFirstElementOfAction(actions, i))
        firstActions.push({elements: [actions[i].elementId], dateForConsult: actions[i].scheduledStartDate});
    }
    return firstActions;
  }

  getActionsDb(firstActionsByElement: any[], flowStatusId: any, flowId: any) {
    return new Promise((resolve) => {
      var promises = [];
      let lastActionsInDb = [];
      firstActionsByElement.forEach(item => {
        promises.push(
          this.actionService.getLastAcionsTransitionsByElementsByScheduleStartDate(item.elements, item.dateForConsult, flowStatusId, flowId)
            .then((actionsDb) => {
              let lastActions = item.elements.map(elementId => {
                let elementsActions = actionsDb.filter(itemFilter => itemFilter.elementId == elementId);
                return { "element": elementId, 'actionsDB': elementsActions };
              });
              lastActionsInDb = lastActionsInDb.concat(lastActions);
            })
            .catch((error) => {
              this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
            })
        )
      });
      Promise.all(promises).then(() => {
        resolve(lastActionsInDb);
      });
    });
  }

  setValidationError(action, actionError, errorDb) {
    const error = Array.isArray(actionError)
      ? actionError[0]?.action || actionError[0]
      : actionError;

    this.actionsError.push({
      id: action.id,
      element: action.elementName,
      actionError: action.actionType.value,
      beforeAction: error?.actionType?.value,
      scheduledStartDate: error?.scheduledStartDate,
      occurrenceTime: error?.occurrenceTime,
      errorDb: errorDb,
      originPanel: error?.originPanelId,
      flow: errorDb ? error?.flow : null,
      numberAction: action.errorData.numberNumber
    });
  }

  /* istanbul ignore next */
  getMatrixByCollectionIndexWithTargets() {
    let data = this.typeValuesControllerService.typeValuesFilter(environment.collections_maneuvers);
    this.localStorageService.setMatrixIds(map(data, "id"));
    this.flowService.getMatrixById(data[0].typeId).then((dataMatrix) => {
      let ids: Array<any> = this.localStorageService.getMatrixIds();
      this.matrixUtil.separateMatricesinArray(dataMatrix, ids).then((matrixResponse) => {
        const idsLocal: Array<any> = this.localStorageService.getMatrixIds();
          idsLocal.forEach((id, index) => {
            this.matrices = [...this.matrices, { id, matrix:  matrixResponse[index]}];
          });
      });
    });
  }

  createFlow(flow) {
    this.flowService.saveFlow(flow, this.validated.USUARIO_CND)
      .then((flowSave) => {
        this.loadingScreenService.stopLoading();
        this.userMessages("La maniobra fue creada exitosamente.", "success", "", "text", '/maniobras/event/' + flowSave.id);
        this.setStatusEvent(flow.eventId);
      })
      .catch((error) => {
        this.loadingScreenService.stopLoading();
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  updateFlow(flow) {
    this.flowService.update(flow, this.validated.USUARIO_CND, undefined)
    .then((response) => {
      this.loadingScreenService.stopLoading();
        this.userMessages("La maniobra fue editada exitosamente.", "success", "", "text", '/maniobras/event/' + response.flow.id);
        this.setStatusEvent(flow.eventId);
    })
    .catch((error) => {
      this.loadingScreenService.stopLoading();
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    });
  }

  setStatusEvent(eventId){
    this.eventManerversControllerService.setStatusEvent(Guid.parse(eventId)).subscribe(() =>{
      // This is intentional
    },
    errorSetStatusEvent => {
      this.sioAlert.userMessages('error', errorSetStatusEvent);
    });
  }

  userMessages(message: string, typeAlert: string, titleAlert: string, ModeMessageAlert: string, url) {
    const alertModel = new SioAlertModel(
      {
        type: typeAlert,
        title: titleAlert,
        text: ModeMessageAlert == 'text' ? message : undefined,
        html: ModeMessageAlert == 'html' ? message : undefined
      }
    );
    this.sioAlertService.alert(alertModel).then(result => {
        this.closeModal();
        this.ngZone.run(() => {
          window.open(url);
        });
    })
  }

  clearFields() {
    this.dateManeuver = '';
    this.dateManeuverMessage = '';
    this.valueDescription = '';
    this.descriptionMessage = '';
    this.errorTimes = '';
    this.dataEvent = undefined;
    this.actionsEvent = [];
    this.enableDate = true;
    this.flowSelected = undefined;
  }

  closeModal() {
    this.modalManeuverAutomatic.hide();
  }
}
