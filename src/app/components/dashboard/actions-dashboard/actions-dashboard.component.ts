import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { ActionService } from 'src/app/api/services/sio/action.service';
import { environment } from 'src/environments/environment';
import { TooltipComponent } from '@syncfusion/ej2-angular-popups';
import { GridComponent, PageSettingsModel } from '@syncfusion/ej2-angular-grids';
import utils from '../../../utils/utils';
import { SignalRService } from 'src/app/events/signalr.service';
import Utilities from 'src/app/utils/utilities';
import { SioNotification } from 'src/app/shared/interface/notification.interface';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import UtilsSecuences from '@utils/utilsSecuences';

declare var require: any;
const $ = require('jquery');

declare const deepEqual: any;
const equal = require('deep-equal');
@Component({
  selector: 'actions-dashboard',
  templateUrl: './actions-dashboard.component.html',
  styleUrls: ['./actions-dashboard.component.css']
})
export class ActionsDashboardComponent implements OnInit, AfterViewInit {
  utilities = new Utilities();
  actionStatusInExecution = environment.type_values.statusEnEjecucionAction;
  actionOriginPanelIdConsignments = environment.actionOriginPanelIdConsignments;
  actionOriginPanelIdEvents = environment.actionOriginPanelIdEvents;
  actionOriginPanelIdVoltageControl = environment.actionOriginPanelIdVoltageControl;
  actionStatusExecuted = environment.type_values.statusEjecutadaAction;
  filterActions: any = { "statusIds": [this.actionStatusInExecution, this.actionStatusExecuted] };
  actions: Array<any> = [];
  conventions: Array<any> = [];
  utils = new utils();
  pageSettings: PageSettingsModel;
  @ViewChild('tooltip') public tooltip: TooltipComponent;
  @ViewChild('gridActionsDashboard') public grid: GridComponent;
  public initialSort: Object;
  utilsSecuences = new UtilsSecuences();
  
  constructor(
    private sioAlertService: SioAlertService,
    private actionsSerive: ActionService,
    private signalRService: SignalRService,
  ) { }

  ngAfterViewInit() {
    this.signalRService.broadCastListener("EditedActions", this.editActionsModeListener, this);
    this.signalRService.broadCastListener("DashboardFlow", this.editManeuverModeListener, this);
    this.signalRService.broadCastListener(`AddVoltageControlAction`, this.createModeListenerAction, this);
    this.signalRService.broadCastListener(`UpdateVoltageControlAction`, this.updateModeListenerAction, this);
  }

  ngOnInit() {
    this.pageSettings = {pageSizes: ['11','20','40','60','Todos'], pageCount: 4, pageSize: 11};
    this.initialSort = {
      columns: [{ field: 'flow.consignmentId', direction: 'Ascending' },
      { field: 'instructionTime', direction: 'Ascending' }]
  };
    this.conventions = [{ 'state': "EnEjecucion", 'description': 'En ejecución' },
    { 'state': "Ejecutada", 'description': 'Ejecutada' },];
    $('#conventionsActionsModal').draggable({ handle: '.modal-header' });
    this.getDataGrid()
      .then((actions: Array<any>) => {
        this.actions = actions;
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  ngOnDestroy(){
    this.sioAlertService.closeAlert();
  }
  
  editActionsModeListener(actions) {
    actions.forEach(action => {
      let actionFind = this.actions.findIndex(item => item.id == action.id);
      if (!this.utilities.isNullOrUndefined(actionFind) && actionFind != - 1) {
        this.updateAction(action, actionFind);
      } else {
        this.createAction(action);
      }
    });
    this.actions = [...this.actions];
    this.utilsSecuences.refreshScreen();
  }

  editManeuverModeListener(flowEdit) {
    if (flowEdit.changeInConsignment) {
      flowEdit.flows.forEach(flow => {
        let actionsFilter = this.actions.filter(action => action.flow.flowConsecutive == flow.consecutive);
        actionsFilter.forEach(item => {
          let indexAction = this.actions.findIndex(itemAction => itemAction.id == item.id);
          this.actions[indexAction].flow.consignmentGroup = flow.consignmentGroup;
          this.actions[indexAction].flow.consignmentImpact = flow.consignmentImpact;
        })
      });
    } else {
      let actionsFilter = this.actions.filter(action => action.flow.flowConsecutive == flowEdit.flow.consecutive);
      actionsFilter.forEach(item => {
        let indexAction = this.actions.findIndex(itemAction => itemAction.id == item.id);
        this.actions[indexAction].startDate = flowEdit.flow.startDate;
      })
    }
    this.utilsSecuences.refreshScreen();
  }

  createModeListenerAction(action) {
    this.createAction(action);
  }

  updateModeListenerAction(action) {
    let actionFind = this.actions.findIndex(item => item.id == action.id);
    if (!this.utilities.isNullOrUndefined(actionFind) && actionFind != - 1) {
      this.updateAction(action, actionFind);
      this.actions = [...this.actions];
    }
    this.utilsSecuences.refreshScreen();
  }

  realTimeActionsByMinute() {
    this.getDataGrid()
      .then((actions: Array<any>) => {
        if (this.actions.length > actions.length) {
          let actionsNew = [];
          for (let action of this.actions) {
            let findAction = actions.find(itemAction => itemAction.id == action.id);
            if (!this.utilities.isNullOrUndefined(findAction)) {
              actionsNew.push(action);
            }
          }
          this.actions = JSON.parse(JSON.stringify(actionsNew));
        }
        this.utilsSecuences.refreshScreen();
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  createAction(action) {
    action.statusDescription = action.statusTypeId == environment.type_values.statusEjecutadaAction ?
      environment.statusConsignmentWithRealEndDate : environment.statusConsignmentWithRealStartDate;
    action.statusColor = { "status": action.statusDescription };
    action.originPanelDescription = !this.utilities.isNullOrUndefined(action.originPanel) ? action.originPanel.value :
      action.originPanelId == environment.actionOriginPanelIdConsignments ? environment.panelActions.consignments :
        action.originPanelId == environment.actionOriginPanelIdEvents ? environment.panelActions.events : environment.panelActions.voltage;
    this.actions.push(action);
    this.actions = JSON.parse(JSON.stringify(this.actions));
    this.utilsSecuences.refreshScreen();
  }

  updateAction(action, actionFind) {
    this.actions[actionFind].statusDescription = action.statusTypeId == environment.type_values.statusEjecutadaAction ?
      environment.statusConsignmentWithRealEndDate : environment.statusConsignmentWithRealStartDate;
    this.actions[actionFind].statusColor.status = this.actions[actionFind].statusDescription;
    this.actions[actionFind].instructionTime = action.instructionTime;
    this.actions[actionFind].instructionTimeChecked = action.instructionTimeChecked;
    this.actions[actionFind].occurrenceTime = action.occurrenceTime;
    this.actions[actionFind].occurrenceTimeChecked = action.occurrenceTimeChecked;
    this.actions[actionFind].confirmationTime = action.confirmationTime;
    this.actions[actionFind].confirmationTimeChecked = action.confirmationTimeChecked;
  }

  getDataGrid() {
    return new Promise((resolve) => {
      this.actionsSerive.getActionsForDashboard({})
        .then((data: Array<any>) => {
          let actions = data.filter(item => ((item.originPanelId == this.actionOriginPanelIdConsignments ||
            item.originPanelId == this.actionOriginPanelIdEvents) && !this.utilities.isNullOrUndefined(item.flowId)) || (item.originPanelId == this.actionOriginPanelIdVoltageControl));
          actions.forEach(action => {
            action.originPanelDescription = !this.utilities.isNullOrUndefined(action.originPanel) ? action.originPanel.value :
              action.originPanelId == environment.actionOriginPanelIdConsignments ? environment.panelActions.consignments :
                action.originPanelId == environment.actionOriginPanelIdEvents ? environment.panelActions.events : environment.panelActions.voltage;
            action.statusDescription = !this.utilities.isNullOrUndefined(action.statusType) ? action.statusType.description : action.statusTypeId == environment.type_values.statusEjecutadaAction ?
              environment.statusConsignmentWithRealEndDate : environment.statusConsignmentWithRealStartDate;
            action.statusColor = { "status": action.statusDescription };
          });
          resolve([...actions].reverse());
        })
        .catch((error) => {
          this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    });
  }

  getColor(statusIdAction) {
    switch (statusIdAction) {
      case this.actionStatusInExecution:
        return 'inExecution';
      case this.actionStatusExecuted:
        return 'executed';
    }
  }

  /* istanbul ignore next */
  mouseover(args) {
    if (args.target.classList.contains('circleInGrid')) {
      this.tooltip.content = args.target.classList[1];
    }
  }
  
  userMessages(type, message) {
    let notifications: SioNotification = new SioNotification();
    notifications.Message = message;
    notifications.Type = type;
    this.sioAlertService.notifications(notifications);
  }
}
