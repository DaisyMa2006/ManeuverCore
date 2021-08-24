import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { actionsOperativeAndNotOperative } from '@mocks/actionsMock';

import { ModalActionsOperativesComponent } from './modal-actions-operatives.component';

declare var require: any;
const $ = require('jquery');

describe('ModalActionsOperativesComponent', () => {
  let component: ModalActionsOperativesComponent;
  let fixture: ComponentFixture<ModalActionsOperativesComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        ModalActionsOperativesComponent 
      ],
      imports: [

      ],
      providers: [

      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalActionsOperativesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show modal', () => {
    $.fn.modal = () => {}
    $.fn.show = () => {}
    $.fn.draggable = () => {}
    spyOn(component, 'setDataActions');
    let dataActionsOperative = {
      dataForOperativeAction: [{actionsToCreate: [{scheduledStartDate: new Date(), actionName: 'Finaliza No Operativo', elementName: 'Bl Bahia 1'}]}], 
      dataForNotOperativeAction: [{actionsToCreate: actionsOperativeAndNotOperative.slice()}]
    };
    component.showModal(dataActionsOperative);
    expect(component.setDataActions).toHaveBeenCalled();
  });

  it('should set data actions', () => {
    let dataActionsOperative = {
      dataForOperativeAction: [{actionsToCreate: [{scheduledStartDate: new Date(), actionName: 'Finaliza No Operativo', elementName: 'Bl Bahia 1'}]}], 
      dataForNotOperativeAction: [{actionsToCreate: actionsOperativeAndNotOperative.slice()}]
    };
    component.setDataActions(dataActionsOperative, 'showModal');
    expect(component.actionsGrid.length).toBeGreaterThan(0);
  });

  it('should set message for the modal when the dataForNotOperativeAction.length = 0', () => {
    let dataActionsOperative = {
      dataForOperativeAction: [{actionsToCreate: [{scheduledStartDate: new Date(), actionName: 'Finaliza No Operativo', elementName: 'Bl Bahia 1'}]}], 
      dataForNotOperativeAction: []
    };
    component.setMessages(dataActionsOperative);
    expect(component.messageInfo).toContain('Está modificando la disponibilidad de un elemento ¿Desea cerrar las no operatividades asociadas?');
  });

  it('should set message for the modal when the dataForOperativeAction.length = 0', () => {
    let dataActionsOperative = {
      dataForOperativeAction: [], 
      dataForNotOperativeAction: [{actionsToCreate: actionsOperativeAndNotOperative.slice()}]
    };
    component.setMessages(dataActionsOperative);
    expect(component.messageInfo).toContain('Está modificando la disponibilidad de un elemento asociado a una zona CNE ¿Desea ingresar las siguientes acciones?');
  });

  it('should test rowSelected method', () => {
    const gridComponentMock = jasmine.createSpyObj('grid', ['getSelectedRecords']);
    component.grid = gridComponentMock;
    component.grid.getSelectedRecords = () => {return [{id:'1'}]}
    component.rowSelected();
    expect(component.selectActions.length).toBeGreaterThan(0);
  });

  it('should test rowSelected method', () => {
    const gridComponentMock = jasmine.createSpyObj('grid', ['getSelectedRecords']);
    component.grid = gridComponentMock;
    component.grid.getSelectedRecords = () => {return []}
    component.rowDeselected();
    expect(component.selectActions.length).toEqual(0);
  });

  it('should test createActionsOperatives method when event = save', () => {
    component.actionsOperatives = {
      dataForOperativeAction: [{actionsToCreate: [{id: '1', scheduledStartDate: new Date(), actionName: 'Finaliza No Operativo', elementName: 'Bl Bahia 1'}]}], 
      dataForNotOperativeAction: [{actionsToCreate:[{id: '2', scheduledStartDate: new Date(), actionName: 'No Operativo', elementName: 'Bl Bahia 2'}]}]
    };
    component.selectActions = [{id: '1'}, {id: '2'}]
    spyOn(component.newActionsOperatives, 'emit');
    component.createActionsOperatives('save');
    expect(component.newActionsOperatives.emit).toHaveBeenCalled();
  });

  it('should test createActionsOperatives method when event = undefined', () => {
    spyOn(component.newActionsOperatives, 'emit');
    component.createActionsOperatives(undefined);
    expect(component.newActionsOperatives.emit).toHaveBeenCalled();
  });
});
