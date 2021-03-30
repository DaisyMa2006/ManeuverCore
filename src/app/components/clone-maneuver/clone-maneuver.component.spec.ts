import { DatePipe } from '@angular/common';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { ConsignamentsMocks } from '@mocks/consignmentsMocks';
import { mocksEventsService } from '@mocks/eventsMock';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ManeuversServiceMock } from '@mocks/servicesMock/maneuversServiceMock';
import { EventsService } from 'src/app/api/services/sio/events.service';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';

import { CloneManeuverComponent } from './clone-maneuver.component';

declare var require: any;
const $ = require('jquery');

describe('CloneManeuverComponent', () => {
  let component: CloneManeuverComponent;
  let fixture: ComponentFixture<CloneManeuverComponent>;
  let eventManerversControllerService: EventsService;
  let maneuversService: ManeuversService;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        CloneManeuverComponent 
      ],
      imports: [
        HttpModule,
        HttpClientTestingModule,
      ],
      providers: [
        DatePipe,
        EventsService,
        { provide: ManeuversService, useClass: ManeuversServiceMock },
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
    fixture = TestBed.createComponent(CloneManeuverComponent);
    component = fixture.componentInstance;
    eventManerversControllerService = TestBed.get(EventsService);
    maneuversService = TestBed.get(ManeuversService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should test show method when panel is event', () => {
    let eventMock = new mocksEventsService();
    spyOn(eventManerversControllerService, 'getLastEvents').and.returnValue(Promise.resolve(eventMock.loadMock().slice()));
    $.fn.hide = () => {}
    $.fn.modal = () => {}
    component.show('event', '10/03/2021');
    expect(eventManerversControllerService.getLastEvents).toHaveBeenCalled();
  });

  it('should test show method when panel is maneuvers and the startDate is out of the dates range of the consignation', () => {
    let consignmentMock = new ConsignamentsMocks();
    spyOn(maneuversService, 'get').and.returnValue(Promise.resolve(consignmentMock.loadConsignamentMock().slice()));
    component.show('maneuvers', '2021-03-10');
    expect(maneuversService.get).toHaveBeenCalled();
  });

  it('should test show method when panel is maneuvers and the startDate is into of the dates range of the consignation', () => {
    let consignmentMock = new ConsignamentsMocks();
    spyOn(maneuversService, 'get').and.returnValue(Promise.resolve(consignmentMock.loadConsignamentMock().slice()));
    $.fn.hide = () => {}
    $.fn.modal = () => {}
    component.show('maneuvers', '2013-08-20');
    expect(maneuversService.get).toHaveBeenCalled();
  });

  it('test the service of consignments when it responds for the catch', () => {
    spyOn(maneuversService, 'get').and.returnValue(Promise.reject({status:500}));
    component.getManeuversOfConsignment();
    expect(maneuversService.get).toHaveBeenCalled();
  });

  it('test the service of events when it responds for the catch', () => {
    spyOn(eventManerversControllerService, 'getLastEvents').and.returnValue(Promise.reject({status:500}));
    component.getManeuversOfEvent();
    expect(eventManerversControllerService.getLastEvents).toHaveBeenCalled();
  });

  it('should test when select a date', () => {
    let dateSelect = new Date(2021, 3, 10);
    component.datesForClone.push({'dateSelectedWithFormat': '09/03/2021'});
    component.valueChangeDate(dateSelect);
    expect(component.datesForClone.length).toEqual(2);
  });

  it('should test when select a date 1', () => {
    let dateSelect = new Date("2021-03-10");
    component.datesForClone.push({'dateSelectedWithFormat': '09/03/2021'});
    component.valueChangeDate(dateSelect);
    expect(component.datesForClone.length).toEqual(0);
  });

  it('should set dateValue in null', () => {
    component.dateClick();
    expect(component.dateValue).toBeNull();
  });

  it('should order the dates to show', () => {
    let datesForClone:Array<any> = [
      {'dateSelectedWithFormat': '09/03/2021', dateSelected: new Date('2021-3-9')},
      {'dateSelectedWithFormat': '10/03/2021', dateSelected: new Date('2021-3-10')},
      {'dateSelectedWithFormat': '11/03/2021', dateSelected: new Date('2021-3-11')},
    ];
    component.orderDatesToShow(datesForClone);
    expect(component.datesToShow.length).toEqual(2);
  });

  it('should test the check event in grid of maneuvers when the consecutive is not present in array', () => {
    component.flowsToClone.push({consecutive: '1'});
    component.onchangeCheckClone({consecutive: '2'});
    expect(component.flowsToClone.length).toEqual(2);
  });

  it('should test the check event in grid of maneuvers when the consecutive is present in array', () => {
    component.flowsToClone.push({consecutive: '1'}, {consecutive: '2'});
    component.onchangeCheckClone({consecutive: '2'});
    expect(component.flowsToClone.length).toEqual(1);
  });

  it('should test the check event in grid of maneuvers when the length of array is 0', () => {
    component.flowsToClone = [];
    component.onchangeCheckClone({consecutive: '1'});
    expect(component.flowsToClone.length).toEqual(1);
  });

  it('should test cloneManeversByDates method', () => {
    component.cloneManeversByDates();
    expect((component.datesForClone && component.flowsToClone && component.datesToShow  && component.maneuversToClone).length).toEqual(0);
  });

  it('should test begin method', () => {
    let args = {requestType: 'filtering', currentFilteringColumn: '', columns: [{operator: '', field: 'typeId'}]};
    component.begin(args);
    expect(component).toBeTruthy();
  });

  it('should test begin method 1', () => {
    let args = {requestType: 'filtering', currentFilteringColumn: '', columns: [{operator: '', field: 'id'}]};
    component.begin(args);
    expect(component).toBeTruthy();
  });
});
