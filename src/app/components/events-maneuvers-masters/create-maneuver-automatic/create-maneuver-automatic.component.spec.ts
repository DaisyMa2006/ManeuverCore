import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { AuthenticationService } from '@auth/authentication.service';
import { environment } from '@environments/environment';
import { LocalStorageService } from '@services/local-storage.service';
import { ActionService } from '@services/sio/action.service';
import { EventsService } from '@services/sio/events.service';
import { ExceptionLogBitacoraService } from '@services/sio/exception-log-bitacora.service';
import { FlowService } from '@services/sio/flow.service';
import { TypeValuesService } from '@services/sio/type-values.service';
import { SioAlertService } from '@shared/services/sio-alerts.service';
import { actionsMock, actionsMockIndex, ErrorInDbActionsMock } from '@utils/mocks/actionsMock';
import { actionsDB, flowAutomaticMock, flowToValidate } from '@utils/mocks/flowAutomaticMock';
import { FlowsMocks } from '@utils/mocks/flowMock';
import { BitacoraControllerServiceMock } from '@utils/mocks/servicesMock/bitacoraMockService';
import * as moment from 'moment';
import { of, throwError } from 'rxjs';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
import { TypeValuesControllerService } from 'src/app/db/controller/typevalues.controller.service';
import { DbService } from 'src/app/db/indexeddb.service';
import { IndexedDbServiceEvent } from 'src/app/events/indexedDb.service.Event';

import { CreateManeuverAutomaticComponent } from './create-maneuver-automatic.component';

describe('CreateManeuverAutomaticComponent', () => {
  let component: CreateManeuverAutomaticComponent;
  let fixture: ComponentFixture<CreateManeuverAutomaticComponent>;
  let flowService: FlowService;
  let flowsMocks = new FlowsMocks();
  let sioAlertService: SioAlertService;
  let actionService: ActionService;
  let typeValuesService: TypeValuesService;
  let typeValuesControllerService: TypeValuesControllerService;
  let eventsService: EventsService;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateManeuverAutomaticComponent ],
      imports: [
        RouterTestingModule,
        HttpModule,
        HttpClientTestingModule,
      ],
      providers: [
        FlowService,
        EventsService,
        AuthenticationService,
        ElementControllerService,
        DbService,
        TypeValuesControllerService,
        IndexedDbServiceEvent,
        LocalStorageService,
        TypeValuesService,
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateManeuverAutomaticComponent);
    flowService = TestBed.get(FlowService);
    eventsService = TestBed.get(EventsService);
    sioAlertService = TestBed.get(SioAlertService);
    actionService = TestBed.get(ActionService);
    typeValuesControllerService = TestBed.get(TypeValuesControllerService);
    typeValuesService = TestBed.get(TypeValuesService);
    component = fixture.componentInstance;
    component.getMatrixByCollectionIndexWithTargets = () => {}
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show modal Nueva Secuencia', () => {
    component.modalManeuverAutomatic = jasmine.createSpyObj('modalManeuverAutomatic', ['show']);
    component.dateCreateManeuver = jasmine.createSpyObj('dateCreateManeuver', ['setValue']);
    component.showModal(JSON.parse(JSON.stringify(flowAutomaticMock)));
    expect(component.modalManeuverAutomatic.show).toHaveBeenCalled();
  });

  it('should show modal Nueva Secuencia -> setCauses -> Indisponible', () => {
    let dataChange = JSON.parse(JSON.stringify(flowAutomaticMock));
    dataChange.actionsTemporary[0][0].actionTypeId = environment.type_values.actionsTemporary[3].id;
    dataChange.actionsTemporary[0][0].causeOperationalId = null;
    component.setCauses(dataChange.actionsTemporary[0][0]);
    expect(dataChange.actionsTemporary[0][0].causeOperationalId).toEqual(environment.eventCause);
  });

  it('should show modal Nueva Secuencia -> setCauses -> Disponible', () => {
    let dataChange = JSON.parse(JSON.stringify(flowAutomaticMock));
    dataChange.actionsTemporary[0][0].actionTypeId = environment.type_values.actionsTemporary[7].id;
    dataChange.actionsTemporary[0][0].causeOperationalId = null;
    component.setCauses(dataChange.actionsTemporary[0][0]);
    expect(dataChange.actionsTemporary[0][0].causeOperationalId).toEqual(environment.eventCause);
  });

  it('should show modal Nueva Secuencia -> setCauses -> Cambio de disponibilidad', () => {
    let dataChange = JSON.parse(JSON.stringify(flowAutomaticMock));
    dataChange.actionsTemporary[0][0].actionTypeId = environment.type_values.actionsTemporary[4].id;
    dataChange.actionsTemporary[0][0].causeOperationalId = null;
    component.setCauses(dataChange.actionsTemporary[0][0]);
    expect(dataChange.actionsTemporary[0][0].causeOperationalId).toEqual(environment.eventCause);
  });

  it('should test setDescription method when the action is indisponible', () => {
    component.actionsEvent = [{actionTypeId: environment.indisponible, elementName: 'Prueba'}]
    let description = component.setDescription();
    expect(description).toEqual('Prueba');
  });

  it('should test setDescription method when have not actions', () => {
    component.actionsEvent = [];
    component.dataEvent = {description: 'Prueba'};
    let description = component.setDescription();
    expect(description).toEqual('Prueba');
  });

  it('Should set tooltip', () => {
    const description = "Lorem ipsum dolor sit amet, consectetur adipiscing elit"
    component.openTooltip(description);
    expect(component.descriptionFlow).toEqual('Lorem ipsum dolor sit amet, consectetur ')
    expect(component.descriptionFlowAditional).toEqual('adipiscing elit')
  });

  it('Should set description in tooltip', () => {
    const description = "Lorem ipsum"
    component.openTooltip(description);
    expect(component.descriptionFlow).toEqual('Lorem ipsum')
    expect(component.descriptionFlowAditional).toEqual('')
  });

  it('should change date', () => {
    component.onChangeDate(new Date());
    expect(component.dateManeuver).toEqual(moment(new Date()).format("MM/DD/YYYY HH:mm"));
  });

  it('should select flow', () => {
    component.flows = JSON.parse(JSON.stringify(flowAutomaticMock['flows']))
    component.flows[1].selected = true;
    spyOn(flowService, 'getFlowById').and.returnValue(of({}))
    component.selectFlow(0);
    expect(component.flows[1].selected).toBeFalsy();
  });

  it('should select flow', () => {
    component.flows = JSON.parse(JSON.stringify(flowAutomaticMock['flows']))
    component.flows[0].selected = true;
    component.selectFlow(0);
    expect(component.flows[0].selected).toBeFalsy();
  });

  it('should change description', () => {
    let event = {target: {value: 'Prueba'}}
    component.onChangeDescription(event);
    expect(component.valueDescription).toEqual("Prueba");
  });

  it('should change instruction time', () => {
    component.actionsEvent = JSON.parse(JSON.stringify(flowAutomaticMock['actionsTemporary']));
    component.onChangeInstructionTime(new Date(), component.actionsEvent[0].id);
    expect(component.actionsEvent[0].instructionTime).toEqual(moment(new Date()).format("MM/DD/YYYY HH:mm"));
  });

  it('should change instruction time when the date is null', () => {
    component.actionsEvent = JSON.parse(JSON.stringify(flowAutomaticMock['actionsTemporary']));
    component.onChangeInstructionTime(null, component.actionsEvent[0].id);
    expect(component.actionsEvent[0].instructionTime).toBeNull();
  });

  it('should change occurrence time', () => {
    component.actionsEvent = [{
      id: '1',
      instructionTime: null, 
      occurrenceTime: null, 
      confirmationTime: null, 
      actionType: {
        typeId: environment.ce
      }
    }]
    component.onChangeOccurrenceTime(new Date(), '1');
    expect(component.actionsEvent[0].occurrenceTime).toEqual(moment(new Date()).format("MM/DD/YYYY HH:mm"));
  });

  it('should change confirmation time', () => {
    component.actionsEvent = [{
      id: '1',
      instructionTime: null, 
      occurrenceTime: null, 
      confirmationTime: null, 
      actionType: {
        typeId: environment.ce
      }
    }]
    component.onChangeConfirmationTime(new Date(), '1');
    expect(component.actionsEvent[0].confirmationTime).toEqual(moment(new Date()).format("MM/DD/YYYY HH:mm"));
  });

  it('should delete action', () => {
    component.actionsEvent = [{id: '1'}, {id: '2'}];
    component.deleteAction(component.actionsEvent[0]);
    expect(component.actionsEvent.length).toEqual(1);
  });

  it('should create flow automatic', () => {   
    component.user = {company: { sigla: 'XM'}};
    component.actionsEvent = actionsMock.slice();
    component.actionsEvent[1].confirmationTime = null;
    component.flowSelected = null;
    component.dataEvent = {consecutive: 'E0002130'};
    component.dateManeuver = moment(new Date()).format("MM/DD/YYYY HH:mm");
    component.validated = {USUARIO_CND: true}
    spyOn(flowService, 'saveFlow').and.returnValue(Promise.resolve({flow: {id: '1'}}));
    component.modalValidated = jasmine.createSpyObj('modalValidated', ['showModal']);
    spyOn(component, 'validateTransitions').and.returnValue(Promise.resolve());
    component.modalValidated = jasmine.createSpyObj('modalValidated', ['showModal']);
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection']);
    component.createOrEditManeuver();
    expect(component.validateTransitions).toHaveBeenCalled();
  });

  it('should edit flow automatic', () => {
    component.user = {company: { sigla: 'XM'}};
    component.actionsEvent = actionsMock.slice();
    component.actionsEvent[1].confirmationTime = null;
    component.flowSelected = JSON.parse(JSON.stringify(flowsMocks.loadFlowMock()));
    component.dataEvent = {consecutive: 'E0002130'};
    component.dateManeuver = moment(new Date()).format("MM/DD/YYYY HH:mm");
    component.validated = {USUARIO_CND: true}
    spyOn(flowService, 'update').and.returnValue(Promise.resolve({flow: {id: '1'}}));
    component.modalValidated = jasmine.createSpyObj('modalValidated', ['showModal']);
    spyOn(component, 'validateTransitions').and.returnValue(Promise.resolve());
    component.modalValidated = jasmine.createSpyObj('modalValidated', ['showModal']);
    component.createOrEditManeuver();
    expect(component.validateTransitions).toHaveBeenCalled();
  });

  it('should not edit flow automatic', () => {
    component.user = {company: { sigla: 'XM'}};
    component.actionsEvent = actionsMock.slice();
    component.actionsEvent[1].confirmationTime = null;
    component.flowSelected = JSON.parse(JSON.stringify(flowsMocks.loadFlowMock()));
    component.dataEvent = {consecutive: 'E0002130'};
    component.dateManeuver = moment(new Date()).format("MM/DD/YYYY HH:mm");
    component.validated = {USUARIO_CND: true}
    component.modalValidated = jasmine.createSpyObj('modalValidated', ['showModal']);
    spyOn(component, 'validateTransitions').and.returnValue(Promise.reject());
    component.createOrEditManeuver();
    expect(component.validateTransitions).toHaveBeenCalled();
  });

  it('should test validateForm method when the instructionTime > occurrenceTime', () => {
    component.actionsEvent = actionsMockIndex.slice();
    component.actionsEvent[0].instructionTime = moment(new Date()).format("MM/DD/YYYY HH:mm");
    let validate = component.validateForm();
    expect(validate).toBeFalsy();
  });

  it('should test validateForm method when the occurrenceTime > confirmationTime', () => {
    component.actionsEvent = actionsMockIndex.slice();
    component.actionsEvent[0].occurrenceTime = moment(new Date()).format("MM/DD/YYYY HH:mm");
    let validate = component.validateForm();
    expect(validate).toBeFalsy();
  });

  it('should test validateTransitions method', () => {
    spyOn(component, 'validateTransitions').and.returnValue(Promise.resolve());
    component.validateTransitions({})
    expect(component).toBeTruthy();
  });

  it('should test setStatusFlow method', () => {
    let actions = actionsMock.slice();
    actions[0].confirmationTime = null;
    let status = component.setStatusFlow(actions);
    expect(status).toEqual(environment.inaction);
  });

  it('should test validate transitions', () => {
    let actionError = JSON.parse(JSON.stringify(ErrorInDbActionsMock))[0];
    actionError.errorData.idActionDB = 'eb04dd5c-059a-4f10-8da5-08da344de24b'
    actionError.actionType.value = 'Abrir';
    spyOn(component, 'getActionsDb').and.returnValue(Promise.resolve(JSON.parse(JSON.stringify(actionsDB))));
    component.createUtils.checkTransitionFirstAction = () => { return actionError}
    let flow = JSON.parse(JSON.stringify(flowToValidate));
    flow.actions.splice(1, 1);
    component.setValidationError = () => {}
    component.validateTransitions(flow)
    expect(component).toBeTruthy();
  });

  it('should test validate transitions 1', () => {
    let actionError = {actionCheck: JSON.parse(JSON.stringify(ErrorInDbActionsMock))[0], };
    actionError.actionCheck.errorData.numberAction = 1;
    spyOn(component, 'getActionsDb').and.returnValue(Promise.resolve(JSON.parse(JSON.stringify(actionsDB))));
    component.createUtils.checkTransitionModify = () => { return actionError}
    component.createUtils.checkIsFirstElementOfAction = () => { return false }
    let flow = JSON.parse(JSON.stringify(flowToValidate));
    flow.actions.splice(1, 1);
    component.actionsError = [{id: '1'}]
    component.setValidationError = () => {}
    component.validateTransitions(flow)
    expect(component).toBeTruthy();
  });

  it('should not validate transitions', () => {
    let flow = JSON.parse(JSON.stringify(flowToValidate));
    flow.actions = [];
    component.validateTransitions(flow);
    expect(component).toBeTruthy();
  });

  it('should get actions DB', () => {
    let firstActions = [{elements: [{elementId : '1'}], dateForConsult: ''}]
    spyOn(actionService, 'getLastAcionsTransitionsByElementsByScheduleStartDate').and.returnValue(Promise.resolve([{elementId: '1'}]));
    component.getActionsDb(firstActions, '', '');
    expect(actionService.getLastAcionsTransitionsByElementsByScheduleStartDate).toHaveBeenCalled();
  });

  it('should set validation error', () => {
    let action = JSON.parse(JSON.stringify(actionsMock[0]));
    action.errorData = {numberAction: 1}
    let actionError = JSON.parse(JSON.stringify(actionsMock[1]));
    component.actionsError = [];
    component.setValidationError(action, actionError, true);
    expect(component.actionsError.length).toBeGreaterThan(0);
  });

  it('should test service saveFlow when the service return for the then', () => {
    spyOn(flowService, 'saveFlow').and.returnValue(Promise.resolve({flow: {id: '1'}}));
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve());
    component.validated = {USUARIO_CND: true}
    component.modalManeuverAutomatic = jasmine.createSpyObj('modalManeuverAutomatic', ['hide']);
    component.createFlow({});
    expect(flowService.saveFlow).toHaveBeenCalled();
  });

  it('should test service update when the service return for the then', () => {
    spyOn(flowService, 'update').and.returnValue(Promise.resolve({flow: {id: '1'}}));
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve());
    component.validated = {USUARIO_CND: true}
    component.modalManeuverAutomatic = jasmine.createSpyObj('modalManeuverAutomatic', ['hide']);
    component.updateFlow({});
    expect(flowService.update).toHaveBeenCalled();
  });

  it('should show userMessages', () => {
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve());
    component.userMessages('Prueba', 'success', '', 'text', '');
    component.closeModal = () => {}
    expect(sioAlertService.alert).toHaveBeenCalled();
  });

  it('should close modal', () => {
    component.modalManeuverAutomatic = jasmine.createSpyObj('modalManeuverAutomatic', ['hide']);
    component.closeModal();
    expect(component.modalManeuverAutomatic.hide).toHaveBeenCalled();
  });

  it('setStatusEvent error', () => {
    spyOn(eventsService, 'setStatusEvent').and.returnValue(throwError({ status: 400 }));
    component.setStatusEvent('f08b47e4-8d5a-4f9d-83e0-08d8962c15bb');
    expect(eventsService.setStatusEvent).toHaveBeenCalled();
  });
});
