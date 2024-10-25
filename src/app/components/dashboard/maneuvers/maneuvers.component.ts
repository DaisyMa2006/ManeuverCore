import { Component, OnInit, Input, ViewChild, Output, EventEmitter, AfterViewInit } from '@angular/core';
import { GridComponent } from '@syncfusion/ej2-angular-grids';
import { FlowService } from '../../../api/services/sio/flow.service';
import { environment } from '../../../../environments/environment';
import Utils from '../../../utils/utils';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { ConsignmentFilterModel } from '../../../model/ConsignmentFilter.model';
import { SignalRService } from 'src/app/events/signalr.service';
import { SignalrRecelePI } from 'src/app/events/signalrRecelePI.service';
import Utilities from 'src/app/utils/utilities';
import { SioNotification } from 'src/app/shared/interface/notification.interface';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import { ManeuversListComponent } from './maneuvers-list/maneuvers-list.component';
import UtilsSecuences from '@utils/utilsSecuences';
declare var require: any;
const $ = require('jquery');

@Component({
  selector: 'maneuvers-dashboard',
  templateUrl: './maneuvers.component.html',
  styleUrls: ['./maneuvers.component.css']
})
export class ManeuversDashboardComponent implements OnInit, AfterViewInit {
  @Input() flowsForDayView;
  @Output() dataFlowsForDay = new EventEmitter();
  @Output() showList = new EventEmitter();
  @ViewChild('gridManageType') public grid: GridComponent;
  @ViewChild(ManeuversListComponent) public maneuversList: ManeuversListComponent;
  
  utilities = new Utilities();
  flowsForDay: Array<any> = [];
  groupNumber: string = '0';
  statusConsignment: string = 'Aprobada';
  styleDescription: string;
  conventions: Array<any> = [];
  utils;
  dateCurrent;
  pageSize = 5;
  consigmentsFilter: ConsignmentFilterModel = new ConsignmentFilterModel();
  showListView: boolean = false;
  utilsSecuences = new UtilsSecuences();
  constructor(
    private sioAlertService: SioAlertService,
    private flowService: FlowService,
    private datePipe: DatePipe,
    private router: Router,
    private signalRService: SignalRService,
    private signalrRecelePI: SignalrRecelePI
  ) {
    this.utils = new Utils()
  }

  ngAfterViewInit() {
    this.signalRService.broadCastListener("DashboardFlow", this.editManeuverModeListener, this);

    this.signalrRecelePI.broadCastListener("piComparedRecommendations", this.recomendationsPiModeListener, this);

  }

  ngOnInit() {
    this.conventions = [{ 'state': "nextToRun", 'description': 'Próxima a ejecutarse' },
    { 'state': "veryCloseToRunning", 'description': 'Muy próxima a ejecutarse' },
    { 'state': "inExecution", 'description': 'En ejecución' },
    { 'state': "delayed", 'description': 'Retrasada' },
    { 'state': "executed", 'description': 'Ejecutada' },];
    $('#conventionsModal').draggable({ handle: '.modal-header' }); // Acciona drag a modal

    this.dateCurrent = this.utils.convertDate(this.utils.getDateWithoutHours()).slice(0, 10);
    this.getFlowsForDay();
  }

  ngOnDestroy(){
    this.sioAlertService.closeAlert();
  }

  /**
   * trigger event real time in update
   * @param flowModify
   */

  editManeuverModeListener(flowEdit) {
    if (flowEdit.changeInConsignment) {
      flowEdit.flows = this.sortingByMinorDate(flowEdit.flows);
      this.flowsForDay = this.setStatesToFlows(flowEdit.flows);
      this.dataFlowsForDay.emit(this.flowsForDay);
    } else {
      const flowEditedIndex = this.flowsForDay.findIndex(item => item.consecutive == flowEdit.flow.consecutive);
      if (flowEditedIndex != -1) {
        flowEdit.flow = this.setStateForFlow(flowEdit.flow);
        flowEdit.flow.statusModifyManeuver.includeToFlow ? this.flowsForDay[flowEditedIndex] = flowEdit.flow : this.flowsForDay.splice(flowEditedIndex, 1);
        this.dataFlowsForDay.emit(this.flowsForDay);
      } else if (flowEdit.flow.statusTypeId == environment.approved || flowEdit.flow.statusTypeId == environment.inaction ||
        flowEdit.flow.statusTypeId == environment.finished || flowEdit.flow.statusTypeId == environment.validated) {
        let flow = this.setStateForFlow(flowEdit.flow);
        this.flowsForDay = flow.statusModifyManeuver.includeToFlow ? this.flowsForDay.concat(flow) : this.flowsForDay;
        this.flowsForDay = this.sortingByMinorDate(this.flowsForDay);
        this.dataFlowsForDay.emit(this.flowsForDay);
      }
    }
    this.maneuversList.flowsForDay = [...this.flowsForDay];
  }

  recomendationsPiModeListener(recommendations) {
    let recommendationsError = recommendations.data.filter(r => !r.isOk && !this.utilities.isNullOrUndefined(r.isOk));
    if (recommendationsError.length > 0) {
      this.flowsForDay.forEach((flow, index) => {
        if(!this.utilities.isNullOrUndefined(flow.consignmentImpact)){
          let flowWithError = !this.utilities.isNullOrUndefined(recommendationsError.flatMap(x => x.consignmentConsecutives).find(x=> x == flow.consignmentImpact.consignmentId));
          flow.receleError = flowWithError || flow.receleError;
        }        
      }
      );
    }
    this.maneuversList.flowsForDay = [...this.flowsForDay];
    this.dataFlowsForDay.emit(this.flowsForDay);
  }

  getFlowsForDay() {
    this.flowService.getFlowsForDashboard()
      .then((data) => {        
        data = this.sortingByMinorDate(data);
        this.flowsForDay = this.setStatesToFlows(data);        
        this.dataFlowsForDay.emit(this.flowsForDay);
        this.utilsSecuences.refreshScreen();
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  sortingByMinorDate(flowsForDay) {
    let utils = this.utils;
    flowsForDay.sort(function (a, b) {
      a = utils.convertDateToNumberWithHour(a.startDate);
      b = utils.convertDateToNumberWithHour(b.startDate);
      return a - b;
    });
    return flowsForDay;
  }

  setStateForFlow(flow) {
    const datePipe = this.datePipe;
    const timeServer = datePipe.transform(new Date(), 'yyyy-MM-dd HH:mm:ss');
    const timeDay = timeServer.substring(11, 19);
    const dateConsult = datePipe.transform((this.dateCurrent + ' ' + timeDay).toString(), 'yyyy-MM-dd HH:mm:ss');

    const actionsWithPreAutorization = flow.actions.length > 0 ? flow.actions.find(item => item.withPriorAuthorization) : undefined;
    flow['preAutorization'] = actionsWithPreAutorization != undefined;

    flow['receleIsPresent'] = !this.utilities.isNullOrUndefined(flow.consignmentImpact) ? flow.consignmentImpact.recele : false;

    if (flow.statusTypeId == environment.approved) {
      const dateManeuverDelayed = datePipe.transform(new Date(flow.startDate).getTime() - (environment.timeManeuverSecuence * 60 * 1000), 'yyyy-MM-dd HH:mm:ss');
      const dateManeuverVeryCloseToRunning = datePipe.transform(new Date(flow.startDate).getTime() - (environment.veryCloseToRunning * 60 * 1000), 'yyyy-MM-dd HH:mm:ss');
      const dateManeuverNextToRun = datePipe.transform(new Date(flow.startDate).getTime() - (environment.nextToRun * 60 * 1000), 'yyyy-MM-dd HH:mm:ss');
      flow['statusModifyManeuver'] = dateConsult >= dateManeuverDelayed ? { "typeClass": "delayed", "description": "Retrasada", includeToFlow: true } :
        dateConsult >= dateManeuverVeryCloseToRunning ? { "typeClass": "veryCloseToRunning", "description": "Muy próxima a ejecutarse", includeToFlow: true } :
          dateConsult >= dateManeuverNextToRun ? { "typeClass": "nextToRun", "description": "Próxima a ejecutarse", includeToFlow: true } :
            { "typeClass": "", "description": "", includeToFlow: false };
    }
    else if (flow.statusTypeId == environment.inaction) {
      const dateManeuverDelayed = datePipe.transform(new Date(flow.endDate).getTime() - (environment.delayed * 60 * 1000), 'yyyy-MM-dd HH:mm:ss');
      flow['statusModifyManeuver'] = dateConsult >= dateManeuverDelayed ? { "typeClass": "delayed", "description": "Retrasada", includeToFlow: true } :
        { "typeClass": "inExecution", "description": "En ejecución", includeToFlow: true };
    }
    else if (flow.statusTypeId == environment.finished || flow.statusTypeId == environment.validated) {
      flow['statusModifyManeuver'] = { "typeClass": "executed", "description": "Ejecutada", includeToFlow: true };
    }
    return flow;
  }

  setStatesToFlows(flowsForDay) {
    flowsForDay.forEach(flow => {
      this.setStateForFlow(flow);
    });
    return flowsForDay;
  }

  redirectManeuver(flow) {
    if (this.utilities.isNullOrUndefined(flow.eventId)) {
      this.consigmentsFilter.Consecutive = flow.consignmentId;
      this.consigmentsFilter.ScheduledStartDate = flow.startDate;
      let group = (flow.consignmentGroup != null ? flow.consignmentGroup.groupNumber : 0).toString();

      this.router.navigate(['/maniobras/maneuvers/dashboard/' + flow.consignmentId + '/' + flow.id + '/' +
        group + '/' + 'A' + '/' + this.datePipe.transform(flow.startDate, 'yyyy-MM-dd')]);
    } else {
      this.router.navigate(['/maniobras/events/dashboard/' + flow.id]);
    }
  }

  definedShowComponent(event){
    this.showListView = !this.showListView;
    this.showList.emit(this.showListView);
  }

  userMessages(type, message) {
    let notifications: SioNotification = new SioNotification();
    notifications.Message = message;
    notifications.Type = type;
    this.sioAlertService.notifications(notifications);
  }
}
