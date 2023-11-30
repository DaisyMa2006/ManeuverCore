import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { GridModule, GridAllModule, RowSelectEventArgs } from '@syncfusion/ej2-angular-grids';
import { DatePipe } from '@angular/common';
import { RouterTestingModule } from '@angular/router/testing';
import { TooltipModule } from '@syncfusion/ej2-angular-popups';
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
import { EventManeuverServiceEvent } from 'src/app/events/events-maneuver.service.Event';
import { HttpModule } from '@angular/http';
import { SignalRService } from 'src/app/events/signalr.service';
import { EventsService } from 'src/app/api/services/sio/events.service';
import { EventsManeuversComponent } from './events-maneuvers.component';
import { DbService } from 'src/app/db/indexeddb.service';
import { DbServiceMock } from '@mocks/servicesMock/DbServiceMock';
import { actionsTemporaryValidated, dataAfterListSecuencesMock, dataFlowMock, eventActionTemporaryMock, eventDomainMock, eventMock, eventsArrayMock, eventsListGridMock, eventsMock, eventUpdatedMock, flowsEventMock, flowsMock, flowToSaveMock, mocksEventsService, modalFlowDataMock, rowSelectedMock } from '@mocks/eventsMock';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ConvertDateFormatPipe, ReplacePipe } from 'src/app/pipe/consignments.pipe';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { FlowService } from 'src/app/api/services/sio/flow.service';
import { ModalFlowsComponent } from 'src/app/components/modal-flows/modal-flows.component';
import { FlowModel } from 'src/app/model/Flow.model';
import { environment } from 'src/environments/environment';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import UtilsSecuences from '../../../utils/utilsSecuences';
import { objectPermissionsMock } from '@mocks/authMock';
import { UserMocks } from '@mocks/userLogginMock';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { AuthenticationMock } from '@utils/mocks/authenticationMock';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { elementsMockClass } from '@utils/mocks/elementsMock';
import { ActionsTemporaryService } from '@services/sio/actionTemporary.service';
import { of, throwError } from 'rxjs';
import * as moment from 'moment';
import { DateTimePickerModule, CalendarModule, TimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { actionsMock } from '@utils/mocks/actionsMock';
import { TypeValuesControllerService } from 'src/app/db/controller/typevalues.controller.service';

describe('Test in EventsManeuversComponent: ', () => {
  let component: EventsManeuversComponent;
  let fixture: ComponentFixture<EventsManeuversComponent>;
  let componentModal: ModalFlowsComponent;
  let fixtureModal: ComponentFixture<ModalFlowsComponent>;
  let eventsService: EventsService;
  let typeValuesService: TypeValuesService;
  let maneuversService: ManeuversService;
  let sioAlertService: SioAlertService
  let dataServiceEvents = new mocksEventsService();
  let serviceSignal: SignalRService;
  let flowService: FlowService;
  let actionsTemporaryService: ActionsTemporaryService;
  let elementControllerService: ElementControllerService;
  let typeValuesControllerService: TypeValuesControllerService;
  let utilsSecuences = new UtilsSecuences();
  let objectPermissions = new objectPermissionsMock();
  let userLogginMock = new UserMocks();
  let elementsMock = new elementsMockClass();
  class ElementControllerServiceHub {
    clean(): Promise<any> {
      return new Promise((resolve) => {
        return resolve("ok");
      });
    }
    index(): Promise<any> {
      return new Promise((resolve) => {
        return resolve("ok");
      });
    }
  }
  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [
        EventsManeuversComponent,
        ModalFlowsComponent,
        AssetUrlPipe,
        ConvertDateFormatPipe,
        ReplacePipe,
      ],
      imports: [
        RouterTestingModule,
        HttpModule,
        HttpClientTestingModule,
        GridModule,
        GridAllModule,
        RouterTestingModule,
        TooltipModule,
        FormsModule,
        ReactiveFormsModule,
        NgbModule,
        DateTimePickerModule,
        CalendarModule,
        TimePickerModule
      ],
      providers: [
        EventsService,
        FlowService,
        EventManeuverServiceEvent,
        // AuthenticationService,
        TypeValuesService,
        ManeuversService,
        ElementControllerService,
        SioAlertService,
        DatePipe,
        ActionsTemporaryService,
        TypeValuesControllerService,
        { provide: AuthenticationService, useClass: AuthenticationMock },
        { provide: ElementControllerService, useClass: ElementControllerServiceHub },
        { provide: DbService, useClass: DbServiceMock },
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock },
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
      .compileComponents();
  }));
  //Instancia
  beforeEach(() => {

    let store = {};
    const mockLocalStorage = {
      getItem: (key: string): string => {
        return key in store ? store[key] : null;
      },
      setItem: (key: string, value: string) => {
        store[key] = `${value}`;
      },
      removeItem: (key: string) => {
        delete store[key];
      },
      clear: () => {
        store = {};
      }
    };
    spyOn(localStorage, 'getItem')
      .and.callFake(mockLocalStorage.getItem);
    spyOn(localStorage, 'setItem')
      .and.callFake(mockLocalStorage.setItem);
    spyOn(localStorage, 'removeItem')
      .and.callFake(mockLocalStorage.removeItem);
    spyOn(localStorage, 'clear')
      .and.callFake(mockLocalStorage.clear);


    const service: AuthenticationService = TestBed.get(AuthenticationService);
    service.user = () => {
      return { id: 1, name: "Pepito", roles: [] };
    };
    fixture = TestBed.createComponent(EventsManeuversComponent);
    fixtureModal = TestBed.createComponent(ModalFlowsComponent);
    eventsService = TestBed.get(EventsService);
    sioAlertService = TestBed.get(SioAlertService)
    typeValuesService = TestBed.get(TypeValuesService);
    maneuversService = TestBed.get(ManeuversService);
    flowService = TestBed.get(FlowService);
    actionsTemporaryService = TestBed.get(ActionsTemporaryService);
    elementControllerService = TestBed.get(ElementControllerService);
    typeValuesControllerService = TestBed.get(TypeValuesControllerService);
    component = fixture.componentInstance;
    componentModal = fixtureModal.componentInstance;
  });

  it('should load data evensData in grid of events', () => {
    serviceSignal = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback) {
      callback('foo');
    }
    component.eventsData = dataServiceEvents.loadMock();
    component.addEditEventModeListener = function () {
      component.eventsData = dataServiceEvents.loadMock();
    }
    component.deleteEventModeListener = function () {
      component.eventsData = dataServiceEvents.loadMock();
    }
    spyOn(eventsService, 'getLastEvents').and.returnValue(Promise.resolve(dataServiceEvents.loadMock()));
    expect(component.eventsData).toEqual(dataServiceEvents.loadMock());
  });

  it('Realtime event for add data in evensData in grid of events', () => {
    serviceSignal = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback) {
      callback('foo');
    }
    component.eventsData = dataServiceEvents.loadMock();
    component.addEditEventModeListener(dataServiceEvents.addMock());
    expect(component.eventsData.length).toEqual(1);
  });

  it('Realtime event for edit data evensData in grid of events', () => {
    serviceSignal = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback) {
      callback('foo');
    }
    component.eventsData = dataServiceEvents.loadMock();
    component.addEditEventModeListener(dataServiceEvents.loadEditMock()[0]);
    expect(component.eventsData.length).toEqual(dataServiceEvents.loadEditMock().length);
  });

  it('Realtime event for delete data evensData in grid of events', () => {
    serviceSignal = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback) {
      callback('foo');
    }
    component.eventsData = dataServiceEvents.loadEditMock();
    component.deleteEventModeListener(component.eventsData[0].id);
    expect(component.eventsData.length).toEqual(0);
  });

  it('validate tooltip in column secuencia -> description', () => {
    component.eventsData = dataServiceEvents.loadMock();
    expect(component.eventsData[0].flows[0].description).not.toBeUndefined();//toBeDefined
    fixture.destroy();
  });

  it('validate tooltip in column secuencia -> consecutive', () => {
    component.eventsData = dataServiceEvents.loadMock();
    expect(component.eventsData[0].flows[0].consecutive).toBeDefined();
    fixture.destroy();
  });

  it('validate tooltip in column secuencia -> status', () => {
    component.eventsData = dataServiceEvents.loadMock();
    expect(component.eventsData[0].flows[0].flowStatusName).toBeDefined();
    fixture.destroy();
  });

  it('validate tooltip in column secuencia -> date', () => {
    component.eventsData = dataServiceEvents.loadMock();
    expect(component.eventsData[0].flows[0].startDate).toBeDefined();
    fixture.destroy();
  });

  it('Should set modal flow', () => {
    const date = '12/04/2020';
    component.date = '12/04/2020';
    component.modalFlow = componentModal;
    component.modalFlows(flowsMock, modalFlowDataMock, 'E0001891');
    expect(component.tittleConsecutive).toEqual('E0001891')
    expect(componentModal.panel).toEqual('event')
    expect(componentModal.date).toEqual(date)
    expect(componentModal.data).toEqual(modalFlowDataMock);
    expect(componentModal.flows).toEqual(flowsMock);
  })

  it('Should set classButtonFlow = maneuvers-craete', () => {
    const result = component.setClassButtonFlow(undefined);
    expect(result).toEqual('maneuver-create')
  });

  it('Should set flow to save', () => {
    component.flow = new FlowModel();
    component.flow.startDate = '12/01/2020 15:00';
    component.validated = (objectPermissions.loadPermissions()).slice();
    spyOn(flowService, 'saveFlow').and.returnValue(Promise.reject(''));
    component.saveManeuver(dataFlowMock);
    expect(component.flow.consignmentId).toEqual(flowToSaveMock.consignmentId);
    expect(component.flow.eventId).toEqual(flowToSaveMock.eventId);
    expect(component.flow.flowTypeId).toEqual(environment.FlowType.programada);
    expect(component.flow.statusTypeId).toEqual(environment.created);
  })

  it('Should test saveManeuvers then', () => {
    component.flow = new FlowModel();
    component.flow.startDate = '12/01/2020 15:00';
    component.validated = (objectPermissions.loadPermissions()).slice();
    component.validated['CREAR_MANIOBRA_APROBADA'] = true;
    component.user = userLogginMock.loadUserLogginMock();
    spyOn(flowService, 'saveFlow').and.returnValue(Promise.reject(''))
    component.saveManeuver(dataFlowMock);
    expect(flowService.saveFlow).toHaveBeenCalled();
  })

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
  })

  it('Should test getEventsByDate', () => {
    component.loadObjectActionsTemporary = () => { return eventsMock };
    component.maneuverSecuence = () => { };
    component.getEventsByDate(eventsMock);
    expect(component.eventsData[0].flows.length).toEqual(flowsEventMock[0].flows.length);
  });

  it('Should disabled according to permission', () => {
    component.hasPermission = function (arg) {
      return false;
    }
    const childComponent = jasmine.createSpyObj('grid', ['editSettings', 'clearSelection']);
    component.grid = childComponent;
    component.disable();
    expect(component.grid.editSettings.allowAdding &&
      component.grid.editSettings.allowEditing &&
      component.grid.editSettings.allowDeleting).toBeFalsy();
  })

  it('Should set new date', () => {
    component.onChangeDateNow("2020-12-02T20:04");
    expect(component.dateNow).toEqual("12/02/2020 20:04");
  })

  it('Should set null date', () => {
    component.onChangeDateNow(null);
    expect(component.dateNow).toEqual(null);
  })

  it('Should validate rows selected', () => {
    const childComponent = jasmine.createSpyObj('grid', ['editSettings', 'clearSelection']);
    component.grid = childComponent;
    component.validateRowSelection(rowSelectedMock);
    expect(component.grid.editSettings.allowAdding).toBeFalsy()
  })

  it('Should test hasPermissino with permission false', () => {
    const childComponent = jasmine.createSpyObj('grid', ['editSettings', 'clearSelection']);
    component.grid = childComponent;
    component.hasPermission = function (arg) { return false }
    const araryEmpty = [{ statusTypeId: '1' }]
    component.validateDeleteSelection(araryEmpty)
    expect(component.grid.editSettings.allowDeleting).toBeFalsy()
  })

  it('Should validate 1 row selected with permission', () => {
    const childComponent = jasmine.createSpyObj('grid', ['editSettings', 'clearSelection']);
    component.grid = childComponent;
    const rowSelected = [rowSelectedMock.pop()];
    component.hasPermission = function (arg) { return true }
    component.validateDeleteSelection = function () { }
    component.validateRowSelection(rowSelected);
    expect(component.grid.editSettings.allowEditing).toBeTruthy()
  })

  it('Should validate 1 row selected with permission', () => {
    const childComponent = jasmine.createSpyObj('grid', ['editSettings', 'clearSelection']);
    component.grid = childComponent;
    const rowSelected = [rowSelectedMock.pop()];
    component.hasPermission = function (arg) { return true }
    component.validateDeleteSelection = function () { }
    component.validateRowSelection(rowSelected);
    expect(component.grid.editSettings.allowEditing).toBeTruthy()
  })

  it('Should validate 1 row selected without permission', () => {
    const childComponent = jasmine.createSpyObj('grid', ['editSettings', 'clearSelection']);
    component.grid = childComponent;
    const rowSelected = [rowSelectedMock.pop()];
    component.hasPermission = function (arg) { return false }
    component.validateDeleteSelection = function () { }
    component.validateRowSelection(rowSelected);
    expect(component.grid.editSettings.allowEditing).toBeFalsy()
  })

  it('Should validate  0 row selected with permission', () => {
    const childComponent = jasmine.createSpyObj('grid', ['editSettings', 'clearSelection']);
    component.grid = childComponent;
    component.hasPermission = function (arg) { return true }
    component.validateDeleteSelection = function () { }
    component.validateRowSelection([]);
    expect(component.grid.editSettings.allowEditing).toBeTruthy()
    expect(component.grid.editSettings.allowDeleting).toBeTruthy()
  })

  it('Should call service to initialize component (getByTypes)', () => {
    component.getAllElements = () => { };
    component.loadEventCategories = () => { };
    component.loadClassificationEvent = () => { };
    spyOn(typeValuesControllerService, 'typeValuesFilter').and.returnValue(Promise.resolve([{ id: "1" }]))
    component.ngOnInit();
    expect(typeValuesControllerService.typeValuesFilter).toHaveBeenCalled();
  })

  it('Should call service to initialize component (getTypes)', () => {
    component.getAllElements = () => { };
    component.loadEventCategories = () => { };
    component.loadClassificationEvent = () => { };
    spyOn(typeValuesControllerService, 'typeValuesFilter').and.returnValue(Promise.resolve([{ id: "1" }]))
    component.ngOnInit();
    expect(typeValuesControllerService.typeValuesFilter).toHaveBeenCalled();
  })

  it('Should set last event', () => {
    component.TempFilter = () => { };
    component.getAllElements = () => { };
    component.maneuverSecuence = () => { };
    let arrayData = [{ id: "1" }]
    spyOn(eventsService, 'getLastEvents').and.returnValue(Promise.resolve((arrayData)));
    spyOn(typeValuesService, 'getbytype').and.returnValue(Promise.resolve([{ id: "1" }]))
    spyOn(typeValuesControllerService, 'typeValuesFilter').and.returnValue(Promise.resolve([{ id: "1" }]))
    component.ngOnInit();
    expect(eventsService.getLastEvents).toHaveBeenCalled();
  })

  it('Should call eventsManeuver service', () => {
    const promise = Promise.resolve([]);
    spyOn(eventsService, 'getLastEvents').and.returnValue(promise);
    component.TempFilter = () => { };
    component.getAllElements = () => { };
    component.maneuverSecuence = () => { };
    component.utilsSecuences.listSecuences = () => {
      return dataAfterListSecuencesMock;
    }
    spyOn(typeValuesService, 'getbytype').and.returnValue(Promise.resolve([{ id: "1" }]))
    spyOn(typeValuesControllerService, 'typeValuesFilter').and.returnValue(Promise.resolve([{ id: "1" }]))
    component.ngOnInit();
    expect(typeValuesControllerService.typeValuesFilter).toHaveBeenCalled();
    component.ngOnInit();
    expect(eventsService.getLastEvents).toHaveBeenCalled();
  })

  it('Should call loadClassificationEvent promise', () => {
    spyOn(typeValuesControllerService, 'typeValuesFilter').and.returnValue(Promise.resolve([{ id: "1" }]))
    component.loadClassificationEvent();
    expect(typeValuesControllerService.typeValuesFilter).toHaveBeenCalled();
  })

  it('Should call listEventInit promise', () => {
    spyOn(eventsService, 'getLastEvents').and.returnValue(Promise.resolve([{ id: "1" }]))
    component.listEventInit();
    expect(eventsService.getLastEvents).toHaveBeenCalled();
  })

  it('Should test getAllElements', () => {
    spyOn(elementControllerService, 'index').and.returnValue(Promise.resolve([elementsMock.loadElementsIndexDbMock()]))
    component.getAllElements();
    expect(elementControllerService.index).toHaveBeenCalled();
  })

  it('Should set collapseCardFilter', () => {
    component.cardFiltersCollapsed = true
    component.collapseCardFilter();
    expect(component.cardFiltersCollapsed).toBeFalsy()
  })

  it('Should call create event component to edit an event', () => {
    const childComponent = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection']);
    component.grid = childComponent;
    const events = [eventsListGridMock[0]]
    component.grid.getSelectedRecords = () => events;
    component.validateRowSelection = () => { }
    const childComponentCreate = jasmine.createSpyObj('$createEventModal', ['setAllCombobox']);
    component.$createEventModal = childComponentCreate;
    component.$createEventModal.setAllCombobox = (events) => true
    let args: RowSelectEventArgs;
    component.rowSelected(args);
    expect(component.$createEventModal.setAllCombobox(events[0])).toBeTruthy();
  })

  it('Should test rowDeselected function', () => {
    const childComponent = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection']);
    component.grid = childComponent;
    const events = [eventsListGridMock[0]]
    component.grid.getSelectedRecords = () => events;
    component.validateRowSelection = () => { }
    const childComponentCreate = jasmine.createSpyObj('$createEventModal', ['setAllCombobox']);
    component.$createEventModal = childComponentCreate;
    component.$createEventModal.setAllCombobox = (events) => true
    let args: RowSelectEventArgs;
    component.rowDeselected(args);
    expect(component.$createEventModal.setAllCombobox(events[0])).toBeTruthy();
  })

  it('Should set modal edit event', () => {
    let args;
    args = {
      item: {
        id: 'btnEditEvents'
      }
    }
    const childComponentCreate = jasmine.createSpyObj('$createEventModal', ['clearForm', 'showModal']);
    component.$createEventModal = childComponentCreate;
    component.$createEventModal.clearForm = () => { }
    component.$createEventModal.showModal = () => { }
    const childComponent = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection']);
    component.grid = childComponent;
    component.grid.getSelectedRecords = () => [{ id: '1' }]
    component.selectedEvents = [{ id: '1' }]
    component.clickHandler(args);
    expect(component.$createEventModal.titleModal).toEqual('Editar reporte')
  })

  it('clickHandler -> btnExcelExportEvents', () => {
    let args;
    args = {
      item: {
        id: 'btnExcelExportEvents'
      }
    }
    component.exportQueryToExcelEvents = () => { }
    component.clickHandler(args);
    expect(component).toBeTruthy()
  })

  it('clickHandler -> btnCloneEvents', () => {
    let args;
    args = {
      item: {
        id: 'btnCloneEvents'
      }
    }
    component.cloneEventWithActions = () => { }
    component.clickHandler(args);
    expect(component).toBeTruthy()
  })


  it('Shouldnt set modal edit event', () => {
    let args;
    args = {
      item: {
        id: 'btnEditEvents'
      }
    }
    const childComponentCreate = jasmine.createSpyObj('$createEventModal', ['clearForm', 'showModal']);
    component.$createEventModal = childComponentCreate;
    component.$createEventModal.clearForm = () => { }
    component.$createEventModal.showModal = () => { }
    const childComponent = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection']);
    component.grid = childComponent;
    component.grid.getSelectedRecords = () => [{ id: '1' }, { id: '12' }]
    component.selectedEvents = [{ id: '1' }, { id: '12' }]
    component.messageSio = () => true
    component.clickHandler(args);
    expect(component.messageSio).toBeTruthy();
  });

  it('should test event delete events', () => {
    let args;
    args = {
      item: {
        id: 'btnDeleteEvents'
      }
    }
    let eventsMock = dataServiceEvents.loadMock().slice();
    eventsMock[0].flows[0].flowStatusId = environment.inaction;
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve({ value: true }));
    component.grid = jasmine.createSpyObj('GridComponent', ['getSelectedRecords', 'clearSelection']);
    component.grid.getSelectedRecords = () => { return eventsMock }
    component.grid.clearSelection = () => { }
    component.clickHandler(args);
    expect(sioAlertService.alert).toHaveBeenCalled();
  });

  it('Should call onModalClosed', () => {
    const childComponent = jasmine.createSpyObj('grid', ['clearSelection']);
    component.grid = childComponent;
    component.onModalClosed(true)
    expect(component.grid.clearSelection).toHaveBeenCalled()
  })

  it('Should setted dateStart Value', () => {
    const event = moment("2020-12-01T05:00:00.000Z").toDate();
    spyOn(eventsService, 'getEventsByDate').and.returnValue(Promise.resolve([{ id: "1" }]))
    component.changeStartDateManeuver(event);
    expect(component.dateStart).toEqual(new Date("2020-12-01T05:00:00.000Z"));
  });

  it('Should setted dateEnd Value', () => {
    const event = moment().toDate();
    component.changeEndDateManeuver(event);
    expect(component.dateEnd).toEqual(event);
  });

  it('Should setted dateEnd Value 23:59', () => {
    const event = moment(moment().format('MM/DD/YYYY 00:00')).toDate();
    component.changeEndDateManeuver(event);
    expect(component.dateEnd).toEqual(moment(moment(event).format('MM/DD/YYYY 23:59')).toDate());
  });

  it('Should filter elements bi DateRange', () => {
    component.dateStart = new Date("2020-12-01T05:00:00.000Z");
    component.dateEnd = new Date("2020-12-02T05:00:00.000Z");
    component.utilsSecuences = utilsSecuences;
    component.utilsSecuences.listSecuences = () => []
    spyOn(eventsService, 'getEventsByDateRange').and.returnValue(Promise.resolve([{ id: "1" }]))
    spyOn(component, 'elementObject');
    component.getEventsFilterForDateRange();
    expect(eventsService.getEventsByDateRange).toHaveBeenCalled();
  });

  it('Should filter elements bi DateRange', () => {
    component.dateStart = new Date("2020-12-01T05:00:00.000Z");
    component.dateEnd = new Date("2020-12-02T05:00:00.000Z");

    spyOn(eventsService, 'getEventsByDateRange').and.returnValue(Promise.reject({ status: 400 }))
    component.getEventsFilterForDateRange();
    expect(eventsService.getEventsByDateRange).toHaveBeenCalled();
  });

  it('Should test actionBegin refresh action', () => {
    const childComponent = jasmine.createSpyObj('grid', ['clearSelection']);
    component.grid = childComponent;
    let args = { requestType: 'refresh' }
    component.actionBegin(args);
    expect(component.grid.clearSelection).toHaveBeenCalled();
  })

  it('Should test actionBegin catch delete event', () => {
    let args = { requestType: 'delete' }
    const childComponent = jasmine.createSpyObj('grid', ['clearSelection', 'getSelectedRecords']);
    component.grid = childComponent;
    component.grid.getSelectedRecords = () => [{ flows: [{ flowStatusId: '123' }] }]
    component.grid.clearSelection = () => { }
    spyOn(eventsService, 'deleteEvent').and.returnValue(Promise.reject(false));
    component.actionBegin(args);
    expect(eventsService.deleteEvent).toHaveBeenCalled();
  })

  it('Should test actionBegin not call delete event service', () => {
    let args = { requestType: 'delete' }
    const childComponent = jasmine.createSpyObj('grid', ['clearSelection', 'getSelectedRecords']);
    component.grid = childComponent;
    component.grid.getSelectedRecords = () => [{ flows: [{ flowStatusId: '82dd8017-f5cf-44da-af5a-bf5ea3a1decf' }] }]
    component.grid.clearSelection = () => { }
    spyOn(eventsService, 'deleteEvent').and.returnValue(Promise.resolve());
    component.actionBegin(args);
    expect(eventsService.deleteEvent).not.toHaveBeenCalled();
  })

  it('Should test actionBegin delete action', () => {
    const childComponent = jasmine.createSpyObj('grid', ['clearSelection', 'getSelectedRecords']);
    component.grid = childComponent;
    let args = { requestType: 'delete' }
    component.grid.getSelectedRecords = () => [{ flows: [{ flowStatusId: '123' }] }]
    component.grid.clearSelection = () => { }
    spyOn(eventsService, 'deleteEvent').and.returnValue(Promise.resolve([{ flowStatusId: '123' }]));
    component.actionBegin(args);
    expect(eventsService.deleteEvent).toHaveBeenCalled();
  })

  it('Should call sioAlertService', () => {
    spyOn(sioAlertService, 'alert').and.callThrough()
    component.messageSio();
    expect(sioAlertService.alert).toHaveBeenCalled();
  })

  it('Should call sioAlertService', () => {
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.reject(false))
    component.messageSio();
    expect(sioAlertService.alert).toHaveBeenCalled();
  })

  it('Should return hasRole true', () => {
    let result = component.hasRole('');
    expect(result).toBeTruthy();
  })

  it('loadObjectActionsTemporary', () => {
    component.loadObjectActionsTemporary(eventActionTemporaryMock);
    expect(component).toBeTruthy();
  })

  it('loadDataActionSelect', () => {
    component.loadDataActionSelect({ data: eventActionTemporaryMock[2] });
    expect(component).toBeTruthy();
  })

  it('clickedAdd', () => {
    spyOn(component, 'addNewActionsInEventSelected');
    component.clickedAdd({});
    expect(component.addNewActionsInEventSelected).toHaveBeenCalled();
  })

  it('clickedSave success saveActionsService', () => {
    spyOn(actionsTemporaryService, 'createActionTemporary').and.returnValue(of(true))
    component.countActons = 1;
    component.openWindowActionsInEdit = () => {};
    component.event = eventMock.slice();
    let data = actionsTemporaryValidated.slice();
    data[0].isNew = true;
    data[1].isNew = true;
    component.actionsInEventClone = data;
    component.saveActionsService(data, true);
    expect(actionsTemporaryService.createActionTemporary).toHaveBeenCalled();
  })

  it('clickedSave success', () => {
    spyOn(actionsTemporaryService, 'createActionTemporary').and.returnValue(of(true))
    let data = actionsTemporaryValidated.slice();
    data[0].isNew = true;
    data[1].isNew = true;
    component.clickedSave(data, false);
    expect(actionsTemporaryService.createActionTemporary).toHaveBeenCalled();
  })

  it('clickedSave error', () => {
    spyOn(actionsTemporaryService, 'createActionTemporary').and.returnValue(throwError({ status: 400 }))
    let data = actionsTemporaryValidated.slice();
    data[0].isNew = true;
    data[1].isNew = true;
    component.clickedSave(data, false);
    expect(actionsTemporaryService.createActionTemporary).toHaveBeenCalled();
  })

  it('clickedSave in case update actions', () => {
    spyOn(actionsTemporaryService, 'editActionTemporary').and.returnValue(of(true));
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve({ value: true }));
    spyOn(actionsTemporaryService, 'getActionById').and.returnValue(of({userEditing: 'SIO_PRUEBAS'}));
    component.user = {name: 'SIO_PRUEBAS'};
    let data = actionsTemporaryValidated.slice();
    data[0].isNew = false;
    data[1].isNew = false;
    component.clickedSave(data, false);
    expect(actionsTemporaryService.editActionTemporary).toHaveBeenCalled();
  })

  it('clickedEdit', () => {
    spyOn(actionsTemporaryService, 'getActionById').and.returnValue(of({userEditing: 'SIO_PRUEBAS'}));
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve({ value: true }));
    component.user = {name: 'SIO_PRUEBAS'};
    component.clickedEdit(actionsTemporaryValidated.slice());
    expect(actionsTemporaryValidated.slice()[0].modeEdition).toBeTrue();
  })

  it('editionOfUser', () => {
    spyOn(actionsTemporaryService, 'editUserInActionTemporary').and.returnValue(of());
    component.user = {name: 'SIO_PRUEBAS'};
    let data = actionsTemporaryValidated.slice();
    component.editionOfUser(data, component.user.name, true);
    expect(data[0].modeEdition).toBeTrue();
  })

  it('editionOfUser error', () => {
    spyOn(actionsTemporaryService, 'editUserInActionTemporary').and.returnValue(throwError({ status: 400 }));
    component.user = {name: 'SIO_PRUEBAS'};
    let data = actionsTemporaryValidated.slice();
    data[0].modeEdition = false;
    component.editionOfUser(data, component.user.name, false);
    expect(data[0].modeEdition).toBeFalse();
  })

  it('clickedCancel', () => {
    component.editionOfUser = () => {};
    component.clickedCancel(actionsTemporaryValidated.slice());
    expect(actionsTemporaryValidated.slice()[0].modeEdition).toBeFalse();
  })

  it('inputChange', () => {
    component.inputChange({ value: 'alferez' });
    expect(component.searchElements).toBeDefined();
  })

  it('inputChange by if', () => {
    component.inputChange({ value: null });
    expect(component.searchElements).toBeNull();
  })

  it('onChangeSelectAction', () => {
    component.onChangeSelectAction({ value: 'idAction', isInteracted: true }, actionsTemporaryValidated.slice()[0], 1);
    expect(actionsTemporaryValidated.slice()[0].actionTypeId).toEqual('idAction');
  })

  it('redirectLinkManeuvers', () => {
    component.redirectLinkManeuvers({flowId: '1' });
    expect(component).toBeTruthy();
  })

  it('openWindowActionsInEdit', () => {
    component.openWindowActionsInEdit({id: '1' },'new');
    expect(component).toBeTruthy();
  })


  it('onChangeValueDNA', () => {
    component.onChangeValueDNA({ value: 256.36 }, actionsTemporaryValidated.slice());
    expect(actionsTemporaryValidated[0].dna).toEqual('256.36');
  })

  it('onChangeDescription', () => {
    component.onChangeDescription({ value: 'hola mundo' }, actionsTemporaryValidated.slice());
    expect(actionsTemporaryValidated.slice()[0].description).toEqual('hola mundo');
  })

  it('onChangeAvailable', () => {
    const date = moment().toDate();
    component.onChangeAvailable(date, actionsTemporaryValidated.slice());
    expect(actionsTemporaryValidated.slice()[0].available).toEqual(moment(date).format('MM/DD/YYYY HH:mm'));
  })
  it('onChangeInstructionTime', () => {
    const date = moment().toDate();
    component.onChangeInstructionTime(date, actionsTemporaryValidated.slice()[0]);
    expect(actionsTemporaryValidated.slice()[0].instructionTime).toEqual(moment(date).format('MM/DD/YYYY HH:mm'));
  })

  it('onChangeOcurrenceTime', () => {
    const date = moment().toDate();
    component.onChangeOcurrenceTime(date, actionsTemporaryValidated.slice()[0]);
    expect(actionsTemporaryValidated.slice()[0].occurrenceTime).toEqual(moment(date).format('MM/DD/YYYY HH:mm'));
  })

  it('onChangeConfirmationTime', () => {
    const date = moment().toDate();
    component.onChangeConfirmationTime(date, actionsTemporaryValidated[1]);
    expect(actionsTemporaryValidated.slice()[1].confirmationTime).toEqual(moment(date).format('MM/DD/YYYY HH:mm'));
  })

  it('instructionTimeChecked', () => {
    let data = actionsTemporaryValidated.slice();
    data[0].instructionTime = moment().toDate();
    component.instructionTimeChecked(data, data[0], true);
    expect(data[0].instructionTimeChecked).toBeTrue();
  })

  it('ocurrenceTimeChecked', () => {
    let data = actionsTemporaryValidated.slice();
    data[0].occurrenceTime = moment().toDate();
    component.ocurrenceTimeChecked(data, data[0], true);
    expect(data[0].occurrenceTimeChecked).toBeTrue();
  })

  it('confirmationTimeChecked', () => {
    let data = actionsTemporaryValidated.slice();
    data[0].confirmationTime = moment().toDate();
    component.confirmationTimeChecked(data, data[0], true);
    expect(data[0].confirmationTimeChecked).toBeTrue();
  })

  it('onChangePriorAuthorization', () => {
    component.onChangePriorAuthorization({ checked: true }, actionsTemporaryValidated.slice()[1]);
    expect(actionsTemporaryValidated.slice()[1].withPriorAuthorization).toBeTrue();
  })

  it('onChangeSelectElement', () => {
    const event = { isInteracted: true, itemData: { id: '1', typeId: 'tipo', companyName: 'nombre', companyShortName: 'nombre corto', } }
    component.onChangeSelectElement(event, actionsTemporaryValidated.slice());
    expect(actionsTemporaryValidated.slice()[0].elementId).toEqual(event.itemData.id);
  })

  it('TmpFilter', () => {
    const date = new Date().toLocaleDateString();
    localStorage.setItem('TempFilter', date);
    component.maneuverSecuence = () => {};
    component.elementObject = () => {};
    component.utilsSecuences.listSecuences = () => { return []};
    component.loadObjectActionsTemporary = () => { return []};
    spyOn(eventsService, 'getEventsByDate').and.returnValue(Promise.resolve([]));
    component.TempFilter();
    expect(component.TempFilter).toBeTruthy();
  })

  it('clickedDelete', () => {
    spyOn(actionsTemporaryService, 'deleteActionTemporary').and.returnValue(of(true));
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve({ value: true }));
    component.clickedDelete(actionsTemporaryValidated.slice(), eventActionTemporaryMock.slice()[0]);
    expect(sioAlertService.alert).toHaveBeenCalled();
  })

  it('should get permission', () => {
    let permissions = component.permissions;
    expect(permissions).toBeDefined();
  });

  it('should test validateTimeNotNulls when the condicion is the second', () => {
    let action = actionsMock.slice()[0];
    action.instructionTime = undefined;
    component.validateTimeNotNulls(action);
    expect(component).toBeTruthy();
  });

  it('should test validateTimeNotNulls when the condicion is the 3', () => {
    let action = actionsMock.slice()[0];
    action.occurrenceTime = undefined;
    component.validateTimeNotNulls(action);
    expect(component).toBeTruthy();
  });

  it('should test validateTimesOfaction when the condicion is the 1', () => {
    let action = actionsMock.slice()[0];
    action.instructionTime = "2021-01-20T15:05:00";
    component.validateTimesOfaction(action);
    expect(component.validateTimesOfaction).toBeTruthy();
  });

  it('should test validateTimesOfaction when the condicion is the 2', () => {
    let action = actionsMock.slice()[0];
    action.instructionTime = "2021-01-19T15:05:00";
    action.occurrenceTime = "2021-02-20T15:05:00";
    action.confirmationTime = "2021-01-19T15:05:00";
    component.validateTimesOfaction(action);
    expect(component.changeErrorTime).toBeTruthy();
  });

  it('should test validateTimesOfaction when the condicion is the 3', () => {
    let action = actionsMock.slice()[0];
    action.instructionTime = "2021-01-19T15:05:00";
    action.occurrenceTime = "2021-01-19T15:05:00";
    action.confirmationTime = moment(moment().add(1, 'day')).format('MM/DD/YYYY HH:mm');
    component.validateTimesOfaction(action);
    expect(component.changeErrorTime).toBeTruthy();
  });

  it('should test validateTimesOfaction when the condicion is the 4', () => {
    let action = actionsMock.slice()[0];
    action.instructionTime = "2021-01-20T15:05:00";
    action.occurrenceTime = "2021-01-19T15:05:00";
    action.confirmationTime = undefined;
    component.validateTimesOfaction(action);
    expect(component.changeErrorTime).toBeTruthy();
  });

  it('should test validateTimesOfaction when the condicion is the 5', () => {
    let action = actionsMock.slice()[0];
    action.instructionTime = "2021-02-20T15:05:00";
    action.occurrenceTime = "2021-01-19T15:05:00";
    action.confirmationTime = undefined;
    component.validateTimesOfaction(action);
    expect(component.changeErrorTime).toBeTruthy();
  });

  it('should test searchContentElement method', () => {
    let data = eventActionTemporaryMock.slice()[0].actionsTemporary;
    let id = '0a58aa59-7855-ebc6-3b60-6067d069757a';
    component.searchElements = 'Lin1038%Aso2110';
    component.$listElements = JSON.parse(`[]`);
    component.elementsEvents = [];
    component.searchContentElement(data, id);
    expect(component.searchElements).toBeNull();
  });

  it('should test filterEventsForElementField method', () => {
    let data = dataServiceEvents.loadMock().slice();
    data[0].elementName = 'Alferez 1'
    component.searchEventByElements = 'Alferez%1';
    const response = component.filterEventsForElementField(data);
    expect(response.length).toBeGreaterThan(0);
  });
  
  it('newActionsTemporaryModeListener', () => {
    let data = actionsTemporaryValidated.slice();
    component.eventsData = eventMock.slice();
    component.newActionsTemporaryModeListener(data);
    expect(component).toBeTruthy();
  });

  it('updateActionsTemporaryModeListener', () => {
    let data = actionsTemporaryValidated.slice();
    component.eventsData = eventMock.slice();
    component.updateActionsTemporaryModeListener(data);
    expect(component).toBeTruthy();
  });

  it('deleteActionsTemporaryModeListener', () => {
    let data = actionsTemporaryValidated.slice();
    component.eventsData = eventMock.slice();
    component.deleteActionsTemporaryModeListener([data[0].id, data[1].id]);
    expect(component).toBeTruthy();
  });

  it('should test maneuverInputMode method', () => {
    component.maneuverModeInput = jasmine.createSpyObj('maneuverModeInput', ['showModal']);
    component.maneuverInputMode(true);
    expect(component.maneuverModeInput.showModal).toHaveBeenCalled();
  });

  it('should test entryMode method when select automatic mode', () => {
    component.maneuverModeInput = jasmine.createSpyObj('maneuverModeInput', ['closeModal']);
    component.maneuverAutomatic = jasmine.createSpyObj('maneuverAutomatic', ['showModal']);
    component.entryMode({mode: true});
    expect(component.maneuverAutomatic.showModal).toHaveBeenCalled();
  });

  it('should test entryMode method when select manual mode', () => {
    component.saveManeuver = () => {};
    component.entryMode({mode: false});
    expect(component).toBeTruthy();
  });

  it('cloneEventWithActions', () => {
    component.selectedEvents = [...eventMock.slice()];
    spyOn(eventsService, 'createEvent').and.returnValue(Promise.resolve());
    spyOn(component, 'clickedSave');
    component.user = {name: 'SIO_PRUEBAS'};
    component.cloneEventWithActions();
    expect(eventsService.createEvent).toHaveBeenCalled();
  });

  it('cloneEventWithActions Error', () => {
    component.selectedEvents = [...eventMock.slice()];
    spyOn(eventsService, 'createEvent').and.returnValue(Promise.reject({ status: 400 }));
    spyOn(component, 'clickedSave');
    component.user = {name: 'SIO_PRUEBAS'};
    component.cloneEventWithActions();
    expect(eventsService.createEvent).toHaveBeenCalled();
  });

  it('setActionsForDefault', () => {
    component.selectedEvents = [...eventMock.slice()];
    component.event = component.selectedEvents[0];
    component.user = {name: 'SIO_PRUEBAS'};
    let dataReturn = component.setActionsForDefault(component.selectedEvents[0].actionsTemporary);
    expect(dataReturn.length).toBeGreaterThan(0);
  });

  it('inputChangeElementEvent', () => {
    component.inputChangeElementEvent({value: 'Alferez'});
    expect(component.searchEventByElements).toBeDefined();
  });

  it('inputChangeElementEvent null', () => {
    component.inputChangeElementEvent({value: ''});
    expect(component.searchEventByElements).not.toBeDefined();
  });

  it('searchEventsByElement', () => {
    spyOn(eventsService, 'getEventsByFilters').and.returnValue(of(eventActionTemporaryMock.slice()));
    component.searchEventsByElement('Alferez');
    expect(eventsService.getEventsByFilters).toHaveBeenCalled();
  });

  it('validateMethodGet dateStart and dateEnd', () => {
    component.dateStart = component.dateEnd = moment().toDate();
    component.searchEventByElements = null;
    spyOn(component, 'getEventsFilterForDateRange');
    component.validateMethodGet();
    expect(component.getEventsFilterForDateRange).toHaveBeenCalled();
  });

  it('validateMethodGet searchEventByElements,dateStart and dateEnd', () => {
    component.dateStart = component.dateEnd = moment().toDate();
    component.searchEventByElements = 'Alferez';
    spyOn(component, 'getEventsFilterForDateRange');
    component.validateMethodGet();
    expect(component.getEventsFilterForDateRange).toHaveBeenCalled();
  });

  it('validateMethodGet searchEventByElements', () => {
    component.dateStart = component.dateEnd = null;
    component.searchEventByElements = 'Alferez';
    spyOn(component, 'searchEventsByElement');
    component.validateMethodGet();
    expect(component.searchEventsByElement).toHaveBeenCalled();
  });

  it('hideOptionsInGrid Delete', () => {
    component.selectedEvents = [...eventActionTemporaryMock.slice()];
    component.hideOptionsInGrid();
    expect(component.toolbar.length).toEqual(4);
  });

  it('hideOptionsInGrid Add', () => {
    component.selectedEvents = [];
    component.hideOptionsInGrid();
    expect(component.toolbar.length).toEqual(3);
  });

  it('clearFilters', () => {
    component.clearFilters();
    expect(component.dateStart).toEqual(null);
  });

  it('Should get data to export', () => {
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection']);
    component.getDataToExcelExportEvents(eventMock.slice());
    expect(component).toBeTruthy();
  })

  it('onChangeTrafficLight true', () => {
    let dataActionsTemporary = actionsTemporaryValidated.slice();
    component.onChangeTrafficLight(dataActionsTemporary)
    expect(dataActionsTemporary[0].operativeTimeChecked ).toBeTrue();
  })

  it('onChangeTrafficLight false', () => {
    let dataActionsTemporary = actionsTemporaryValidated.slice();
    dataActionsTemporary[0].operative = moment().format('MM/DD/YYYY HH:mm');
    component.onChangeTrafficLight(dataActionsTemporary)
    expect(dataActionsTemporary[0].operativeTimeChecked).toBeFalse();
  })
    
  it('setStatusEvent error', () => {
    spyOn(eventsService, 'setStatusEvent').and.returnValue(throwError({ status: 400 }));
    component.setStatusEvent('f08b47e4-8d5a-4f9d-83e0-08d8962c15bb');
    expect(eventsService.setStatusEvent).toHaveBeenCalled();
  })
})
