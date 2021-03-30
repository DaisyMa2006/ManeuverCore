import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { PanelVoltageComponent } from './panel.component';
import { actionsMock } from '@mocks/actionsMock';

describe('PanelComponent', () => {
  let component: PanelVoltageComponent;
  let fixture: ComponentFixture<PanelVoltageComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PanelVoltageComponent ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PanelVoltageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('Should emit data of element', () => {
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

  it('Should emit data of action when change the action', () => {
    component.actions = actionsMock;
    let dataToEmit = actionsMock[0];
    spyOn(component.changeTimeAction ,'emit');
    component.onCheckedTimesAction(dataToEmit);
    expect(component.changeTimeAction.emit).toHaveBeenCalledWith(dataToEmit);
  });

  it('Should emit data when delete action', () => {
    let dataToEmit = actionsMock[0];
    spyOn(component.onDeleteAction ,'emit');
    component.deleteAction(dataToEmit);
    expect(component.onDeleteAction.emit).toHaveBeenCalledWith(dataToEmit);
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

  it('Should emit data when clone action', () => {
    let dataToEmit = actionsMock[0];
    spyOn(component.cloneAction ,'emit');
    component.valueCloneAction(dataToEmit);
    expect(component.cloneAction.emit).toHaveBeenCalledWith(dataToEmit);
  });

  it('Should order the actions from highest to lowest date ', () => {
    component.actions = actionsMock;
    component.actions[1].instructionTime = "11/12/2020 11:06";
    spyOn(component.changeActions ,'emit');
    component.orderActionsByDateAndIndex()
    expect(component.changeActions.emit).toHaveBeenCalledWith(component.actions);
  });

  it("Should order data from highest to lowest date", () => {
    let actions = actionsMock.slice();
    actions[0].instructionTime = "11/12/2020 11:06";
    actions[1].instructionTime = "12/12/2020 12:06";
    component.sortingByHighestDate(actions);
    expect(component.utils.convertDateToNumberWithHour(actions[0].instructionTime)).toBeGreaterThan(component.utils.convertDateToNumberWithHour(actions[1].instructionTime));
    // expect(actions[0].instructionTime).toContain("12/12/2020 12:06");
  });

});
