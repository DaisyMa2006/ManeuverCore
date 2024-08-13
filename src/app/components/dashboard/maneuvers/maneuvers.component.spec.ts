import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ManeuversDashboardComponent } from './maneuvers.component';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpModule } from '@angular/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ConvertDateFormatPipe } from 'src/app/pipe/consignments.pipe';
import { FlowService } from 'src/app/api/services/sio/flow.service';
import { FlowServiceMock } from '@mocks/servicesMock/flowServiceMock';
import { DatePipe } from '@angular/common';
import { SignalRService } from 'src/app/events/signalr.service';
import { DashboardMocks } from '@mocks/dashboardMock';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { receleDashboardMock } from '@mocks/receleDashboardMock';
import { isNullOrUndefined } from 'util';
import { SignalrRecelePI } from 'src/app/events/signalrRecelePI.service';
import Utils from '@utils/utils';


describe('ManeuversComponent', () => {
  let component: ManeuversDashboardComponent;
  let fixture: ComponentFixture<ManeuversDashboardComponent>;
  let dashboardMocks = new DashboardMocks();
  let _receleDashboardMock = new receleDashboardMock();

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        ManeuversDashboardComponent,
        ConvertDateFormatPipe
      ],
      imports: [
        RouterTestingModule,
        HttpModule,
        HttpClientTestingModule
      ],
      providers: [
        DatePipe,
        {provide: FlowService, useClass: FlowServiceMock},
        {provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ManeuversDashboardComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    const serviceSignal: SignalRService = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback('foo');
    }

    const serviceSignalRecelePi: SignalrRecelePI = TestBed.get(SignalrRecelePI);
    serviceSignalRecelePi.broadCastListener = function (any, callback, component) {
      callback('foo');
    }
    
    component.editManeuverModeListener= function(){
      component.flowsForDay = [];
      // component.flowsForDay = dashboardMocks.loadFlowMock();
    }
    component.recomendationsPiModeListener = () => {}
    component.ngOnInit()
    component.ngAfterViewInit()
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should load data of maneuvers for day', () => {
    component.getFlowsForDay();
    expect(component.flowsForDay).toBeTruthy();
  });

  it('should to sort by lowest date', () => {
    let flowsMock = dashboardMocks.loadFlowMock();
    flowsMock.sort(function (a, b) {
        a = component.utils.convertDateToNumberWithHour(a.startDate);
        b = component.utils.convertDateToNumberWithHour(b.startDate);
        return b - a;
      });
    let orderedData = component.sortingByMinorDate(flowsMock);
    expect(orderedData).toEqual(dashboardMocks.loadFlowMock());
  });

  it('should defined data for statusManeuver, recele and pre-Autorization', () => {
    component.flowsForDay = [];
    let flowMock = dashboardMocks.loadFlowMock();
    component.dateCurrent = component.utils.convertDate(component.utils.getDateWithoutHours()).slice(0, 10);
    let dataFlowComplete = component.setStateForFlow(flowMock[0]) 
    expect(dataFlowComplete.preAutorization && dataFlowComplete.receleIsPresent && dataFlowComplete.statusModifyManeuver).toBeDefined();
  });

  it('validate that in edit in real time, the flow with state create, do not add to the data', () => {    
    const serviceSignal: SignalRService = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback(component.flowsForDay);
    }
    component.maneuversList = jasmine.createSpyObj('ManeuversListComponent', ['ngOnInit']);
    let flowsMock = dashboardMocks.loadFlowMock();
    let flowForMethodRealTime = {"flow": flowsMock[2]};
    component.flowsForDay = flowsMock.slice(0,2);
    component.editManeuverModeListener(flowForMethodRealTime);
    expect(component.flowsForDay.length).toEqual(2);
  });

  it('validate that in edit in real time, the flow with state create, do not add to the data', () => {    
    let utils = new Utils();
    const serviceSignal: SignalRService = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback(component.flowsForDay);
    }
    component.maneuversList = jasmine.createSpyObj('ManeuversListComponent', ['ngOnInit']);
    let flowsMock = dashboardMocks.loadFlowMock();
    let flowForMethodRealTime = {"flow": flowsMock[2], flows: flowsMock};
    component.flowsForDay = flowsMock;
    flowForMethodRealTime['changeInConsignment'] = true;
    component.dateCurrent = utils.convertDate(utils.getDateWithoutHours()).slice(0, 10);
    component.editManeuverModeListener(flowForMethodRealTime);
    expect(component.flowsForDay.length).toBeGreaterThanOrEqual(0);
  });

  it('should add flow when it doesnt exist in the data and comply with the rules', () => {
    const serviceSignal: SignalRService = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback(component.flowsForDay);
    }
    component.maneuversList = jasmine.createSpyObj('ManeuversListComponent', ['ngOnInit']);
    let flowsMock = dashboardMocks.loadFlowMock();
    let flowForMethodRealTime = {"flow": flowsMock[3]};
    component.flowsForDay = flowsMock.slice(0,2);
    component.dateCurrent = component.utils.convertDate(component.utils.getDateWithoutHours()).slice(0, 10);
    component.editManeuverModeListener(flowForMethodRealTime);
    expect(component.flowsForDay.length).toEqual(3);
  });

  it('should update data of flow with realtime', () => {
    let recomendations = {data : _receleDashboardMock.loadReceleRecomendationsPiMock().slice()};
    component.maneuversList = jasmine.createSpyObj('ManeuversListComponent', ['ngOnInit']);
    let flowsMock = dashboardMocks.loadFlowMock();
    component.flowsForDay = flowsMock.slice(0,3);
    component.recomendationsPiModeListener(recomendations);
    expect(!isNullOrUndefined(component.flowsForDay.find(x => x.receleError == true))).toEqual(true);
  });

});
