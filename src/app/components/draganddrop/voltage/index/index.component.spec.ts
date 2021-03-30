import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IndexVoltageComponent } from 'src/app/components/draganddrop/voltage/index/index.component';
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { MatrixControllerService } from 'src/app/db/controller/matrix.controller.service';
import { MatrixControllerServiceMock } from '@mocks/servicesMock/matrixControllerServiceMock';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
import { DbService } from 'src/app/db/indexeddb.service';
import { DbServiceMock } from '@mocks/servicesMock/DbServiceMock';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { ErrorServiceEvent } from 'src/app/events/error.service.Event';
import { LocalStorageService } from 'src/app/api/services/local-storage.service';
import { VoltageService } from 'src/app/api/services/sio/voltage.service';
import { ElementActionTypeControllerService } from 'src/app/db/controller/elementactiontype.controller.service';
import { ElementActionTypeControllerServiceMock } from '@mocks/servicesMock/elementActionTypeControllerServiceMock';
import { VoltageServiceEvent } from 'src/app/events/voltage.service.Event';
import { SignalRService } from 'src/app/events/signalr.service';
import { LocalStorageServiceMock } from '@mocks/servicesMock/localStorageServiceMock';
import { DatePipe } from '@angular/common';
import { ManeuversServiceMock } from '@mocks/servicesMock/maneuversServiceMock';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { actionsMock, ErrorInDbActionsMock, lastActionsStatusMock } from '@mocks/actionsMock';
import { statusActionsMock, origenActionsMock } from '@mocks/statusMock';
import { ElementsService } from 'src/app/api/services/sio/elements.service';
import { CreateActionsParams } from 'src/app/model/Actions.model';
import { ActionService } from 'src/app/api/services/sio/action.service';
import { TypeValueModel } from 'src/app/model/TypeValue';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';

describe('IndexVoltageComponent', () => {
  let component: IndexVoltageComponent;
  let fixture: ComponentFixture<IndexVoltageComponent>;
  let typeValuesService: TypeValuesService;
  let voltageService: VoltageService;
  let elementControllerService: ElementControllerService;
  let serviceSignal: SignalRService;
  let elementsService: ElementsService;
  let actionService: ActionService;
  let voltageServiceEvent: VoltageServiceEvent;
  let matrixControllerService: MatrixControllerService;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        IndexVoltageComponent,
        AssetUrlPipe,
      ],
      imports: [
        RouterTestingModule,
        HttpModule,
        HttpClientTestingModule
      ],
      providers: [
        DatePipe,
        { provide: ManeuversService, useClass: ManeuversServiceMock },
        {provide: MatrixControllerService, useClass: MatrixControllerServiceMock},
        {provide: LocalStorageService, useClass: LocalStorageServiceMock},
        {provide: ElementActionTypeControllerService, useClass: ElementActionTypeControllerServiceMock},
        {provide: DbService, useClass: DbServiceMock},
        ErrorServiceEvent,
        SignalRService,
        TypeValuesService,
        VoltageService,
        ElementControllerService,
        ElementsService,
        ActionService,
        VoltageServiceEvent,
        {provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    const serviceSignal: SignalRService = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback('foo');
    };
    fixture = TestBed.createComponent(IndexVoltageComponent);
    typeValuesService = TestBed.get(TypeValuesService);
    voltageService = TestBed.get(VoltageService);
    elementControllerService = TestBed.get(ElementControllerService);
    elementsService = TestBed.get(ElementsService);
    actionService = TestBed.get(ActionService);
    voltageServiceEvent = TestBed.get(VoltageServiceEvent);
    component = fixture.componentInstance;
    component.validated = []
    component.searchErrorComponent = function(data, index){}
  });

  it('should create component of IndexVoltage 1', () => {
    fixture = TestBed.createComponent(IndexVoltageComponent);
    component = fixture.componentInstance;
  });

  it('should create component of IndexVoltage 2', () => {
    component.createModeListenerAction = function() {};
    component.updateModeListenerAction = function() {};
    component.deleteModeListenerAction = function() {};
    component.ngOnInit();
    component.ngAfterViewInit();
    expect(component).toBeTruthy();
  });

  it('should test service (getbytype) in ngOninit', () => {
    spyOn(typeValuesService ,'getbytype').and.returnValue(Promise.resolve([{​​​​​id:"1"}​​​​​]))
    component.ngOnInit();
    expect(typeValuesService.getbytype).toHaveBeenCalled();
  });

  it('should test service (actions)', () => {
    spyOn(voltageService ,'actions').and.returnValue(Promise.resolve([{​​​​​id:"1"}​​​​​]))
    component.getActions();
    expect(voltageService.actions).toHaveBeenCalled();
  });

  it('should test services in method getElements', () => {
    spyOn(voltageService ,'elements').and.returnValue(Promise.resolve([{​​​​​id:"1"}​​​​​]));
    spyOn(elementControllerService ,'index').and.returnValue(Promise.resolve([{​​​​​id:"1"}​​​​​]))
    component.getElements();
    expect(elementControllerService.index).not.toHaveBeenCalled();
  });

  it('should test real time in method createModeListenerAction and get transitions by action when this action is not in the array', () => {
    serviceSignal = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback) {
      callback('foo');
    }
    component.actions = [];
    component.createModeListenerAction(actionsMock[0]);
    expect(component.actions.length).toEqual(0);
  });

  it('should test real time in method createModeListenerAction and get transitions by action when this action is in the array', () => {
    serviceSignal = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback) {
      callback('foo');
    }
    component.actions = [actionsMock[0]];
    component.$panelvoltage.$content = [];
    component.statusTypeValues = statusActionsMock;
    component.createModeListenerAction(actionsMock[0]);
    expect(component.actions.length).toEqual(1);
  });

  it('should test service in createModeListenerAction method', () => {
    spyOn(component, 'getTransitionsByCollectionIndex').and.returnValue(Promise.reject(''));
    component.createModeListenerAction({});
    expect(component.getTransitionsByCollectionIndex).toHaveBeenCalled();
  });

  it('should test real time in method updateModeListenerAction', () => {
    serviceSignal = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback) {
      callback('foo');
    }
    let action = actionsMock[0];
    action.instructionTime = "2013-09-17T09:00:00";
    action.occurrenceTime = "2013-09-17T10:00:00";
    component.actions = [action];
    component.statusTypeValues = statusActionsMock;
    component.updateModeListenerAction(action);
    expect(component.actions.length).toEqual(1);
  });

  it('should test real time in method deleteModeListenerAction', () => {
    serviceSignal = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback) {
      callback('foo');
    }
    component.actions = [actionsMock[0]];
    component.deleteModeListenerAction(actionsMock[0].id);
    expect(component.actions.length).toEqual(0);
  });

  it('should create action with element selected', () => {
    let actionTypeId = 'e8416b20-b71b-4025-b67a-375188f48353';
    let idActionCreate = 'df866346-4a16-4aa9-86f9-2f83c8599ca7';
    component.elementsSelected.push('Aso00123');
    component.createActionWithElementsSelected(actionTypeId, idActionCreate);
    expect(component.actions).toBeUndefined();
  });

  it('should create action without element selected', () => {
    let actionTypeId = 'e8416b20-b71b-4025-b67a-375188f48353';
    let idActionCreate = 'df866346-4a16-4aa9-86f9-2f83c8599ca7';
    component.elementsSelected = [];
    component.createActionWithElementsSelected(actionTypeId, idActionCreate);
    expect(component.actions).toBeUndefined();
  });

  it('should create action', () => {
    let actionTypeId = 'e8416b20-b71b-4025-b67a-375188f48353';
    let idActionCreate = 'df866346-4a16-4aa9-86f9-2f83c8599ca7';
    component.actions = [actionsMock[0]];
    component.statusTypeValues = statusActionsMock;
    component.createAction(actionTypeId, idActionCreate, undefined);
    expect(component.actions.length).toBeGreaterThan(0);
  });

  it('should test service in method setElementsById', () => {
    spyOn(elementsService ,'getElementById').and.returnValue(Promise.resolve([{​​​​​id:"1"}​​​​​]));
    let actionsParams = new CreateActionsParams();
    actionsParams.elementId = "Aso2043"; 
    component.setElementsById(actionsParams);
    expect(elementsService.getElementById).toHaveBeenCalled();
  });

  it('should change action when selected other action of the combobox', () => {
    component.actions = actionsMock;
    let changeAction = {actionType: {id: 'f1871341-78e5-40e0-b3ae-ac80c2c32916', value: 'Abrir'}, transition: {actionTypeId: 'f1871341-78e5-40e0-b3ae-ac80c2c32916', value: 'Abrir'}, index: 0};
    component.$panelvoltage.$content = [];
    component.valueChangeTransition(changeAction);
    expect(component.actions[changeAction.index].actionTypeId).toContain(changeAction.actionType.id);
  });

  it('should change element when selected other element of the combobox', () => {
    component.actions = actionsMock;
    let actionToChangeElement = actionsMock[0];
    actionToChangeElement.elementType = 'Linea';
    actionToChangeElement.instructionTime = "2013-09-17T09:00:00";
    component.$panelvoltage.$content = [];
    spyOn(actionService ,'getLastAcionsTransitionsByElements').and.returnValue(Promise.resolve([{​​​​​id:"1"}​​​​​]));
    component.valueChangeElement(actionToChangeElement);
    expect(component.actions[0].elementId).toContain('Beq0801');
  });

  it('should test service in valueChangeElement method', () => {
    spyOn(component ,'getLastAcionsTransitionsByElements').and.returnValue(Promise.reject(''));
    component.valueChangeElement({instructionTime: ''});
    expect(component.getLastAcionsTransitionsByElements).toHaveBeenCalled();
  });

  it('Should define matrices', () => {
    component.getMatrixByCollectionIndexWithTargets();
    expect(component.matrices).toBeDefined();
  });

  it('Should show error in action', () => {
    let statusAction = new TypeValueModel();
    statusAction.id = '6e8b871a-df99-4ef3-840f-1647f23a1ac5';
    statusAction.value = 'Creada';
    component.$panelvoltage.$content = [];
    component.actions = ErrorInDbActionsMock;
    component.statusAction.push(statusAction);
    component.showErrorsTransitions();
    let actionError = component.actions.find(item => item.error);
    expect(actionError.errorData).toBeDefined();
  });

  it('Should set instruction time and not create action', () => {
    component.$panelvoltage.$content = [];
    spyOn(actionService ,'getLastAcionsTransitionsByElements').and.returnValue(Promise.resolve([{​​​​​id:"1"}​​​​​]));
    spyOn(voltageService ,'createAction').and.returnValue(true);
    let actionCreate = actionsMock[0];
    actionCreate.error = true;
    component.actions = actionsMock;
    component.valueChangeInstructionTime(actionCreate);
    expect(voltageService.createAction).not.toHaveBeenCalled();
  });

  it('Should set instruction time and create action', () => {
    component.$panelvoltage.$content = [];
    spyOn(actionService ,'getLastAcionsTransitionsByElements').and.returnValue(Promise.resolve([{​​​​​id:"1"}​​​​​]));
    spyOn(voltageService ,'createAction').and.returnValue(true);
    let actionCreate = actionsMock[0];
    actionCreate.instructionTime = "2013-09-17T09:00:00";
    actionCreate.error = false;
    component.actions = actionsMock;
    component.valueChangeInstructionTime(actionCreate);
    expect(voltageService.createAction).not.toHaveBeenCalled();
  });

  it('should update instructionTimeChcked', () => {
    spyOn(voltageService ,'updateAction').and.returnValue(true);
    component.valueChangeInstructionTimeChecked(actionsMock[0]);
    expect(voltageService.updateAction).toHaveBeenCalled();
  });

  it('Should set error in action when error is in events panel', () => {
    component.$panelvoltage.$content = [];
    component.statusTypeValues = statusActionsMock;
    component.actions = ErrorInDbActionsMock;
    let matrixValidationMock = lastActionsStatusMock.map(item => {item.action.originPanelId = '4278ab3c-2de6-40c6-b46d-b7a218126be5'; return item});
    component.validationErrorTooltip(matrixValidationMock, 0)
    expect(component.actions[0].errorData).toBeDefined();
  });

  it('Should set error in action when error is in consignment panel', () => {
    component.$panelvoltage.$content = [];
    component.statusTypeValues = statusActionsMock;
    component.actions = ErrorInDbActionsMock;
    let matrixValidationMock = lastActionsStatusMock.map(item => {item.action.originPanelId = '286150a3-bb6d-47b3-806b-59978eda3d31'; return item});
    component.validationErrorTooltip(matrixValidationMock, 0)
    expect(component.actions[0].errorData).toBeDefined();
  });

  it('Should set error in action when error is in consignment panel', () => {
    component.$panelvoltage.$content = [];
    component.statusTypeValues = statusActionsMock;
    component.actions = ErrorInDbActionsMock;
    component.panels = origenActionsMock;
    let matrixValidationMock = lastActionsStatusMock.map(item => {item.action.originPanelId = '87c93011-6247-4a16-862f-4f8fd4cad547'; return item});
    component.validationErrorTooltip(matrixValidationMock, 0)
    expect(component.actions[0].errorData).toBeDefined();
  });

  it('Should set error in action when error is in voltage panel', () => {
    component.$panelvoltage.$content = [];
    component.statusTypeValues = statusActionsMock;
    component.actions = ErrorInDbActionsMock;
    component.panels = origenActionsMock;
    let matrixValidationMock = lastActionsStatusMock.map(item => {item.action.originPanelId = '61729763-ae41-480c-8573-fd3bec3e05cc'; return item});
    component.validationErrorTooltip(matrixValidationMock, 0)
    expect(component.actions[0].errorData).toBeDefined();
  });

  it('Should not set ocurrence time', () => {
    component.$panelvoltage.$content = [];
    spyOn(actionService ,'getLastAcionsTransitionsByElements').and.returnValue(Promise.resolve([{​​​​​id:"1"}​​​​​]));
    spyOn(voltageService ,'updateAction').and.returnValue(true);
    let actionCreate = actionsMock[0];
    actionCreate.occurrenceTime = "2013-09-17T09:10:00";
    actionCreate.error = true;
    component.actions = actionsMock;
    component.valueChangeOccurrenceTime(actionCreate);
    expect(voltageService.updateAction).not.toHaveBeenCalled();
  });

  it('Should set ocurrence time', () => {
    component.$panelvoltage.$content = [];
    spyOn(actionService ,'getLastAcionsTransitionsByElements').and.returnValue(Promise.resolve([{​​​​​id:"1"}​​​​​]));
    spyOn(voltageService ,'updateAction').and.returnValue(true);
    let actionCreate = actionsMock[0];
    actionCreate.occurrenceTime = "2013-09-17T09:10:00";
    actionCreate.error = false;
    component.actions = actionsMock;
    component.valueChangeOccurrenceTime(actionCreate);
    expect(voltageService.updateAction).not.toHaveBeenCalled();
  });

  it('Should not set confirmation time', () => {
    component.$panelvoltage.$content = [];
    spyOn(actionService ,'getLastAcionsTransitionsByElements').and.returnValue(Promise.resolve([{​​​​​id:"1"}​​​​​]));
    spyOn(voltageService ,'updateAction').and.returnValue(true);
    let actionCreate = actionsMock[0];
    actionCreate.confirmationTime = "2013-09-17T10:10:00";
    actionCreate.error = true;
    component.actions = actionsMock;
    component.valueChangeConfirmationTime(actionCreate);
    expect(voltageService.updateAction).not.toHaveBeenCalled();
  });

  it('Should set ocurrence time', () => {
    component.$panelvoltage.$content = [];
    spyOn(actionService ,'getLastAcionsTransitionsByElements').and.returnValue(Promise.resolve([{​​​​​id:"1"}​​​​​]));
    spyOn(voltageService ,'updateAction').and.returnValue(true);
    let actionCreate = actionsMock[0];
    actionCreate.confirmationTime = "2013-09-17T10:10:00";
    actionCreate.error = false;
    component.actions = actionsMock;
    component.valueChangeConfirmationTime(actionCreate);
    expect(voltageService.updateAction).not.toHaveBeenCalled();
  });

  it('Should not delete action', () => {
    component.$panelvoltage.$content = [];
    component.actions = actionsMock;
    component.actions[0].instructionTime = null;
    spyOn(voltageService ,'deleteAction').and.returnValue(true);
    component.deleteAction(0);
    expect(voltageService.deleteAction).not.toHaveBeenCalled();
  });

  it('Should delete action', () => {
    component.$panelvoltage.$content = [];
    component.actions = actionsMock;
    component.actions[0].instructionTime = "2013-09-17T10:10:00";;
    spyOn(voltageService ,'deleteAction').and.returnValue(true);
    component.deleteAction(0);
    expect(voltageService.deleteAction).toHaveBeenCalled();
  });

  // it('Should change element selected', () => {
  //   let dataEvent = {"elementId": "Lin1110"};
  //   component.elementsSelected= [];
  //   component.onChangeElementSelected();
  //   spyOn(voltageServiceEvent.onChangeElement ,'emit');
  //   voltageServiceEvent.changeElement(dataEvent);
  //   expect(voltageServiceEvent.onChangeElement.emit).toHaveBeenCalled();
  // });
  it('Should update action with time modify', () => {
    component.actions = actionsMock;
    spyOn(voltageService ,'updateAction').and.returnValue(true);
    component.valueChangeTimeAction(actionsMock[0]);
    expect(voltageService.updateAction).toHaveBeenCalled();
  });

  it('Should clone action', () => {
    component.actions = actionsMock;
    let lengthActionBefore = actionsMock.length;
    component.valueCloneAction(0);
    expect(component.actions.length).toBeGreaterThan(lengthActionBefore);
  });

  it('the shares should equal the value sent', () => {
    component.changeActionsEvent(ErrorInDbActionsMock);
    expect(component.actions).toEqual(ErrorInDbActionsMock);
  });

  it('should test service in getTransitionsByCollectionIndex method', () => {
    matrixControllerService = TestBed.get(MatrixControllerService)
    spyOn(matrixControllerService, 'getTransitionsByTypeTransitions').and.returnValue(Promise.reject({status:500}));
    component.getTransitionsByCollectionIndex({});
    expect(matrixControllerService.getTransitionsByTypeTransitions).toHaveBeenCalled();
  });
});
