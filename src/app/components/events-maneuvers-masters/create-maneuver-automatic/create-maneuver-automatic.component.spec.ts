import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { AuthenticationService } from '@auth/authentication.service';
import { environment } from '@environments/environment';
import { ExceptionLogBitacoraService } from '@services/sio/exception-log-bitacora.service';
import { FlowService } from '@services/sio/flow.service';
import { SioAlertService } from '@shared/services/sio-alerts.service';
import { actionsMock, actionsMockIndex } from '@utils/mocks/actionsMock';
import { flowAutomaticMock } from '@utils/mocks/flowAutomaticMock';
import { FlowsMocks } from '@utils/mocks/flowMock';
import { BitacoraControllerServiceMock } from '@utils/mocks/servicesMock/bitacoraMockService';
import * as moment from 'moment';
import { of } from 'rxjs';

import { CreateManeuverAutomaticComponent } from './create-maneuver-automatic.component';

describe('CreateManeuverAutomaticComponent', () => {
  let component: CreateManeuverAutomaticComponent;
  let fixture: ComponentFixture<CreateManeuverAutomaticComponent>;
  let flowService: FlowService;
  let flowsMocks = new FlowsMocks();
  let sioAlertService: SioAlertService;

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
        AuthenticationService,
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
    sioAlertService = TestBed.get(SioAlertService);
    component = fixture.componentInstance;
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
    component.actionsEvent = actionsMock.slice();
    component.actionsEvent[1].confirmationTime = null;
    component.flowSelected = null;
    component.dataEvent = {consecutive: 'E0002130'};
    component.dateManeuver = moment(new Date()).format("MM/DD/YYYY HH:mm");
    component.validated = {USUARIO_CND: true}
    spyOn(flowService, 'saveFlow').and.returnValue(Promise.resolve({flow: {id: '1'}}));
    spyOn(component, 'validateTransitions').and.returnValue(Promise.resolve());
    component.createOrEditManeuver();
    expect(component.validateTransitions).toHaveBeenCalled();
  });

  it('should edit flow automatic', () => {
    component.actionsEvent = actionsMock.slice();
    component.actionsEvent[1].confirmationTime = null;
    component.flowSelected = JSON.parse(JSON.stringify(flowsMocks.loadFlowMock()));
    component.dataEvent = {consecutive: 'E0002130'};
    component.dateManeuver = moment(new Date()).format("MM/DD/YYYY HH:mm");
    component.validated = {USUARIO_CND: true}
    spyOn(flowService, 'update').and.returnValue(Promise.resolve({flow: {id: '1'}}));
    spyOn(component, 'validateTransitions').and.returnValue(Promise.resolve());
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
    component.validateTransitions()
    expect(component).toBeTruthy();
  });

  it('should test setStatusFlow method', () => {
    let actions = actionsMock.slice();
    actions[0].confirmationTime = null;
    let status = component.setStatusFlow(actions);
    expect(status).toEqual(environment.inaction);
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
    component.updateFlow();
    expect(flowService.update).toHaveBeenCalled();
  });

  it('should close modal', () => {
    component.modalManeuverAutomatic = jasmine.createSpyObj('modalManeuverAutomatic', ['hide']);
    component.closeModal();
    expect(component.modalManeuverAutomatic.hide).toHaveBeenCalled();
  });
});
