import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { DashboardComponent } from './dashboard.component';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpModule } from '@angular/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { SignalRService } from 'src/app/events/signalr.service';
import { DashboardMocks } from '@mocks/dashboardMock';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  let dashboardMocks = new DashboardMocks();

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        DashboardComponent 
      ],
      imports: [
        RouterTestingModule,
        HttpModule,
        HttpClientTestingModule,
        NgbModule
      ],
      providers: [
        SignalRService
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    component.flowsForDayView = [];
  });
  
  it('should create', () => {
    const serviceSignal: SignalRService = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback('foo');
    }
    component.callManeuversAndActions= function(){
    }
    component.ngOnInit()
    component.ngAfterViewInit()
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should test callManeuversAndActions method', () => {
    component.maneuversDashboardComponent = jasmine.createSpyObj('maneuversDashboardComponent', ['getFlowsForDay']);
    component.maneuversDashboardComponent.getFlowsForDay = () => {};
    component.actionsDashboardComponent = jasmine.createSpyObj('actionsDashboardComponent', ['realTimeActionsByMinute']);
    component.actionsDashboardComponent.realTimeActionsByMinute = () => {};
    component.receleDashboardComponent = jasmine.createSpyObj('receleDashboardComponent', ['getReceleForCurrentDay']);
    component.receleDashboardComponent.getReceleForCurrentDay = () => {};
    component.callManeuversAndActions('12/10/2021 00:00:00');
    expect(component).toBeTruthy();
  });

  it('collapseBody card maneuvers in dashboard', () => {
    component.maneuversCollapsed = false;
    component.collapseBody('maneuvers');
    expect(component.maneuversCollapsed).toBeTruthy();
  });

  it('method defined data for to view in day', () => {
    component.dataFlowsForDay(dashboardMocks.loadFlowMock());
    expect(component.flowsForDayView.length).toBeGreaterThan(0);
  });

  it('method defined data for pager', () => {
    let eventMethod = {"pageSize": 4};
    component.flowsForDay = dashboardMocks.loadFlowMock();
    component.firstAndEndPageChanged(eventMethod);
    expect(component.flowsForDayView.length).toBeGreaterThan(0);
  });

  it('should load data in page selected', () => {
    let argsMethod = {"currentPage": 1};
    component.flowsForDay = dashboardMocks.loadFlowMock();
    component.click(argsMethod);
    expect(component.flowsForDayView.length).toBeGreaterThan(0);
  });

  it('should define show component', () => {
    component.definedShowComponent(false);
    expect(component.showListView).toBeFalsy();
  });
});
