import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ActionsDashboardComponent } from './actions-dashboard.component';
import { ConvertDateToHoursPipe } from '../../../pipe/consignments.pipe';
import { HttpModule } from '@angular/http';
import { HttpClientModule } from '@angular/common/http'
import { SignalRService } from 'src/app/events/signalr.service';
import { actionsMock } from '@mocks/actionsMock';
import { DashboardMocks } from '@mocks/dashboardMock';
import { environment } from 'src/environments/environment';
import { ActionService } from 'src/app/api/services/sio/action.service';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';

describe('ActionsDashboardComponent', () => {
  let component: ActionsDashboardComponent;
  let fixture: ComponentFixture<ActionsDashboardComponent>;
  let serviceSignal: SignalRService;
  let dashboardMocks = new DashboardMocks();
  let actionService: ActionService

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ActionsDashboardComponent, ConvertDateToHoursPipe ],
      imports:[HttpModule, HttpClientModule],
      providers: [
        ActionService,
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ActionsDashboardComponent);
    actionService = TestBed.get(ActionService);
    component = fixture.componentInstance;
    const serviceSignal: SignalRService = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback([]);
    }
  });

  it('should create', () => {
    spyOn(component ,'getDataGrid').and.returnValue(Promise.resolve(JSON.parse(JSON.stringify(actionsMock))))
    component.editActionsModeListener = function() {};
    component.editManeuverModeListener = function() {};
    component.createModeListenerAction = function() {};
    component.updateModeListenerAction = function() {};
    component.ngOnInit();
    component.ngAfterViewInit();
    expect(component).toBeTruthy();
  });

  it('should test service and return catch in ngOninit method', () => {
    spyOn(component ,'getDataGrid').and.returnValue(Promise.reject({status: 500}));
    component.ngOnInit();
    expect(component.getDataGrid).toHaveBeenCalled();
  });

  it('should test real time in method editActionsModeListener', () => {
    serviceSignal = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback) {
      callback('foo');
    }

    spyOn(component, 'updateAction');
    spyOn(component, 'createAction');
    component.actions = JSON.parse(JSON.stringify([actionsMock[0]]));
    component.editActionsModeListener(JSON.parse(JSON.stringify(actionsMock)));
    expect(component.updateAction).toHaveBeenCalled();
    expect(component.createAction).toHaveBeenCalled();
  });

  it('should test real time in method editManeuverModeListener when the change is in consignment panel', () => {
    serviceSignal = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback) {
      callback('foo');
    }
    let flows = JSON.parse(JSON.stringify(dashboardMocks.loadFlowMock()));
    flows[0].consignmentGroup = 1;
    flows[0].consignmentImpact = true;
    component.actions = JSON.parse(JSON.stringify([actionsMock[0]]));
    component.actions[0].flow = {flowConsecutive: 'M0002179', consignmentGroup: 0, consignmentImpact: false};
    let flowEdit = {changeInConsignment: true, flows: flows};
    component.editManeuverModeListener(flowEdit);
    expect(component.actions[0].flow.consignmentGroup).toEqual(flows[0].consignmentGroup);
    expect(component.actions[0].flow.consignmentImpact).toEqual(flows[0].consignmentImpact);
  });

  it('should test real time in method editManeuverModeListener when the change is not in consignment panel', () => {
    serviceSignal = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback) {
      callback('foo');
    }
    let flows = JSON.parse(JSON.stringify(dashboardMocks.loadFlowMock()));
    component.actions = JSON.parse(JSON.stringify([actionsMock[0]]));
    component.actions[0].flow = {flowConsecutive: 'M0002179', consignmentGroup: 0, consignmentImpact: false};
    let flowEdit = {changeInConsignment: false, flow: flows[0]};
    component.editManeuverModeListener(flowEdit);
    expect(component.actions[0].startDate).toEqual(flows[0].startDate);
  });

  it('should test real time in method createModeListenerAction', () => {
    serviceSignal = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback) {
      callback('foo');
    }

    spyOn(component, 'createAction');
    component.createModeListenerAction({});
    expect(component.createAction).toHaveBeenCalled();
  });

  it('should test real time in method updateModeListenerAction', () => {
    serviceSignal = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback) {
      callback('foo');
    }

    spyOn(component, 'updateAction');
    component.actions = JSON.parse(JSON.stringify(actionsMock));
    component.updateModeListenerAction(component.actions[0]);
    expect(component.updateAction).toHaveBeenCalled();
  });

  it('should test real time in method realTimeActionsByMinute when the response of the service is then', () => {
    serviceSignal = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback) {
      callback('foo');
    }

    let actions = JSON.parse(JSON.stringify([actionsMock[0]]));
    spyOn(component ,'getDataGrid').and.returnValue(Promise.resolve(actions));
    component.actions = JSON.parse(JSON.stringify(actionsMock));
    component.realTimeActionsByMinute();
    expect(component.actions).toEqual(actionsMock);
  });

  it('should test real time in method realTimeActionsByMinute when the response of the service is catch', () => {
    serviceSignal = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback) {
      callback('foo');
    }

    spyOn(component ,'getDataGrid').and.returnValue(Promise.reject({status: 500}));
    component.realTimeActionsByMinute();
    expect(component.getDataGrid).toHaveBeenCalledWith();
  });

  it('should create action', () => {
    let action = JSON.parse(JSON.stringify(actionsMock[1]));
    component.actions = JSON.parse(JSON.stringify([actionsMock[0]]));
    component.createAction(action);
    expect(component.actions.length).toEqual(2);
  });

  it('should create action when statusTypeId = statusEjecutadaAction and originPanel is != undefined', () => {
    let action = JSON.parse(JSON.stringify(actionsMock[1]));
    action.statusTypeId = environment.type_values.statusEjecutadaAction;
    action.originPanel = {value: 'maniobras'};
    component.actions = JSON.parse(JSON.stringify([actionsMock[0]]));
    component.createAction(action);
    expect(component.actions.length).toEqual(2);
  });

  it('should create action when statusTypeId = statusEjecutadaAction and action.originPanelId is = actionOriginPanelIdConsignments', () => {
    let action = JSON.parse(JSON.stringify(actionsMock[1]));
    action.statusTypeId = environment.type_values.statusEjecutadaAction;
    action.originPanelId = environment.actionOriginPanelIdConsignments;
    component.actions = JSON.parse(JSON.stringify([actionsMock[0]]));
    component.createAction(action);
    expect(component.actions.length).toEqual(2);
  });

  it('should create action when statusTypeId = statusEjecutadaAction and originPanelId is = actionOriginPanelIdEvents ', () => {
    let action = JSON.parse(JSON.stringify(actionsMock[1]));
    action.statusTypeId = environment.type_values.statusEjecutadaAction;
    action.originPanelId = environment.actionOriginPanelIdEvents;
    component.actions = JSON.parse(JSON.stringify([actionsMock[0]]));
    component.createAction(action);
    expect(component.actions.length).toEqual(2);
  });

  it('should update action', () => {
    let action = JSON.parse(JSON.stringify(actionsMock[1]));
    action['statusDescription'] = 'EnEjecucion';
    component.actions = JSON.parse(JSON.stringify([actionsMock[0]]));
    component.actions[0].statusColor = {status: ''};
    component.updateAction(action, 0);
    expect(component.actions[0].instructionTime).toEqual(action.instructionTime);
    expect(component.actions[0].instructionTimeChecked).toEqual(action.instructionTimeChecked);
    expect(component.actions[0].occurrenceTime).toEqual(action.occurrenceTime);
    expect(component.actions[0].occurrenceTimeChecked).toEqual(action.occurrenceTimeChecked);
    expect(component.actions[0].confirmationTime).toEqual(action.confirmationTime);
    expect(component.actions[0].confirmationTimeChecked).toEqual(action.confirmationTimeChecked);
  });

  it('should update action when statusTypeId = statusEjecutadaAction', () => {
    let action = JSON.parse(JSON.stringify(actionsMock[1]));
    action['statusDescription'] = 'EnEjecucion';
    action.statusTypeId  = environment.type_values.statusEjecutadaAction;
    component.actions = JSON.parse(JSON.stringify([actionsMock[0]]));
    component.actions[0].statusColor = {status: ''};
    component.updateAction(action, 0);
    expect(component.actions[0].instructionTime).toEqual(action.instructionTime);
    expect(component.actions[0].instructionTimeChecked).toEqual(action.instructionTimeChecked);
    expect(component.actions[0].occurrenceTime).toEqual(action.occurrenceTime);
    expect(component.actions[0].occurrenceTimeChecked).toEqual(action.occurrenceTimeChecked);
    expect(component.actions[0].confirmationTime).toEqual(action.confirmationTime);
    expect(component.actions[0].confirmationTimeChecked).toEqual(action.confirmationTimeChecked);
  });

  it('should get data for grid', () => {
    let dashboardMock = JSON.parse(JSON.stringify(dashboardMocks.loadFlowMock()));
    let actions = dashboardMock[0].actions;
    actions = actions.map((item, index) => {
      if(index == 0) {
        item.originPanelId = component.actionOriginPanelIdConsignments;
        item.originPanel = {value: 'maniobras'};
        item.statusType = {description: 'EnEjecucion'};
      }else if(index == 1){
        item.originPanelId = component.actionOriginPanelIdConsignments;
        item.statusTypeId = environment.type_values.statusEjecutadaAction;
      }
      else if(index == 2){
        item.originPanelId = component.actionOriginPanelIdEvents;
      }
      else if(index == 3){
        item.originPanelId = component.actionOriginPanelIdVoltageControl;
      }
      item.flowId = 'db985f28-1f2a-463f-2c2c-08d7f3b66819';
      return item;
    });
    spyOn(actionService, 'getActionsForDashboard').and.returnValue(Promise.resolve(actions));
    component.getDataGrid();
    expect(actionService.getActionsForDashboard).toHaveBeenCalled();
  });

  it('should call service but return catch', () => {
    spyOn(actionService ,'getActionsForDashboard').and.returnValue(Promise.reject({status: 500}));
    component.getDataGrid();
    expect(actionService.getActionsForDashboard).toHaveBeenCalled();
  });

  it('should get color when statusIdAction = actionStatusInExecution', () => {
    let color = component.getColor(component.actionStatusInExecution);
    expect(color).toEqual('inExecution');
  });

  it('should get color when statusIdAction = actionStatusExecuted', () => {
    let color = component.getColor(component.actionStatusExecuted);
    expect(color).toEqual('executed');
  });
});
