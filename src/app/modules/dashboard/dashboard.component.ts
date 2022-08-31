import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import {PagerComponent, Pager, PagerDropDown} from '@syncfusion/ej2-angular-grids';
Pager.Inject(PagerDropDown);
import { FlowModel } from 'src/app/model/Flow.model';
import { SignalRService } from 'src/app/events/signalr.service';
import { ManeuversDashboardComponent } from '../../components/dashboard/maneuvers/maneuvers.component';
import { ActionsDashboardComponent } from 'src/app/components/dashboard/actions-dashboard/actions-dashboard.component';
import { ReceleDashboardComponent } from 'src/app/components/dashboard/recele-dashboard/recele-dashboard.component';

@Component({
  selector: 'dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css', "../../../../node_modules/@sio/utility-styleguide/sass/components/_cards.scss"]
})
export class DashboardComponent implements OnInit, AfterViewInit {

  @ViewChild('pager') public pager: PagerComponent;
  @ViewChild(ManeuversDashboardComponent) maneuversDashboardComponent: ManeuversDashboardComponent;
  @ViewChild(ActionsDashboardComponent) actionsDashboardComponent: ActionsDashboardComponent;
  @ViewChild(ReceleDashboardComponent) receleDashboardComponent: ReceleDashboardComponent;
  flowsForDay: Array<FlowModel> = [];
  flowsForDayView;
  maneuversCollapsed: boolean = false;
  receleCollapsed: boolean = false;
  actionCollapsed: boolean = false;
  pageSize = 10;
  currentPage = 1;
  pageCount = 5;
  startPage = 0;
  pageNumber = 0;
  showListView: boolean = false;
  constructor(
    private signalRService: SignalRService,
  ) {}

  ngAfterViewInit() {
    this.signalRService.broadCastListener("ServerTime", this.callManeuversAndActions, this);
  }

  ngOnInit() {
    // This is intentional
  }

  callManeuversAndActions(time: any) {
    const seconds = new Date(time).getSeconds();
    if (seconds === 0) {
      this.maneuversDashboardComponent.getFlowsForDay();
      this.actionsDashboardComponent.realTimeActionsByMinute();
      this.receleDashboardComponent.getReceleForCurrentDay();
    }
  }
  
  collapseBody(body: string) {
    if (body === 'recele') {
      this.receleCollapsed = !this.receleCollapsed;
    }
    else if (body === 'maneuvers') {
      this.maneuversCollapsed = !this.maneuversCollapsed;
    }
    else if (body === 'actions') {
      this.actionCollapsed = !this.actionCollapsed;
    }
  }
  
  //Metodos para componente de maniobras
  dataFlowsForDay(event) {
    this.flowsForDay = event;
    let flowsForDayView = this.flowsForDay.slice(this.startPage, this.startPage + this.pageSize);
    if(flowsForDayView.length == 0){
      this.startPage = (this.pageNumber - 2) * this.pageSize; //se resta menos dos para coger las ultimas 4 maniobras presentes en el array
      flowsForDayView = this.flowsForDay.slice(this.startPage, this.startPage + this.pageSize);
    }
    this.flowsForDayView = flowsForDayView;
  }


  firstAndEndPageChanged(event) {
    this.pageSize = event.pageSize;
    this.startPage = (this.currentPage - 1) * event.pageSize;
    this.flowsForDayView = this.flowsForDay.slice(this.startPage, this.startPage + event.pageSize);
  }

  click(args) {
    if (args.currentPage) {
      this.pageNumber = args.currentPage;
      this.startPage = (args.currentPage - 1) * this.pageSize;
      this.flowsForDayView = this.flowsForDay.slice(this.startPage, this.startPage + this.pageSize);
    }
  }

  definedShowComponent(event){
    this.showListView = event;
  }
}
