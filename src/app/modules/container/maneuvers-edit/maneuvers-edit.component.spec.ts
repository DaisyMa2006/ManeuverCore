// import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

// import { ManeuversEditComponent } from './maneuvers-edit.component';
// import { ReplacePipe } from 'src/app/pipe/consignments.pipe';
// import { RouterTestingModule } from '@angular/router/testing';
// import { HttpModule } from '@angular/http';
// import { HttpClientTestingModule } from '@angular/common/http/testing';
// import { ElementControllerServiceMock } from '@mocks/servicesMock/elementControllerServiceMock';
// import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
// import { FlowService } from 'src/app/api/services/sio/flow.service';
// import { FlowServiceMock } from '@mocks/servicesMock/flowServiceMock';
// import { DbServiceMock } from '@mocks/servicesMock/DbServiceMock';
// import { DbService } from 'src/app/db/indexeddb.service';
// import { MatrixControllerService } from 'src/app/db/controller/matrix.controller.service';
// import { MatrixControllerServiceMock } from '@mocks/servicesMock/matrixControllerServiceMock';
// import { AuthenticationService } from 'src/app/auth/authentication.service';
// import { ActionsServiceEvent } from 'src/app/events/actions.service.Event';
// import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
// import { FlowServiceEvent } from 'src/app/events/flow.service.Event';
// import { UserServiceEvent } from 'src/app/events/user.service.Event';
// import { FlowsMocks } from '@mocks/flowMock';
// import { SignalRService } from 'src/app/events/signalr.service';
// import { FlowModel } from 'src/app/model/Flow.model';
// import { UserModel } from 'src/app/model/user.model';
// import { AssetUrlPipe } from 'src/app/asset-url.pipe';
// import { FlowSelectableElementService } from 'src/app/api/services/sio/flowSelectableElement.service';
// import { FlowSelectableElementServiceMock } from '@mocks/servicesMock/flowSelectableElementServiceMock';
// import { EventManeuverServiceEvent } from 'src/app/events/events-maneuver.service.Event';
// import { UserMocks } from '@mocks/userLogginMock';
// import { TypicalFlowService } from 'src/app/api/services/sio/typical-flow.service';
// import { TypicalFlowServiceMock } from '@mocks/servicesMock/typicalFlowServiceMock';
// import { TypeValuesServiceMock } from '@mocks/servicesMock/typeValuesServiceMock';
// import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
// import { ActivatedRoute, convertToParamMap, Router } from '@angular/router';
// import { of } from 'rxjs';
// import { environment } from 'src/environments/environment';
// import { elementsIndexDbMock, elementsMock, elementsMockClass, elementsOfCneZone, subSystemsMock } from '@mocks/elementsMock';
// import { EventsService } from 'src/app/api/services/sio/events.service';
// import { ElementsService } from 'src/app/api/services/sio/elements.service';
// import { statusMock } from '@mocks/statusMock';
// import { actionsMock, actionsOperativeAndNotOperative, actionsToAvailable, actionValidate, ErrorInDbActionsMock } from '@mocks/actionsMock';
// import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
// import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
// import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
// import { ActionService } from 'src/app/api/services/sio/action.service';
// import { AuthenticationMock } from '@utils/mocks/authenticationMock';
// require('jquery-ui-dist/jquery-ui');
// const $ = require('jquery');

// describe('ManeuversEditComponent', () => {
//   let component: ManeuversEditComponent;
//   let fixture: ComponentFixture<ManeuversEditComponent>;
//   let flowServices: FlowService;
//   let flowTypicalServices: TypicalFlowService;
//   let serviceSignal: SignalRService;
//   let router: Router;
//   let userServiceMock = new UserServiceEvent();
//   let flowSelectableService: FlowSelectableElementService;
//   let eventManeuverServiceEvent: EventManeuverServiceEvent;
//   let typeValuesService: TypeValuesService;
//   let eventsService: EventsService;
//   let elementsService: ElementsService;
//   let service: AuthenticationService;
//   let sioAlertService: SioAlertService;
//   let userLogginMock = new UserMocks();
//   let actionService: ActionService;
//   beforeEach(waitForAsync(() => {
//     TestBed.configureTestingModule({
//       declarations: [ManeuversEditComponent,
//         ReplacePipe,
//         AssetUrlPipe
//       ],
//       imports: [
//         RouterTestingModule,
//         HttpModule,
//         HttpClientTestingModule
//       ],
//       providers: [
//         { provide: TypicalFlowService, useClass: TypicalFlowServiceMock },
//         { provide: ElementControllerService, useClass: ElementControllerServiceMock },
//         { provide: FlowService, useClass: FlowServiceMock },
//         { provide: DbService, useClass: DbServiceMock },
//         { provide: TypeValuesService, useClass: TypeValuesServiceMock },
//         { provide: MatrixControllerService, useClass: MatrixControllerServiceMock },
//         { provide: FlowSelectableElementService, useClass: FlowSelectableElementServiceMock },
//         { provide: AuthenticationService, useClass: AuthenticationMock },
//         {
//           provide: ActivatedRoute, useValue: {
//             snapshot: {
//               paramMap: convertToParamMap(
//                 {
//                   id: 'C0097843',
//                   actualStatus: 'Aprobada',
//                   dateFilter: '2013-09-16T17:00:00',
//                   consignmentGroup: null,
//                   flow: '466882ce-0ac4-4fb9-15f3-08d7f6ac4aee',
//                   panel: 'maneuvers'
//                 })
//             }
//           }
//         },
//         // AuthenticationService,
//         ActionsServiceEvent,
//         EventManeuverServiceEvent,
//         FlowServiceEvent,
//         UserServiceEvent,
//         EventsService,
//         ElementsService,
//         SioAlertService,
//         SignalRService,
//         { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock },
//       ],
//       schemas: [
//         NO_ERRORS_SCHEMA,
//         CUSTOM_ELEMENTS_SCHEMA
//       ]
//     })
//       .compileComponents();
//   }));

//   beforeEach(() => {
//     fixture = TestBed.createComponent(ManeuversEditComponent);
//     component = fixture.componentInstance;
//     service = TestBed.get(AuthenticationService);
//     service.user = () => {
//       return userLogginMock.loadUserLogginMock();
//     };
//     let flows = new FlowsMocks();
//     flowServices = TestBed.get(FlowService);
//     typeValuesService = TestBed.get(TypeValuesService);
//     spyOn(flowServices, 'getFlowById').and.returnValue(of(flows.loadFlowMock()));
//     spyOn(flowServices, 'update').and.returnValue(Promise.resolve(flows.loadFlowMock()));
//     flowSelectableService = TestBed.get(FlowSelectableElementService);
//     serviceSignal = TestBed.get(SignalRService);
//     serviceSignal.broadCastListener = function (any, callback, component) {
//       callback('foo');
//     }
//     component.editModeListenerUser = function () {
//       component.flow = new FlowModel();
//     }
//     component.connectedUsersListener = function () {
//       let user: Array<UserModel> = new Array<UserModel>();
//       userServiceMock.updateConnectedUsers(user);
//     }
//     flowTypicalServices = TestBed.get(TypicalFlowService);
//     spyOn(flowTypicalServices, 'getTypicalFlowById').and.returnValue(of(flows.loadFlowTypicalMock()));
//     spyOn(flowTypicalServices, 'updateTypical').and.returnValue(Promise.resolve(flows.loadFlowTypicalMock()));
//     eventManeuverServiceEvent = TestBed.get(EventManeuverServiceEvent);
//     // spyOn(eventManeuverServiceEvent, 'peticionOpenModalEvent').and.returnValue('test');
//     spyOn(eventManeuverServiceEvent, 'cancelOnSelectTree');
//     const sectionTimesComponent = jasmine.createSpyObj('SectionTimesComponent', ['setStartDatesInEdit', 'changeValueDescription', 'consecutive', 'setChangeEndDate']);
//     component.$sectionTimes = sectionTimesComponent;
//     const dragComponent = jasmine.createSpyObj('DraggableEditComponent', ['getTransitionsByAction','valueChangeFlowStatus','changeEndDateTemplate','valueChangeScheduledStartDateFlow','valueChangeStartDate','hiddenFilter', 'updateDragActions', 'getTransitionsByAction']);
//     component.$draggableEdit = dragComponent;
//     spyOn(component['createUtils'], 'checkCompletedField').and.returnValue(Promise.resolve(true));
//     spyOn(component['actionsServiceEvent'], 'change');
//     router = TestBed.get(Router);
//     spyOn(router, 'navigate');
//   });

//   it('should create ManeuversEditComponent', () => {
//     expect(component).toBeTruthy();
//   });

//   it('should create element with service', () => {
//     let mockElements = [{ "flowId": "382f410e-5d0d-449a-7a34-08d818b0a794", "elementId": "Aso0334" }];
//     flowSelectableService.createElementsForFlow(mockElements).then((data) => {
//       expect(data).toBeTruthy();
//     });
//   });

//   it('setTemplateValuesEvent in maneuvers edit', () => {
//     let flows = new FlowsMocks();
//     component.flowId = 'dfg45d454g4d5';
//     component.setTemplateValuesEvent();
//     expect(component.flow).toEqual(flows.loadFlowMock());
//   });

//   it('should init ManeuversEditComponent', () => {
//     let flows = new FlowsMocks();
//     component.ngOnInit();
//     expect(component.flow).toEqual(flows.loadFlowMock());
//   });

//   it('setTemplateValuesStatus in maneuvers edit', () => {
//     let flows = new FlowsMocks();
//     component.flowId = 'dfjer45';
//     component.flow = flows.loadFlowMock();
//     component.setTemplateValuesStatus();
//     expect(component.flowStatus).toBeDefined();
//   });

//   it('fn clearForm in maneuvers edit option maneuvers', () => {
//     component.ngOnInit();
//     component.typePanel = 'maneuvers';
//     component.hasPermission = () => { return false }
//     spyOn(component, "setTemplateValues");
//     component.clearForm();
//     expect(component.setTemplateValues).toHaveBeenCalled();
//   });

//   it('fn clearForm in maneuvers edit option typicalsFlows', () => {
//     component.ngOnInit();
//     component.typePanel = 'typicalsFlows';
//     spyOn(component, "setTemplateValuesTypicals");
//     component.clearForm();
//     expect(component.setTemplateValuesTypicals).toHaveBeenCalled();
//   });

//   it('fn clearForm in maneuvers edit option event', () => {
//     component.ngOnInit();
//     component.typePanel = 'event';
//     component.hasPermission = () => { return false }
//     spyOn(component, "setTemplateValuesEvent");
//     component.clearForm();
//     expect(component.setTemplateValuesEvent).toHaveBeenCalled();
//   });

//   it('changeFieldsActions in maneuvers edit', () => {
//     let flows = new FlowsMocks();
//     component.flow = flows.loadFlowMock();
//     component.initialFlow = flows.loadFlowMock();
//     component.changeFieldsActions({ test: null });
//     expect(component.changeFlow).toBe(false);
//   });

//   it('valueChangeActions in maneuvers edit', () => {
//     let flows = new FlowsMocks();
//     component.flow = flows.loadFlowMock();
//     component.actions = flows.loadFlowMock().actions;
//     component.valueChangeActions(component.actions);
//     expect(component.flow.actions).toEqual(component.actions);
//   });

//   it('disabledButtonSave in maneuvers edit', () => {
//     component.disabledButtonSave(true);
//     expect(component.disableSaveTemplate).toEqual(true);
//   });

//   it('receiveActionsTimeInEdit in maneuvers edit', () => {
//     component.receiveActionsTimeInEdit(true);
//     expect(component.actionsModelTimeAutomatic).toEqual(true);
//   });

//   it('receiveValueChangeStartDate in maneuvers edit', () => {
//     let flows = new FlowsMocks();
//     component.flow = flows.loadFlowMock();
//     const event = { startDateManeuver: component.flow.startDate, endDateManeuver: component.flow.endDate, index: 1 };
//     component.receiveValueChangeStartDate(event);
//     expect(component.$draggableEdit.valueChangeStartDate).toHaveBeenCalled();
//   });

//   it('receiveValueChangeStartDateFlow in maneuvers edit', () => {
//     let flows = new FlowsMocks();
//     component.flow = flows.loadFlowMock();
//     const event = { scheduledStartDate: component.flow.scheduledStartDate, endDateManeuver: component.flow.endDate, index: 1 };
//     component.receiveValueChangeStartDateFlow(event);
//     expect(component.$draggableEdit.valueChangeScheduledStartDateFlow).toHaveBeenCalled();
//   });

//   it('receiveActualstatus in maneuvers edit', () => {
//     let flows = new FlowsMocks();
//     component.flow = flows.loadFlowMock();
//     component.initialFlow = flows.loadFlowMock();
//     const event = { scheduledStartDate: component.flow.scheduledStartDate, endDateManeuver: component.flow.endDate, index: 1, status: component.flow.statusTypeId };
//     component.receiveActualstatus(event.status);
//     expect(component.$draggableEdit.valueChangeFlowStatus).toHaveBeenCalled();
//   });

//   it('receiveChangeEndDateTemplate in maneuvers edit', () => {
//     component.receiveChangeEndDateTemplate();
//   });

//   it('unlockedActions in maneuvers edit', () => {
//     let flows = new FlowsMocks();
//     component.unlockedActions(flows.loadFlowMock().actions[0]);
//     expect(component).toBeTruthy();
//   });

//   it('isPriorAuthorization in maneuvers edit', () => {
//     const event = { checked: true };
//     component.isPriorAuthorization(event);
//     expect(component.PriorAuthorizationIsOn).toEqual(true);
//   });

//   it('hiddenFilter in maneuvers edit', () => {
//     const event = { checked: true };
//     component.hiddenFilter(event);
//     expect(component.$draggableEdit.hiddenFilter).toHaveBeenCalled();
//   });

//   it('dataToCompareTypicalAction in maneuvers edit', () => {
//     const event = { locked: true, typeTimeAssociated: null, ControlVQ: null, causeStatus: null };
//     component.dataToCompareTypicalAction(event);
//   });

//   it('priorAuthorizationActionSelected in maneuvers edit', () => {
//     const event = { checked: true };
//     component.priorAuthorizationActionSelected(event.checked);
//     expect(component.PriorAuthorizationIsOn).toEqual(true);
//   });

//   it('changeValidationTime in maneuvers edit', () => {
//     const event = { checked: true };
//     let flows = new FlowsMocks();
//     component.flow = flows.loadFlowMock();
//     component.changeValidationTime(event);
//     expect(component.flow.removeTimeValidation).toEqual(true);
//   });

//   it('changeEndDate in maneuvers edit', () => {
//     let flows = new FlowsMocks();
//     component.flow = flows.loadFlowMock();
//     component.changeEndDate(new Date());
//     expect(component.flow.endDate).toBeDefined();
//   });

//   it('receiveSendChangeDates in maneuvers edit', () => {
//     let flows = new FlowsMocks();
//     component.flow = flows.loadFlowMock();
//     component.initialFlow = flows.loadFlowMock();
//     const event = { startDateManeuver: component.flow.startDate, endDateManeuver: component.flow.endDate }
//     component.receiveSendChangeDates(event);
//     expect(component.flow.endDate).toEqual(event.endDateManeuver);
//   });

//   it('receiveRealStartDateManeuver in maneuvers edit', () => {
//     let flows = new FlowsMocks();
//     component.flow = flows.loadFlowMock();
//     component.initialFlow = flows.loadFlowMock();
//     const event = { startDateManeuver: component.flow.startDate, endDateManeuver: component.flow.endDate }
//     component.receiveRealStartDateManeuver(event.startDateManeuver);
//     expect(component.flow.realStartDate).toEqual(event.startDateManeuver);
//   });

//   it('receiveRealEndDateManeuver in maneuvers edit', () => {
//     let flows = new FlowsMocks();
//     component.flow = flows.loadFlowMock();
//     component.initialFlow = flows.loadFlowMock();
//     const event = { startDateManeuver: component.flow.startDate, endDateManeuver: component.flow.endDate }
//     component.receiveRealEndDateManeuver(event.endDateManeuver);
//     expect(component.flow.realEndDate).toEqual(event.endDateManeuver);
//   });

//   it('receiveDescription in maneuvers edit', () => {
//     let flows = new FlowsMocks();
//     component.flow = flows.loadFlowMock();
//     component.initialFlow = flows.loadFlowMock();
//     component.receiveDescription({ value: 'test flowDescription' });
//     expect(component.flow.description).toContain('test flowDescription');
//   });

//   it('updateTypicalFlow in maneuvers edit', () => {
//     component.changeFlow = true;
//     let flows = new FlowsMocks();
//     let elements = new elementsMockClass();
//     component.elements = elements.loadElements();
//     component.flow = flows.loadFlowTypicalMock();
//     component.elementId = 'Beq0376';
//     component.actions = flows.loadFlowTypicalMock().actions.slice();
//     component.actions = component.actions.map(action => {
//       action.transitions = [{ id: '1' }];
//       return action;
//     });
//     const childComponent = jasmine.createSpyObj('$draggableEdit', ['currentElements']);
//     component.$draggableEdit = childComponent;
//     component.$draggableEdit.actions = component.actions;
//     component.updateTypicalFlow();
//     expect(component.changeFlow).toEqual(true);
//   });

//   it('searchLockedActions in maneuvers edit', () => {
//     component.changeFlow = true;
//     let flows = new FlowsMocks();
//     component.flow = flows.loadFlowMock();
//     component.actions = flows.loadFlowMock().actions;
//     // let actionsIds = component.actions.map(action => action.id);
//     component.searchLockedActions(flows.loadFlowMock().actions);
//     expect(component).toBeTruthy();
//   });

//   it('should redirect maneuvers to link', () => {
//     component.typePanel = 'maneuvers';
//     component.panelDash = null;
//     component.redirectLink(null);
//     expect(router.navigate).toHaveBeenCalledWith(['/maniobras/tablero-control-ejecuciones']);
//   });

//   it('should redirect event to link', () => {
//     component.typePanel = 'event';
//     component.panelDash = null;
//     component.redirectLink(null);
//     expect(router.navigate).toHaveBeenCalledWith(['/maniobras/eventos']);
//   });

//   it('should redirect dashboard to link', () => {
//     component.panelDash = 'dashboard';
//     component.redirectLink(null);
//     expect(router.navigate).toHaveBeenCalledWith(['/maniobras/dashboard']);
//   });

//   it('should redirect typicalsFlows to link', () => {
//     component.typePanel = 'typicalsFlows';
//     component.panelDash = null;
//     component.redirectLink(null);
//     expect(router.navigate).toHaveBeenCalledWith(['/maniobras/tipicas']);
//   });

//   it('should init userEditingFlow', () => {
//     serviceSignal = TestBed.get(SignalRService);
//     serviceSignal.broadCastListener = function (any, callback) {
//       callback('foo');
//     }
//     let flows = new FlowsMocks();
//     component.flow = flows.loadFlowMock();
//     component.userEditingFlow({ 'userEditing': 'DAVID ALVAREZ' });
//     expect(component.flow.userEditing).toEqual('DAVID ALVAREZ');
//   });

//   it('should init userEditingFlow for else', () => {
//     serviceSignal = TestBed.get(SignalRService);
//     serviceSignal.broadCastListener = function (any, callback) {
//       callback('foo');
//     }
//     let flows = new FlowsMocks();
//     component.flow = flows.loadFlowMock(); +
//       spyOn(component, 'setTemplateValuesEvent');
//     component.userEditingFlow({ 'userEditing': null });
//     expect(component.setTemplateValuesEvent).toHaveBeenCalled();
//   });

//   it('should get matrix cause panel', () => {
//     let data = [{ typeOriginId: '454df5drf1f', typeTargetId: environment.actionOriginPanelIdConsignments }];
//     spyOn(typeValuesService, 'getDependenciesMatrix').and.returnValue(Promise.resolve(data));
//     component.getMatrixCausePanel('maneuvers');
//     expect(typeValuesService.getDependenciesMatrix).toHaveBeenCalled();
//   });

//   it('should not get matrix cause panel', () => {
//     spyOn(typeValuesService, 'getDependenciesMatrix').and.returnValue(Promise.reject({ status: 500 }));
//     spyOn(component, 'userMessages');
//     component.getMatrixCausePanel('maneuvers');
//     expect(typeValuesService.getDependenciesMatrix).toHaveBeenCalled();
//   });

//   it('should not get systems', () => {
//     spyOn(typeValuesService, 'getbytype').and.returnValue(Promise.reject({ status: 500 }));
//     component.getSystems();
//     expect(typeValuesService.getbytype).toHaveBeenCalled();
//   });

//   it('should not get MatrixActionCause', () => {
//     spyOn(typeValuesService, 'getDependenciesMatrix').and.returnValue(Promise.reject({ status: 500 }));
//     component.getMatrixActionCause();
//     expect(typeValuesService.getDependenciesMatrix).toHaveBeenCalled();
//   });

//   it('should not get MatrixDetailedCausesSystems', () => {
//     spyOn(typeValuesService, 'getDependenciesMatrix').and.returnValue(Promise.reject({ status: 500 }));
//     component.getMatrixDetailedCausesSystems();
//     expect(typeValuesService.getDependenciesMatrix).toHaveBeenCalled();
//   });

//   it('should get panel id', () => {
//     let responseIds = [{ id: environment.actionOriginPanelIdEvents, panel: 'event' },
//     { id: environment.actionOriginPanelIdTypicals, panel: 'typicalsFlows' },
//     { id: null, panel: '' }];
//     responseIds.forEach(responseId => {
//       let panelId = component.getPanelId(responseId.panel);
//       expect(panelId).toEqual(responseId.id);
//     });
//   });

//   it('should cancel when selected tree', () => {
//     component.cancelOnSelectTree();
//     expect(eventManeuverServiceEvent.cancelOnSelectTree).toHaveBeenCalled();
//   });

//   it('should test setTemplateValuesTypicals', () => {
//     component.typicalFlowId = 'dfg45d454g4d5';
//     component.setTemplateValuesTypicals();
//     expect(flowTypicalServices.getTypicalFlowById).toHaveBeenCalled();
//   });

//   it('should get subsystem', () => {
//     let flows = new FlowsMocks();
//     eventsService = TestBed.get(EventsService);
//     spyOn(eventsService, 'getEventById').and.returnValue(Promise.resolve({ elementId: '1' }));
//     elementsService = TestBed.get(ElementsService);
//     spyOn(elementsService, 'getElementById').and.returnValue(Promise.resolve(elementsIndexDbMock.slice()[3]));
//     spyOn(elementsService, 'getSubsystems').and.returnValue(Promise.resolve([{ elements: [elementsIndexDbMock.slice()[1]] }]));
//     component.partnersElements = elementsMock.slice();
//     component.flow = JSON.parse(JSON.stringify(flows.loadFlowMock()));
//     component.flow.eventId = '56cb1854-3df7-465c-b66e-08d8cc6cd152';
//     component.getSubsystems();
//     expect(component.partnersElements.length).toBeGreaterThanOrEqual(0);
//   });

//   it('should not get subsystems', () => {
//     let flows = new FlowsMocks();
//     component.flow = JSON.parse(JSON.stringify(flows.loadFlowMock()));
//     component.flow.eventId = '56cb1854-3df7-465c-b66e-08d8cc6cd152';
//     eventsService = TestBed.get(EventsService);
//     spyOn(eventsService, 'getEventById').and.returnValue(Promise.resolve({ elementId: '1' }));
//     elementsService = TestBed.get(ElementsService);
//     spyOn(elementsService, 'getElementById').and.returnValue(Promise.reject({ status: 500 }));
//     component.getSubsystems();
//     expect(eventsService.getEventById).toHaveBeenCalled();
//   });

//   it('should test getTransitionByAction method', () => {
//     let dataActions = [{ transitions: {} }];
//     let flows = new FlowsMocks();
//     component.flow = JSON.parse(JSON.stringify(flows.loadFlowMock()));
//     component.getTransitionByAction(dataActions);
//     expect(component).toBeTruthy();
//   });

//   it('should set title', () => {
//     typeValuesService = TestBed.get(TypeValuesService);
//     spyOn(typeValuesService, 'getTemplateStatus').and.returnValue(Promise.resolve(statusMock.slice()));
//     let flows = new FlowsMocks();
//     const sectionTimesComponent = jasmine.createSpyObj('SectionTimesComponent', ['setStartDatesInEdit', 'changeValueDescription', 'consecutive', 'setChangeEndDate']);
//     component.$sectionTimes = sectionTimesComponent;
//     component.$sectionTimes.onChangeTemplateStatusEdit = () => { };
//     component.flow = JSON.parse(JSON.stringify(flows.loadFlowMock()));
//     component.statusTemplate('');
//     expect(component.statusTemplateTitle).toBeUndefined();
//   });

//   it('should get permission', () => {
//     let permissions = component.permissions;
//     expect(permissions).toBeDefined();
//   });

//   it('should test hasPermission method', () => {
//     spyOn(service, "hasUserPermissions").and.returnValue(true);
//     component.hasPermission(environment.permissions.AGRUPAR_CONSIGNACIONES);
//     expect(service.hasUserPermissions).toHaveBeenCalled();
//   });

//   it('should validate role', () => {
//     spyOn(service, "hasUserRoles").and.returnValue(true);
//     component.hasRole(environment.rolEditFlow);
//     expect(service.hasUserRoles).toHaveBeenCalled();
//   });

//   it('should disable button save of template', () => {
//     component.receiveDisabledButtonSaveAdd(true);
//     expect(component.disableSaveTemplate).toBeTruthy();
//   });

//   it('should test receiveDataElementsEmit method', () => {
//     const childComponent = jasmine.createSpyObj('DraggableEditComponent', ['currentElements']);
//     component.$draggableEdit = childComponent;
//     component.$draggableEdit.currentElements = () => { };
//     let elements = elementsMock.slice();
//     spyOn(component, 'setElementsForFlowOFDb');
//     component.receiveDataElementsEmit(elements);
//     expect(component.setElementsForFlowOFDb).toHaveBeenCalled();
//   });

//   it('should call method createNewActionsOperativeOrNotOperative', () => {
//     component.typePanel = 'events';
//     spyOn(component, 'createNewActionsOperativeOrNotOperative');
//     component.updateFlowByPanel();
//     expect(component.createNewActionsOperativeOrNotOperative).toHaveBeenCalled();
//   });

//   it('should call method updateTypicalFlow', () => {
//     component.typePanel = 'typicalsFlows';
//     spyOn(component, 'updateTypicalFlow');
//     component.updateFlowByPanel();
//     expect(component.updateTypicalFlow).toHaveBeenCalled();
//   });

//   it('should not updateFlow when the actions has erros', () => {
//     const childComponent = jasmine.createSpyObj('DraggableEditComponent', ['validateTransitionsWhenUpdateFlow']);
//     component.$draggableEdit = childComponent;
//     component.$draggableEdit.validateTransitionsWhenUpdateFlow = () => { return Promise.resolve(actionsMock.slice()) };
//     let flows = new FlowsMocks();
//     component.flow = JSON.parse(JSON.stringify(flows.loadFlowMock()));
//     component.flow.statusTypeId = environment.validated;
//     spyOn(flowSelectableService, 'createElementsForFlow').and.returnValue(Promise.resolve(true));
//     component.elementsForPersistInDB = [{ elementId: '1' }];
//     component.updateFlow();
//     expect(component).toBeTruthy();
//   });

//   it('should updateFlow when the status of maneuver is approved', () => {
//     const childComponent = jasmine.createSpyObj('DraggableEditComponent', ['validateTransitionsWhenUpdateFlow']);
//     component.$draggableEdit = childComponent;
//     let actions = actionsMock.slice();
//     let actionsResolve = actions.map(action => { action.error = false; return action });
//     component.$draggableEdit.validateTransitionsWhenUpdateFlow = () => { return Promise.resolve(actionsResolve) };
//     let flows = new FlowsMocks();
//     component.flow = JSON.parse(JSON.stringify(flows.loadFlowMock()));
//     component.flow.statusTypeId = environment.approved;
//     spyOn(flowSelectableService, 'createElementsForFlow').and.returnValue(Promise.resolve(true));
//     component.elementsForPersistInDB = [{ elementId: '1' }];
//     component.updateFlow();
//     expect(component).toBeTruthy();
//   });

//   it('should updateFlow when the status of maneuver is inaction', () => {
//     const childComponent = jasmine.createSpyObj('DraggableEditComponent', ['validateTransitionsWhenUpdateFlow']);
//     component.$draggableEdit = childComponent;
//     let actions = actionsMock.slice();
//     let actionsResolve = actions.map(action => { action.error = false; return action });
//     component.$draggableEdit.validateTransitionsWhenUpdateFlow = () => { return Promise.resolve(actionsResolve) };
//     let flows = new FlowsMocks();
//     component.flow = JSON.parse(JSON.stringify(flows.loadFlowMock()));
//     component.flow.statusTypeId = environment.inaction;
//     component.getTransitions = () => { };
//     component.updateFlow();
//     expect(component).toBeTruthy();
//   });

//   it('should updateFlow when the status of maneuver is canceled', () => {
//     const childComponent = jasmine.createSpyObj('DraggableEditComponent', ['validateTransitionsWhenUpdateFlow']);
//     component.$draggableEdit = childComponent;
//     let actions = actionsMock.slice();
//     let actionsResolve = actions.map(action => { action.error = false; return action });
//     component.$draggableEdit.validateTransitionsWhenUpdateFlow = () => { return Promise.resolve(actionsResolve) };
//     let flows = new FlowsMocks();
//     component.flow = JSON.parse(JSON.stringify(flows.loadFlowMock()));
//     component.flow.statusTypeId = environment.cancelledStatus;
//     component.getTransitions = () => { };
//     component.updateFlow();
//     expect(component).toBeTruthy();
//   });

//   it('should not updateFlow when the validateTransitions return a error in the actions', () => {
//     const childComponent = jasmine.createSpyObj('DraggableEditComponent', ['validateTransitionsWhenUpdateFlow']);
//     component.$draggableEdit = childComponent;
//     component.$draggableEdit.validateTransitionsWhenUpdateFlow = () => { return Promise.resolve(ErrorInDbActionsMock.slice()) };
//     $.fn.modal = () => { }
//     $.fn.show = () => { }
//     $.fn.draggable = () => { }
//     component.updateFlow();
//     expect(component).toBeTruthy();
//   });

//   it('should not updateFlow when the validateTransitions return for the catch', () => {
//     const childComponent = jasmine.createSpyObj('DraggableEditComponent', ['validateTransitionsWhenUpdateFlow']);
//     component.$draggableEdit = childComponent;
//     component.$draggableEdit.validateTransitionsWhenUpdateFlow = () => { return Promise.reject(true) };
//     component.updateFlow();
//     expect(component).toBeTruthy();
//   });

//   it('should create new action', () => {
//     let actionsToCreate = actionsMock.slice();
//     actionsToCreate[0].isNew = true;
//     let actions = component.createNewActions(actionsToCreate);
//     expect(actions.length).toBeGreaterThanOrEqual(0);
//   });

//   it('should test event consignmentListEmit', () => {
//     component.$consignmentSummary = jasmine.createSpyObj('ConsignmentSummaryComponent', ['consigmentDatesForAffectation']);;
//     component.$consignmentSummary.consigmentDatesForAffectation = () => {};
//     component.consignmentListEmit(true);
//     expect(component.consignmentList).toBeTruthy();
//   });

//   it('should test setNullActionValueToCompare', () => {
//     component.initialActions = actionsMock.slice();
//     component.typePanel = 'events';
//     component.lastActions = actionsMock.slice();
//     spyOn(component, 'dataToCompareManeuverAction');
//     component.setNullActionValueToCompare();
//     expect(component.dataToCompareManeuverAction).toHaveBeenCalled();
//   });

//   it('should test setNullActionValueToCompare when panel is typicalsFlows', () => {
//     component.initialActions = actionsMock.slice();
//     component.typePanel = 'typicalsFlows';
//     component.lastActions = actionsMock.slice();
//     spyOn(component, 'dataToCompareTypicalAction');
//     component.setNullActionValueToCompare();
//     expect(component.dataToCompareTypicalAction).toHaveBeenCalled();
//   });

//   it('should test event of button', () => {
//     component.compareChangesForm = () => { return true }
//     let url = ['/maniobras/detalle-consignaciones/maneuvers/', [{ consecutive: '1' }], '', '', ''];
//     component.buttonReturnBoardControl(true, url);
//     expect(component).toBeTruthy();
//   });

//   it('should test event of button 1', () => {
//     component.compareChangesForm = () => { return false }
//     let url = {
//       panel: 'maneuvers',
//       consignmentId: 'C0097843',
//       data: {},
//       dataGridReport: {},
//       dateConsult: '05-05-2021'
//     }
//     spyOn(router, 'navigateByUrl');
//     component.buttonReturnBoardControl(false, url);
//     expect(router.navigateByUrl).toHaveBeenCalled();
//   });

//   it('should test event of button 2', () => {
//     component.compareChangesForm = () => { return false }
//     let url = null;
//     component.redirectLink = () => { };
//     spyOn(component, 'redirectLink');
//     component.buttonReturnBoardControl(false, url);
//     expect(component.redirectLink).toHaveBeenCalled();
//   });

//   it('should delete flow when panel is not typicalsFlows', () => {
//     component.typePanel = 'event';
//     spyOn(flowServices, 'deleteFlow').and.returnValue(Promise.resolve(true));
//     let flows = new FlowsMocks();
//     component.flow = JSON.parse(JSON.stringify(flows.loadFlowMock()));
//     component.redirectLink = () => { };
//     component.deleteFlowAlert();
//     expect(flowServices.deleteFlow).toHaveBeenCalled();
//   });

//   it('should delete flow when panel is not typicalsFlows and service return a error 400', () => {
//     component.typePanel = 'event';
//     spyOn(flowServices, 'deleteFlow').and.returnValue(Promise.reject({ status: 400 }));
//     let flows = new FlowsMocks();
//     component.flow = JSON.parse(JSON.stringify(flows.loadFlowMock()));
//     component.redirectLink = () => { };
//     component.deleteFlowAlert();
//     expect(flowServices.deleteFlow).toHaveBeenCalled();
//   });

//   it('should delete flow when panel is not typicalsFlows and service return a error 404', () => {
//     component.typePanel = 'event';
//     spyOn(flowServices, 'deleteFlow').and.returnValue(Promise.reject({ status: 404 }));
//     let flows = new FlowsMocks();
//     component.flow = JSON.parse(JSON.stringify(flows.loadFlowMock()));
//     component.redirectLink = () => { };
//     component.deleteFlowAlert();
//     expect(flowServices.deleteFlow).toHaveBeenCalled();
//   });

//   it('should set element for to persist in db', () => {
//     component.elementsPersistInDb('Beq1547');
//     expect(component.elementsForPersistInDB).toEqual('Beq1547');
//   });

//   it('should set partnerElements with elements new', () => {
//     let flows = new FlowsMocks();
//     component.flow = JSON.parse(JSON.stringify(flows.loadFlowMock()));
//     component.flow.additionalElements = [{ id: 'Beq1547' }];
//     component.partnersElements = [{ id: 'Aso1252' }];
//     component.setElementsForFlowOFDb();
//     expect(component.partnersElements.length).toBeGreaterThan(1);
//   });

//   it('should test onClickActionGroup method when this.numberActionSelected != numberActionSelected', () => {
//     component.actionsByGroupAction = [{ typeId: '1', actions: [] }];
//     component.numberActionSelected = 0;
//     component.onClickActionGroup(1, 1);
//     expect(component.actionGroupSelected.length).toEqual(0);
//   });

//   it('should test onClickActionGroup method when this.numberActionSelected != numberActionSelected 1', () => {
//     component.actionsByGroupAction = [{ typeId: '1', actions: [] }];
//     component.numberActionSelected = 0;
//     component.onClickActionGroup(undefined, 1);
//     expect(component.actionGroupSelected).toEqual(environment.type_values.actionsTypical);
//   });

//   it('should test onClickActionGroup method when this.numberActionSelected == numberActionSelected 1', () => {
//     component.actionsByGroupAction = [{ typeId: '1', actions: [] }];
//     component.numberActionSelected = 0;
//     component.onClickActionGroup(0, 0);
//     component.actionGroupSelected = undefined
//     expect(component.actionGroupSelected).toBeUndefined();
//   });

//   it('should test service when them return for the catch', () => {
//     spyOn(typeValuesService, 'getbytype').and.returnValue(Promise.reject({ status: 500 }));
//     component.getActionsByGroupAction('');
//     expect(typeValuesService.getbytype).toHaveBeenCalled();
//   });

//   it('should set short name in actions', () => {
//     let actionsGroup = [{ value: 'CONTROL VQ  (MANUAL)', description: 'CONTROL VQ  (MANUAL) [VQ MANUAL]' }]
//     let actionsWithShortName = component.getActionsWithShortName(actionsGroup);
//     expect(actionsWithShortName[0].description).toEqual('VQ MANUAL');
//   });

//   it('should test hideShowElements method', () => {
//     const childComponent = jasmine.createSpyObj('DraggableEditComponent', ['hideShowCardElements']);
//     component.$draggableEdit = childComponent;
//     component.$draggableEdit.hideShowCardElements = () => { };
//     spyOn(component.$draggableEdit, 'hideShowCardElements');
//     component.hideShowElements();
//     expect(component.$draggableEdit.hideShowCardElements).toHaveBeenCalled();
//   });

//   it('should call the show method of the modal cloneManeuvers', () => {
//     const childComponent = jasmine.createSpyObj('CloneManeuverComponent', ['show']);
//     component.$cloneManeuver = childComponent;
//     component.$cloneManeuver.show = () => { };
//     component.flow = { startDate: '10/03/2021' };
//     component.typePanel = 'event';
//     spyOn(component.$cloneManeuver, 'show');
//     component.cloneManeuver();
//     expect(component.$cloneManeuver.show).toHaveBeenCalled();
//   });

//   it('should change edit mode', () => {
//     component.flow = { userEditing: '', id: '1' }
//     component.hasPermission = function () { return true }
//     component.isEditing = true;
//     flowServices = TestBed.get(FlowService);
//     spyOn(flowServices, 'setUserEditing').and.returnValue(Promise.resolve(true));
//     component.changeEditMode();
//     expect(flowServices.setUserEditing).toHaveBeenCalled();
//   });

//   it('should not change edit mode when the service return for the catch', () => {
//     component.flow = { userEditing: '', id: '1' }
//     component.hasPermission = function () { return true }
//     component.isEditing = true;
//     flowServices = TestBed.get(FlowService);
//     spyOn(flowServices, 'setUserEditing').and.returnValue(Promise.reject({ status: 500 }));
//     component.changeEditMode();
//     expect(flowServices.setUserEditing).toHaveBeenCalled();
//   });

//   it('should not change edit mode when the service return for the catch', () => {
//     component.flow = { userEditing: 'Juan', id: '1' }
//     component.isEditing = false;
//     component.changeEditMode();
//     expect(component).toBeTruthy();
//   });

//   it('should updateCneZoneEvent for typicalsFlows', () => {
//     spyOn(component, 'updateTypicalFlow');
//     component.updateCneZoneEvent();
//     expect(component.updateTypicalFlow).toHaveBeenCalled();
//   });

//   it('should set all elements of DB', () => {
//     component.allElementsInDbEvent([{ id: '1' }]);
//     expect(component.allElements.length).toBeGreaterThan(0);
//   });

//   it('should create new actions operative', () => {
//     component.actions = actionsToAvailable.slice();
//     const childModalActions = jasmine.createSpyObj('$createActionsOperativesModal', ['showModal']);
//     component.$createActionsOperativesModal = childModalActions;
//     component.allElements = [{
//       "id": "Bah5500",
//       "elementTypeId": "BahiaLinea",
//       "elementName": "BL HIDROMONTAÑITAS A RIOGRANDE 1 110 kV",
//       "elementCompanyName": "CELSIA COLOMBIA S.A. E.S.P.",
//       "elementCompanyShortName": "CELSIA COLOMBIA",
//       "cano": 'zona cano'
//     }];
//     spyOn(component, 'getDataForCreateActions').and.returnValue(Promise.resolve({ dataForOperativeAction: [{ id: '1' }], dataForNotOperativeAction: [] }));
//     component.createNewActionsOperativeOrNotOperative();
//     expect(component.getDataForCreateActions).toHaveBeenCalled();
//   });

//   it('should create new actions operative and not operative', () => {
//     component.actions = actionsToAvailable.slice();
//     const childModalActions = jasmine.createSpyObj('$createActionsOperativesModal', ['showModal']);
//     component.$createActionsOperativesModal = childModalActions;
//     component.allElements = [{
//       "id": "Bah5500",
//       "elementTypeId": "BahiaLinea",
//       "elementName": "BL HIDROMONTAÑITAS A RIOGRANDE 1 110 kV",
//       "elementCompanyName": "CELSIA COLOMBIA S.A. E.S.P.",
//       "elementCompanyShortName": "CELSIA COLOMBIA",
//       "cano": 'zona cano'
//     }];
//     spyOn(component, 'getDataForCreateActions').and.returnValue(Promise.resolve({ dataForOperativeAction: [], dataForNotOperativeAction: [] }));
//     component.createNewActionsOperativeOrNotOperative();
//     expect(component.getDataForCreateActions).toHaveBeenCalled();
//   });

//   it('should not create new actions', () => {
//     const chilComponentHistorical = jasmine.createSpyObj('CreateActionHistoricalComponent', ['setDefaultOriginValue', 'setNewActionFromNewActionButton']);
//     component.actions = [];
//     component.createNewActionsOperativeOrNotOperative();
//     expect(component).toBeTruthy();
//   });

//   it('should test getDataForCreateActions method when actionsDisponible and actionsIndisponible has actions', () => {
//     actionService = TestBed.get(ActionService);
//     spyOn(actionService, 'filterActions').and.returnValue(Promise.resolve(actionsOperativeAndNotOperative.slice()));
//     elementsService = TestBed.get(ElementsService);
//     spyOn(elementsService, 'getSubsystems').and.returnValue(Promise.resolve(subSystemsMock.slice()));
//     let actionsInDisponible = [actionsToAvailable.slice()[0]];
//     let actionsDisponible = [actionsToAvailable.slice()[1]];
//     component.getDataForCreateActions(actionsDisponible, actionsInDisponible);
//     expect(actionService.filterActions).toHaveBeenCalled();
//     expect(elementsService.getSubsystems).toHaveBeenCalled();
//   });

//   it('should set actions operative', () => {
//     let actionsOperative = actionsOperativeAndNotOperative.slice();
//     actionsOperative[0].elementCausingId = 'Bah1091';
//     component.typePanel = 'event';
//     let actionsOperativeCreate = component.setActionsOperative(actionsOperative, [actionsToAvailable.slice()[1]]);
//     expect(actionsOperativeCreate.length).toBeGreaterThan(0);
//   });

//   it('should set actions not operative', () => {
//     component.allElements = elementsOfCneZone.slice();
//     let actionsIndisponible = actionsOperativeAndNotOperative.slice()[0];
//     actionsIndisponible.cano = 'ZONA COPEY';
//     actionsIndisponible.elementId = 'Lin0468';
//     component.typePanel = 'maneuvers'
//     const childComponent = jasmine.createSpyObj('$draggableEdit', ['getTransitionsByAction']);
//     component.$draggableEdit = childComponent;
//     component.$draggableEdit.getTransitionsByAction = function () { return [{ id: environment.noOperativo }]; }
//     let actionsNotOperative = component.setActionsNotOperative(actionsIndisponible, subSystemsMock);
//     expect(actionsNotOperative.length).toBeGreaterThan(0);
//   });

//   it('should create actions operative in flow', () => {
//     let actionsTocreateMock = actionsOperativeAndNotOperative.slice();
//     let actionsOperatives = {
//       dataForOperativeAction: [{ actionsToCreate: [actionsTocreateMock[1]], idActionDisponible: '4cc78285-9af0-cd2c-1c86-5b6c25afb044' }],
//       dataForNotOperativeAction: [{ actionsToCreate: [actionsTocreateMock[0]], idActionInDisponible: '513381c7-167d-0064-5e1b-a625798ab87d' }]
//     }
//     component.actions = actionsToAvailable.slice();
//     const childComponent = jasmine.createSpyObj('$draggableEdit', ['getTransitionsByAction']);
//     component.$draggableEdit = childComponent;
//     component.$draggableEdit.elements = elementsMock.slice();
//     component.createActionsOperatives(actionsOperatives);
//     expect(component.saveNewActionsOperative).toBeTruthy();
//   });

//   it('validate Action single', () => {
//     let actionEvent = actionsMock.slice();
//     component.$draggableEdit = jasmine.createSpyObj('$draggableEdit', ['updateFieldsService']);
//     component.$draggableEdit.indexActionForChangeCnd = -1;
//     component.validateAction(actionEvent[0]);
//     expect(component.$draggableEdit.updateFieldsService).not.toHaveBeenCalled();
//   });

//   it('Not validate Action single', () => {
//     component.$draggableEdit = jasmine.createSpyObj('$draggableEdit', ['updateFieldsService']);
//     component.$draggableEdit.indexActionForChangeCnd = -1;
//     component.validateAction(actionValidate);
//     expect(component.$draggableEdit.updateFieldsService).toHaveBeenCalled();
//   });
// });
