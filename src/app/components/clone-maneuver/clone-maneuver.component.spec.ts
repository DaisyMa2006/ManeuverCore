import { DatePipe } from '@angular/common';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { environment } from '@environments/environment';
import { historicalActionsMock } from '@mocks/actionsMock';
import { ConsignamentsMocks } from '@mocks/consignmentsMocks';
import { flowToSaveMock, mocksEventsService } from '@mocks/eventsMock';
import { FlowsMocks } from '@mocks/flowMock';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ElementControllerServiceMock } from '@mocks/servicesMock/elementControllerServiceMock';
import { FlowServiceMock } from '@mocks/servicesMock/flowServiceMock';
import { ManeuversServiceMock } from '@mocks/servicesMock/maneuversServiceMock';
import { FlowModel } from '@models/Flow.model';
import { SioAlertService } from '@shared/services/sio-alerts.service';
import { actionMock } from '@utils/mocks/additionalFieldsMock';
import { ActionsServiceEventMock } from '@utils/mocks/servicesMock/actionServiceEventMock';
import { ActionServiceMock } from '@utils/mocks/servicesMock/actionServiceMock';
import { EventsServiceMock } from '@utils/mocks/servicesMock/eventsServiceMock';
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
  let childCalendarComponent;
  let actionsServiceEvent: ActionsServiceEvent;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [
        CloneManeuverComponent
      ],
      imports: [
        HttpClientTestingModule,
      ],
      providers: [
        DatePipe,
        { provide: EventsService, useClass: EventsServiceMock },
        { provide: ActionsServiceEvent, useClass: ActionsServiceEventMock },
        { provide: ActionService, useClass: ActionServiceMock },
        { provide: ManeuversService, useClass: ManeuversServiceMock },
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock },
        { provide: FlowService, useClass: FlowServiceMock },
        { provide: ElementControllerService, useClass: ElementControllerServiceMock },
        SioAlertService,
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
    actionsServiceEvent = TestBed.get(ActionsServiceEvent);
    childCalendarComponent = jasmine.createSpyObj('CalendarComponent', ['writeValue']);

    component.createUtils = {
      checkTransitionFirstAction: () => { return { error: true } },
      createActionModel: (data) => data
    }

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should test show method when panel is event', () => {
    let eventMock = new mocksEventsService();
    spyOn(eventManerversControllerService, 'getLastEvents').and.returnValue(Promise.resolve(eventMock.loadMock().slice()));
    $.fn.hide = () => { }
    $.fn.modal = () => { }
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
    $.fn.hide = () => { }
    $.fn.modal = () => { }
    component.show('maneuvers', '2013-08-20');
    expect(maneuversService.get).toHaveBeenCalled();
  });

  it('test the service of consignments when it responds for the catch', () => {
    spyOn(maneuversService, 'get').and.returnValue(Promise.reject({ status: 500 }));
    component.getManeuversOfConsignment();
    expect(maneuversService.get).toHaveBeenCalled();
  });

  it('should call errorDataNullClone method', () => {
    component.getConsignments = () => { return Promise.resolve() };
    component.getManeuversOfConsignment();
    expect(component).toBeTruthy();
  });

  it('should call errorDataNullClone method', () => {
    component.getConsignments = () => { return Promise.resolve([{ flows: null }]) };
    component.getManeuversOfConsignment();
    expect(component).toBeTruthy();
  });

  it('test the service of events when it responds for the catch', () => {
    spyOn(eventManerversControllerService, 'getLastEvents').and.returnValue(Promise.reject({ status: 500 }));
    component.getManeuversOfEvent();
    expect(eventManerversControllerService.getLastEvents).toHaveBeenCalled();
  });

  it('test the service of events when flows null', () => {
    spyOn(eventManerversControllerService, 'getLastEvents').and.returnValue(Promise.resolve([{ flows: null }]));
    component.getManeuversOfEvent();
    expect(eventManerversControllerService.getLastEvents).toHaveBeenCalled();
  });

  it('test the service of events when data null', () => {
    spyOn(eventManerversControllerService, 'getLastEvents').and.returnValue(Promise.resolve());
    component.getManeuversOfEvent();
    expect(eventManerversControllerService.getLastEvents).toHaveBeenCalled();
  });

  it('should test when select a date', () => {
    component.calendar = childCalendarComponent;
    component.calendar.values = [new Date(2021, 3, 10), new Date(2021, 4, 10)];
    component.datesForClone.push({ 'dateSelectedWithFormat': '09/03/2021' });
    component.valueChangeDate(null);
    expect(component.datesForClone.length).toEqual(2);
  });

  it('should test the check event in grid of maneuvers when the consecutive is not present in array', () => {
    component.flowsToClone.push({ consecutive: '1' });
    component.onchangeCheckClone({ consecutive: '2' });
    expect(component.flowsToClone.length).toEqual(2);
  });

  it('should test the check event in grid of maneuvers when the consecutive is present in array', () => {
    component.flowsToClone.push({ consecutive: '1' }, { consecutive: '2' });
    component.onchangeCheckClone({ consecutive: '2' });
    expect(component.flowsToClone.length).toEqual(1);
  });

  it('should test the check event in grid of maneuvers when the length of array is 0', () => {
    component.flowsToClone = [];
    component.onchangeCheckClone({ consecutive: '1' });
    expect(component.flowsToClone.length).toEqual(1);
  });

  it('should test cloneManeversByDates method', () => {
    component.cloneManeversByDates();
    expect((component.datesForClone && component.flowsToClone && component.datesToShow && component.maneuversToClone).length).toEqual(0);
  });

  it('should test begin method', () => {
    let args = { requestType: 'filtering', currentFilteringColumn: '', columns: [{ operator: '', field: 'typeId' }] };
    component.begin(args);
    expect(component).toBeTruthy();
  });

  it('should test begin method 1', () => {
    let args = { requestType: 'filtering', currentFilteringColumn: '', columns: [{ operator: '', field: 'id' }] };
    component.begin(args);
    expect(component).toBeTruthy();
  });

  it('should sort by minor hour', () => {
    let flowsToClone = [{ startDate: '2020-05-13T12:00:00' }, { startDate: '2020-05-13T10:00:00' }]
    component.sortingFlowByMinorHour(flowsToClone);
    expect(flowsToClone[0].startDate).toEqual('2020-05-13T10:00:00');
  });

  it('should not clone maneuvers', () => {
    component.dataCompleteForClone = [{ flowId: "a4c8d0ed-2939-442a-818a-08d8fea9ca7b" }];
    actionsServiceEvent.validateTransitionsForClone = () => null;
    component.getFlows = () => Promise.resolve();
    component.cloneManeversByDates();
    expect(component.dataCompleteForClone).toEqual([]);
  });

  it('should save maneuver', () => {
    component.validated = {
      USUARIO_CND: true
    };
    spyOn(flowService, 'saveFlow').and.returnValue(Promise.resolve(true));
    component.dataCompleteForClone = [{}];
    component.saveManeuver({});
    expect(flowService.saveFlow).toHaveBeenCalled();
  });

  it('should not save maneuver', () => {
    component.validated = {
      USUARIO_CND: true
    };
    spyOn(flowService, 'saveFlow').and.returnValue(Promise.reject({ status: 500 }));
    component.saveManeuver({});
    expect(flowService.saveFlow).toHaveBeenCalled();
  });

  it('should test showErrorValidateTransitions method', () => {
    component.actionValidatedError = {
      errorData: {
        routerLink: { name: 'Prueba' },
        scheduledDate: '12/31/2021 14:37',
        instruction: '12/31/2021 15:37',
        ocurrence: '12/31/2021 15:37',
        transition: 'Abrir',
        status: 'EnEjecución'
      }
    }
    let flowToCloneComplete = { startDate: '12/31/2021 15:37' }
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve({}));
    component.actionsServiceEventSuscription = jasmine.createSpyObj('Subscription', ['unsubscribe']);
    component.showErrorValidateTransitions(flowToCloneComplete, 'M0001524')
    expect(sioAlertService.alert).toHaveBeenCalled();
  });

  it('should getPageRoute when origin panel is environment.actionOriginPanelIdConsignments', () => {
    let actionError = { action: historicalActionsMock.slice()[0] }
    actionError.action['flow'] = { startDate: '2020-10-15T12:18:00.000Z', consecutive: 'M0002525' };
    component.consignmentError = consignamentsMocks.loadConsignamentMock().slice()[0]
    let page = component.getPageRoute(actionError);
    expect(page).toBeDefined();
  });

  it('should getPageRoute when origin panel is environment.actionOriginPanelIdEvents', () => {
    let actionError = { action: historicalActionsMock.slice()[0] }
    actionError.action['flow'] = { startDate: '2020-10-15T12:18:00.000Z', consecutive: 'M0002525' };
    actionError.action.originPanelId = environment.actionOriginPanelIdEvents
    component.consignmentError = consignamentsMocks.loadConsignamentMock().slice()[0]
    let page = component.getPageRoute(actionError);
    expect(page).toBeDefined();
  });

  it('should getPageRoute when origin panel is environment.actionOriginPanelIdVoltageControl', () => {
    let actionError = { action: historicalActionsMock.slice()[0] }
    actionError.action['flow'] = { startDate: '2020-10-15T12:18:00.000Z', consecutive: 'M0002525' };
    actionError.action.originPanelId = environment.actionOriginPanelIdVoltageControl
    component.consignmentError = consignamentsMocks.loadConsignamentMock().slice()[0]
    let page = component.getPageRoute(actionError);
    expect(page).toBeDefined();
  });

  it('should getPageRoute when origin panel is environment.actionOriginPanelIdHistorical', () => {
    let actionError = { action: historicalActionsMock.slice()[0] }
    actionError.action['flow'] = { startDate: '2020-10-15T12:18:00.000Z', consecutive: 'M0002525' };
    actionError.action.originPanelId = environment.actionOriginPanelIdHistorical
    component.consignmentError = consignamentsMocks.loadConsignamentMock().slice()[0]
    let page = component.getPageRoute(actionError);
    expect(page).toBeDefined();
  });

  it('should validateFlowsForSave', () => {
    component.dataCompleteForClone = [{ flowToClone: { actions: [] } }]
    component.contFlowsToValidate = 0;
    component.actionsDbToValidate = [];
    component.validateTransitions = () => { return { error: true } };
    component.getLastAndAfterActions = () => { return Promise.resolve({ id: '1' }) };
    component.getErrorDatDb = () => { };
    actionsServiceEvent.onchangevalidateTransitionsForClone.emit(false);
    component.validateFlowsForSave();
    expect(component.validateFlowsForSave).toBeTruthy();
  });

  it('should validateFlowsForSave error false', () => {
    component.validated = {
      USUARIO_CND: true
    };
    component.dataCompleteForClone = [{ flowToClone: { actions: [] } }]
    component.contFlowsToValidate = 0;
    component.actionsDbToValidate = [];
    component.validateTransitions = () => { return { error: false } };
    component.getLastAndAfterActions = () => { return Promise.resolve({ id: '1' }) };
    component.getErrorDatDb = () => { };
    actionsServiceEvent.onchangevalidateTransitionsForClone.emit(true);
    component.validateFlowsForSave();
    expect(component.validateFlowsForSave).toBeTruthy();
  });

  it('should validateTransitions', () => {
    let actions = [{ id: 1 }];
    let actionsDb = { actionsBefore: [], actionsAfter: [] }

    const response = component.validateTransitions(actions, actionsDb);
    expect(response.error).toEqual(true);
  });

  it('should getFlows', () => {
    spyOn(flowService, 'getFlowById').and.callFake(() => of([{ id: 1 }]));

    component.getFlows([{ id: 1 }]);
    expect(component.getFlows).toBeTruthy();
  });

  it('should getDataCopleteFlowsByDate', () => {
    component.dataCompleteForClone = [];
    component.datesForClone = [{}];
    component.flowsToCloneComplete = [{}];
    component.getDataFlowToClone = () => new FlowModel();

    component.getDataCopleteFlowsByDate();
    expect(component.dataCompleteForClone.length).toBeGreaterThan(0);
  });

  it('should getDataCopleteFlowsByDate', () => {
    component.validated = {
      CREAR_MANIOBRA_APROBADA: true
    };
    let flow = { ...flowToSaveMock };
    flow.actions = [{ ...actionMock, deserialize: (data) => data }];
    const newFlow = component.getDataFlowToClone(flow, new Date().toLocaleString());
    expect(newFlow).not.toBeNull();
  });

});
