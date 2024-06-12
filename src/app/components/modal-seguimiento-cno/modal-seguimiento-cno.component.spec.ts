import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ModalSeguimientoCnoComponent} from './modal-seguimiento-cno.component';
import {HttpModule} from '@angular/http';
import {HttpClientTestingModule} from '@angular/common/http/testing';
import {AuthenticationService} from '@auth/authentication.service';
import {AuthenticationMock} from '@mocks/authenticationMock';
import {ElementControllerService} from '../../db/controller/element.controller.service';
import {ElementControllerServiceMock} from '@mocks/servicesMock/elementControllerServiceMock';
import {ElementsServiceEvent} from '../../events/elements.service.event';
import {CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA} from '@angular/core';
import {FollowUpService} from '@services/sio/follow-up.service';
import {LoadingScreenService} from '@services/sio/loading-screen.service';
import {of} from 'rxjs';
import * as moment from 'moment/moment';
import {SioAlertService} from '@shared/services/sio-alerts.service';
import {SioNotification} from '@shared/interface/notification.interface';
import {EventsService} from '@services/sio/events.service';
import {EventsServiceMock} from '@mocks/servicesMock/eventsServiceMock';
import { ElementsService } from '@services/sio/elements.service';

describe('ModalSeguimientoCnoComponent', () => {
  let component: ModalSeguimientoCnoComponent;
  let fixture: ComponentFixture<ModalSeguimientoCnoComponent>;
  let followUpService: FollowUpService;
  let loadingService: LoadingScreenService;
  let elementsService: ElementsService;
  let sioAlertSpy: jasmine.SpyObj<SioAlertService>;
  let mockAllElements: any[];
  let allElements: any[];

  beforeEach(async () => {
    followUpService = jasmine.createSpyObj('FollowUpService', ['getEventByParentId', 'createFollowUpCno']);
    sioAlertSpy = jasmine.createSpyObj('SioAlertService', ['alert']);
    loadingService = jasmine.createSpyObj('LoadingService', ['startLoading', 'stopLoading']);
    await TestBed.configureTestingModule({
      declarations: [
        ModalSeguimientoCnoComponent
      ],
      imports: [
        HttpModule,
        HttpClientTestingModule,
      ],
      providers: [
        ElementsServiceEvent,
        ElementsService,
        SioNotification,
        {provide: AuthenticationService, useClass: AuthenticationMock},
        {provide: ElementControllerService, useClass: ElementControllerServiceMock},
        {provide: LoadingScreenService, useValue: loadingService},
        {provide: EventsService, useClass: EventsServiceMock},
        SioAlertService,
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
      .compileComponents();

    mockAllElements = [
      {esquemaCalidad: 'systemSTR'},
      {esquemaCalidad: 'systemSTN'},
      {esquemaCalidad: 'otherSystem'},
    ];

    allElements = [
      {esquemaCalidad: 'foo'},
      {esquemaCalidad: 'bar'},
    ];
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalSeguimientoCnoComponent);
    component = fixture.componentInstance;
    followUpService = TestBed.get(FollowUpService);
    sioAlertSpy = TestBed.get(SioAlertService);
    elementsService = TestBed.get(ElementsService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should close modal and action', () => {
    component.$modalDialog = jasmine.createSpyObj('$modalDialog', ['hide']);
    component.closeModal();
    expect(component.$modalDialog.hide).toHaveBeenCalled();
  });
  it('should set isCreated to true when no eventSelected is passed', () => {
    component.$modalDialog = jasmine.createSpyObj('$modalDialog', ['show']);
    component.showModal();
    expect(component.isCreated).toBeTrue();
  });

  it('should set isCreated to false and call loadingService when parentId is present in eventSelected', () => {
    const eventSelected = {parentId: 123};

    spyOn(followUpService, 'getEventByParentId').and.returnValue(of([{
      id: 456,
      consecutiveEvent: 'event',
      descriptionEvent: 'description',
      datePublish: new Date().toISOString()
    }]));
    component.$modalDialog = jasmine.createSpyObj('$modalDialog', ['show']);
    component.modalEventsmaster = jasmine.createSpyObj('modalEventsmaster', ['getEventByConsecutive']);
    component.showModal(eventSelected);
    expect(component.isCreated).toBeFalse();
    expect(loadingService.startLoading).toHaveBeenCalled();
    expect(loadingService.stopLoading).toHaveBeenCalled();
  });
  it('should update datePublic with the provided date', () => {
    const event = '2022-01-01'; // mock event value
    const expectedDate = moment(event).toDate();

    component.onChangeDate(event);

    expect(component.datePublic).toEqual(expectedDate);
  });
  it('should clear dataElementMaster array', () => {
    component.dataElementMaster = ['element1', 'element2'];

    component.onDialogClose();

    expect(component.dataElementMaster.length).toBe(0);
  });
  it('should set dataElementMaster when typeElement is "elements and is edit"', () => {
    const mockEvent = [{id: 1}, {id: 2}];
    const typeElement = 'elements';
    component.isCreated = false;
    component.setElementsInGrid(mockEvent, typeElement);
    expect(component.updateElementData.length).toBeGreaterThan(1);
  });
  it('should set dataElementMaster when typeElement is "other elements"', () => {
    const mockEvent = [{id: 1}, {id: 2}];
    const typeElement = 'events';
    component.setElementsInGrid(mockEvent, typeElement);
    expect(component.dataEventsMaster).not.toBeNull(mockEvent[1]);
  });
  it('should set dataElementMaster when typeElement is "elements and is edit"', () => {
    const mockEvent = [{id: 1}, {id: 2}];
    const typeElement = 'events';
    component.isCreated = true;
    component.setElementsInGrid(mockEvent, typeElement);
    expect(component.updateElementData.length).toEqual(0);
  });
  it('should delete an element from dataElementMaster if typeElement is "elements"', () => {
    const elementToDelete = {elementId: 1};
    component.dataElementMaster = [{elementId: 1}, {elementId: 2}];
    component.deleteObject(elementToDelete, 'elements');
    expect(component.dataElementMaster).toEqual([{elementId: 2}]);
  });
  it('should delete an event from dataEventsMaster if typeElement is not "elements"', () => {
    const eventToDelete = {elementId: 1};
    component.dataEventsMaster = [{elementId: 1}, {elementId: 2}];
    component.deleteObject(eventToDelete, 'not-elements');
    expect(component.dataEventsMaster).toEqual([{elementId: 2}]);
  });
  it('should delete an elements from dataElementMaster if typeElement is "elements"', () => {
    const elementToDelete = {elementId: 1};
    component.dataEventsMaster = [{elementId: 1}, {elementId: 2}];
    component.isCreated = false;
    component.deleteObject(elementToDelete, 'elements');
  });

  it('should display an error message if dataElementMaster and dataEventsMaster are not empty', () => {
    // Arrange
    component.$modalDialog = jasmine.createSpyObj('$modalDialog', ['hide']);
    component.dataElementMaster = [{id: 1}, {id: 2}];
    component.dataEventsMaster = [{id: 1}, {id: 2}];
    spyOn(followUpService, 'createFollowUpCno').and.returnValue(of([{id: 121}]));

    // Act
    component.saveEventMaster();
    component.isCreated = true;
    // Assert
    expect(loadingService.startLoading).toHaveBeenCalled();
    expect(followUpService.createFollowUpCno).toHaveBeenCalled();
  });
  it('should display an error message if dataElementMaster and dataEventsMaster are empty', () => {
    // Arrange
    component.dataElementMaster = [];
    component.dataEventsMaster = [];
    spyOn(component.sioAlert, 'userMessages').and.returnValue(of([]));
    // Act
    component.saveEventMaster();
    // Assert
    expect(component.dataElementMaster).toEqual([]);
  });

  it('should update event', () => {
    // Arrange
    component.$modalDialog = jasmine.createSpyObj('$modalDialog', ['hide']);
    component.dataElementMaster = [{id: 1}, {id: 2}];
    component.dataEventsMaster = [{id: 1}, {id: 2}];
    component.isCreated = false;
    spyOn(component.sioAlert, 'userMessages').and.returnValue(of([]));
    spyOn(followUpService, 'putFollowyCno').and.returnValue(of([{id: 1}]));
    // Act
    component.saveEventMaster();
    // Assert
    expect(followUpService.putFollowyCno).toHaveBeenCalled();
  });
  it('should update event with delete', () => {
    // Arrange
    component.$modalDialog = jasmine.createSpyObj('$modalDialog', ['hide']);
    component.dataElementMaster = [{id: 1}, {id: 2}];
    component.dataEventsMaster = [{id: 1}, {id: 2}];
    component.deleteItemsData = [{id: 3}];
    component.isCreated = false;
    spyOn(component.sioAlert, 'userMessages').and.returnValue(of([]));
    spyOn(followUpService, 'putFollowyCno').and.returnValue(of([{id: 1}]));
    // Act
    component.saveEventMaster();
    // Assert
    expect(followUpService.putFollowyCno).toHaveBeenCalled();
  });
  it('shoudl clean data when close modal', () => {
    component.onDialogClose();
    expect(component.datePublic).not.toBeNull();
    expect(component.dataElementMaster).toEqual([]);
    expect(component.dataEventsMaster).toEqual([]);
  });
  it('should modal succes if save or edit', () => {
    component.$modalDialog = jasmine.createSpyObj('$modalDialog', ['hide']);
    component.showModalSucces();
  });
  it('shoudl toolbar add new elements', () => {
        // localStorage.setItem('dateElementsVigCNO', JSON.stringify({dateStart: '2024-01-01',dateEnd:'2024-01-30'}));
    localStorage.setItem('dateElementsVigCNO', null);
    spyOn(elementsService, 'getAllElementsByRangeCurrent').and.returnValue(Promise.resolve([]));
    component.modalElementMaster = jasmine.createSpyObj('modalElementMaster', ['showModal']);
    const itemMock = {item: {id: 'btnNewElement'}};
    component.toolbarEventsClick(itemMock);
    expect(component.modalElementMaster.showModal).toHaveBeenCalled();
  });

  it('shoudl toolbar add new elements with filters dates', () => {
    localStorage.setItem('dateElementsVigCNO', JSON.stringify({dateStart: '2024-01-01',dateEnd:'2024-01-30'}));
    spyOn(elementsService, 'getAllElementsByRangeCurrent').and.returnValue(Promise.resolve([]));
    component.modalElementMaster = jasmine.createSpyObj('modalElementMaster', ['showModal']);
    const itemMock = {item: {id: 'btnNewElement'}};
    component.toolbarEventsClick(itemMock);
    expect(elementsService.getAllElementsByRangeCurrent).toHaveBeenCalled();
  });

  it('shoudl toolbar add new elements with filters dates not equals', () => {
    component.localStarDate = '2024-01-01';
    component.localEndDate = '2024-01-30';
    localStorage.setItem('dateElementsVigCNO', JSON.stringify({dateStart: '2024-01-01',dateEnd:'2024-01-28'}));
    spyOn(elementsService, 'getAllElementsByRangeCurrent').and.returnValue(Promise.resolve([{id: 1, substations: null}]));
    component.modalElementMaster = jasmine.createSpyObj('modalElementMaster', ['showModal']);
    const itemMock = {item: {id: 'btnNewElement'}};
    component.toolbarEventsClick(itemMock);
    expect(elementsService.getAllElementsByRangeCurrent).toHaveBeenCalled();
  });

  it('shoudl toolbar add new elements with filters dates not nulls', () => {
    component.localStarDate = '2024-01-01';
    component.localEndDate = '2024-01-30';
    localStorage.setItem('dateElementsVigCNO', JSON.stringify({dateStart: '2024-01-01',dateEnd:'2024-01-30'}));
    component.allElementsVig = [{id: 1, esquemaCalidad: 'Str'}];
    component.modalElementMaster = jasmine.createSpyObj('modalElementMaster', ['showModal']);
    const itemMock = {item: {id: 'btnNewElement'}};
    component.toolbarEventsClick(itemMock);
    expect(component.modalElementMaster.showModal).toHaveBeenCalled();
  });

  it('shoudl toolbar add new events', () => {
    component.modalEventsmaster = jasmine.createSpyObj('modalEventsmaster', ['showModalEvent']);
    const itemMock = {item: {id: 'btnNewEvents'}};
    component.toolbarEventsClick(itemMock);
    expect(component.modalEventsmaster.showModalEvent).toHaveBeenCalled();
  });
});
