import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { AuthenticationService } from '@auth/authentication.service';
import { ActionsTemporaryService } from '@services/sio/actionTemporary.service';
import { EventsService } from '@services/sio/events.service';
import { ExceptionLogBitacoraService } from '@services/sio/exception-log-bitacora.service';
import { LoadingScreenService } from '@services/sio/loading-screen.service';
import { TypeValuesService } from '@services/sio/type-values.service';
import { SioAlertService } from '@shared/services/sio-alerts.service';
import { RadioButtonComponent } from '@syncfusion/ej2-angular-buttons';
import { TextBoxComponent } from '@syncfusion/ej2-angular-inputs';
import { elementsIndexDbMock } from '@utils/mocks/elementsMock';
import { BitacoraControllerServiceMock } from '@utils/mocks/servicesMock/bitacoraMockService';
import { DbServiceMock } from '@utils/mocks/servicesMock/DbServiceMock';
import * as moment from 'moment';
import { of, throwError } from 'rxjs';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
import { DbService } from 'src/app/db/indexeddb.service';

import { WindowNewEvent } from './window-new-event.component';

xdescribe('WindowNewEvent', () => {
  let component: WindowNewEvent;
  let fixture: ComponentFixture<WindowNewEvent>;
  let eventsService: EventsService;
  let actionsTemporaryService: ActionsTemporaryService;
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
        TypeValuesService,
        AuthenticationService,
        ActionsTemporaryService,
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
    actionsTemporaryService = TestBed.get(ActionsTemporaryService);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // it('showModal', () => {
  //   component.$newEventModal = jasmine.createSpyObj('$newEventModal', ['show']);
  //   component.radioButtonOne = jasmine.createSpyObj(RadioButtonComponent, ['ngOnInit']);
  //   component.radioButtonTwo = jasmine.createSpyObj(RadioButtonComponent, ['ngOnInit']);
  //   component.textbox = jasmine.createSpyObj(TextBoxComponent, ['ngOnInit']);
  //   expect(component.$newEventModal.show).toHaveBeenCalled();
  // });
  // it('closeModal', () => {
  //   component.$newEventModal = jasmine.createSpyObj('$newEventModal', ['hide']);
  //   component.radioButtonOne = jasmine.createSpyObj(RadioButtonComponent, ['ngOnInit']);
  //   component.radioButtonTwo = jasmine.createSpyObj(RadioButtonComponent, ['ngOnInit']);
  //   component.textbox = jasmine.createSpyObj(TextBoxComponent, ['ngOnInit']);
  //   expect(component.$newEventModal.hide).toHaveBeenCalled();
  // });

  it('validateForm', () => {
    component.elementsForEvent = [];
    component.elementsFind = elementsIndexDbMock.slice(0,2);
    component.event.date = moment().format('DD/MM/YYYY HH:mm');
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
    spyOn(eventsService, 'createEvent').and.returnValue(Promise.reject({status: 400}));
    component.validateForm();
    expect(eventsService.createEvent).toHaveBeenCalled();
  });

  it('validateForm with save of actionsTemporary', () => {
    component.$newEventModal = jasmine.createSpyObj('$newEventModal', ['hide']);
    component.radioButtonOne = jasmine.createSpyObj(RadioButtonComponent, ['ngOnInit']);
    component.radioButtonTwo = jasmine.createSpyObj(RadioButtonComponent, ['ngOnInit']);
    component.textbox = jasmine.createSpyObj(TextBoxComponent, ['ngOnInit']);
    spyOn(eventsService, 'createEvent').and.returnValue(Promise.resolve({id: 'aasdf23rtfsef234fa'}));
    spyOn(actionsTemporaryService, 'createActionTemporary').and.returnValue(of(true));
    component.elementsForEvent = elementsIndexDbMock.slice(3,5);
    component.elementsFind = elementsIndexDbMock.slice(0,2);
    component.event.date = moment().format('DD/MM/YYYY HH:mm');
    component.validateForm();
    expect(eventsService.createEvent).toHaveBeenCalled();
  });

  it('functionOrderList', () => {
    component.functionOrderList(elementsIndexDbMock.slice(1,5));
    expect(component).toBeTruthy();
  });

  it('onChangeDate', () => {
    component.onChangeDate( moment().toDate());
    expect(component.event.date).toBeDefined();
  });

  it('onChangeDate with event null', () => {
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

  it('searchContentElement', () => {
    component.searchElements = 'Azul';
    component.allElements = elementsIndexDbMock.slice();
    component.searchContentElementEvent();
    expect(component.listFilteredElements).toBeDefined();
  });

  it('searchContentElement with null', () => {
    component.searchElements = null;
    component.allElements = elementsIndexDbMock.slice();
    component.searchContentElementEvent();
    expect(component.listFilteredElements).toBeDefined();
  });

});
