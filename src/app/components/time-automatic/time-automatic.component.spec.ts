import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { TimeAutomaticComponent } from './time-automatic.component';
import { DatePipe } from '@angular/common';
import { actionsMock } from '@mocks/actionsMock';
import { environment } from 'src/environments/environment';

declare var require: any;
const $ = require('jquery');

describe('TimeAutomaticComponent', () => {
  let component: TimeAutomaticComponent;
  let fixture: ComponentFixture<TimeAutomaticComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ TimeAutomaticComponent ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ],
      providers:[ DatePipe]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TimeAutomaticComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show associationTimes modal', () => {
    $.fn.show = () => {};
    $.fn.modal = () => {};
    component.getAssociationTimesActions = () => {};
    component.showAssociationTimes(1);
    expect(component.indexActions).toEqual(1);
  });

  // it('should get associationTimesActions', () => {
  //   let data = actionsMock.slice();
  //   data = data.map(actionMap => {
  //     actionMap.transitions = [
  //       {
  //         "id": "df866346-4a16-4aa9-86f9-2f83c8599ca7",
  //         "type": null,
  //         "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
  //         "value": "Cerrar",
  //         "description": "Cerrar",
  //         "order": 16,
  //         "disabled": false
  //       },
  //       {
  //         "id": "f1871341-78e5-40e0-b3ae-ac80c2c32916",
  //         "type": null,
  //         "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
  //         "value": "Abrir",
  //         "description": "Abrir",
  //         "order": 1,
  //         "disabled": false
  //       }
  //     ];
  //     return actionMap;
  //   });
  //   component.indexActions = 1;
  //   data[1].parentTimeActionId = '44202014-6ff8-9526-519c-28fa5a56b756';
  //   data[1].parentTypeTimeAssociatedId = environment.instructionTime;
  //   data[1].typeTimeAssociatedId = environment.instructionTime;
  //   component.elements = [{id: 'Bah0326'}];
  //   spyOn(component, 'getActionsAssociated');
  //   component.getAssociationTimesActions(data);
  //   expect(component.getActionsAssociated).toHaveBeenCalled();
  // });

  it('should get associationTimesActions 1', () => {
    let data = actionsMock.slice();
    data.push(JSON.parse(JSON.stringify(data[0])));
    data = data.map(actionMap => {
      actionMap.transitions = [
        {
          "id": "df866346-4a16-4aa9-86f9-2f83c8599ca7",
          "type": null,
          "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
          "value": "Cerrar",
          "description": "Cerrar",
          "order": 16,
          "disabled": false
        },
        {
          "id": "f1871341-78e5-40e0-b3ae-ac80c2c32916",
          "type": null,
          "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
          "value": "Abrir",
          "description": "Abrir",
          "order": 1,
          "disabled": false
        }
      ];
      return actionMap;
    });
    component.indexActions = 2;
    data[1].parentTimeActionId = '44202014-6ff8-9526-519c-28fa5a56b756';
    data[1].parentTypeTimeAssociatedId = environment.instructionTime;
    data[1].typeTimeAssociatedId = environment.instructionTime;
    data[2].index = 2;
    component.elements = [{id: 'Bah0326'}];
    spyOn(component, 'getActionsAssociated');
    component.getAssociationTimesActions(data);
    expect(component.getActionsAssociated).toHaveBeenCalled();
  });

  it('should get associationTimesActions 2', () => {
    let data = actionsMock.slice();
    data.push(JSON.parse(JSON.stringify(data[0])));
    data = data.map(actionMap => {
      actionMap.transitions = [
        {
          "id": "df866346-4a16-4aa9-86f9-2f83c8599ca7",
          "type": null,
          "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
          "value": "Cerrar",
          "description": "Cerrar",
          "order": 16,
          "disabled": false
        },
        {
          "id": "f1871341-78e5-40e0-b3ae-ac80c2c32916",
          "type": null,
          "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
          "value": "Abrir",
          "description": "Abrir",
          "order": 1,
          "disabled": false
        }
      ];
      return actionMap;
    });
    component.indexActions = 2;
    data[2].index = 2;
    component.action = data[2];
    component.elements = [{id: 'Bah0326'}];
    spyOn(component, 'getActionsAssociated');
    component.getAssociationTimesActions(data);
    expect(component.getActionsAssociated).toHaveBeenCalled();
  });

  it('should get actionsAssociated', () => {
    let data = actionsMock.slice()[0];
    component.getActionsAssociated(data);
    expect(component.actionIndexSelected).toEqual(data);
  });

  it('should get ParentTypeTimeAssociated', () => {
    let timeActions = 2;
    component.getParentTypeTimeAssociated(timeActions);
    expect(component.ParentTypeTimeAssociated).toEqual(timeActions);
  });

  it('should save timeActions', () => {
    component.arrayActionsReverse = [actionsMock.slice()[0]];
    component.TypeTimeAssociated = 1;
    component.ParentTypeTimeAssociated  = 1;
    let action = actionsMock.slice()[0];
    component.indexActions = 0;
    component.actionIndexSelected = null;
    spyOn(component.sendActionsTodraggableCreate, 'emit');
    spyOn(component.sendActionsTodraggableEdit, 'emit');
    component.saveTimesActions(action);
    expect(component.sendActionsTodraggableCreate.emit).toHaveBeenCalledWith(component.actionsModel);
    expect(component.sendActionsTodraggableEdit.emit).toHaveBeenCalledWith(component.actionsModel);
  });

  it('should not save timeActions when the arrayActionsReverse have not actions', () => {
    component.arrayActionsReverse = [];
    component.saveTimesActions({});
    expect(component.dataMessageButtons.visibility).toBeTruthy();
  });

  it('should delete timeActions', () => {
    component.arrayActionsReverse = [actionsMock.slice()[0]];
    component.indexActions = 1;
    component.data = actionsMock.slice();
    component.data[1].parentTimeActionId = '44202014-6ff8-9526-519c-28fa5a56b756';
    spyOn(component.sendActionsTodraggableCreate, 'emit');
    spyOn(component.sendActionsTodraggableEdit, 'emit');
    component.deleteTimesActions();
    expect(component.sendActionsTodraggableCreate.emit).toHaveBeenCalledWith(component.actionsModel);
    expect(component.sendActionsTodraggableEdit.emit).toHaveBeenCalledWith(component.actionsModel);
  });

  it('should not delete timeActions when the arrayActionsReverse have not actions', () => {
    component.arrayActionsReverse = [];
    component.deleteTimesActions();
    expect(component.dataMessageButtons.visibility).toBeTruthy();
  });

  it('should hide modal', () => {
    component.hideModal();
    expect(component.TypeTimeAssociated && component.ParentTypeTimeAssociated && component.tabIndex).toEqual(2);
  });
});
