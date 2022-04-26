import { Component, Input, NgZone, OnInit, ViewChild } from '@angular/core';
import { DatetimeComponent } from '@components/datetime/datetime.component';
import { environment } from '@environments/environment';
import { ActionsModel } from '@models/Actions.model';
import { FlowModel } from '@models/Flow.model';
import { FlowService } from '@services/sio/flow.service';
import { SioAlertService } from '@shared/services/sio-alerts.service';
import { GridComponent } from '@syncfusion/ej2-angular-grids';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';
import sioAlertMessage from '@utils/template/sioAlertMessage';
import { Guid } from 'guid-typescript';
import * as moment from 'moment';
import Utilities from 'src/app/utils/utilities';
import { isNullOrUndefined } from 'util';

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

  constructor(
    private flowService: FlowService,
    private ngZone: NgZone,
    private sioAlertService: SioAlertService,) { 
      this.sioAlert = new sioAlertMessage(sioAlertService);
    }

  ngOnInit(): void {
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
    this.dateManeuver = this.actionsEvent.length > 0 ? this.setLessDateOfActions() : moment(new Date()).format("MM/DD/YYYY HH:mm");
    this.dateCreateManeuver.setValue(moment(this.dateManeuver).toDate());
    this.flows = this.dataEvent.flows.length > 0 ? this.dataEvent.flows.map(itemFlow => {itemFlow.selected = false; return itemFlow}) : [];
    this.valueDescription = this.setDescription();
  }

  setActionsModal(actionsFather: Array<any>) {
    let actionsSort = []
    actionsFather.forEach(actionsChild => {
      if(!actionsChild[0].isNew) {
        let actionsToConcat = actionsChild.map(itemActionToConcat => {
          itemActionToConcat.causeOperationalId = environment.cndInstruction;
          if(itemActionToConcat.actionTypeId == environment.type_values.actionShot.id) {
            itemActionToConcat.actionTypeId = environment.type_values.actionsTypical[0].id;
            itemActionToConcat.causeOperationalId = this.eventCause;
          }
          return itemActionToConcat;
        })
        actionsSort = actionsSort.concat(actionsToConcat);
        if(!isNullOrUndefined(actionsChild[0].available)) {
          actionsSort.push(this.setActionAvailable(JSON.parse(JSON.stringify(actionsChild[0]))));
        }
      }
    });

    actionsSort = this.setActionType([...this.utilities.sortingByLessDate(actionsSort, 'occurrenceTime')]);
    return actionsSort;
  }

  setActionAvailable(action: any): any {
    action.id = Guid.create().toString();
    action.actionTypeId = environment.type_values.disponible;
    action.instructionTime = action.available;
    action.instructionTimeChecked = true;
    action.occurrenceTime = action.available;
    action.occurrenceTimeChecked = true;
    action.confirmationTime = action.available;
    action.confirmationTimeChecked = true;
    return action;
  }

  setActionType(actions) {
    actions.forEach(itemAction => {
      itemAction.actionType = environment.type_values.actionsTypical.find(actionTypical => actionTypical.id == itemAction.actionTypeId);
    });
    return actions;
  }

  setLessDateOfActions(): string {
    let actionsFilter = this.actionsEvent.filter(itemAction => !isNullOrUndefined(itemAction.instructionTime));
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
      if(!isNullOrUndefined(actionIndisponible)) {
        description = actionIndisponible.elementName;
      }else {
        description = this.actionsEvent[0].elementName;
      }
    }else if(!isNullOrUndefined(this.dataEvent.description) && this.dataEvent.description != '') {
      description = this.dataEvent.description.slice(0, 50);
    }
    return description;
  }

  openTooltip(description) {
    this.descriptionFlow = '';
    this.descriptionFlowAditional = '';

    if (!isNullOrUndefined(description)) {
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
  }

  onChangeDescription(event) {
    this.valueDescription = event.target.value;
    this.descriptionMessage = '';
  }

  onChangeInstructionTime(event, actionId) {
    let indexAction = this.actionsEvent.findIndex(itemAction => itemAction.id == actionId);
    this.actionsEvent[indexAction].instructionTime = moment(event).format("MM/DD/YYYY HH:mm");
    this.errorTimes = '';
  }

  onChangeOccurrenceTime(event, actionId) {
    let indexAction = this.actionsEvent.findIndex(itemAction => itemAction.id == actionId);
    this.actionsEvent[indexAction].occurrenceTime = moment(event).format("MM/DD/YYYY HH:mm");
    if(this.actionsEvent[indexAction].withPriorAuthorization || this.actionsEvent[indexAction].causeOperationalId == this.eventCause || 
      this.actionsEvent[indexAction].actionType.typeId == this.actionCE || this.actionsEvent[indexAction].actionType.typeId == this.actionC ||
      isNullOrUndefined(this.actionsEvent[indexAction].instructionTime)) {
        this.actionsEvent[indexAction].instructionTime = this.actionsEvent[indexAction].occurrenceTime;
    }
    if(this.actionsEvent[indexAction].actionType.typeId == this.actionCE || this.actionsEvent[indexAction].actionType.typeId == this.actionC) {
      this.actionsEvent[indexAction].confirmationTime = this.actionsEvent[indexAction].occurrenceTime;
    }
    this.actionsEvent = [...this.actionsEvent];
    this.errorTimes = '';
  }

  onChangeConfirmationTime(event, actionId) {
    let indexAction = this.actionsEvent.findIndex(itemAction => itemAction.id == actionId);
    this.actionsEvent[indexAction].confirmationTime = moment(event).format("MM/DD/YYYY HH:mm");
    this.actionsEvent[indexAction].instructionTime = isNullOrUndefined(this.actionsEvent[indexAction].instructionTime) ? 
      this.actionsEvent[indexAction].confirmationTime : this.actionsEvent[indexAction].instructionTime;
    this.actionsEvent[indexAction].occurrenceTime = isNullOrUndefined(this.actionsEvent[indexAction].occurrenceTime) ? 
      this.actionsEvent[indexAction].confirmationTime : this.actionsEvent[indexAction].occurrenceTime;
    this.actionsEvent = [...this.actionsEvent];
    this.errorTimes = '';
  }

  deleteAction(action) {
    let indexActionDelete = this.actionsEvent.findIndex(itemAction => itemAction.id == action.id);
    this.actionsEvent.splice(indexActionDelete, 1);
    this.actionsEvent = [...this.actionsEvent];
  }

  validateForm() {
    if(this.actionsEvent.length > 0) {
      for(let i = 0; i < this.actionsEvent.length; i++) {
        if(moment(this.actionsEvent[i].instructionTime).isAfter(this.actionsEvent[i].occurrenceTime)) {
          this.errorTimes = 'La hora de ocurrencia de la acción ' + i + ' debe ser mayor o igual que la de instrucción.';
          break;
        }else if(moment(this.actionsEvent[i].occurrenceTime).isAfter(this.actionsEvent[i].confirmationTime)) {
          this.errorTimes = 'La hora de confirmación de la acción ' + i + ' debe ser mayor o igual que la de ocurrencia o de instrucción.';
          break;
        }
      }
    }
    return this.errorTimes == '';
  }

  createManeuver() {
    if(this.validateForm()) {
      let flow = this.setModelFlow();
      this.flowService.saveFlow(flow, this.validated.USUARIO_CND)
      .then((flow) => {
        this.ngZone.run(() => {
          window.open('/maniobras/event/' + flow.id);
        });
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    }
  }

  setActionsToCreate() {
    let actionsModel = []
    this.actionsEvent.forEach(itemAction => {
      let action = {...itemAction};
      action.id = Guid.create().toString();
      action.flowId = 'Definir como crear acciones y flujo';
      action.originPanelId = environment.actionOriginPanelIdEvents;
      action.scheduledStartDate = action.instructionTime;
      action.statusTypeId = !isNullOrUndefined(action.confirmationTime) ? environment.type_values.statusEjecutadaAction : 
        !isNullOrUndefined(action.instructionTime) || !isNullOrUndefined(action.occurrenceTime) ? environment.type_values.statusEnEjecucionAction : environment.type_values.statusApprovedAction;
      action.verificationNote = action.causeOperationalId == this.eventCause ? action.description : null;
    });
    return actionsModel;
  }

  setModelFlow() {
    let flow = new FlowModel();
    flow.actions = this.setActionsToCreate();
    flow.consignmentId = this.dataEvent.consecutive;
    flow.startDate = this.dateManeuver;
    flow.endDate = moment(flow.startDate).add(5, 'm').format('MM/DD/YYYY HH:mm:ss') //TODO: Revisar esta fecha cuando adrian nos responda
    flow.eventId = this.dataEvent.id;
    flow.flowTypeId = environment.FlowType.programada;
    flow.statusTypeId = this.validated['CREAR_MANIOBRA_APROBADA'] ? environment.approved : environment.created; //TODO: Revisar estado en HU;
    flow.userEditing = '';
    // flow.userEditing = this.validated['CREAR_MANIOBRA_APROBADA'] ? this.user['name'] : '';
    flow.realStartDate = null;
    flow.realEndDate = null;
    flow.description = this.valueDescription;
    flow.statusAuthorizationId = environment.type_values.statusAuthorizationNeither;
    return flow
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
  }

  closeModal() {
    this.modalManeuverAutomatic.hide();
  }
}
