import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { IndexComponent } from './index.component';
import { actionsMock } from '@mocks/actionsMock';
import { DatePipe } from '@angular/common';

describe('IndexActionVoltageComponent', () => {
  let component: IndexComponent;
  let fixture: ComponentFixture<IndexComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        IndexComponent
      ],
      imports: [

      ],
      providers: [
        DatePipe
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(IndexComponent);
    component = fixture.componentInstance;
    component.action = actionsMock[0];
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit data when change Element', () => {
    let dataToEmit = {"id": "Aso001", "value": "AGUABLANCA ALFEREZ"};
    spyOn(component.changeElement ,'emit');
    component.valueChangeElement(dataToEmit);
    expect(component.changeElement.emit).toHaveBeenCalledWith(dataToEmit);
  });

  it('Should emit data of transition', () => {
    let dataToEmit = {"id": "102541", "value": "Abrir"};
    spyOn(component.changeTransition ,'emit');
    component.valueChangeTransition(dataToEmit);
    expect(component.changeTransition.emit).toHaveBeenCalledWith(dataToEmit);
  });

  it('Should emit data when change instructionTime', () => {
    let dataToEmit = actionsMock[0];
    dataToEmit.instructionTime = "11/12/2020 11:06";
    spyOn(component.changeInstructionTime ,'emit');
    component.valueChangeInstructionTime(dataToEmit);
    expect(component.changeInstructionTime.emit).toHaveBeenCalledWith(dataToEmit);
  });

  it('Should emit data when change instructionTimeChecked', () => {
    let dataToEmit = actionsMock[0];
    dataToEmit.instructionTimeChecked = true;
    spyOn(component.changeInstructionTimeChecked ,'emit');
    component.valueChangeInstructionTimeChecked(dataToEmit);
    expect(component.changeInstructionTimeChecked.emit).toHaveBeenCalledWith(dataToEmit);
  });

  it('Should emit data when change ocurrenceTime', () => {
    let dataToEmit = actionsMock[0];
    dataToEmit.occurrenceTime = "11/12/2020 11:06";
    spyOn(component.changeOccurrenceTime ,'emit');
    component.valueChangeOccurrenceTime(dataToEmit);
    expect(component.changeOccurrenceTime.emit).toHaveBeenCalledWith(dataToEmit);
  });

  it('Should emit data when change confirmationTime', () => {
    let dataToEmit = actionsMock[0];
    dataToEmit.confirmationTime = "11/12/2020 11:06";
    spyOn(component.changeConfirmationTime ,'emit');
    component.valueChangeConfirmationTime(dataToEmit);
    expect(component.changeConfirmationTime.emit).toHaveBeenCalledWith(dataToEmit);
  });

  it('Should emit data when edit action', () => {
    let data = 2
    spyOn(component.onEditAction ,'emit');
    component.editAction(data);
    expect(component.onEditAction.emit).toHaveBeenCalledWith(data);
  });

  it('Should emit data when delete action', () => {
    let data = 2
    spyOn(component.onDeleteAction ,'emit');
    component.deleteAction(data);
    expect(component.onDeleteAction.emit).toHaveBeenCalledWith(data);
  });

  it('Should emit data when clone action', () => {
    let data = 2
    spyOn(component.cloneAction ,'emit');
    component.valueCloneAction(data);
    expect(component.cloneAction.emit).toHaveBeenCalledWith(data);
  });

  it('Should emit data when checked times in action', () => {
    let data = 2
    spyOn(component.checkedTimesAction ,'emit');
    component.onCheckedTimes(data);
    expect(component.checkedTimesAction.emit).toHaveBeenCalledWith(data);
  });
});
