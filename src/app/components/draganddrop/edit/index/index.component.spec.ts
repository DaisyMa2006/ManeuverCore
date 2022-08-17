import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { DraggableEditComponent } from './index.component';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpModule } from '@angular/http';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA, SimpleChange } from '@angular/core';
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
import { ElementControllerServiceMock } from '@mocks/servicesMock/elementControllerServiceMock';
import { DbService } from 'src/app/db/indexeddb.service';
import { DbServiceMock } from '@mocks/servicesMock/DbServiceMock';
import { MatrixControllerServiceMock } from '@mocks/servicesMock/matrixControllerServiceMock';
import { LocalStorageService } from 'src/app/api/services/local-storage.service';
import { MatrixControllerService } from 'src/app/db/controller/matrix.controller.service';
import { LocalStorageServiceMock } from '@mocks/servicesMock/localStorageServiceMock';
import { ElementActionTypeControllerService } from 'src/app/db/controller/elementactiontype.controller.service';
import { ElementActionTypeControllerServiceMock } from '@mocks/servicesMock/elementActionTypeControllerServiceMock';
import { FlowServiceEvent } from 'src/app/events/flow.service.Event';
import { DragManeuverServiceEvent } from 'src/app/events/drag-maneuver.service.Event';
import { ActionsServiceEvent } from 'src/app/events/actions.service.Event';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { actionsMock, actionsMockIndex, lastActionsStatusMock } from '@mocks/actionsMock';
import { actionExecutedMock, OperativeActionsMock, OperativeActionExecutedMock } from '@mocks/actionsLockedMock';
import { actionsLockedMock } from '@mocks/actionsLockedMock';
import { SignalRService } from 'src/app/events/signalr.service';
import { elementsIndexDbMock, elementsMockClass } from '@mocks/elementsMock';
import { TypeValuesServiceMock } from '@mocks/servicesMock/typeValuesServiceMock';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { DatePipe } from '@angular/common';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { ManeuversServiceMock } from '@mocks/servicesMock/maneuversServiceMock';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FlowService } from 'src/app/api/services/sio/flow.service';
import { FlowServiceMock } from '@mocks/servicesMock/flowServiceMock';
import {DragDropModule} from '@angular/cdk/drag-drop';
import { TypicalFlowService } from 'src/app/api/services/sio/typical-flow.service';
import { TypicalFlowServiceMock } from '@mocks/servicesMock/typicalFlowServiceMock';
import { ActionsModel } from 'src/app/model/Actions.model';
import { actionsHistoricals } from '@mocks/actionsHistoricalMock';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { ActionService } from 'src/app/api/services/sio/action.service';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import { ElementActionTypeService } from 'src/app/api/services/sio/element-action-type';
import { FlowModel } from 'src/app/model/Flow.model';
import { of } from 'rxjs';
import { errorTooltipModel } from 'src/app/model/error-tooltip.model';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { environment } from 'src/environments/environment';
import { CneZoneService } from 'src/app/api/services/sio/cne-zone.service';
import { IndexedDbServiceEvent } from 'src/app/events/indexedDb.service.Event';
import { FlowsMocks } from '@mocks/flowMock';
import { objectPermissionsMock } from '@utils/mocks/authMock';
import { TypeValuesControllerService } from 'src/app/db/controller/typevalues.controller.service';

require('jquery-ui-dist/jquery-ui');
const $ = require('jquery');

describe('DraggableEditComponent', () => {
  let component: DraggableEditComponent;
  let fixture: ComponentFixture<DraggableEditComponent>;
  let actionsServiceEventMock = new ActionsServiceEvent();
  let actionServiceEvent = new ActionsServiceEvent();
  let elementsMock = new elementsMockClass();
  let actionService: ActionService;
  let matrixControllerService: MatrixControllerService
  let sioAlertService: SioAlertService;
  let typeValuesService: TypeValuesService;
  let loading: LoadingScreenService;
  let elementActionTypeService: ElementActionTypeService;
  let maneuverService: ManeuversService;
  let localStorageService: LocalStorageService;
  let cneZoneService: CneZoneService;
  let flowsMocks = new FlowsMocks();
  let objectPermissions = new objectPermissionsMock();
  let typeValuesControllerService: TypeValuesControllerService;
  
  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        DraggableEditComponent,
        AssetUrlPipe 
      ],
      imports: [
        RouterTestingModule,
        HttpModule,
        HttpClientTestingModule,
        DragDropModule
      ],
      providers:[
        {provide: ElementControllerService, useClass: ElementControllerServiceMock},
        {provide: DbService, useClass:DbServiceMock},
        {provide: MatrixControllerService,useClass:MatrixControllerServiceMock},
        { provide: LocalStorageService, useClass: LocalStorageServiceMock },
        { provide: ElementActionTypeControllerService, useClass: ElementActionTypeControllerServiceMock },
        {provide: TypeValuesService,useClass:TypeValuesServiceMock},
        { provide: ManeuversService, useClass: ManeuversServiceMock }, 
        { provide: TypicalFlowService, useClass: TypicalFlowServiceMock },
        {provide: FlowService, useClass: FlowServiceMock},   
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
        FlowServiceEvent,
        TypeValuesService,
        MatrixControllerService,
        DragManeuverServiceEvent,
        ManeuversService,
        ElementActionTypeService,
        SioAlertService,
        ActionService,
        ActionsServiceEvent,
        AuthenticationService,
        SignalRService,
        LoadingScreenService,
        DatePipe,
        IndexedDbServiceEvent,
        TypeValuesControllerService
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    const service: AuthenticationService = TestBed.get(AuthenticationService);
    service.user = () => {      
      return { id: 1, name: "Pepito", roles: []};
    };
    const serviceSignal: SignalRService = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback('foo');
    }
    actionService = TestBed.get(ActionService);
    matrixControllerService = TestBed.get(MatrixControllerService);
    maneuverService = TestBed.get(ManeuversService);
    fixture = TestBed.createComponent(DraggableEditComponent);
    loading = TestBed.get(LoadingScreenService);
    elementActionTypeService = TestBed.get(ElementActionTypeService);
    typeValuesService = TestBed.get(TypeValuesService);
    typeValuesControllerService = TestBed.get(TypeValuesControllerService);
    sioAlertService = TestBed.get(SioAlertService);
    actionServiceEvent = TestBed.get(ActionsServiceEvent);
    cneZoneService = TestBed.get(CneZoneService);
    component = fixture.componentInstance;
    component.actions = actionsMock;
  });
  
  it('should create', () => {
    component.editModeListenerAction = function(){
      actionsServiceEventMock.changeTime(true);
    }
    component.ngOnInit()
    component.ngAfterViewInit()
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should verificate current elements', () => {
    component.allElements = elementsMock.loadElementsIndexDbMock();
    component.actions = []
    let dataInitElement = component.elementsPartners = elementsMock.loadElements();
    let contentComponent = JSON.parse(`[]`);
    component.$content = contentComponent;
    component.currentElements();
    expect(component.elements.length).toEqual(3);
  });

  it('should add elements new for persist in DB', () => {
    let elementsNew: Array<any> = elementsMock.loadElements();
    component.changeAditionalElements(elementsNew);
    expect(component.elementsForPersistInDB.length).toEqual(elementsNew.length);
  });

  it('should not add elements that is in the array', () => {
    let elementsNew: Array<any> = elementsMock.loadElements();
    component.elementsForPersistInDB = elementsNew;
    component.changeAditionalElements(elementsNew);
    expect(component.elementsForPersistInDB.length).toEqual(elementsNew.length);
  });
  
  it('should not add elements that is in the array', () => {
    let elementsNew: Array<any> = elementsMock.loadElements();
    component.elementsForPersistInDB = elementsNew;
    component.changeAditionalElements(elementsNew);
    expect(component.elementsForPersistInDB.length).toEqual(elementsNew.length);
  });

  beforeEach(() => {
    const service: AuthenticationService = TestBed.get(AuthenticationService);
    service.user = () => {      
      return { id: 1, name: "Pepito", roles: []};
    };
    const serviceSignal: SignalRService = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback('foo');
    }
    fixture = TestBed.createComponent(DraggableEditComponent);
    component = fixture.componentInstance;
    component.actions = actionsLockedMock

  })
  
  it('should remove locked and lockedByActionId "cambio estado"', () => {
    component.actions = JSON.parse(JSON.stringify(OperativeActionsMock))
    component.editModeListenerAction = function(){
      actionsServiceEventMock.changeTime(true);
    }
    component.unlockedAction(actionExecutedMock);
    let val = component.actions.findIndex(item => item.locked == true);
    expect(val).toEqual(-1);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DraggableEditComponent);
    component = fixture.componentInstance;
  })

  it('should ignore locked and lockedByActionId "cambio estado"', () => {
    component.actions = actionsLockedMock
    component.editModeListenerAction = function(){
      actionsServiceEventMock.changeTime(true);
    }
    let action ={
      id:"00d520d1-7bf3-4426-3544-6c9081d2416c",
      actionTypeId:"2fa2bee7-1338-48c4-a170-3ce876abc9c7",
      actionType:{
        "id":"2fa2bee7-1338-48c4-a170-3ce876abc9c7",
        "type":null,
        "typeId":"9303ce99-f32b-47e7-99b8-d233e17e21fb",
        "value":"Cambio de disponibilidad",
        "description":"Cambio de disponibilidad",
        "order":5,
        "disabled":false
     }}
    component.unlockedAction(action);
    let val = component.actions.findIndex(item => item.locked == true);
    expect(val).not.toEqual(-1);
  });

  beforeEach(() => {
    const service: AuthenticationService = TestBed.get(AuthenticationService);
    service.user = () => {      
      return { id: 1, name: "Pepito", roles: []};
    };
    const serviceSignal: SignalRService = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback('foo');
    }
    fixture = TestBed.createComponent(DraggableEditComponent);
    component = fixture.componentInstance;
   

  })
  
  it('should remove locked and lockedByActionId "cambio operativo"', () => {
    component.actions = JSON.parse(JSON.stringify(OperativeActionsMock))
    component.editModeListenerAction = function(){
      actionsServiceEventMock.changeTime(true);
    }
    component.unlockedAction(OperativeActionExecutedMock);
    let val = component.actions.findIndex(item => item.locked == true);
    expect(val).toEqual(-1);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DraggableEditComponent);
    component = fixture.componentInstance;
  })

  it('should ignore locked and lockedByActionId "cambio operativo"', () => {
    component.actions = JSON.parse(JSON.stringify(OperativeActionsMock))
    let action ={
      id:"00d520d1-7bf3-4426-3544-6c9081d2416c",
      actionTypeId:"2fa2bee7-1338-48c4-a170-3ce876abc9c7",
      actionType:{
        "id":"2fa2bee7-1338-48c4-a170-3ce876abc9c7",
        "type":null,
        "typeId":"9303ce99-f32b-47e7-99b8-d233e17e21fb",
        "value":"Cambio de disponibilidad",
        "description":"Cambio de disponibilidad",
        "order":5,
        "disabled":false
     }}
    component.editModeListenerAction = function(){
      actionsServiceEventMock.changeTime(true);
    }

    component.unlockedAction(action);
    let val = component.actions.findIndex(item => item.locked == true);
    expect(val).not.toEqual(-1);
  });

  it('Should test unlockedActions', () => {
    const action = new ActionsModel();
    const result = component.unlockedActions(action);
    expect(result.locked).toBeFalsy();
  })

  it('Should test setTransitionWhenLoadActions', () => {
    component.actions = actionsMock.slice();
    component.setTransitionWhenLoadActions();
    expect(component.actions[0].transitions).not.toBeNull();
  })

  it('Should test setTransitionWhenLoadActions with elementId null', () => {
    component.actions = actionsMock.slice();
    component.actions.forEach(item => {
      item.elementId = null;
    })
    component.setTransitionWhenLoadActions();
    expect(component.actions[0].transitions).not.toBeNull();
  })

  it('Should test transition in actions', () => {
    component.actions = actionsMock.slice();
    component.getTransitionsByAction = () => {return [{id:'1'}]}
    component.setTransitionWhenLoadActions();
    expect(component.actions[0].transitions).not.toBeNull();
  })

  it('Should test valueChangeFlowStatus', () => {
    const arg = 'test';
    component.getLastActionsByElements = () => {}
    component.valueChangeFlowStatus(arg);
    expect(component.flowStatus).toEqual(arg);
  })

  it('Should test valueChangeScheduledStartDateFlow', () => {
    const arg = '01/01/2021 05:00';
    component.getLastActionsByElements = () => {}
    component.valueChangeScheduledStartDateFlow(arg);
    expect(component.date).toEqual('01/01/2021 05:00');
  })

  it('Should test valueChangeScheduledStartDateFirstAction',() => {
    const action = new ActionsModel();
    action.scheduledStartDate = '02/02/2021 07:00';
    component.valueChangeScheduledStartDateFirstAction(action);
    expect(component.date).toEqual('02/02/2021 07:00')
  })

  it('Should test validateScheduledStartDateForAllActions one action', () => {
    component.actions = actionsMock.slice();
    component.actions[0].index = 0;
    spyOn(component,'valueChangeScheduledDateBefore')
    component.validateScheduledStartDateForAllActions();
    expect(component).toBeTruthy();
  })

  it('Should test clone',() => {
    const event = 1;
    let actionsMockToMap = actionsMock.slice();
    component.actions = actionsMockToMap.map((actionMap, i) => {
      actionMap.index = i;
      return actionMap;
    });
    component.clone(event);
    expect(component.actions[2].isNew).toBeTruthy();
  })

  it('Should test onChangeAvailability', () => {
    spyOn(component, 'setElementCausingByAction')
    component.onChangeAvailability();
    expect(component.setElementCausingByAction).toHaveBeenCalled()
  })

  it('Should test deleteAssociatedTimeInActions',() => {
    const action = actionsMock[0];
    spyOn(component,'colorButtonAssociatedTime')
    component.deleteAssociatedTimeInActions(action);
    expect(component.colorButtonAssociatedTime).toHaveBeenCalled()
  }) 

  it('Should test getActionDate position 4',() => {
    component.actions = actionsHistoricals.slice();
    const result = component.getActionDate(4);
    expect(result).not.toBeNull();
  })
  
  it('Should test getActionDate with position 0',() => {
    component.actions = actionsMock.slice();
    const result = component.getActionDate(0);
    expect(result).not.toBeNull();
  })

  it('Should test historicalsElementsReceive', () => {
    spyOn(component,'findElements');
    component.historicalsElementsReceive(true);
    expect(component.findElements).toHaveBeenCalled();
  })

  it('Should test subsystemsElementsReceive', () => {
    spyOn(component,'findElements');
    component.subsystemsElementsReceive(true);
    expect(component.findElements).toHaveBeenCalled();
  })

  it('Should test typicalsElementsReceive', () => {
    spyOn(component,'findElements');
    component.typicalsElementsReceive(true);
    expect(component.findElements).toHaveBeenCalled();
  })

  it('Should test getContentIndex', () => {
    let actionsMockToMap = actionsMock.slice();
    component.actions = actionsMockToMap.map((actionMap, i) => {
      actionMap.index = i;
      actionMap.selected = false;
      return actionMap;
    });
    component.getContentIndex(1);
    expect(component.indexAction).toBeDefined();
  })

  it('Shouldnt test getContentIndex when index == -1', () => {
    let actionsMockToMap = actionsMock.slice();
    component.actions = actionsMockToMap.map((actionMap, i) => {
      actionMap.index = i;
      actionMap.selected = false;
      return actionMap;
    });
    component.getContentIndex(-1);
    expect(component.indexAction).toBeUndefined();
  })

  it('Should test receiveActionsHistoricals', () => {
    component.createActionTypicalsOrHistoricals = () => {}
    spyOn(component,'findElements');
    component.receiveActionsHistoricals([]);
    expect(component.findElements).toHaveBeenCalled();
  })

  it('Should test receiveActionsTypicals', () => {
    component.createActionTypicalsOrHistoricals = () => {}
    spyOn(component,'findElements');
    component.receiveActionsTypicals([]);
    expect(component.findElements).toHaveBeenCalled();
  })

  it('Should test receiveDisabledButtonSaveAddCreate', () => {
    component.createActionTypicalsOrHistoricals = () => {}
    spyOn(component.sendDisabledButtonSaveAddCreate,'emit');
    component.receiveDisabledButtonSaveAddCreate([]);
    expect(component.sendDisabledButtonSaveAddCreate.emit).toHaveBeenCalled();
  })

  it('Should test addTipicalsOrHistoricals', () => {
    component.actions = actionsMock.slice();
    component.allElements = elementsIndexDbMock;
    component.getActionDate = () => {}
    $.fn.prop = () => {}
    spyOn($.fn, 'prop');
    spyOn(component,'valueChangeAssociatedTime');
    const childComponent = jasmine.createSpyObj('$associatedTimes', ['showAssociationTimes']);
    component.$associatedTimes = childComponent;
    let historicalActions = actionsMock.slice();
    historicalActions[0].elementId = "Beq0801";
    historicalActions[1].elementId = "Beq0801";
    component.addTipicalsOrHistoricals(historicalActions)
    expect(component.actions.length).toEqual(4);
    childComponent.showAssociationTimes.calls.reset();
    fixture.destroy();
  })   

  it('Should test valueChangeAssociatedTime', () => {
    const childComponent = jasmine.createSpyObj('$associatedTimes', ['showAssociationTimes']);
    component.$associatedTimes = childComponent;
    component.valueChangeAssociatedTime(true);
    expect(component.$associatedTimes.showAssociationTimes).toHaveBeenCalled();
    childComponent.showAssociationTimes.calls.reset();
  })

  it('Should test colorButtonAssociatedTime',() => {
    spyOn(component, 'colorButtonAssociatedTimeAction');
    component.actions = actionsMock;
    component.colorButtonAssociatedTime();
    expect(component.colorButtonAssociatedTimeAction).toHaveBeenCalled();
  })

  it('Should test actionLockedModal',() => {
    const childComponent = jasmine.createSpyObj('$actionLocked', ['showModal']);
    component.$actionLocked = childComponent;
    component.actionLockedModal(true);
    expect(component.$actionLocked.showModal).toHaveBeenCalled();
    childComponent.showModal.calls.reset();
  })

  // it('Should test valueChangeInstructionTime',() => {
  //   let event = {action: {id: '44202014-6ff8-9526-519c-28fa5a56b756'}, instructionTimeChecked: undefined, dateTimeSelected: '2021-01-18T15:05:00'};
  //   component.actions = actionsMock.slice();
  //   component.actions[0].instructionTime = '2021-01-19T15:05:00';
  //   component.actions[1].id = '44202014-6ff8-9526-519c-28fa5a56b756';
  //   component.checkValidationTime = true;
  //   component.searchErrorComponent = () => {};
  //   spyOn(component, 'searchErrorComponent');
  //   component.valueChangeInstructionTime(event);
  //   expect(component.searchErrorComponent).toHaveBeenCalled();
  // });

  it('Should test valueChangeInstructionTime 1',() => {
    component.validated = (objectPermissions.loadPermissions()).slice();
    let event = {action: {id: '44202014-6ff8-9526-519c-28fa5a56b756'}, instructionTimeChecked: true, dateTimeSelected: '2021-01-18T15:05:00'};
    let actions = actionsMock.slice()
    component.setTimesActions = () => {}
    spyOn(component, 'setTimesActions');
    component.actions = actions;
    component.checkValidationTime = true;
    component.valueChangeInstructionTime(event);
    expect(component.setTimesActions).toHaveBeenCalled();
  });

  it('Should test valueChangeInstructionTime 2',() => {
    component.validated = (objectPermissions.loadPermissions()).slice();
    let event = {action: {id: '44202014-6ff8-9526-519c-28fa5a56b756'}, instructionTimeChecked: true, dateTimeSelected: '2021-01-18T15:05:00'};
    spyOn(actionService, 'updateFields').and.returnValue(Promise.resolve());
    component.checkValidationTime = false;
    component.valueChangeInstructionTime(event);
    expect(actionService.updateFields).toHaveBeenCalled();
  });

  // it('Should test valueChangeOccurrenceTime',() => {
  //   let event = {action: {id: '44202014-6ff8-9526-519c-28fa5a56b756'}, instructionTimeChecked: undefined, dateTimeSelected: '2021-01-18T15:05:00'};
  //   component.actions = actionsMock.slice();
  //   component.actions[0].occurrenceTime = '2021-01-19T15:05:00';
  //   component.actions[1].id = '44202014-6ff8-9526-519c-28fa5a56b756';
  //   component.checkValidationTime = true;
  //   component.searchErrorComponent = () => {};
  //   spyOn(component, 'searchErrorComponent');
  //   component.valueChangeOccurrenceTime(event);
  //   expect(component.searchErrorComponent).toHaveBeenCalled();
  // })

  it('Should test valueChangeOccurrenceTime 1',() => {
    component.validated = (objectPermissions.loadPermissions()).slice();
    let event = {action: {id: '44202014-6ff8-9526-519c-28fa5a56b756'}, instructionTimeChecked: true, dateTimeSelected: '2021-01-18T15:05:00'};
    let actions = actionsMock.slice()
    component.setTimesActions = () => {}
    spyOn(component, 'setTimesActions');
    component.actions = actions;
    component.checkValidationTime = true;
    component.valueChangeOccurrenceTime(event);
    expect(component.setTimesActions).toHaveBeenCalled();
  });

  it('Should test valueChangeOccurrenceTime 2',() => {
    component.validated = (objectPermissions.loadPermissions()).slice();
    let event = {
      action: {
        id: '44202014-6ff8-9526-519c-28fa5a56b756',
        instructionTimeChecked: true, 
        dateTimeSelected: '2021-01-18T15:05:00',
        causeOperationalId: '50dc77df-6f0e-444f-a223-fef8f3de3614',
        actionType: {typeId: environment.co}
      }
    };
    component.typePanel = 'event';
    spyOn(actionService, 'updateFields').and.returnValue(Promise.resolve());
    component.checkValidationTime = false;
    component.valueChangeOccurrenceTime(event);
    expect(actionService.updateFields).toHaveBeenCalled();
  });

  // it('Should test valueChangeConfirmationTime',() => {
  //   let event = {action: {id: '44202014-6ff8-9526-519c-28fa5a56b756'}, instructionTimeChecked: undefined, dateTimeSelected: '2021-01-18T15:05:00'};
  //   component.actions = actionsMock.slice();
  //   component.actions[0].confirmationTime = '2021-01-19T15:05:00';
  //   component.actions[1].id = '44202014-6ff8-9526-519c-28fa5a56b756';
  //   component.checkValidationTime = true;
  //   component.searchErrorComponent = () => {};
  //   spyOn(component, 'searchErrorComponent');
  //   component.valueChangeConfirmationTime(event);
  //   expect(component.searchErrorComponent).toHaveBeenCalled();
  // })

  it('Should test valueChangeConfirmationTime 1',() => {
    component.validated = (objectPermissions.loadPermissions()).slice();
    let event = {action: {id: '44202014-6ff8-9526-519c-28fa5a56b756'}, instructionTimeChecked: true, dateTimeSelected: '2021-01-18T15:05:00'};
    let actions = actionsMock.slice()
    component.setTimesActions = () => {}
    spyOn(component, 'setTimesActions');
    component.actions = actions;
    component.checkValidationTime = true;
    component.valueChangeConfirmationTime(event);
    expect(component.setTimesActions).toHaveBeenCalled();
  });

  it('Should test valueChangeConfirmationTime 2',() => {
    component.validated = (objectPermissions.loadPermissions()).slice();
    let event = {action: {id: '44202014-6ff8-9526-519c-28fa5a56b756'}, instructionTimeChecked: true, dateTimeSelected: '2021-01-18T15:05:00'};
    spyOn(actionService, 'updateFields').and.returnValue(Promise.resolve());
    component.checkValidationTime = false;
    component.valueChangeConfirmationTime(event);
    expect(actionService.updateFields).toHaveBeenCalled();
  });

  it('should test setTimesActions method when instructionTimeChecked is true', () => {
    component.actions = actionsMock.slice();
    let action = {instructionTimeChecked: true, dateTimeSelected: '2021-01-19T15:05:00', action: component.actions[0]}
    component.setTimesActions(0, action, 'instructionTime');
    expect(component.actions[0].instructionTimeChecked).toBeTruthy();
  });

  it('should set times in actions when timeSet is instructionTime', () => {
    component.cleanErrorInActions = () => {}
    component.actions = actionsMock.slice();
    component.actions[0].disabledInstructionTime = false;
    component.actions[0].instructionTime = undefined;
    let action = {instructionTimeChecked: false, dateTimeSelected: '2021-01-19T15:05:00', action: component.actions[0]}
    spyOn(component, 'updateFieldsService');
    component.setTimesActions(0, action, 'instructionTime');
    expect(component.updateFieldsService).toHaveBeenCalled();
  });

  it('should set times in actions when timeSet is occurrenceTime', () => {
    component.cleanErrorInActions = () => {}
    component.actions = actionsMock.slice();
    component.actions[0].disabledInstructionTime = false;
    component.actions[0].occurrenceTime = undefined;
    component.actions[0].actionType.typeId = environment.ce;
    let action = {instructionTimeChecked: false, dateTimeSelected: '2021-01-19T15:05:00', action: component.actions[0]}
    spyOn(component, 'updateFieldsService');
    component.setTimesActions(0, action, 'occurrenceTime');
    expect(component.updateFieldsService).toHaveBeenCalled();
  });

  it('should set times in actions when timeSet is confirmationTime', () => {
    component.cleanErrorInActions = () => {}
    component.actions = actionsMock.slice();
    component.actions[0].disabledInstructionTime = false;
    component.actions[0].confirmationTime = undefined;
    component.actions[0].actionType.typeId = environment.co;
    let action = {instructionTimeChecked: false, dateTimeSelected: '2021-01-19T15:05:00', action: component.actions[0]}
    spyOn(component, 'updateFieldsService');
    component.setTimesActions(0, action, 'confirmationTime');
    expect(component.updateFieldsService).toHaveBeenCalled();
  });

  it('Should test actionLockedModal',() => {
    const childComponent = jasmine.createSpyObj('$actionLocked', ['showModal']);
    component.$actionLocked = childComponent;
    component.actionLockedModal(true);
    expect(component.$actionLocked.showModal).toHaveBeenCalled();
    childComponent.showModal.calls.reset();
  })

  it('Should test editAction', () => {
    component.actions = actionsMock.slice();
    const childComponent = jasmine.createSpyObj('$timeActionModal', ['showModal']);
    component.$timeActionModal = childComponent;
    component.editAction(1);
    expect(component.$timeActionModal.showModal).toHaveBeenCalled();
    childComponent.showModal.calls.reset();
  })

  it('Should test valueChangeTimeAction', () => {
    component.actions = actionsMock.slice();
    let action = actionsHistoricals[0];
    action.index = 2;
    component.actionCNDchange = () => {}
    action.statusType.id = '749f0c3b-b419-4e0f-9838-e566c28c960c';
    component.valueChangeTimeAction(action);
    expect(component.indexActionForChangeCnd).toEqual(2)
  })

  it('Should test updateFieldsService catch', () => {
    component.validated = (objectPermissions.loadPermissions()).slice();
    const action = actionsMock[0];
    spyOn(loading,'startLoading')
    component.actionCNDchange = () => {};
    spyOn(actionService,'updateFields').and.returnValue(Promise.reject({status:400}));
    component.updateFieldsService(action, true);
    expect(actionService.updateFields).toHaveBeenCalled();
  })

  it('should test service in updateFieldsService method', () => {
    component.validated = (objectPermissions.loadPermissions()).slice();
    spyOn(actionService, 'updateFields').and.returnValue(Promise.resolve());
    component.updateFieldsService({}, true);
    expect(actionService.updateFields).toHaveBeenCalled();
  });

  it('Should test actionCNDchange', () => {
    spyOn(component,'searchErrorComponent');
    component['actionCND'] = actionsMock[0]
    component.actionCNDchange();
    expect(component.searchErrorComponent).toHaveBeenCalled();
  })

  it('Should test disabledSortable', () => {
    component['templateStatusTypeId'] = '8ffeeb36-49d5-4345-8240-bfa85c70fc78';
    component.actions = actionsMock;
    component.isEditing = true;
    component.flow = JSON.parse(JSON.stringify(flowsMocks.loadFlowMock()));
    component.hasPermission = () => {return false}
    component.disableSortable();
    expect(component.blockComponent).toBeTruthy()
  })

  it('Should test disabledSortable actions null', () => {
    component['templateStatusTypeId'] = '8ffeeb36-49d5-4345-8240-bfa85c70fc78';
    component.actions = [];
    component.isEditing = true;
    component.flow = JSON.parse(JSON.stringify(flowsMocks.loadFlowMock()));
    component.hasPermission = () => {return false}
    component.disableSortable();
    expect(component.blockComponent).toBeTruthy()
  })

  it('Should test disabledSortable disabledDragActions true', () => {
    component['templateStatusTypeId'] = '8ffeeb36-49d5-4345-8240-bfa85c70fc78';
    component.actions = actionsMock;
    component.isEditing = false;
    component.flow = JSON.parse(JSON.stringify(flowsMocks.loadFlowMock()));
    component.hasPermission = () => {return true}
    component.disableSortable();
    expect(component.disabledDragActions).toBeTruthy()
  })

  it('Should test disabledSortable actions null', () => {
    component['templateStatusTypeId'] = '8ffeeb36-49d5-4345-8240-bfa85c70fc78';
    component.actions = [];
    component.isEditing = true;
    component.flow = JSON.parse(JSON.stringify(flowsMocks.loadFlowMock()));
    component.hasPermission = () => {return true}
    component.disableSortable();
    expect(component.blockComponent).toBeTruthy()
  })

  it('Should test disabledSortable disabledDragActions true', () => {
    component['templateStatusTypeId'] = null;
    component.actions = actionsMock;
    component.isEditing = true;
    component.flow = JSON.parse(JSON.stringify(flowsMocks.loadFlowMock()));
    component.hasPermission = () => {return true}
    component.disableSortable();
    expect(component.blockComponent).toBeFalsy()
  })

  it('Should test disabledSortable disabledDragActions true actions null', () => {
    component['templateStatusTypeId'] = null;
    component.actions = [];
    component.isEditing = true;
    component.flow = JSON.parse(JSON.stringify(flowsMocks.loadFlowMock()));
    component.hasPermission = () => {return true}
    component.disableSortable();
    expect(component.blockComponent).toBeFalsy()
  })

  it('Should test hideElements', () => {
    component['elementsCollapsed'] = false;
    $.fn.css = () => {}
    spyOn($.fn, 'css');
    component.hideElements();
    expect($.fn.css).toHaveBeenCalled();
  })

  it('Should test hideElements', () => {
    component['elementsCollapsed'] = true;
    $.fn.css = () => {}
    spyOn($.fn, 'css');
    component.hideElements();
    expect($.fn.css).toHaveBeenCalled();
  })

  it('Should test restoredAction', () => {
    component.actions = actionsMock.slice();
    spyOn(component['createUtils'],'removeAllErrorsTransitions').and.returnValue(component.actions)
    spyOn(component['createUtils'],'changeOrderIndexAction').and.returnValue(component.actions)
    spyOn(component['additionalFiledsUtils'],'equipoCausante').and.returnValue(component.actions)
    component.typePanel == "typicalsFlows";
    spyOn(component,'validateTransitions');
    spyOn(component,'valueChangeScheduledDateBefore');
    component.removeErrors = () => {}
    component.searchErrorComponent = () => {}
    component.typePanel = 'typicalFlows';
    const event = {id:'44202014-6ff8-9526-519c-28fa5a56b756'}
    component.disabledEnabledButtonSave = () => {};
    component.restoredAction(0);
    expect(component.valueChangeScheduledDateBefore).toHaveBeenCalled();
  })

  it('Should test restoredAction changedUpperActions true', () => {
    component.actions = actionsMock.slice();
    spyOn(component['createUtils'],'removeAllErrorsTransitions').and.returnValue(component.actions)
    spyOn(component['createUtils'],'changeOrderIndexAction').and.returnValue(component.actions)
    spyOn(component['additionalFiledsUtils'],'equipoCausante').and.returnValue(component.actions)
    component.typePanel == "typicalsFlows";
    spyOn(component,'validateTransitions');
    spyOn(component,'valueChangeScheduledDateBefore');
    component.removeErrors = () => {}
    component.typePanel = 'xyz';
    const event = {id:'44202014-6ff8-9526-519c-28fa5a56b756'}
    component.restoredAction(1);
    expect(component.valueChangeScheduledDateBefore).toHaveBeenCalled();
  })

  it('Should test validateTransitions', () => {
    component.actions = actionsMock.slice();
    component.actions[1].id = '44202014-6ff8-9526-519c-28fa5a56b756'
    const event = {id:'44202014-6ff8-9526-519c-28fa5a56b756'}
    component.saveFlagFlow = true;
    spyOn(component['actionsServiceEvent'],'validateTransitionsWhenUpdateFlow');
    component.validateTransitions(event,-1,2);
    expect(component['actionsServiceEvent'].validateTransitionsWhenUpdateFlow).toHaveBeenCalled()
  })

  it('Should test validateTransitions and call showErrorsTransitions', () => {
    component.actions = actionsMock.slice();
    const event = {id:'0'}
    component.saveFlagFlow = true;
    spyOn(component,'showErrorsTransitions')
    component.validateTransitions(event,-1,1);
    expect(component.showErrorsTransitions).toHaveBeenCalled()
  })

  it('Should test validateTransitions and call validateTransitionByOtherActions', () => {
    component.actions = actionsMock.slice();
    const event = {id:'400e9e51-951d-b290-70fe-b14f816b7c04', elementId:'123'}
    component.saveFlagFlow = true;
    spyOn(component,'validateTransitionByOtherActions');
    component.validateTransitions(event,1,2);
    expect(component.validateTransitionByOtherActions).toHaveBeenCalled()
  })

  it('Should test validateTransitions and call validateTransitionByOtherActions', () => {
    component.actions = actionsMock.slice();
    const event = {id:'400e9e51-951d-b290-70fe-b14f816b7c04', elementId:'123'}
    component.saveFlagFlow = true;
    spyOn(component,'validateTransitionByOtherActions');
    component.validateTransitions(event,1,2);
    expect(component.validateTransitionByOtherActions).toHaveBeenCalled()
  })

  it('Should test validateTransitions and call validateTransitionsByFirstActions', () => {
    component.actions = actionsMock.slice();
    const event = {id:'400e9e51-951d-b290-70fe-b14f816b7c04', elementId:'123'}
    component.saveFlagFlow = true;
    spyOn(component,'validateTransitionsByFirstActions');
    spyOn(component['createUtils'],'checkIsFirstElementOfAction').and.returnValue(true);
    component.lastActionsInDb = [{element:'123', actionsDB:[{id:'1'}]}]
    component.validateTransitions(event,1,2);
    expect(component.validateTransitionsByFirstActions).toHaveBeenCalled()
  })

  it('Should test validateTransitions and element null', () => {
    component.actions = actionsMock.slice();
    const event = {id:'400e9e51-951d-b290-70fe-b14f816b7c04', elementId: undefined }
    spyOn(component,'showErrorsTransitions');
    component.validateTransitions(event,1,2);
    expect(component.showErrorsTransitions).not.toHaveBeenCalled()
  })

  it('Should test validateTransitionsByFirstActions', () =>{
    const actions = actionsMockIndex.slice();
    spyOn(component['createUtils'],'checkTransitionFirstAction').and.returnValue(actions[0]);
    component.actions = actions;
    component.actions[0].error = true;
    component.actions[0].errorData = new errorTooltipModel();
    component.actions[0].errorData.idActionDB = '400e9e51-951d-b290-70fe-b14f816b7c04';
    component.typePanel = 'xyz';
    const actionCheck = {id:'400e9e51-951d-b290-70fe-b14f816b7c04'}
    component['matrices'] = [{id:'1'}]
    spyOn(component,'validationErrorTooltip');
    component.validateTransitionsByFirstActions(actions, actionCheck, '0',component['matrices'] );
    expect(component.validationErrorTooltip).toHaveBeenCalled();
  })

  it('Should test validateTransitionsByFirstActions without error', () =>{
    const actions = actionsMock.slice()
    spyOn(component['createUtils'],'checkTransitionFirstAction').and.returnValue(actions[0]);
    component.actions = actions;
    component.actions[0].error = false;
    component.typePanel = 'xyz';
    component.saveFlagFlow = false;
    const actionCheck = {id:'400e9e51-951d-b290-70fe-b14f816b7c04'}
    component['matrices'] = [{id:'1'}]
    spyOn(component,'validationErrorTooltip');
    spyOn(component,'showErrorsTransitions');
    component.validateTransitionsByFirstActions(actions, actionCheck, 1,1);
    expect(component.showErrorsTransitions).toHaveBeenCalled();
  })

  it('Should test validateTransitionsByFirstActions without error', () =>{
    const actions = actionsMock.slice()
    spyOn(component['createUtils'],'checkTransitionFirstAction').and.returnValue(actions[0]);
    component.actions = actions;
    component.actions[0].error = false;
    component.typePanel = 'xyz';
    component.saveFlagFlow = true;
    const actionCheck = {id:'44202014-6ff8-9526-519c-28fa5a56b756'}
    component['matrices'] = [{id:'1'}]
    spyOn(component,'validationErrorTooltip');
    spyOn(component,'showErrorsTransitions');
    spyOn(actionServiceEvent, 'validateTransitionsWhenUpdateFlow').and.callThrough();
    component.validateTransitionsByFirstActions(actionsMock, actionCheck, 1,1);
    expect(actionServiceEvent.validateTransitionsWhenUpdateFlow).toHaveBeenCalled();
  })

  it('Should test validateTransitionByOtherActions', () => {
    component.actions = actionsMock.slice();
    component.typePanel = 'XYZ'
    component['matrices'] = [{id:'1'}];
    spyOn(component,'validationErrorTooltip');
    component.actions[0]['actionCheck'] = {id:'44202014-6ff8-9526-519c-28fa5a56b756'}
    spyOn(component['createUtils'],'checkTransitionModify').and.returnValue(component.actions[0]);
    component.validateTransitionByOtherActions(component.actions[0],[],1,1);
    expect(component.validationErrorTooltip).toHaveBeenCalled();
  })

  it('Should test validateTransitionByOtherActions typical panel', () => {
    component.actions = actionsMock.slice();
    component.typePanel = 'typicalsFlows'
    component['matrices'] = [{id:'1'}];
    spyOn(component,'validationErrorTooltip');
    component.actions[0]['actionCheck'] = {id:'44202014-6ff8-9526-519c-28fa5a56b756'}
    spyOn(component['createTypicalFlowsUtil'],'checkTransitionModify').and.returnValue(component.actions[0])
    component.validateTransitionByOtherActions(component.actions[0],[],1,1);
    expect(component['createTypicalFlowsUtil'].checkTransitionModify).toHaveBeenCalled();
  })

  it('Should test validationErrorTooltip', () => {
    component.actions = actionsMock;
    const matrixValidationInDB = [{action: {statusTypeId:'test', actionType: {value:'validacion erronea'}}}];
    component.statusAction = [{id:'test', value:'error'}];
    component.validationErrorTooltip(0, matrixValidationInDB, 0);
    expect(component.actions[0].errorData.status).not.toBeNull();
  })

  it('Should test validationErrorTooltip errorData.FlowConsecutive null', () => {
    component.actions = actionsMock;
    const matrixValidationInDB = [{action:{statusTypeId:'test', actionType: {value:'validacion erronea'}}}];
    component.statusAction = [{id:'test', value:'error'}];
    component.validationErrorTooltip(0, matrixValidationInDB, 0);
    expect(component.actions[0].errorData.FlowConsecutive).toBeUndefined();
  })

  it('Should test validationErrorTooltip originPanelId event', () => {
    component.actions = actionsMock;
    const matrixValidationInDB = [{action:{originPanelId:'4278ab3c-2de6-40c6-b46d-b7a218126be5', statusTypeId:'test', actionType: {value:'validacion erronea'}}}];
    component.statusAction = [{id:'test', value:'error'}];
    component.validationErrorTooltip(0, matrixValidationInDB, 0);
    expect(component.actions[0].errorData.route).not.toBeUndefined();
  })

  it('Should test validationErrorTooltip originPanelId consignment', () => {
    component.actions = actionsMock;
    const promise = Promise.resolve([{groupNumber:'1'}]);
    spyOn(maneuverService,'get').and.returnValue(promise);
    const matrixValidationInDB = [{action:{flow:{consignment:'C0123'},originPanelId:'286150a3-bb6d-47b3-806b-59978eda3d31', statusTypeId:'test', actionType: {value:'validacion erronea'}}}];
    component.statusAction = [{id:'test', value:'error'}];
    component.validationErrorTooltip(0, matrixValidationInDB, 0);
    expect(maneuverService.get).toHaveBeenCalled();
  })

  it('Should test validationErrorTooltip originPanelId consignment catch', () => {
    component.actions = actionsMock;
    const matrixValidationInDB = [{action:{flow:{consignment:'C0123'},originPanelId:'286150a3-bb6d-47b3-806b-59978eda3d31', statusTypeId:'test', actionType: {value:'validacion erronea'}}}];
    component.statusAction = [{id:'test', value:'error'}];
    component.panels = [{id:'286150a3-bb6d-47b3-806b-59978eda3d31', value:'maneuvers'}];
    spyOn(maneuverService,'get').and.returnValue(Promise.reject({status: 400}));
    component.validationErrorTooltip(0, matrixValidationInDB, 0);
    expect(maneuverService.get).toHaveBeenCalled();
  })

  it('Should test validationErrorTooltip originPanelId historical', () => {
    component.actions = actionsMock;
    const matrixValidationInDB = [{action:{flow:{consignment:'C0123'},originPanelId:'87c93011-6247-4a16-862f-4f8fd4cad547', statusTypeId:'test', actionType: {value:'validacion erronea'}}}];
    component.statusAction = [{id:'test', value:'error'}]; 
    component.panels = [{id:'87c93011-6247-4a16-862f-4f8fd4cad547', value:'historical'}];
    component.validationErrorTooltip(0, matrixValidationInDB, 0);
    expect(component.actions[0].errorData.route).toEqual('historical')
  })

  it('Should test validationErrorTooltip originPanelId voltage', () => {
    component.actions = actionsMock;
    const matrixValidationInDB = [{action:{flow:{consignment:'C0123'},originPanelId:'61729763-ae41-480c-8573-fd3bec3e05cc', statusTypeId:'test', actionType: {value:'validacion erronea'}}}];
    component.statusAction = [{id:'test', value:'error'}]; 
    component.panels = [{id:'61729763-ae41-480c-8573-fd3bec3e05cc', value:'voltaje'}];
    component.validationErrorTooltip(0, matrixValidationInDB, 0);
    expect(component.actions[0].errorData.route).toEqual('voltaje')
  })

  it('Should test changeEndDateTemplate',() => {
    component.removeErrors = () => {};
    spyOn(component,'valueChangeScheduledStartDate');
    component.changeEndDateTemplate();
    expect(component.valueChangeScheduledStartDate).toHaveBeenCalled();
  })

  it('Should test getAllElements', () => {
    component.allElements = elementsIndexDbMock;
    spyOn(component,'currentElements');
    component.getAllElements();
    expect(component.currentElements).toHaveBeenCalled();
  })

  it('Should test ngOnInit catch', () => {
    component.getAllElements = () => {};
    component.onChangeStatusTypeId();
    component.getDependencies();
    component.getDetailedCauses();
    spyOn(component['multiSortableUtils'],'load');
    spyOn(component['loadingScreenService'],'startLoading');
    spyOn(component['sioAlert'],'userMessages');
    spyOn(typeValuesControllerService,'typeValuesFilter').and.returnValue(Promise.reject({status: 400}));
    component.ngOnInit();
    expect(typeValuesControllerService.typeValuesFilter).toHaveBeenCalled();
  })

  it('Should test ngOnInit then', () => {
    component.getAllElements = () => {};
    component.onChangeStatusTypeId();
    component.getDependencies();
    component.getDetailedCauses();
    spyOn(component['multiSortableUtils'],'load');
    spyOn(component['loadingScreenService'],'startLoading');
    spyOn(component['sioAlert'],'userMessages');
    const promise = Promise.resolve({id:'1'})
    spyOn(typeValuesControllerService,'typeValuesFilter').and.returnValue(promise)
    component.ngOnInit();
    expect(typeValuesControllerService.typeValuesFilter).toHaveBeenCalled();
  })

  it('Should test ngOnInit then elementActionTypeService', () => {
    component.getAllElements = () => {};
    component.onChangeStatusTypeId();
    component.getDependencies();
    component.getDetailedCauses();
    spyOn(component['multiSortableUtils'],'load');
    spyOn(component['loadingScreenService'],'startLoading');
    spyOn(component['sioAlert'],'userMessages');
    const promise = Promise.resolve({id:'1'})
    spyOn(elementActionTypeService,'getElementActionType').and.returnValue(promise)
    component.ngOnInit();
    expect(elementActionTypeService.getElementActionType).toHaveBeenCalled();
  })

  it('Should test getDependencies', () => {
    const promise = Promise.resolve({id:'1'})
    spyOn(typeValuesService,'getDependenciesMatrix').and.returnValue(promise);
    component.getDependencies();
    expect(typeValuesService.getDependenciesMatrix).toHaveBeenCalled();
  })

  it('Should test validationTransitionAllActions', () => {
    component.elements = elementsMock.loadElements();
    component.actions = actionsMock.slice();
    component.actions = component.actions.map(itemAction => {itemAction.elementId = component.elements[0].id; return itemAction;});
    spyOn(component['createUtils'],'removeAllErrorsTransitions').and.returnValue(actionsMock);
    spyOn(component,'validateTransitions');
    component.validationTransitionAllActions();
    expect(component.validateTransitions).toHaveBeenCalled();
  })

  it('Should test hasPermission', () => {
    spyOn(component['auth'],'hasUserPermissions').and.returnValue(true);
    const result = component.hasPermission('test');
    expect(result).toBeTruthy();
  })

  it('Should test hasRole', () => {
    spyOn(component['auth'],'hasUserRoles').and.returnValue(true);
    const result = component.hasRole('test');
    expect(result).toBeTruthy();
  })

  it('Should test searchLockedActions', () => {
    const data = ['d571efc0-d674-cce9-ee0f-b21e2316a6b8']
    component.actions = actionsLockedMock.slice();
    spyOn(component,'unlockedActions');
    component.searchLockedActions(data);
    expect(component.unlockedActions).toHaveBeenCalled();
  })

  it('Should test searchLockedActions without actions', () => {
    const data = []
    component.actions = actionsLockedMock.slice();
    spyOn(component,'unlockedActions');
    component.searchLockedActions(data);
    expect(component.unlockedActions).not.toHaveBeenCalled();
  })

  it('Should test valueChangeStartDate', () => {
    const event = {index:0, id:''}
    component.actions = actionsMock.slice();
    spyOn(component,'valueChangeScheduledStartDateFirstAction');
    spyOn(component,'valueChangeScheduledDateBefore');
    spyOn(component,'setElementCausingByAction');
    spyOn(component['actionsServiceEvent'],'aditionalFields');
    const promise = Promise.resolve(actionsMock.slice())
    component.removeErrors = () => {};
    spyOn(component,'valueChangeScheduledStartDate').and.returnValue(promise);
    let contentComponent = JSON.parse(`[]`);
    component.$content = contentComponent;
    component.valueChangeStartDate(event, 0)
    expect(component.valueChangeScheduledStartDateFirstAction).toHaveBeenCalled();
  })

  // fit('Should test valueChangeStartDate', () => {
  //   const event = {index:1, id:'44202014-6ff8-9526-519c-28fa5a56b756'}
  //   component.actions = actionsMock.slice();
  //   spyOn(component,'valueChangeScheduledStartDateFirstAction');
  //   spyOn(component,'valueChangeScheduledDateBefore');
  //   spyOn(component,'setElementCausingByAction');
  //   spyOn(component['actionsServiceEvent'],'aditionalFields');
  //   const promiseService = Promise.resolve(actionsMock.slice());
  //   component.removeErrors = () => {};
  //   spyOn(component,'valueChangeScheduledStartDate').and.returnValue(promiseService);
  //   const promise = Promise.resolve(lastActionsStatusMock.slice())
  //   spyOn(component.createUtils,'changeScheduleStartDateOtherActions').and.returnValue(promise);
  //   component.valueChangeStartDate(event, 0)
  //   expect(component.createUtils.changeScheduleStartDateOtherActions).toHaveBeenCalled();
  // })

  // it('Should test valueChangeStartDate and call valueChangeScheduledDateBefore', () => {
  //   const event = {index:2, id:'44202014-6ff8-9526-519c-28fa5a56b756'}
  //   component.actions = actionsMock.slice();
  //   spyOn(component,'valueChangeScheduledStartDateFirstAction');
  //   spyOn(component,'valueChangeScheduledDateBefore');
  //   spyOn(component,'setElementCausingByAction');
  //   spyOn(component['actionsServiceEvent'],'aditionalFields');
  //   const promiseService = Promise.reject();
  //   component.removeErrors = () => {};
  //   spyOn(component,'valueChangeScheduledStartDate').and.returnValue(promiseService);
  //   const promise = Promise.resolve(lastActionsStatusMock.slice())
  //   spyOn(component.createUtils,'changeScheduleStartDateOtherActions').and.returnValue(promise);
  //   component.valueChangeStartDate(event, 0)
  //   expect(component.valueChangeScheduledDateBefore).not.toHaveBeenCalled();
  // })

  it('Should test valueChangeScheduledDateBefore', () => {
    component.actions = actionsMock.slice();
    spyOn(component,'searchErrorComponent');
    spyOn(component,'disabledEnabledButtonSave');
    let actionBefore = actionsMock.slice()[0];
    actionBefore.scheduledStartDate = '01/01/2021 14:00';
    let action = actionsMock.slice()[1];
    action.scheduledStartDate = '01/01/2021 12:00';
    component.valueChangeScheduledDateBefore(actionBefore, action);
    expect(component.searchErrorComponent).toHaveBeenCalled();
  })

  it('Should test valueChangeScheduledDateBefore call disabledEnableButton', () => {
    component.actions = actionsMock.slice();
    spyOn(component,'searchErrorComponent');
    spyOn(component,'disabledEnabledButtonSave');
    spyOn(component['utils'],'convertDateToNumber');
    let actionBefore = actionsMock.slice()[0];
    actionBefore.scheduledStartDate = '01/01/2021 14:00';
    let action = actionsMock.slice()[1];
    action.scheduledStartDate = '01/01/2021 15:00';
    component.valueChangeScheduledDateBefore(actionBefore, action);
    expect(component.disabledEnabledButtonSave).toHaveBeenCalled();
  })

  it('Should test validateScheduledStartDateForAllActions and return empty',() => {
    component.actions = [actionsMock.slice()[0]];
    const result = component.validateScheduledStartDateForAllActions();
    expect(result).toBeUndefined();
  });

  it('Shold test editModeListenerAction',() => {
    component.getTransitionsByAction = () => []
    spyOn(actionServiceEvent,'changeTime');
    component.actionCNDchange = () => {};
    const childComponent = jasmine.createSpyObj('DraggableContentEditComponent', ['$body']);
    component.$contentEditFuntions = childComponent;
    const childComponentBody = jasmine.createSpyObj('DraggableContentBodyEditComponent', ['validatePositionIndex']);
    component.$contentEditFuntions.$body = childComponentBody;
    component.unlockedAction = () => {}
    component.flow = new FlowModel();
    component.flow.startDate = '03/01/2021 : 00:00'
    component.statusTypeValues = [{id:'c706edba-da80-4e40-ba77-977e47143e4a'}]
    component.actions = actionsHistoricals.slice();
    component.actions.forEach((item,i) => item.order = i);
    let actions = actionsLockedMock.slice();
    actions.forEach((item,i) => item.order = i);
    component.editModeListenerAction(actions)
    expect(component.actions[0].transition).not.toBeNull()
  })

  it('Shold test editModeListenerAction without actions',() => {
    component.getTransitionsByAction = () => []
    spyOn(actionServiceEvent,'changeTime');
    component['cndChangeTime'] = true
    spyOn(component,'actionCNDchange')
    const childComponent = jasmine.createSpyObj('DraggableContentEditComponent', ['$body']);
    component.$contentEditFuntions = childComponent;
    const childComponentBody = jasmine.createSpyObj('DraggableContentBodyEditComponent', ['validatePositionIndex']);
    component.$contentEditFuntions.$body = childComponentBody;
    component.unlockedAction = () => {}
    component.flow = new FlowModel();
    component.flow.startDate = '03/01/2021 : 00:00'
    component.statusTypeValues = [{id:'c706edba-da80-4e40-ba77-977e47143e4a'}]
    component.actions = actionsLockedMock.slice();
    component.actions.forEach((item,i) => item.order = i);
    component.editModeListenerAction([])
    expect(component.actionCNDchange).toHaveBeenCalled()
  })

  it('Should test validateCompanyInit', () => {
    component.actions = actionsMock.slice();
    component.elements = [{id:"Beq0376", companyId:'company'}];
    component.user = {companies:[{companiaID:'company'}]}
    component.validateCompanyInit(1);
    expect(component.actions[0].validationCompany).toBeFalsy();
  })

  it('Should test createActionWithDiferentElements', () => {
    component['selectedElements'] = [{id:'11-22'}];
    component.removeErrors = () => {}
    spyOn(component,'createAction');
    component.createActionWithDiferentElements('type', 'typeElement', 'C01234');
    expect(component.createAction).toHaveBeenCalled();
  })

  it('Should test createActionWithDiferentElements', () => {
    component['selectedElements'] = []
    spyOn(component,'createAction');
    component.createActionWithDiferentElements('type', 'typeElement', 'C01234');
    expect(component.createAction).toHaveBeenCalled();
  });

  it('Should test createAction', () => {
    component.typePanel = 'typicalsFlows';
    component['PriorAuthorizationValue'] = true;
    component.getActionDate = () => {};
    component['createTypicalFlowsUtil'].changeOrderIndexAction = () => actionsMock.slice();
    component.actions = actionsMock.slice();
    spyOn(component,'setElementsById');
    spyOn(component.changeActions,'emit');
    $.fn.prop = () => {}
    spyOn($.fn, 'prop');
    component.removeErrors = () => {};
    component.endValidateTransitions = false;
    component.actionsByGroupAction = [{typeId:'type', actions:actionsLockedMock.slice()}];
    component.indexAction = 0;
    component.getPlantCEN = () => { return ''};
    component.getCssAgent = () => {return {cssClass: 'agent-first', nameAgent: ''}}
    component.createAction('type', 'actionTypeId', 'consignmentId',undefined);
    expect(component.changeActions.emit).toHaveBeenCalled();
  })

  it('Should test createAction panel event', () => {
    component.typePanel = 'event';
    component['PriorAuthorizationValue'] = true;
    component.getActionDate = () => {};
    component['createTypicalFlowsUtil'].changeOrderIndexAction = () => actionsMock.slice();
    component.actions = actionsMock.slice();
    spyOn(component,'setElementsById');
    spyOn(component.changeActions,'emit');
    $.fn.prop = () => {}
    spyOn($.fn, 'prop');
    component.removeErrors = () => {};
    component.endValidateTransitions = false;
    component.actionsByGroupAction = [{typeId:'type', actions:actionsLockedMock.slice()}];
    component.indexAction = 0;
    component.getPlantCEN = () => { return ''};
    component.getCssAgent = () => {return {cssClass: 'agent-first', nameAgent: ''}}
    component.createAction('type', 'actionTypeId', 'consignmentId',undefined);
    expect(component.changeActions.emit).toHaveBeenCalled();
  })

  it('Should test createAction panel maneuvers', () => {
    component.typePanel = 'maneuvers';
    component['PriorAuthorizationValue'] = true;
    component.getActionDate = () => {};
    component['createTypicalFlowsUtil'].changeOrderIndexAction = () => actionsMock.slice();
    component.actions = actionsMock.slice();
    component.actions.forEach(item => item.selected = false);
    spyOn(component,'setElementsById');
    spyOn(component,'validateTransitionsNewActions');
    spyOn(component.changeActions,'emit');
    $.fn.prop = () => {}
    spyOn($.fn, 'prop');
    component.removeErrors = () => {};
    component.elements = [{elementId:"Beq0801", companyId:'company', elementType:'barra'}];
    component.endValidateTransitions = true;
    component.actionsByGroupAction = [{typeId:'type', actions:actionsLockedMock.slice()}];
    component.indexAction = null;
    component.validateCompanyInit = () => {};
    component.getPlantCEN = () => { return ''};
    component.getCssAgent = () => {return {cssClass: 'agent-first', nameAgent: ''}}
    component.createAction('type', 'actionTypeId', 'consignmentId','Beq0801');
    expect(component.validateTransitionsNewActions).toHaveBeenCalled();
  })

  it('Should test validateTransitionsActions', () => {
    component.actions = actionsMock.slice();
    spyOn(component,'validateTransitions');
    component.validateTransitionsActions(actionsMock.slice());
    expect(component.endValidateTransitions).toBeTruthy();
  })

  it('Should test setElementById',() => {
    const actionsParams = {
      elementId: 'Beq0801'
    }
    component.elementsPartners = [{elementId:'Beq0801', value:'BARRA CHIVOR 230 KV', elementType:'12345', companyName:'INTERCOLOMBIA', company:'INTERCOLOMBIA', system:'str'}]
    const result = component.setElementsById(actionsParams);
    expect(result.system).toEqual('str');
  })

  it('Should test setPriorAuthorization', () => {
    component.actions = actionsMock.slice();
    $.fn.prop = () => {}
    spyOn($.fn, 'prop');
    component.setPriorAuthorization(0);
    expect($.fn.prop).toHaveBeenCalled();
  })

  it('Should test valueChangeTransition', () => {
    component.removeErrors = () => {}; 
    spyOn(component,'setElementCausingByAction') 
    spyOn(component,'validateTransitions');
    component['createUtils'].removeAllErrorsTransitions = () => actionsMock.slice();
    component.valueChangeTransition(actionsMock[0],0);
    expect(component.setElementCausingByAction).toHaveBeenCalled();
  })

  it('Should test valueChangeElement',() => {
    const event = {elementId:'123', position:0, actionType:{typeId:'123'}}
    component.actions = actionsMock.slice();
    const promise = Promise.resolve([{id:'1'}])
    spyOn(component['additionalFiledsUtils'],'clearFieldsInAction').and.returnValue(actionsMock[0])
    spyOn(component,'setElementCausingByAction')
    component['createUtils'].removeAllErrorsTransitions = () => actionsMock.slice();
    component.removeErrors = () => {}; 
    spyOn(component,'validateTransitions');
    spyOn(matrixControllerService, 'getTransitionsByTypeTransitions').and.returnValue(Promise.resolve([]));
    component.validateActionToBeElement = () =>{}
    component.valueChangeElement(event,0);
    // spyOn(component['matrixControllerService'],'getTransitionsByTypeTransitions').and.returnValue(Promise.resolve(() => {
    // }));
    expect(matrixControllerService.getTransitionsByTypeTransitions).toHaveBeenCalled();
  })

  it('Should test valueChangeContentEmit',() => {
    spyOn(component['actionsServiceEvent'],'aditionalFields');
    spyOn(component['actionsServiceEvent'],'showTransitionsErrors');
    component.valueChangeContentEmit(true);
    expect(component['actionsServiceEvent'].aditionalFields).toHaveBeenCalled();
  })

  it('Should test openModalAdditionalFieldsConsignmentEvent Consignación', () => {
    const dataModal = {modal:'Consignación'};
    const childComponent = jasmine.createSpyObj('$additionalfieldsconsignment', ['show']);
    component.$additionalfieldsconsignment = childComponent;
    component.openModalAdditionalFieldsConsignmentEvent(dataModal);
    expect(component.$additionalfieldsconsignment.show).toHaveBeenCalled();
  })

  it('Should test openModalAdditionalFieldsConsignmentEvent Elemento Indisponible', () => {
    const dataModal = {modal:'Elemento Indisponible'};
    const childComponent = jasmine.createSpyObj('$additionalFieldsUnavailability', ['show']);
    component.$additionalFieldsUnavailability = childComponent;
    component.openModalAdditionalFieldsConsignmentEvent(dataModal);
    expect(component.$additionalFieldsUnavailability.show).toHaveBeenCalled();
  })

  it('Should test openModalAdditionalFieldsConsignmentEvent settled', () => {
    const dataModal = {modal:'settled'};
    const childComponent = jasmine.createSpyObj('$additionalfieldsSettledNumbers', ['show']);
    component.$additionalfieldsSettledNumbers = childComponent;
    component.openModalAdditionalFieldsConsignmentEvent(dataModal);
    expect(component.$additionalfieldsSettledNumbers.show).toHaveBeenCalled();
  })

  it('Should test valueChangePosition', () => {
    const event = {start:0, end:1}
    component.removeErrors = () => {}
    component.changeTimeAssociatedPosition = () => {}
    component.typePanel = 'typicalsFlows';
    spyOn(component,'validateTransitions');
    spyOn(component['actionsServiceEvent'],'showTransitionsErrors');
    spyOn(component,'setElementCausingByAction');
    spyOn(component['createUtils'],'changeOrderIndexAction').and.returnValue(actionsMock.slice());
    spyOn(component['createTypicalFlowsUtil'],'changeOrderIndexAction').and.returnValue(actionsMock.slice());
    spyOn(component['editUtils'],'blockTimesOrder').and.returnValue(actionsMock.slice());
    spyOn(component['createUtils'],'removeAllErrorsTransitions').and.returnValue(actionsMock.slice());
    component.actions = actionsMock.slice().map(action => {action.selected = true; return action});
    component.valueChangePosition(event);
    expect(component.setElementCausingByAction).toHaveBeenCalled();
  })

  it('Should test valueChangePosition typicalsFlows', () => {
    const event = {start:0, end:1}
    component.removeErrors = () => {}
    component.changeTimeAssociatedPosition = () => {}
    component.typePanel = 'xxx';
    spyOn(component,'validateTransitions');
    spyOn(component['actionsServiceEvent'],'showTransitionsErrors');
    spyOn(component,'setElementCausingByAction')
    spyOn(component['createUtils'],'changeOrderIndexAction').and.returnValue(actionsMock.slice());
    spyOn(component['editUtils'],'blockTimesOrder').and.returnValue(actionsMock.slice());
    spyOn(component['createUtils'],'removeAllErrorsTransitions').and.returnValue(actionsMock.slice());
    component.actions = actionsMock.slice().map(action => {action.selected = true; return action});
    component.valueChangePosition(event);
    expect(component.setElementCausingByAction).toHaveBeenCalled();
  })

  it('Should test colorBUttonAssociatedTimeAction', () => {
    const item = {parentTimeActionId:'test'}
    $.fn.css = () => {}
    spyOn($.fn, 'css');
    component.colorButtonAssociatedTimeAction(item);
    expect($.fn.css).toHaveBeenCalled();
  })

  it('Should test colorBUttonAssociatedTimeAction', () => {
    const item = {parentTimeActionId: undefined}
    $.fn.css = () => {}
    spyOn($.fn, 'css');
    component.colorButtonAssociatedTimeAction(item);
    expect($.fn.css).toHaveBeenCalled();
  })

  it('Should test setAllPriorAuthorizationActions',() => {
    const value = {currentValue:true}
    component.actions = actionsMock.slice();
    $.fn.prop = () => {}
    spyOn($.fn, 'prop');
    component.setAllPriorAuthorizationActions(value);
    expect($.fn.prop).toHaveBeenCalled();
  })

  it('Should test deleteAction',() => {
    const event = {id:'44202014-6ff8-9526-519c-28fa5a56b756'}
    component.actions = actionsMock.slice();
    component.removeErrors = () => {}
    component.typePanel = 'typicalsFlows';
    spyOn(component['createUtils'],'changeOrderIndexAction').and.returnValue(actionsMock.slice());
    spyOn(component['createTypicalFlowsUtil'],'changeOrderIndexAction').and.returnValue(actionsMock.slice());
    spyOn(component['createUtils'],'removeAllErrorsTransitions').and.returnValue(actionsMock.slice());
    spyOn(component,'deleteAssociatedTimeInActions')
    spyOn(component,'validateTransitions')
    component.deleteAction(event);
    expect(component.deleteAssociatedTimeInActions).not.toHaveBeenCalled();
  })

  it('Should test deleteAction',() => {
    const event = {id:'44202014-6ff8-9526-519c-28fa5a56b756'}
    component.actions = actionsMock.slice();
    component.removeErrors = () => {}
    component.typePanel = 'xyz';
    spyOn(component['createUtils'],'changeOrderIndexAction').and.returnValue(actionsMock.slice());
    spyOn(component['createTypicalFlowsUtil'],'changeOrderIndexAction').and.returnValue(actionsMock.slice());
    spyOn(component['createUtils'],'removeAllErrorsTransitions').and.returnValue(actionsMock.slice());
    spyOn(component['editUtils'],'lockActionTimes').and.returnValue(actionsMock.slice());
    spyOn(component,'deleteAssociatedTimeInActions')
    spyOn(component,'validateTransitions')
    component.deleteAction(event);
    expect(component['editUtils'].lockActionTimes).toHaveBeenCalled();
  })

  it('should emit validateActio', () => {
    spyOn(component.onValidateAction, 'emit');
    component.validateAction({});
    expect(component.onValidateAction.emit).toHaveBeenCalled();
  });

  it('Should test searchActionWithPriorAuthorization', () => {
    spyOn(component.priorAuthorizationWasClickedIndex,'emit');
    let actions = actionsMock.slice()
    actions.forEach(item => item.active = false)
    component.searchActionWithPriorAuthorization(actions);
    expect(component.priorAuthorizationWasClickedIndex.emit).toHaveBeenCalled();
  })

  it('Should test hiddenFilter',() => {
    component.hiddenActionFilter = false;
    component.hiddenFilter();
    expect(component.hiddenActionFilter).toBeTruthy()
  })

  it('Should test priorAuthorizationIndex true', () => {
    component.actions = actionsMock.slice();
    component.actions[0].withPriorAuthorization = true;
    spyOn(component.priorAuthorizationWasClickedIndex,'emit');
    component.priorAuthorizationIndex();
    expect(component.priorAuthorizationWasClickedIndex.emit).toBeTruthy();
  })

  it('Should test priorAuthorizationIndex false', () => {
    let actions = actionsMock.slice();
    actions.forEach(item => item.withPriorAuthorization = false);
    component.actions = actions;
    spyOn(component.priorAuthorizationWasClickedIndex,'emit');
    component.priorAuthorizationIndex();
    expect(component.priorAuthorizationWasClickedIndex.emit).toHaveBeenCalled();
  })

  it('Should test receiveActionsInDraggableEdit', () => {
    const event = {order:'1', id:'123', parentTimeActionId: null, typeTimeAssociatedId: null};
    spyOn(component.sendActionsTimeToEdit,'emit');
    spyOn(component['changeFieldsActions'],'emit');
    component.actions = actionsMock.slice();
    component.colorButtonAssociatedTime = () => {}
    component.receiveActionsInDraggableEdit(event);
    expect(component['changeFieldsActions'].emit).toHaveBeenCalled()
  })

  it('Should test blockTimesOrder panel typicalsFlow',() => {
    const actions = actionsMock.slice();
    component.actions = actions;
    component.typePanel = 'typicalsFlows';
    spyOn(component['editUtils'],'blockTimesOrderTypicalFlows').and.returnValue(actions);
    component.blockTimesOrder();
    expect(component.actions[1].id).toEqual("44202014-6ff8-9526-519c-28fa5a56b756")
  })

  it('Should test hideShowCardElements', () => {
    component['selectedElements'] = elementsIndexDbMock.slice().map(item => item.id);
    component.elements = elementsMock.loadElements().slice();
    component['selectedElements'][0] = component.elements[0].id;
    component.hideShowCardElements(true);
    expect(component.openElements).toBeTruthy()
  })

  it('Should test hideShowCardElements elements null', () => {
    component['selectedElements'] = []
    component.elements = elementsMock.loadElements().slice();
    component.hideShowCardElements(true);
    expect(component.openElements).toBeTruthy()
  })

  it('Should test mouseOutActions',() => {
    component.numberActionSelected = true
    component.mouseOutActions();
    expect(component.numberActionSelected).toBeUndefined()
  })

  it('Should test mouseOverActions',() => {
    component.mouseOverActions(1);
    expect(component.numberActionSelected).not.toBeUndefined()
  })

  it('Should test getTransitionsByActions', () => {
    component.allTransitions = [{elementType:'12', actionType:{typeId:'32'}}, {elementType:'8748', actionType:{typeId:'62753'}}]
    const result = component.getTransitionsByAction('12','32');
    expect(result).not.toBeUndefined()
  })

  it('Should test getTransitionsByActions', () => {
    component.allTransitions = [{elementType:'elementType', actionType:{typeId:'typeId'}}]
    const result = component.getTransitionsByAction('111','333');
    expect(result).toBeUndefined()
  })

  it('Shold test getLastActionsByElements', () => {
    const valueChangeOfParam = 'test';
    component.actions = actionsMock.slice();
    component.elements = elementsMock.loadElements().slice()
    component['createUtils'].checkIsFirstElementOfAction = () => {return true};
    spyOn(component,'getLastActionsByElementsDb');
    component.getLastActionsByElements(valueChangeOfParam);
    expect(component.getLastActionsByElementsDb).toHaveBeenCalled()
  })

  it('Should test findElements', () => {
    const event = [elementsMock.loadElements().slice()[0]];
    component.elements = elementsMock.loadElementsIndexDbMock().slice();
    spyOn(component,'getLastActionsByElements')
    spyOn(component['actionsServiceEvent'],'validateTransitions');
    component.typePanel = 'event';
    component.findElements(event);
    expect(component.getLastActionsByElements).toHaveBeenCalled();
  })

  it('Should test findElements panel typicals', () => {
    const event = [elementsMock.loadElements().slice()[0]];
    component.elements = elementsMock.loadElementsIndexDbMock().slice();
    spyOn(component,'getLastActionsByElements')
    spyOn(actionServiceEvent,'validateTransitions');
    component.typePanel = 'typicalsFlows';
    component.findElements(event);
    expect(actionServiceEvent.validateTransitions).toHaveBeenCalled();
  })

  it('Should test valueChangeElementSelected', () => {
    component['selectedElements'] = elementsMock.loadElementsIndexDbMock().slice().map(item => item.id);
    component.valueChangeElementSelected('Beq0801');
    expect(component['selectedElements'].length).toBeGreaterThan(1)
  })

  it('Should test valueChangeElementSelected', () => {
    component['selectedElements'] = elementsMock.loadElementsIndexDbMock().slice().map(item => item.id);
    component.valueChangeElementSelected('xxx');
    expect(component['selectedElements'].length).toBeGreaterThan(1)
  })

  it('Should test changeTimeAssociatedPosition', () => {
    component.actions = actionsMock.slice();
    component.actions[0].parentTimeActionId = component.actions[1].id;
    spyOn(component,'colorButtonAssociatedTimeAction');
    component.changeTimeAssociatedPosition();
    expect(component.colorButtonAssociatedTimeAction).toHaveBeenCalled()
  })

  it('Should test createActionTypicalsOrHistoricals', () => {
    component.actions = actionsMock.slice();
    component.typePanel = 'xxx';
    component.setElementCausingByAction = () => {}
    component.addTipicalsOrHistoricals = () => {}
    spyOn(component['loadingScreenService'],'startLoading');
    spyOn(component['createUtils'],'removeAllErrorsTransitions');
    spyOn(component['createUtils'],'changeOrderIndexAction').and.returnValue(component.actions)
    // spyOn(actionServiceEvent,'onchangeValidateTransitions').and.returnValue(of('validateActionsTypicalsOrHistoricals'));
    spyOn(actionServiceEvent,'aditionalFields');
    spyOn(component.changeActions,'emit');
    component.createActionTypicalsOrHistoricals(actionsMock.slice());
    expect(component.changeActions.emit).toHaveBeenCalled()
  })

  it('Should test createActionTypicalsOrHistoricals typicalsFlows', () => {
    component.actions = actionsMock.slice();
    component.typePanel = 'typicalsFlows';
    component.setElementCausingByAction = () => {}
    component.addTipicalsOrHistoricals = () => {}
    spyOn(component['loadingScreenService'],'startLoading');
    spyOn(component['loadingScreenService'],'stopLoading');
    spyOn(component['createUtils'],'removeAllErrorsTransitions');
    spyOn(component['createTypicalFlowsUtil'],'changeOrderIndexAction').and.returnValue(component.actions);
    spyOn(component['createUtils'],'changeOrderIndexAction').and.returnValue(component.actions)
    spyOn(actionServiceEvent,'aditionalFields');
    spyOn(component.changeActions,'emit');
    // spyOn(actionServiceEvent,'onchangeValidateTransitions').and.returnValue('validateActionsTypicalsOrHistoricals')
    component.createActionTypicalsOrHistoricals(actionsMock.slice());
    expect(component.changeActions.emit).toHaveBeenCalled();
  })

  it('should test openModalVerificationNote method', () => {
    component.actions = actionsMock.slice();
    let action = component.actions[0];
    $.fn.hide = () => {}
    $.fn.modal = () => {}
    spyOn($.fn, 'modal');
    component.openModalVerificationNote(action);
    expect($.fn.modal).toHaveBeenCalled();
  })

  it('Should test createVerificationNote', () =>{
    const event = 'test';
    component.indexActionForVerificationNote = 0;
    component.actions = actionsMock.slice();
    component.createVerificationNote(event);
    expect(component.actions[component.indexActionForVerificationNote].verificationNote).toEqual('test');
  })

  it('should test getTransitionsByCollectionIndex when typeId = ce', () => {
    spyOn(matrixControllerService, 'getTransitionsByTypeTransitions').and.returnValue(Promise.resolve([]));
    component.getTransitionsByCollectionIndex('ce');
    expect(matrixControllerService.getTransitionsByTypeTransitions).toHaveBeenCalled();
  });

  it('should test getTransitionsByCollectionIndex when typeId = co', () => {
    spyOn(matrixControllerService, 'getTransitionsByTypeTransitions').and.returnValue(Promise.resolve([]));
    component.getTransitionsByCollectionIndex('co');
    expect(matrixControllerService.getTransitionsByTypeTransitions).toHaveBeenCalled();
  });

  it('should test getTransitionsByCollectionIndex when typeId = ms', () => {
    spyOn(matrixControllerService, 'getTransitionsByTypeTransitions').and.returnValue(Promise.resolve([]));
    component.getTransitionsByCollectionIndex('ms');
    expect(matrixControllerService.getTransitionsByTypeTransitions).toHaveBeenCalled();
  });

  it('should test getTransitionsByCollectionIndex when typeId = c', () => {
    spyOn(matrixControllerService, 'getTransitionsByTypeTransitions').and.returnValue(Promise.resolve([]));
    component.getTransitionsByCollectionIndex('c');
    expect(matrixControllerService.getTransitionsByTypeTransitions).toHaveBeenCalled();
  });

  it('should test getTransitionsByCollectionIndex when typeId = c but service return for the catch', () => {
    spyOn(matrixControllerService, 'getTransitionsByTypeTransitions').and.returnValue(Promise.reject({status: 400}));
    component.getTransitionsByCollectionIndex('c');
    expect(matrixControllerService.getTransitionsByTypeTransitions).toHaveBeenCalled();
  });

  it('should test service of getTransitionsByCollectionIndexTypeId method', () => {
    spyOn(matrixControllerService, 'getTransitionsByTypeTransitions').and.returnValue(Promise.resolve([]));
    component.getTransitionsByCollectionIndexTypeId('d1');
    expect(matrixControllerService.getTransitionsByTypeTransitions).toHaveBeenCalled();
  });

  it('should test getTransitionsByCollectionIndexTypeId method', () => {
    spyOn(matrixControllerService, 'getTransitionsByTypeTransitions').and.returnValue(Promise.reject({status: 400}));
    component.getTransitionsByCollectionIndexTypeId('d1');
    expect(matrixControllerService.getTransitionsByTypeTransitions).toHaveBeenCalled();
  });

  it('should test getMatrixByCollectionIndexWithTargets method', () => {
    localStorageService = TestBed.get(LocalStorageService);
    spyOn(localStorageService, 'getMatrixIds').and.returnValue(['1']);
    spyOn(matrixControllerService, 'getMatrixByCollectionIndexWithTargets').and.returnValue(Promise.resolve([{id: '1'}]));
    component.getMatrixByCollectionIndexWithTargets();
    expect(component).toBeTruthy();
  });

  // fit('should test getMatrixByCollectionIndexWithTargets method when the service return for the catch', () => {
  //   localStorageService = TestBed.get(LocalStorageService);
  //   spyOn(localStorageService, 'getMatrixIds').and.returnValue(['1']);
  //   spyOn(matrixControllerService, 'getMatrixByCollectionIndexWithTargets').and.returnValue(Promise.reject({status: 400}));
  //   component.getMatrixByCollectionIndexWithTargets();
  //   expect(component).toBeTruthy();
  // });

  it('should test getLastActionsByElementsDb method', () => {
    let dataConsult = [{elements: elementsMock.loadElements().slice(), dateForConsult: {}}]
    let actionsTypeFirstActions = [{elementId: 'Beq0376'}];
    component.getLastAcionsTransitionsByElements = () => {return Promise.resolve(actionsTypeFirstActions)}
    spyOn(actionService, 'getLastAcionsTransitionsByElementsByScheduleStartDate');
    spyOn(component, 'getLastAcionsTransitionsByElements').and.returnValue(Promise.resolve(actionsTypeFirstActions));
    component.getLastActionsByElementsDb(dataConsult, undefined);
    expect(component.getLastAcionsTransitionsByElements).toHaveBeenCalled();
  });

  it('should update cne zone when panel is typicalsFlows', () => {
    let action = actionsMock.slice()[0];
    spyOn(cneZoneService, 'filterZones').and.returnValue(Promise.resolve());
    component.typePanel = 'events'
    component.updateCneZoneEvent(action);
    expect(cneZoneService.filterZones).toHaveBeenCalled();
  });

  it('should update cne zone when panel is different to typicalsFlows', () => {
    let actions = actionsMock.slice();
    spyOn(cneZoneService, 'filterZones').and.returnValue(Promise.resolve());
    component.typePanel = 'typicalsFlows';
    component.actions = actions
    component.updateCneZoneEvent(actions[0]);
    expect(cneZoneService.filterZones).toHaveBeenCalled();
  });

  it('should not update cne zone', () => {
    let action = actionsMock.slice()[0];
    spyOn(cneZoneService, 'filterZones').and.returnValue(Promise.reject({status: 400}));
    component.updateCneZoneEvent(action);
    expect(cneZoneService.filterZones).toHaveBeenCalled();
  });

  it('should select one action', () => {
    component.actions = actionsMock.slice();
    component.getContentIndex = () => {};
    spyOn(component, 'getContentIndex');
    component.selectedOnActionEvent(component.actions[0]);
    expect(component.getContentIndex).toHaveBeenCalled();
  });
});

