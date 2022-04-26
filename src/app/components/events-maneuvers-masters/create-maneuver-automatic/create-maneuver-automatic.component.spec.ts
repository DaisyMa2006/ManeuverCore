import { ComponentFixture, TestBed } from '@angular/core/testing';
import { environment } from '@environments/environment';
import { flowAutomaticMock } from '@utils/mocks/flowAutomaticMock';
import * as moment from 'moment';

import { CreateManeuverAutomaticComponent } from './create-maneuver-automatic.component';

describe('CreateManeuverAutomaticComponent', () => {
  let component: CreateManeuverAutomaticComponent;
  let fixture: ComponentFixture<CreateManeuverAutomaticComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateManeuverAutomaticComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateManeuverAutomaticComponent);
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
    component.selectFlow(0);
    expect(component.flows[1].selected).toBeFalsy();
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

  it('should close modal', () => {
    component.modalManeuverAutomatic = jasmine.createSpyObj('modalManeuverAutomatic', ['hide']);
    component.closeModal();
    expect(component.modalManeuverAutomatic.hide).toHaveBeenCalled();
  });
});
