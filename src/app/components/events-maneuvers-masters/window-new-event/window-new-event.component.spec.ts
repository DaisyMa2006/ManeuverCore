import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { AuthenticationService } from '@auth/authentication.service';
import { DatetimeComponent } from '@components/datetime/datetime.component';
import { environment } from '@environments/environment';
import { ActionsTemporaryService } from '@services/sio/actionTemporary.service';
import { EventsService } from '@services/sio/events.service';
import { ExceptionLogBitacoraService } from '@services/sio/exception-log-bitacora.service';
import { LoadingScreenService } from '@services/sio/loading-screen.service';
import { DatetimeKendoComponent } from '@shared/components/datetimeKendo/datetime.component';
import { SioAlertService } from '@shared/services/sio-alerts.service';
import { RadioButtonComponent } from '@syncfusion/ej2-angular-buttons';
import { MultiSelectComponent } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxComponent } from '@syncfusion/ej2-angular-inputs';
import { actionsMock } from '@utils/mocks/actionsMock';
import { objectPermissionsMock } from '@utils/mocks/authMock';
import { elementsIndexDbMock } from '@utils/mocks/elementsMock';
import { actionsTemporaryValidated, actionsTemporaryValidatedForDefault, eventActionTemporaryMock, eventMock, eventsMock } from '@utils/mocks/eventsMock';
import { BitacoraControllerServiceMock } from '@utils/mocks/servicesMock/bitacoraMockService';
import { DbServiceMock } from '@utils/mocks/servicesMock/DbServiceMock';
import { statusEventMock } from '@utils/mocks/statusMock';
import * as moment from 'moment';
import { of, throwError } from 'rxjs';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
import { TypeValuesControllerService } from 'src/app/db/controller/typevalues.controller.service';
import { DbService } from 'src/app/db/indexeddb.service';
import { SignalRService } from 'src/app/events/signalr.service';
import { WindowNewEvent } from './window-new-event.component';

describe('WindowNewEvent', () => {
  let component: WindowNewEvent;
  let fixture: ComponentFixture<WindowNewEvent>;
  let eventsService: EventsService;
  let elementControllerService: ElementControllerService;
  let actionsTemporaryService: ActionsTemporaryService;
  let service: AuthenticationService;
  let objectPermissions = new objectPermissionsMock();
  let serviceSignal: SignalRService;
  let sioAlertService: SioAlertService;
  let typeValuesControllerService: TypeValuesControllerService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WindowNewEvent ],
      imports: [
        HttpModule,
        HttpClientTestingModule,
        RouterTestingModule
      ],
      providers: [
        SioAlertService,
        ElementControllerService,
        LoadingScreenService,
        EventsService,
        AuthenticationService,
        ActionsTemporaryService,
        TypeValuesControllerService,
        { provide: DbService, useClass: DbServiceMock },
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(WindowNewEvent);
    eventsService = TestBed.get(EventsService);
    elementControllerService = TestBed.get(ElementControllerService);
    actionsTemporaryService = TestBed.get(ActionsTemporaryService);
    service = TestBed.get(AuthenticationService);
    serviceSignal = TestBed.get(SignalRService);
    sioAlertService = TestBed.get(SioAlertService);
    typeValuesControllerService = TestBed.get(TypeValuesControllerService);
    serviceSignal.broadCastListener = function (any, callback) { callback([]); };
    service.user = () => { return { id: 1, name: "Pepito", roles: []};};
    service.objectPermissions = () => { return objectPermissions.loadPermissions().slice()};
    component = fixture.componentInstance;
  });

  it('should create', () => {
    spyOn(elementControllerService,'index').and.returnValue(Promise.resolve(elementsIndexDbMock));
    spyOn(typeValuesControllerService,'typeValuesFilter').and.returnValue(Promise.resolve(statusEventMock));
    spyOn(eventsService,'getEventById').and.returnValue(Promise.resolve(eventMock));
    component.actionsTemporary = eventActionTemporaryMock.slice();
    component.updateActionsTemporaryModeListener = function () {
      component.actionsTemporary = actionsTemporaryValidated.slice();
    }
    component.newActionsTemporaryModeListener = function () {
      component.actionsTemporary = actionsTemporaryValidated.slice();
    }
    component.deleteActionsTemporaryModeListener = function () {
      component.actionsTemporary = actionsTemporaryValidated.slice();
    }
    component.updateUserAtionsTemporaryModeListener = function (actionsTemporaryValidated) {
      component.actionsTemporary = actionsTemporaryValidated.slice();
    }

    // component.ngAfterViewInit = () => {};
    component.ngOnInit();
    component.ngAfterViewInit();
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('loadEnableDeafult', () => {
    component.loadEnableDeafult();
    expect(component.actionsEvents.length).toBeGreaterThan(0);
  });

  it('newActionsTemporaryModeListener', () => {
    component.event = eventsMock[0];
    spyOn(eventsService, 'setStatusEvent').and.returnValue(of(true));
    component.user = {name: 'Sio_Pruebas01'};
    component.actionsTemporary = [];
    let actionsMock = actionsTemporaryValidated.slice();
    component.event.id = "311a6b02-3346-43c1-4ba1-08d98d7c2c1b";
    actionsMock[0].userEditing = actionsMock[1].userEditing = 'Sio_Pruebas01';
    component.newActionsTemporaryModeListener(actionsTemporaryValidated.slice());
    expect(component.actionsTemporary.length).toEqual(1);
  });

  it('newActionsTemporaryModeListener with data actionsTemporary []', () => {
    component.event = eventsMock[0];
    spyOn(eventsService, 'setStatusEvent').and.returnValue(of(true));
    component.user = {name: 'Sio_Pruebas01'};
    component.actionsTemporary = [actionsTemporaryValidated.slice()];
    let actionsMock = actionsTemporaryValidated.slice();
    actionsMock[0].userEditing = actionsMock[1].userEditing = 'Sio_Pruebas01';
    component.newActionsTemporaryModeListener(actionsTemporaryValidated.slice());
    expect(component.actionsTemporary.length).toEqual(1);
  });

  it('updateActionsTemporaryModeListener', () => {
    component.event = eventsMock[0];
    spyOn(eventsService, 'setStatusEvent').and.returnValue(of(true));
    component.user = {name: 'Sio_Pruebas01'};
    component.massProcessingAllA = true;
    component.massProcessingAllC = true;
    component.actionsTemporary = [actionsTemporaryValidated.slice()];
    component.updateActionsTemporaryModeListener(actionsTemporaryValidated.slice());
    expect(component.actionsTemporary.length).toEqual(1);
  });

  it('updateActionsTemporaryModeListener for one action', () => {
    component.event = eventsMock[0];
    spyOn(eventsService, 'setStatusEvent').and.returnValue(of(true));
    component.user = {name: 'Sio_Pruebas01'};
    component.massProcessingAllA = false;
    component.massProcessingAllC = false;
    component.actionsTemporary = [actionsTemporaryValidated.slice()];
    component.updateActionsTemporaryModeListener([actionsTemporaryValidated.slice()[0]]);
    expect(component.actionsTemporary.length).toEqual(1);
  });

  it('deleteActionsTemporaryModeListener', () => {
    component.event = eventsMock[0];
    spyOn(eventsService, 'setStatusEvent').and.returnValue(of(true));
    component.actionsTemporary = [actionsTemporaryValidated.slice()];
    component.deleteActionsTemporaryModeListener([actionsTemporaryValidated.slice()[0].id]);
    expect(component.actionsTemporary.length).toEqual(0);
  });

  it('updateUserAtionsTemporaryModeListener', () => {
    component.user = {name: 'Sio_Pruebas01'};
    component.actionsTemporary = [actionsTemporaryValidated.slice()];
    component.actionsTemporary[0][0].userEditing = component.actionsTemporary[0][1].userEditing = 'Sio_Pruebas01';
    let dataActionUpdate = [...actionsTemporaryValidated.slice()];
    dataActionUpdate[0].userEditing = dataActionUpdate[1].userEditing = 'Sio_Pruebas01';
    component.updateUserAtionsTemporaryModeListener(dataActionUpdate);
    expect(component.actionsTemporary[0][0].userEditing).toEqual(component.user.name);
  });

  it('updateUserAtionsTemporaryModeListener for others users', () => {
    component.user = {name: 'Sio_Pruebas01'};
    component.actionsTemporary = [actionsTemporaryValidated.slice()];
    component.actionsTemporary[0][0].isNew = component.actionsTemporary[0][1].isNew = false;
    component.actionsTemporary[0][0].userEditing = component.actionsTemporary[0][1].userEditing = 'Sio_Pruebas01';
    component.actionsTemporary = [...component.actionsTemporary];
    let dataActionUpdate = [...actionsTemporaryValidated.slice()];
    dataActionUpdate[0].userEditing = dataActionUpdate[1].userEditing = 'Sio_Pruebas02';
    dataActionUpdate = [...dataActionUpdate];
    component.updateUserAtionsTemporaryModeListener([dataActionUpdate[0],dataActionUpdate[1]]);
    expect(component.actionsTemporary[0][0].userEditing).not.toEqual(component.user.name);
  });

  it('clickedEditAndCancelAll true', () => {
    component.user = {name: 'Sio_Pruebas01'};
    component.actionsTemporary = [actionsTemporaryValidated.slice()];
    component.actionsTemporary[0][0].userEditing = component.actionsTemporary[0][1].userEditing = 'Sio_Pruebas01';
    component.clickedEditAndCancelAll(true);
    expect(component.actionsTemporary[0][0].modeEdition).toEqual(true);
  });

  it('clickedEditAndCancelAll false', () => {
    component.user = {name: 'Sio_Pruebas01'};
    component.actionsTemporary = [actionsTemporaryValidated.slice()];
    component.actionsTemporary[0][0].userEditing = component.actionsTemporary[0][1].userEditing = 'Sio_Pruebas01';
    component.clickedEditAndCancelAll(false);
    expect(component.actionsTemporary[0][0].modeEdition).toEqual(false);
  });

  it('clickedCancel', () => {
    spyOn(actionsTemporaryService, 'GetActionObjectId').and.returnValue(of(eventActionTemporaryMock[0].actionsTemporary));
    component.eventData = eventActionTemporaryMock;
    component.user = {name: 'Sio_Pruebas01'};
    component.actionsTemporary = [actionsTemporaryValidated.slice()];
    component.actionsTemporary[0][0].userEditing = component.actionsTemporary[0][1].userEditing = 'Sio_Pruebas01';
    component.actionsTemporary[0][0].isNew = component.actionsTemporary[0][1].isNew = false;
    component.editionOfUser = () => {};
    component.clickedCancel(actionsTemporaryValidated.slice());
    expect(actionsTemporaryService.GetActionObjectId).toHaveBeenCalled();
  });

  it('clickedCancel', () => {
    // spyOn(actionsTemporaryService, 'GetActionObjectId').and.returnValue(of(eventActionTemporaryMock[0].actionsTemporary));
    component.eventData = eventActionTemporaryMock;
    component.user = {name: 'Sio_Pruebas01'};
    component.actionsTemporary = [actionsTemporaryValidated.slice()];
    component.actionsTemporary[0][0].userEditing = component.actionsTemporary[0][1].userEditing = 'Sio_Pruebas01';
    component.actionsTemporary[0][0].isNew = component.actionsTemporary[0][1].isNew = true;
    component.editionOfUser = () => {};
    component.clickedCancel(actionsTemporaryValidated.slice());
    expect(component).toBeTruthy();
  });

  it('editionOfUser error', () => {
    spyOn(actionsTemporaryService, 'editUserInActionTemporary').and.returnValue(throwError({ status: 400 }));
    component.user = {name: 'SIO_PRUEBAS'};
    let data = actionsTemporaryValidated.slice();
    data[0].modeEdition = false;
    component.editionOfUser(data, component.user.name, false);
    expect(data[0].modeEdition).toBeFalse();
  })

  it('loadObjectActionsTemporary', () => { //Falla
    component.actionsTemporary = [];
    let dataActionsTemporaryTest = eventActionTemporaryMock[0];
    dataActionsTemporaryTest.actionsTemporary = [...dataActionsTemporaryTest.actionsTemporary[0][0]];
    component.loadObjectActionsTemporary(dataActionsTemporaryTest);
    expect(component.actionsTemporary.length).toBeGreaterThan(0);
  });

  it('clickedDelete', () => {
    spyOn(actionsTemporaryService, 'deleteActionTemporary').and.returnValue(of(true));
    spyOn(eventsService, 'setStatusEvent').and.returnValue(of(true));
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve({ value: true }));
    component.clickedDelete(actionsTemporaryValidated.slice());
    expect(sioAlertService.alert).toHaveBeenCalled();
  });

  it('clickedSaveAll', () => {
    component.actionsTemporary = [actionsTemporaryValidated.slice()];
    component.clickedSave = () => {};
    spyOn(actionsTemporaryService, 'createActionTemporaryAll').and.returnValue(of(true));
    component.clickedSaveAll();
    expect(component.countAcitons).toBe(0);
  });

  it('editActionsServiceAll in case update actions', () => {
    component.event = eventsMock[0];
    spyOn(eventsService, 'setStatusEvent').and.returnValue(of(true));
    spyOn(actionsTemporaryService, 'editActionTemporaryAll').and.returnValue(of(true));
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve({ value: true }));
    spyOn(actionsTemporaryService, 'getActionById').and.returnValue(of({userEditing: 'SIO_PRUEBAS'}));
    component.user = {name: 'SIO_PRUEBAS'};
    let data = actionsTemporaryValidated.slice();
    component.actionsTemporary = [data];
    component.editActionsServiceAll(data,data, data);
    expect(actionsTemporaryService.getActionById).toHaveBeenCalled();
  })

  it('validateForm', () => {
    component.event = eventsMock[0];
    spyOn(eventsService, 'setStatusEvent').and.returnValue(of(true));
    component.elementsForEvent = [];
    component.elementsFind = elementsIndexDbMock.slice(0,2);
    component.event.date = moment().format('DD/MM/YYYY HH:mm');
    component.event.isNew = true;
    spyOn(eventsService, 'createEvent').and.returnValue(Promise.resolve());
    component.validateForm();
    expect(eventsService.createEvent).toHaveBeenCalled();
  });

  it('validateForm by if', () => {
    component.event.date = null;
    component.validateForm();
    expect(component.messageError).toBeDefined();
  });

  it('validateForm with createEvent by Error', () => {
    component.elementsForEvent = [];
    component.elementsFind = [];
    component.event.date = moment().format('DD/MM/YYYY HH:mm');
    component.event.isNew = true;
    spyOn(eventsService, 'createEvent').and.returnValue(Promise.reject({status: 400}));
    component.validateForm();
    expect(eventsService.createEvent).toHaveBeenCalled();
  });

  it('validateForm with save of actionsTemporary', () => {
    component.event = eventsMock[0];
    spyOn(eventsService, 'setStatusEvent').and.returnValue(of(true));
    component.$newEventModal = jasmine.createSpyObj('$newEventModal', ['hide']);
    component.radioButtonOne = jasmine.createSpyObj(RadioButtonComponent, ['ngOnInit']);
    component.radioButtonTwo = jasmine.createSpyObj(RadioButtonComponent, ['ngOnInit']);
    component.textbox = jasmine.createSpyObj(TextBoxComponent, ['ngOnInit']);
    spyOn(eventsService, 'createEvent').and.returnValue(Promise.resolve({id: 'aasdf23rtfsef234fa'}));
    spyOn(actionsTemporaryService, 'createActionTemporary').and.returnValue(of(true));
    component.elementsForEvent = elementsIndexDbMock.slice(3,5);
    component.elementsFind = elementsIndexDbMock.slice(0,2);
    component.event.date = moment().format('DD/MM/YYYY HH:mm');
    component.event.isNew = true;
    component.validateForm();
    expect(eventsService.createEvent).toHaveBeenCalled();
  });

  it('functionOrderList', () => {
    component.functionOrderList(elementsIndexDbMock.slice(1,5));
    expect(component).toBeTruthy();
  });

  it('onChangeDate', () => {
    component.dateTime = jasmine.createSpyObj(DatetimeComponent, ['setValue']);
    component.onChangeDate(moment().toDate());
    expect(component.event.date).toBeDefined();
  });

  it('onChangeDate with event null', () => {
    component.dateTime = jasmine.createSpyObj(DatetimeComponent, ['setValue']);
    component.onChangeDate(null);
    expect(component.event.date).toBeNull();
  });

  it('onChangeEventType', () => {
    component.onChangeEventType({value: 'sd32da3ed3wdad3e3'});
    expect(component.event.eventTypeId ).toBeDefined();
  });

  it('descriptionHandler', () => {
    component.descriptionHandler({value: 'Descripción'});
    expect(component.event.description).toBeDefined();
  });

  it('onChangeSelectElement', () => {
    component.listFilteredElements = elementsIndexDbMock.slice();
    let event = {value: [component.listFilteredElements[0].id,component.listFilteredElements[1].id]};
    component.onChangeSelectElementEvent(event);
    expect(component.elementsSelected).toBeDefined();
  });

  it('inputChange', () => {
    component.inputChange({value: 'Alferez'});
    expect(component.searchElements).toBeDefined();
  });

  it('inputChange by if', () => {
    component.inputChange({value: null});
    expect(component.searchElements).toBeNull();
  });

  it('inputChangeEvent', () => {
    component.inputChangeEvent({value: 'Alferez'});
    expect(component.searchElementsEvent).toBeDefined();
  });

  it('inputChange by if', () => {
    component.inputChangeEvent({value: null});
    expect(component.searchElementsEvent).toBeNull();
  });

  it('searchContentElementEvent', () => {
    component.elementsCheck = jasmine.createSpyObj(MultiSelectComponent, ['clear']);
    component.searchElementsEvent = 'Azul';
    component.allElements = elementsIndexDbMock.slice();
    component.searchContentElementEvent();
    expect(component.listFilteredElements).toBeDefined();
  });

  it('searchContentElementEvent with null', () => {
    component.elementsCheck = jasmine.createSpyObj(MultiSelectComponent, ['clear']);
    component.searchElementsEvent = null;
    component.allElements = elementsIndexDbMock.slice();
    component.searchContentElementEvent();
    expect(component.listFilteredElements).toBeDefined();
  });

  it('searchContentElement', () => {
    let data = eventActionTemporaryMock.slice()[0].actionsTemporary;
    let id = '0a58aa59-7855-ebc6-3b60-6067d069757a';
    component.searchElements = 'Lin1038%Aso2110';
    component.$listElements = JSON.parse(`[]`);
    component.searchElements = 'Azul';
    component.allElements = elementsIndexDbMock.slice();
    component.searchContentElement(data,id);
    expect(component.listFilteredElements).toBeDefined();
  });

  it('searchContentElement with null', () => {
    let data = eventActionTemporaryMock.slice()[0].actionsTemporary;
    let id = '0a58aa59-7855-ebc6-3b60-6067d069757a';
    component.searchElements = 'Lin1038%Aso2110';
    component.$listElements = JSON.parse(`[]`);
    component.searchElements = null;
    component.allElements = elementsIndexDbMock.slice();
    component.searchContentElement(data,id);
    expect(component.listFilteredElements).toBeDefined();
  });
  it('instructionTimeChecked', () => {
    component.event = eventsMock[0];
    spyOn(eventsService, 'setStatusEvent').and.returnValue(of(true));
    let data = actionsTemporaryValidated.slice();
    data[0].instructionTime = moment().toDate();
    component.instructionTimeChecked(data, data[0], true);
    expect(data[0].instructionTimeChecked).toBeTrue();
  })

  it('ocurrenceTimeChecked', () => {
    component.event = eventsMock[0];
    spyOn(eventsService, 'setStatusEvent').and.returnValue(of(true));
    let data = actionsTemporaryValidated.slice();
    data[0].occurrenceTime = moment().toDate();
    component.ocurrenceTimeChecked(data, data[0], true);
    expect(data[0].occurrenceTimeChecked).toBeTrue();
  })

  it('confirmationTimeChecked', () => {
    component.event = eventsMock[0];
    spyOn(eventsService, 'setStatusEvent').and.returnValue(of(true));
    let data = actionsTemporaryValidated.slice();
    data[0].confirmationTime = moment().toDate();
    component.confirmationTimeChecked(data, data[0], true);
    expect(data[0].confirmationTimeChecked).toBeTrue();
  })
  it('unavailableTimeChecked', () => {
    component.event = eventsMock[0];
    spyOn(eventsService, 'setStatusEvent').and.returnValue(of(true));
    let data = actionsTemporaryValidated.slice();
    data[0].unavailable = moment().toDate();
    component.unavailableTimeChecked(data, true);
    expect(data[0].confirmationTimeChecked).toBeTrue();
  })
  it('availableTimeChecked', () => {
    component.event = eventsMock[0];
    spyOn(eventsService, 'setStatusEvent').and.returnValue(of(true));
    let data = actionsTemporaryValidated.slice();
    data[0].available = moment().toDate();
    component.availableTimeChecked(data, true);
    expect(data[0].available).toBeDefined();
  })
  it('operativeTimeChecked', () => {
    component.event = eventsMock[0];
    spyOn(eventsService, 'setStatusEvent').and.returnValue(of(true));
    let data = actionsTemporaryValidated.slice();
    data[0].operative = moment().toDate();
    component.operativeTimeChecked(data, true);
    expect(data[0].operative).toBeDefined();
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
  it('onChangeUnavailable', () => {
    const date = moment().toDate();
    component.onChangeUnavailable(date, actionsTemporaryValidated.slice());
    expect(actionsTemporaryValidated.slice()[0].unavailable).toEqual(moment(date).format('MM/DD/YYYY HH:mm'));
  })
  it('onChangeOperative', () => {
    const date = moment().toDate();
    component.onChangeOperative(date, actionsTemporaryValidated.slice());
    expect(actionsTemporaryValidated.slice()[0].operative).toEqual(moment(date).format('MM/DD/YYYY HH:mm'));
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
    component.onChangeConfirmationTime(date, actionsTemporaryValidated.slice()[1]);
    expect(actionsTemporaryValidated.slice()[1].confirmationTime).toEqual(moment(date).format('MM/DD/YYYY HH:mm'));
  })

  it('onChangeSelectElement', () => {
    const event = { isInteracted: true, itemData: { id: '1', typeId: 'tipo', companyName: 'nombre', companyShortName: 'nombre corto', } }
    component.onChangeSelectElement(event, actionsTemporaryValidated.slice());
    expect(actionsTemporaryValidated.slice()[0].elementId).toEqual(event.itemData.id);
  })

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
    action.instructionTime = "2022-02-20T15:05:00";
    action.occurrenceTime = "2021-01-19T15:05:00";
    action.confirmationTime = undefined;
    component.validateTimesOfaction(action);
    expect(component.changeErrorTime).toBeTruthy();
  });

  it('should test validateTimeNotNulls when the condicion is the second', () => {
    let action = actionsMock.slice()[0];
    action.instructionTime = undefined;
    component.validateTimeNotNulls(action);
    expect(component).toBeTruthy();
  });

  it('should test selectionAction', () => {
    let data = actionsTemporaryValidated.slice();
    component.actionsTemporary = [data];
    component.selectionAction(data);
    expect(component).toBeTruthy();
  });

  it('should test loadActionsFromDB', () => {
    let dataEvent = eventMock.slice();
    spyOn(eventsService,'getEventById').and.returnValue(Promise.resolve(dataEvent[0]));
    component.loadObjectActionsTemporary = () => {};
    component.validateCheckAllSelected = () => {};
    component.loadActionsFromDB();
    expect(component).toBeTruthy();
  });

  it('should test validateCheckAllSelected', () => {
    component.massProcessingAllA = true;
    component.massProcessingAllC = true;
    spyOn(component, 'onChangeCheckHeader');
    component.validateCheckAllSelected();
    expect(component.onChangeCheckHeader).toHaveBeenCalled();
  });

  it('clickedSave success', () => {
    component.event = eventsMock[0];
    spyOn(eventsService, 'setStatusEvent').and.returnValue(of(true));
    spyOn(actionsTemporaryService, 'createActionTemporary').and.returnValue(of(true));
    spyOn(component, 'orderTemporaryChange').and.returnValue(Promise.resolve(true));
    let data = actionsTemporaryValidated.slice();
    data[0].isNew = true;
    data[1].isNew = true;
    component.actionsTemporary = [data];
    component.saveActionsService = () => {};
    component.editActionsService = () => {};
    component.clickedSave(data, true);
    expect(component).toBeTruthy();
  })

  it('saveActionsService success', () => {
    component.event = eventsMock[0];
    spyOn(eventsService, 'setStatusEvent').and.returnValue(of(true));
    spyOn(actionsTemporaryService, 'createActionTemporary').and.returnValue(of(true));
    let data = actionsTemporaryValidated.slice();
    component.actionsTemporary = [data];
    component.saveActionsService(data, true);
    expect(actionsTemporaryService.createActionTemporary).toHaveBeenCalled();
  })

  it('saveActionsService error', () => {
    spyOn(actionsTemporaryService, 'createActionTemporary').and.returnValue(throwError({ status: 400 }))
    let data = actionsTemporaryValidated.slice();
    component.actionsTemporary = [data];
    component.saveActionsService(data, true);
    expect(actionsTemporaryService.createActionTemporary).toHaveBeenCalled();
  })

  
  it('setStatusEvent error', () => {
    spyOn(eventsService, 'setStatusEvent').and.returnValue(throwError({ status: 400 }));
    component.setStatusEvent('f08b47e4-8d5a-4f9d-83e0-08d8962c15bb');
    expect(eventsService.setStatusEvent).toHaveBeenCalled();
  })

  it('editActionsService in case update actions', () => {
    component.event = eventsMock[0];
    spyOn(eventsService, 'setStatusEvent').and.returnValue(of(true));
    spyOn(actionsTemporaryService, 'editActionTemporary').and.returnValue(of(true));
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve({ value: true }));
    spyOn(actionsTemporaryService, 'getActionById').and.returnValue(of({userEditing: 'SIO_PRUEBAS'}));
    component.user = {name: 'SIO_PRUEBAS'};
    let data = actionsTemporaryValidated.slice();
    component.actionsTemporary = [data];
    component.editActionsService(data,data, true);
    expect(actionsTemporaryService.editActionTemporary).toHaveBeenCalled();
  })

  it('clickedAdd', () => {
    component.actionsTemporary = [];
    component.event = eventActionTemporaryMock.slice()[0];
    component.user = {name: 'Sio_Pruebas01'};
    component.clickedAdd(1);
    expect(component.actionsTemporary.length).toBeGreaterThan(0);
  })

  it('insertActionsFromEvent', () => {
    component.actionsTemporary = [actionsTemporaryValidatedForDefault.slice()];
    component.elementsForEvent = [];
    component.elementsFind = [elementsIndexDbMock.slice()[0]];
    component.event = eventActionTemporaryMock.slice()[0];
    component.user = {name: 'Sio_Pruebas01'};
    component.insertActionsFromEvent();
    expect(component.actionsTemporary.length).toBeGreaterThan(0);
  })

  it('insertActionsFromEvent with serivces deleteActionTemporary', () => {
    component.event = eventsMock[0];
    spyOn(eventsService, 'setStatusEvent').and.returnValue(of(true));
    component.actionsTemporary = [actionsTemporaryValidatedForDefault.slice()];
    component.actionsTemporary[0][0].isNew = false;
    component.actionsTemporary[0][1].isNew = false;
    component.elementsForEvent = [];
    spyOn(actionsTemporaryService, 'deleteActionTemporary').and.returnValue(of(true));
    component.elementsFind = [elementsIndexDbMock.slice()[0]];
    component.event = eventActionTemporaryMock.slice()[0];
    component.user = {name: 'Sio_Pruebas01'};
    component.insertActionsFromEvent();
    expect(actionsTemporaryService.deleteActionTemporary).toHaveBeenCalled();
  })

  it('insertActionsFromEvent with serivces deleteActionTemporary Error', () => {
    component.actionsTemporary = [actionsTemporaryValidatedForDefault.slice()];
    component.actionsTemporary[0][0].isNew = false;
    component.actionsTemporary[0][1].isNew = false;
    component.elementsForEvent = [];
    spyOn(actionsTemporaryService, 'deleteActionTemporary').and.returnValue(throwError({ status: 400 }));
    component.elementsFind = [elementsIndexDbMock.slice()[0]];
    component.event = eventActionTemporaryMock.slice()[0];
    component.user = {name: 'Sio_Pruebas01'};
    component.insertActionsFromEvent();
    expect(actionsTemporaryService.deleteActionTemporary).toHaveBeenCalled();
  })

  it('replicateTimes instructionTime', () => {
    component.event = eventsMock[0];
    spyOn(eventsService, 'setStatusEvent').and.returnValue(of(true));
    component.actionsTemporary = [actionsTemporaryValidated.slice()];
    component.actionsTemporary[0][0].instructionTime = null;
    component.actionsTemporary[0][1].instructionTime = null;
    component.actionsTemporary[0][0].massProcessing = true;
    component.actionsTemporary[0][1].massProcessing = true;
    let time = component.utils.convertDate(new Date());
    component.replicateTimes(time, 'instructionTime');
    expect(component.actionsTemporary[0][0].instructionTime).toEqual(time);
  })

  it('replicateTimes occurrenceTime', () => {
    component.event = eventsMock[0];
    spyOn(eventsService, 'setStatusEvent').and.returnValue(of(true));
    component.actionsTemporary = [actionsTemporaryValidated.slice()];
    component.actionsTemporary[0][0].instructionTime = null;
    component.actionsTemporary[0][1].instructionTime = null;
    component.actionsTemporary[0][0].occurrenceTime = null;
    component.actionsTemporary[0][1].occurrenceTime = null;
    component.actionsTemporary[0][0].massProcessing = true;
    component.actionsTemporary[0][1].massProcessing = true;
    let time = component.utils.convertDate(new Date());
    component.replicateTimes(time, 'occurrenceTime');
    expect(component.actionsTemporary[0][0].occurrenceTime).toEqual(time);
  })

  it('replicateTimes confirmationTime', () => {
    component.event = eventsMock[0];
    spyOn(eventsService, 'setStatusEvent').and.returnValue(of(true));
    component.actionsTemporary = [actionsTemporaryValidated.slice()];
    component.actionsTemporary[0][0].instructionTime = null;
    component.actionsTemporary[0][1].instructionTime = null;
    component.actionsTemporary[0][0].occurrenceTime = null;
    component.actionsTemporary[0][1].occurrenceTime = null;
    component.actionsTemporary[0][0].confirmationTime = null;
    component.actionsTemporary[0][1].confirmationTime = null;
    component.actionsTemporary[0][0].massProcessing = true;
    component.actionsTemporary[0][1].massProcessing = true;
    let time = component.utils.convertDate(new Date());
    component.replicateTimes(time, 'confirmationTime');
    expect(component.actionsTemporary[0][0].confirmationTime).toEqual(time);
  })

  it('clickedEdit', () => {
    component.event = eventsMock[0];
    spyOn(eventsService, 'setStatusEvent').and.returnValue(of(true));
    spyOn(actionsTemporaryService, 'getActionById').and.returnValue(of({userEditing: 'SIO_PRUEBAS'}));
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve({ value: true }));
    component.user = {name: 'SIO_PRUEBAS'};
    component.clickedEdit(actionsTemporaryValidated.slice());
    expect(actionsTemporaryValidated.slice()[0].modeEdition).toBeTrue();
  })

  it('clickedEdit error', () => {
    spyOn(actionsTemporaryService, 'getActionById').and.returnValue(throwError({ status: 400 }));
    component.clickedEdit(actionsTemporaryValidated.slice());
    expect(actionsTemporaryService.getActionById).toHaveBeenCalled();
  });

  it('onChangePriorAuthorization', () => {
    component.onChangePriorAuthorization({ checked: true }, actionsTemporaryValidated.slice()[1]);
    expect(actionsTemporaryValidated.slice()[1].withPriorAuthorization).toBeTrue();
  });

  it('onChangeValueDNA', () => {
    component.onChangeValueDNA();
    expect(component.event.hasDNA).toBeDefined();
  });

  it('onChangeValueDNA', () => {
    component.onChangeMassProcessing({ checked: true }, actionsTemporaryValidated.slice()[1]);
    expect(actionsTemporaryValidated.slice()[1].withPriorAuthorization).toBeTrue();
  });

  it('onChangeCheckHeader option priorAuthorization', () => {
    component.user = {name: 'Sio_Pruebas01'};
    component.actionsTemporary = [actionsTemporaryValidated.slice()];
    component.actionsTemporary[0][0].userEditing = component.actionsTemporary[0][1].userEditing = 'Sio_Pruebas01';
    component.onChangeCheckHeader({ checked: true }, 'priorAuthorization');
    expect(component.actionsTemporary[0][0].withPriorAuthorization).toBeTrue();
  });

  it('onChangeCheckHeader option massProcessing', () => {
    component.user = {name: 'Sio_Pruebas01'};
    component.actionsTemporary = [actionsTemporaryValidated.slice()];
    component.actionsTemporary[0][0].userEditing = component.actionsTemporary[0][1].userEditing = 'Sio_Pruebas01';
    component.onChangeCheckHeader({ checked: true }, 'massProcessing');
    expect(component.actionsTemporary[0][0].massProcessing).toBeTrue();
  });

  it('replicateList', () => {
    component.listFilteredElementsEvent = elementsIndexDbMock.slice();
    component.actionsTemporary = [actionsTemporaryValidated.slice()];
    component.actionsTemporary[0][0].elementId = component.actionsTemporary[0][1].elementId = undefined;
    component.$listElements = JSON.parse(`[]`);
    component.replicateList();
    expect(component).toBeTruthy();
  });

  
  it('onChangeSelectAction', () => {
    component.onChangeSelectAction({ value: 'idAction', isInteracted: true }, actionsTemporaryValidated.slice()[0], 1);
    expect(actionsTemporaryValidated.slice()[0].actionTypeId).toEqual('idAction');
  })
  it('onChangeSelectAction null order 1', () => {
    component.$instruction = jasmine.createSpyObj(DatetimeKendoComponent, ['ngOnInit']);
    component.$occurence = jasmine.createSpyObj(DatetimeKendoComponent, ['ngOnInit']);
    component.$confirmation = jasmine.createSpyObj(DatetimeKendoComponent, ['ngOnInit']);
    component.onChangeSelectAction({ value: null, isInteracted: true }, actionsTemporaryValidated.slice()[0], 1);
    expect(actionsTemporaryValidated.slice()[0].actionTypeId).toEqual(null);
  })
  it('onChangeSelectAction null order 2', () => {
    component.$instructionTwo = jasmine.createSpyObj(DatetimeKendoComponent, ['ngOnInit']);
    component.$occurenceTwo = jasmine.createSpyObj(DatetimeKendoComponent, ['ngOnInit']);
    component.$confirmationTwo = jasmine.createSpyObj(DatetimeKendoComponent, ['ngOnInit']);
    component.onChangeSelectAction({ value: null, isInteracted: true }, actionsTemporaryValidated.slice()[0], 2);
    expect(actionsTemporaryValidated.slice()[0].actionTypeId).toEqual(null);
  })

  it('replicateTimesFromIcon', () => {
    component.clickedSave = () => {};
    spyOn(component,'clickedSave');
    component.actionsTemporary = [actionsTemporaryValidated.slice()];
    component.replicateTimesFromIcon(actionsTemporaryValidated.slice()[0]);
    expect(component.clickedSave).toHaveBeenCalled();
  })

  it('replicateTimesFromIcon error in times', () => {
    component.clickedSave = () => {};
    spyOn(component, 'generateMessageSioNotification');
    let dataEvent = actionsTemporaryValidated.slice()[0];
    dataEvent.instructionTime = moment().toDate();
    component.actionsTemporary = [actionsTemporaryValidated.slice()];
    component.replicateTimesFromIcon(dataEvent);
    expect(component.generateMessageSioNotification).toHaveBeenCalled();
  })

  it('onChangeTrafficLight', () => {
    spyOn(component, 'editActionsService');
    component.onChangeTrafficLight(actionsTemporaryValidated.slice());
    expect(component.editActionsService).toHaveBeenCalled();
  })

  it('onChangeTrafficLight operative null', () => {
    spyOn(component, 'editActionsService');
    let dataEvent = actionsTemporaryValidated.slice()[0];
    dataEvent.operative = moment().toDate();
    component.onChangeTrafficLight(actionsTemporaryValidated.slice());
    expect(component.editActionsService).toHaveBeenCalled();
  })

  it('loadView', () => {
    let dataTest = actionsTemporaryValidated.slice();
    dataTest[0].compact = false;
    component.loadView(dataTest);
    expect(dataTest[0].compact).toBeTrue();
  })

  it('loadEventForDB with error', () => {
    component.clickedAdd = () => {};
    component.definedValuesForDefault = () => {};
    let dataEvent = eventMock.slice();
    dataEvent[0].element = {id:'id1', name: 'Elemento'}
    spyOn(eventsService,'getEventById').and.returnValue(Promise.reject({status: 404}));
    component.loadEventForDB();
    expect(eventsService.getEventById).toHaveBeenCalled();
  })

  it('loadEventForDB with element', () => {
    let dataEvent = eventMock.slice();
    dataEvent[0].element = {id:'id1', name: 'Elemento'}
    spyOn(eventsService,'getEventById').and.returnValue(Promise.resolve(dataEvent[0]));
    component.loadEventForDB();
    expect(component.event).toBeDefined();
  })

  it('loadEventForDB with elementId', () => {
    let dataEvent = eventMock.slice();
    dataEvent[0].element = null;
    dataEvent[0].elementId = 'id1';
    dataEvent[0].elementName = 'Elemento';
    spyOn(eventsService,'getEventById').and.returnValue(Promise.resolve(dataEvent[0]));
    component.loadEventForDB();
    expect(component.event).toBeDefined();
  })

  it('viewElementForEvent => elementsUnavailable', () => {
    spyOn(component,'setElementForEvent');
    component.elementsUnavailable = [{id:'id1', name: 'Elemento'},{id:'id1', name: 'Elemento'},{id:'id1', name: 'Elemento'}];
    component.viewElementForEvent();
    expect(component.setElementForEvent).toHaveBeenCalled();
  })

  it('viewElementForEvent => elementsShooting', () => {
    spyOn(component,'setElementForEvent');
    component.elementsShooting = [{id:'id1', name: 'Elemento'},{id:'id1', name: 'Elemento'},{id:'id1', name: 'Elemento'}];
    component.viewElementForEvent();
    expect(component.setElementForEvent).toHaveBeenCalled();
  })

  it('viewElementForEvent => elementsOpen', () => {
    spyOn(component,'setElementForEvent');
    component.elementsOpen = [{id:'id1', name: 'Elemento'},{id:'id1', name: 'Elemento'},{id:'id1', name: 'Elemento'}];
    component.viewElementForEvent();
    expect(component.setElementForEvent).toHaveBeenCalled();
  })

  it('getElementsByActionsForEvent => actionShot', () => {
    component.actionsTemporary = [eventActionTemporaryMock.slice()[0].actionsTemporary];
    component.actionsTemporary[0][0].actionTypeId = environment.type_values.actionShot.id;
    component.getElementsByActionsForEvent();
    expect(component.elementsShooting).toBeDefined();
  })

  it('getActionTypeId', () => {
    component.actionsTemporary = [eventActionTemporaryMock.slice()[0].actionsTemporary];
    component.actionsTemporary[0][0].actionTypeId = environment.type_values.actionShot.id;
    const response = component.getActionTypeId(component.actionsTemporary[0]);
    expect(response).toEqual('87e90e50-a912-4e3d-967d-001b3cf5f9fe');
  })

  it('getElementsByActionsForEvent => Unavailable', () => {
    component.actionsTemporary = [eventActionTemporaryMock.slice()[0].actionsTemporary];
    component.actionsTemporary[0][0].actionTypeId = environment.type_values.actionsTypical[3].id;
    component.getElementsByActionsForEvent();
    expect(component.elementsUnavailable).toBeDefined();
  })

  it('getElementsByActionsForEvent => Open', () => {
    component.actionsTemporary = [eventActionTemporaryMock.slice()[0].actionsTemporary];
    component.actionsTemporary[0][0].actionTypeId = environment.type_values.actionsTypical[0].id;
    component.getElementsByActionsForEvent();
    expect(component.elementsOpen).toBeDefined();
  })

  it('saveEvent => updateEvent', () => {
    component.event = eventsMock[0];
    spyOn(eventsService, 'setStatusEvent').and.returnValue(of(true));
    component.getElementsByActionsForEvent = () => {};
    component.viewElementForEvent = () => {};
    component.event = eventActionTemporaryMock.slice()[0];
    component.event.isNew = false;
    spyOn(eventsService,'updateEvent').and.returnValue(Promise.resolve());
    spyOn(component,'saveActionsTemporary');
    component.saveEvent(component.event);
    expect(eventsService.updateEvent).toHaveBeenCalled();
  })

  it('saveEvent => updateEvent with Error', () => {
    component.getElementsByActionsForEvent = () => {};
    component.viewElementForEvent = () => {};
    component.event = eventActionTemporaryMock.slice()[0];
    component.event.isNew = false;
    spyOn(eventsService,'updateEvent').and.returnValue(Promise.reject({status: 404}));
    component.saveEvent(component.event);
    expect(eventsService.updateEvent).toHaveBeenCalled();
  })

});
