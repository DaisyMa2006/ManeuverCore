import { DatePipe } from '@angular/common';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { environment } from '@environments/environment';
import { actionsMock, historicalActionsMock, lastActionsStatusMock } from '@mocks/actionsMock';
import { ConsignamentsMocks } from '@mocks/consignmentsMocks';
import { mocksEventsService } from '@mocks/eventsMock';
import { FlowsMocks } from '@mocks/flowMock';
import { matrixMock } from '@mocks/matricesMocks';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ElementControllerServiceMock } from '@mocks/servicesMock/elementControllerServiceMock';
import { FlowServiceMock } from '@mocks/servicesMock/flowServiceMock';
import { ManeuversServiceMock } from '@mocks/servicesMock/maneuversServiceMock';
import { statusActionsMock } from '@mocks/statusMock';
import { SioAlertService } from '@shared/services/sio-alerts.service';
import { of } from 'rxjs';
import { ActionService } from 'src/app/api/services/sio/action.service';
import { EventsService } from 'src/app/api/services/sio/events.service';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { FlowService } from 'src/app/api/services/sio/flow.service';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
import { ActionsServiceEvent } from 'src/app/events/actions.service.Event';

import { CloneManeuverComponent } from './clone-maneuver.component';

declare var require: any;
const $ = require('jquery');

describe('CloneManeuverComponent', () => {
  let component: CloneManeuverComponent;
  let fixture: ComponentFixture<CloneManeuverComponent>;
  let eventManerversControllerService: EventsService;
  let maneuversService: ManeuversService;
  let flowService: FlowService;
  let actionService: ActionService;
  let flows = new FlowsMocks();
  let consignamentsMocks = new ConsignamentsMocks();
  let sioAlertService: SioAlertService;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        CloneManeuverComponent 
      ],
      imports: [
        HttpModule,
        HttpClientTestingModule,
      ],
      providers: [
        DatePipe,
        EventsService,
        ActionsServiceEvent,
        { provide: ManeuversService, useClass: ManeuversServiceMock },
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
        {provide: FlowService, useClass: FlowServiceMock},
        {provide: ElementControllerService, useClass: ElementControllerServiceMock},
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CloneManeuverComponent);
    component = fixture.componentInstance;
    eventManerversControllerService = TestBed.get(EventsService);
    maneuversService = TestBed.get(ManeuversService);
    flowService = TestBed.get(FlowService);
    actionService = TestBed.get(ActionService);
    sioAlertService = TestBed.get(SioAlertService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should test show method when panel is event', () => {
    let eventMock = new mocksEventsService();
    spyOn(eventManerversControllerService, 'getLastEvents').and.returnValue(Promise.resolve(eventMock.loadMock().slice()));
    $.fn.hide = () => {}
    $.fn.modal = () => {}
    component.show('event', '10/03/2021');
    expect(eventManerversControllerService.getLastEvents).toHaveBeenCalled();
  });

  it('should test show method when panel is maneuvers and the startDate is out of the dates range of the consignation', () => {
    let consignmentMock = new ConsignamentsMocks();
    spyOn(maneuversService, 'get').and.returnValue(Promise.resolve(consignmentMock.loadConsignamentMock().slice()));
    component.show('maneuvers', '2021-03-10');
    expect(maneuversService.get).toHaveBeenCalled();
  });

  it('should test show method when panel is maneuvers and the startDate is into of the dates range of the consignation', () => {
    let consignmentMock = new ConsignamentsMocks();
    spyOn(maneuversService, 'get').and.returnValue(Promise.resolve(consignmentMock.loadConsignamentMock().slice()));
    $.fn.hide = () => {}
    $.fn.modal = () => {}
    component.show('maneuvers', '2013-08-20');
    expect(maneuversService.get).toHaveBeenCalled();
  });

  it('test the service of consignments when it responds for the catch', () => {
    spyOn(maneuversService, 'get').and.returnValue(Promise.reject({status:500}));
    component.getManeuversOfConsignment();
    expect(maneuversService.get).toHaveBeenCalled();
  });

  it('should call errorDataNullClone method', () => {
    component.getManeuversOfConsignment();
    expect(component).toBeTruthy();
  });

  it('test the service of events when it responds for the catch', () => {
    spyOn(eventManerversControllerService, 'getLastEvents').and.returnValue(Promise.reject({status:500}));
    component.getManeuversOfEvent();
    expect(eventManerversControllerService.getLastEvents).toHaveBeenCalled();
  });

  it('should test when select a date', () => {
    let dateSelect = new Date(2021, 3, 10);
    component.datesForClone.push({'dateSelectedWithFormat': '09/03/2021'});
    component.valueChangeDate(dateSelect);
    expect(component.datesForClone.length).toEqual(2);
  });

  it('should test when select a date 1', () => {
    let dateSelect = new Date("2021-03-10");
    component.datesForClone.push({'dateSelectedWithFormat': '09/03/2021'});
    component.valueChangeDate(dateSelect);
    expect(component.datesForClone.length).toEqual(0);
  });

  it('should set dateValue in null', () => {
    component.dateClick();
    expect(component.dateValue).toBeNull();
  });

  it('should order the dates to show', () => {
    let datesForClone:Array<any> = [
      {'dateSelectedWithFormat': '09/03/2021', dateSelected: new Date('2021-3-9')},
      {'dateSelectedWithFormat': '10/03/2021', dateSelected: new Date('2021-3-10')},
      {'dateSelectedWithFormat': '11/03/2021', dateSelected: new Date('2021-3-11')},
    ];
    component.orderDatesToShow(datesForClone);
    expect(component.datesToShow.length).toEqual(2);
  });

  it('should test the check event in grid of maneuvers when the consecutive is not present in array', () => {
    component.flowsToClone.push({consecutive: '1'});
    component.onchangeCheckClone({consecutive: '2'});
    expect(component.flowsToClone.length).toEqual(2);
  });

  it('should test the check event in grid of maneuvers when the consecutive is present in array', () => {
    component.flowsToClone.push({consecutive: '1'}, {consecutive: '2'});
    component.onchangeCheckClone({consecutive: '2'});
    expect(component.flowsToClone.length).toEqual(1);
  });

  it('should test the check event in grid of maneuvers when the length of array is 0', () => {
    component.flowsToClone = [];
    component.onchangeCheckClone({consecutive: '1'});
    expect(component.flowsToClone.length).toEqual(1);
  });

  it('should test cloneManeversByDates method', () => {
    component.cloneManeversByDates();
    expect((component.datesForClone && component.flowsToClone && component.datesToShow  && component.maneuversToClone).length).toEqual(0);
  });

  it('should test begin method', () => {
    let args = {requestType: 'filtering', currentFilteringColumn: '', columns: [{operator: '', field: 'typeId'}]};
    component.begin(args);
    expect(component).toBeTruthy();
  });

  it('should test begin method 1', () => {
    let args = {requestType: 'filtering', currentFilteringColumn: '', columns: [{operator: '', field: 'id'}]};
    component.begin(args);
    expect(component).toBeTruthy();
  });

  it('should sort by minor hour', () => {
    let flowsToClone = [{startDate: '2020-05-13T12:00:00'}, {startDate: '2020-05-13T10:00:00'}]
    component.sortingFlowByMinorHour(flowsToClone);
    expect(flowsToClone[0].startDate).toEqual('2020-05-13T10:00:00');
  });

  it('should not clone maneuvers', () => {
    component.flowsToClone = [{flowId: "a4c8d0ed-2939-442a-818a-08d8fea9ca7b"}];
    let lastActionsMock = {lastActionsAfter: [{action: null, actionId: null, actionTypeId: null, elementId: "Aso2046", matrixId: "a775b0e8-2ebe-4853-b0c7-cf1d17220dee"},
          {action: null, actionId: null, actionTypeId: null, elementId: "Aso2046", matrixId: "c74b5a9f-20b6-4079-b6e5-ebe70369e91e"}]};
    let flowMock = JSON.parse(JSON.stringify(flows.loadFlowMock()));
    flowMock.actions[0].actionTypeId = "f1871341-78e5-40e0-b3ae-ac80c2c32916";
    spyOn(flowService, 'getFlowById').and.returnValue(of(flowMock));
    spyOn(actionService, 'getLastAcionsTransitionsByElementsByScheduleStartDate').and.returnValue(Promise.resolve(lastActionsStatusMock));
    spyOn(actionService, 'getLastActionsAroundByElement').and.returnValue(Promise.resolve(lastActionsMock));
    spyOn(component, 'getConsignments').and.returnValue(Promise.resolve(consignamentsMocks.loadConsignamentMock().slice()));
    component.datesForClone = [{dateSelected: new Date('2021-04-21'), dateSelectedWithFormat: "21/04/2021"}];
    component.validated = ['CREAR_MANIOBRA_APROBADA'];
    component.matrices = matrixMock;
    component.statusAction = statusActionsMock.slice();
    component.cloneManeversByDates();
    expect(flowService.getFlowById).toHaveBeenCalled();
  });

  it('should clone maneuvers', () => {
    component.flowsToClone = [{flowId: "a4c8d0ed-2939-442a-818a-08d8fea9ca7b"}];
    let lastActionsMock = {lastActionsAfter: [{action: null, actionId: null, actionTypeId: null, elementId: "Aso2046", matrixId: "a775b0e8-2ebe-4853-b0c7-cf1d17220dee"},
          {action: null, actionId: null, actionTypeId: null, elementId: "Aso2046", matrixId: "c74b5a9f-20b6-4079-b6e5-ebe70369e91e"}]};
    let flowMock = JSON.parse(JSON.stringify(flows.loadFlowMock()));
    spyOn(flowService, 'getFlowById').and.returnValue(of(flowMock));
    spyOn(actionService, 'getLastAcionsTransitionsByElementsByScheduleStartDate').and.returnValue(Promise.resolve(lastActionsStatusMock));
    spyOn(actionService, 'getLastActionsAroundByElement').and.returnValue(Promise.resolve(lastActionsMock));
    spyOn(flowService, 'saveFlow').and.returnValue(Promise.resolve(true));
    spyOn(component, 'saveManeuver');
    component.datesForClone = [{dateSelected: new Date('2021-04-21'), dateSelectedWithFormat: "21/04/2021"}];
    component.validated = ['CREAR_MANIOBRA_APROBADA'];
    component.matrices = matrixMock;
    component.cloneManeversByDates();
    expect(flowService.getFlowById).toHaveBeenCalled();
  });

  // it('should save maneuver', () => {
  //   component.validated = ['USUARIO_CND'];
  //   spyOn(flowService, 'saveFlow').and.returnValue(Promise.resolve(true));
  //   component.dataCompleteForClone = [{}];
  //   component.saveManeuver({});
  //   expect(flowService.saveFlow).toHaveBeenCalled();
  // });

  // it('should not save maneuver', () => {
  //   component.validated = ['USUARIO_CND'];
  //   spyOn(flowService, 'saveFlow').and.returnValue(Promise.reject({status: 500}));
  //   component.saveManeuver({});
  //   expect(flowService.saveFlow).toHaveBeenCalled();
  // });

  // it('should test showErrorValidateTransitions method', () => {
  //   component.actionValidatedError = {
  //     errorData: {
  //       routerLink: {name: 'Prueba'}, 
  //       scheduledDate: '12/31/2021 14:37', 
  //       instruction: '12/31/2021 15:37',
  //       ocurrence: '12/31/2021 15:37',
  //       transition: 'Abrir',
  //       status: 'EnEjecución'
  //     }
  //   }
  //   let flowToCloneComplete = {startDate: '12/31/2021 15:37'}
  //   spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve({}));
  //   component.actionsServiceEventSuscription = jasmine.createSpyObj('Subscription', ['unsubscribe']);
  //   component.showErrorValidateTransitions(flowToCloneComplete, 'M0001524')
  //   expect(sioAlertService.alert).toHaveBeenCalled();
  // });

  it('should getPageRoute when origin panel is environment.actionOriginPanelIdConsignments', () => {
    let actionError = {action: historicalActionsMock.slice()[0]}
    actionError.action['flow'] = {startDate: '2020-10-15T12:18:00.000Z', consecutive: 'M0002525'};
    component.consignmentError = consignamentsMocks.loadConsignamentMock().slice()[0]
    let page = component.getPageRoute(actionError);
    expect(page).toBeDefined();
  });

  it('should getPageRoute when origin panel is environment.actionOriginPanelIdEvents', () => {
    let actionError = {action: historicalActionsMock.slice()[0]}
    actionError.action['flow'] = {startDate: '2020-10-15T12:18:00.000Z', consecutive: 'M0002525'};
    actionError.action.originPanelId = environment.actionOriginPanelIdEvents
    component.consignmentError = consignamentsMocks.loadConsignamentMock().slice()[0]
    let page = component.getPageRoute(actionError);
    expect(page).toBeDefined();
  });

  it('should getPageRoute when origin panel is environment.actionOriginPanelIdVoltageControl', () => {
    let actionError = {action: historicalActionsMock.slice()[0]}
    actionError.action['flow'] = {startDate: '2020-10-15T12:18:00.000Z', consecutive: 'M0002525'};
    actionError.action.originPanelId = environment.actionOriginPanelIdVoltageControl
    component.consignmentError = consignamentsMocks.loadConsignamentMock().slice()[0]
    let page = component.getPageRoute(actionError);
    expect(page).toBeDefined();
  });

  it('should getPageRoute when origin panel is environment.actionOriginPanelIdHistorical', () => {
    let actionError = {action: historicalActionsMock.slice()[0]}
    actionError.action['flow'] = {startDate: '2020-10-15T12:18:00.000Z', consecutive: 'M0002525'};
    actionError.action.originPanelId = environment.actionOriginPanelIdHistorical
    component.consignmentError = consignamentsMocks.loadConsignamentMock().slice()[0]
    let page = component.getPageRoute(actionError);
    expect(page).toBeDefined();
  });
});
