import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ModalEditTimesComponent } from './modal-edit-times.component';
import { actionsMock } from '@mocks/actionsMock';
require('jquery-ui-dist/jquery-ui');
const $ = require('jquery');

describe('ModalEditTimesComponent', () => {
  let component: ModalEditTimesComponent;
  let fixture: ComponentFixture<ModalEditTimesComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ModalEditTimesComponent ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalEditTimesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show modal times', () => {
    const action = actionsMock[0];
    $.fn.modal = () => {}
    component.showModal(action);
    expect(component.action).toEqual(action);
  });

  it('test change value in instruction time', () => {
    component.valueChangeInstructionTime(new Date());
    expect(component).toBeTruthy();
  });

  it('test change value in confirmation time', () => {
    component.valueChangeConfirmationTime(new Date());
    expect(component).toBeTruthy();
  });
  
  it('test change value in ocurrence time', () => {
    component.action = actionsMock[0];
    component.valueChangeOcurrenceTime(new Date());
    expect(component).toBeTruthy();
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
    component.saveTimeAction();
    expect(component).toBeTruthy();
  });

  it('test reset values', () => {
    const childComponentInstruction = jasmine.createSpyObj('DatetimeComponent', ['ngOnInit']);
    const childComponentConfirmation = jasmine.createSpyObj('DatetimeComponent', ['ngOnInit']);
    const childComponentOcurrence = jasmine.createSpyObj('DatetimeComponent', ['ngOnInit']);
    component.instructionTimeDateTime = childComponentInstruction;
    component.ocurrenceTimeDateTime = childComponentConfirmation;
    component.confirmationTimeDateTime = childComponentOcurrence;
    component.showAlert = true;
    component.clearForm();
    expect(component.showAlert).toBe(false);
  });
});
