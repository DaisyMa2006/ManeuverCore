import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ModalEditTimesComponent } from './modal-edit-times.component';
import { actionsMock } from '@mocks/actionsMock';
import { HttpModule } from '@angular/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ActionService } from 'src/app/api/services/sio/action.service';
import { SioAlertService } from '@shared/services/sio-alerts.service';
import * as moment from 'moment';
require('jquery-ui-dist/jquery-ui');
const $ = require('jquery');

describe('ModalEditTimesComponent', () => {
  let component: ModalEditTimesComponent;
  let fixture: ComponentFixture<ModalEditTimesComponent>;
  let actionService: ActionService;
  let sioAlertService: SioAlertService;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [
        ModalEditTimesComponent
      ],
      imports: [
        HttpModule,
        HttpClientTestingModule,
        RouterTestingModule
      ],
      providers: [
        AuthenticationService,
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock },
        {
          provide: ActivatedRoute, useValue: {
            snapshot: {
              paramMap: convertToParamMap(
                {
                  id: 'C0097843',
                  actualStatus: 'Aprobada',
                  dateFilter: '2013-09-16T17:00:00',
                  consignmentGroup: null,
                  flow: '466882ce-0ac4-4fb9-15f3-08d7f6ac4aee',
                  panel: 'maneuvers'
                })
            }
          }
        },
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalEditTimesComponent);
    actionService = TestBed.get(ActionService);
    sioAlertService = TestBed.get(SioAlertService);
    component = fixture.componentInstance;
    component.validated = [{ 'MANEUVER_EDITAR_TIEMPOS': true }];
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show modal times', () => {
    const action = actionsMock[0];
    let selectedActions = actionsMock.slice();
    $.fn.modal = () => { }
    component.modalOptions.show = () => { }
    component.instructionTimeDateTime = jasmine.createSpyObj('instructionTimeDateTime', ['setValue','ngOnInit']);
    component.ocurrenceTimeDateTime = jasmine.createSpyObj('ocurrenceTimeDateTime', ['setValue','ngOnInit']);
    component.confirmationTimeDateTime = jasmine.createSpyObj('confirmationTimeDateTime', ['setValue','ngOnInit']);
    component.showModal(action, selectedActions);
    expect(component.action).toEqual(action);
  });

  it('test change value in instruction time', () => {
    const dateTest = moment();
    component.instructionTime = dateTest.toDate();
    component.ocurrenceTime = dateTest.add(4, 'h');
    component.valueChangeInstructionTime(dateTest.add(1, 'h'));
    const instructionTimeTest = moment(component.instructionTime,'DD/MM/YYYY HH:mm').toDate();
    expect(instructionTimeTest).toBeLessThan(component.ocurrenceTime.toDate());
  });

  it('should delete times when the instruction time is null', () => {
    component.action = actionsMock.slice()[0];
    component.restartOnInitDateTimeComponents = () => { }
    component.valueChangeInstructionTime(null);
    expect(component.instructionTime && component.ocurrenceTime && component.confirmationTime).toBeNull();
  });

  it('test change value in ocurrence time', () => {
    component.action = actionsMock[0];
    const dateTest = moment().toDate();
    component.instructionTime = dateTest;
    component.confirmationTime = dateTest;
    component.ocurrenceTime = dateTest;
    component.instructionTimeIsDisable = () => { return true }
    component.confirmationTimeIsDisable = () => { return true }
    component.valueChangeOcurrenceTime(component.ocurrenceTime);
    expect(component.ocurrenceTime).toEqual(moment(dateTest).format('DD/MM/YYYY HH:mm'));
  });

  it('should change value in occurrence time when the others times are null', () => {
    component.instructionTime = null;
    component.confirmationTime = null;
    component.instructionTimeIsDisable = () => { return false }
    component.confirmationTimeIsDisable = () => { return false }
    component.valueChangeOcurrenceTime(new Date("13/09/2021 16:35"));
    expect(component.showAlert && component.showAlert3).toBeFalsy();
  });

  it('should delete times when the occurence time is null', () => {
    component.instructionTimeIsDisable = () => { return true }
    component.action = actionsMock.slice()[0];
    component.restartOnInitDateTimeComponents = () => { }
    component.valueChangeOcurrenceTime(null);
    expect(component.instructionTime && component.ocurrenceTime && component.confirmationTime).toBeNull();
  });

  it('test change value in confirmation time', () => {
    const dateTest = moment().toDate();
    component.instructionTime = dateTest;
    component.confirmationTime = dateTest;
    component.ocurrenceTime = dateTest;

    component.valueChangeConfirmationTime(dateTest);
    expect(component.confirmationTime).toEqual(moment(dateTest).format('DD/MM/YYYY HH:mm'));
  });

  it('should delete times when the occurence time is null', () => {
    component.action = actionsMock.slice()[0];
    component.restartOnInitDateTimeComponents = () => { }
    component.valueChangeConfirmationTime(null);
    expect(component.confirmationTime).toBeNull();
  });

  it('test save time action', () => {
    component.action = actionsMock[0];
    component.clonedAction = actionsMock[1];
    const childComponentInstruction = jasmine.createSpyObj('DatetimeComponent', ['ngOnInit']);
    const childComponentConfirmation = jasmine.createSpyObj('DatetimeComponent', ['ngOnInit']);
    const childComponentOcurrence = jasmine.createSpyObj('DatetimeComponent', ['ngOnInit']);
    component.instructionTimeDateTime = childComponentInstruction;
    component.ocurrenceTimeDateTime = childComponentConfirmation;
    component.confirmationTimeDateTime = childComponentOcurrence;
    spyOn(actionService, 'updateFields').and.returnValue(Promise.resolve(true));
    component.compareActionTimeChanges = () => { return true }
    $.fn.modal = () => { }
    component.selectedActions = [actionsMock.slice()[1]];
    component.saveTimeAction();
    expect(actionService.updateFields).toHaveBeenCalled();
  });

  it('test save time action with message action in master event', () => {
    component.action = actionsMock[0];
    component.clonedAction = actionsMock[1];
    const childComponentInstruction = jasmine.createSpyObj('DatetimeComponent', ['ngOnInit']);
    const childComponentConfirmation = jasmine.createSpyObj('DatetimeComponent', ['ngOnInit']);
    const childComponentOcurrence = jasmine.createSpyObj('DatetimeComponent', ['ngOnInit']);
    component.instructionTimeDateTime = childComponentInstruction;
    component.ocurrenceTimeDateTime = childComponentConfirmation;
    component.confirmationTimeDateTime = childComponentOcurrence;
    spyOn(actionService, 'updateFields').and.returnValue(Promise.resolve({messageActionInMasterEvent : "prueba"}));
    component.compareActionTimeChanges = () => { return true }
    $.fn.modal = () => { }
    component.selectedActions = [actionsMock.slice()[1]];
    component.saveTimeAction();
    expect(actionService.updateFields).toHaveBeenCalled();
  });

  it('should not save time action', () => {
    component.action = actionsMock[0];
    component.clonedAction = actionsMock[1];
    const childComponentInstruction = jasmine.createSpyObj('DatetimeComponent', ['ngOnInit']);
    const childComponentConfirmation = jasmine.createSpyObj('DatetimeComponent', ['ngOnInit']);
    const childComponentOcurrence = jasmine.createSpyObj('DatetimeComponent', ['ngOnInit']);
    component.instructionTimeDateTime = childComponentInstruction;
    component.ocurrenceTimeDateTime = childComponentConfirmation;
    component.confirmationTimeDateTime = childComponentOcurrence;
    component.instructionTime = new Date();
    component.ocurrenceTime = new Date();
    component.confirmationTime = new Date();
    spyOn(actionService, 'updateFields').and.returnValue(Promise.reject({ status: 500 }));
    component.selectedActions = [actionsMock.slice()[1]];
    component.saveTimeAction();
    expect(actionService.updateFields).toHaveBeenCalled();
  });

  it('should test restartOnInitDateTimeComponents method', () => {
    component.instructionTimeDateTime = jasmine.createSpyObj('DatetimeComponent', ['change', 'ngOnInit']);
    component.ocurrenceTimeDateTime = jasmine.createSpyObj('DatetimeComponent', ['change', 'ngOnInit']);
    component.confirmationTimeDateTime = jasmine.createSpyObj('DatetimeComponent', ['change', 'ngOnInit']);
    component.instructionTimeDateTime.ngOnInit = () => { };
    component.ocurrenceTimeDateTime.ngOnInit = () => { };
    component.confirmationTimeDateTime.ngOnInit = () => { };
    component.action = actionsMock.slice()[0];
    component.action.disabledInstructionTime = false;
    component.restartOnInitDateTimeComponents();
    expect(component).toBeTruthy();
  });

  it('should test errorAlert method', () => {
    spyOn(sioAlertService, 'alert');
    component.errorAlert("mensaje de prueba");
    expect(sioAlertService.alert).toHaveBeenCalled();
  });

  it('should test errorTime method when time is Confirmacion', () => {
    component.validated = [{ USUARIO_CND: false }];
    component.startDateToValidate = moment().add(2, 'day');
    let date = moment().add(1, 'day');
    component.errorTime(date, 'confirmación');
    expect(component.messageErrorSystemDateConfirmacion).toContain('Se debe mantener el día del registro original');
  });

  it('should test errorTime method when time is Ocurrencia', () => {
    component.validated = [{ USUARIO_CND: false }];
    component.startDateToValidate = moment().add(2, 'day');
    let date = moment().add(1, 'day');
    component.errorTime(date, 'instrucción');
    expect(component.messageErrorSystemDateInstruccion).toContain('Se debe mantener el día del registro original');
  });

  it('should test errorTime method when time is Instruccion', () => {
    component.validated = [{ USUARIO_CND: false }];
    component.startDateToValidate = moment().add(2, 'day');
    let date = moment().add(1, 'day');
    component.errorTime(date, 'ocurrencia');
    expect(component.messageErrorSystemDateOccurrencia).toContain('Se debe mantener el día del registro original');
  });

  it('should test closeModal method', () => {
    component.restartOnInitDateTimeComponents = () => { }
    component.closeModal();
    expect(component.showAlert).toBeFalsy();
  });
});
