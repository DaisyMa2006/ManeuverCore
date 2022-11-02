import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { ActionsModel } from '@models/Actions.model';
import { ActionService } from '@services/sio/action.service';
import { ExceptionLogBitacoraService } from '@services/sio/exception-log-bitacora.service';
import { LoadingScreenService } from '@services/sio/loading-screen.service';
import { SioAlertService } from '@shared/services/sio-alerts.service';
import { actionsToAvailable } from '@utils/mocks/actionsMock';
import { BitacoraControllerServiceMock } from '@utils/mocks/servicesMock/bitacoraMockService';
import { data } from 'jquery';
import * as moment from 'moment';
import { of } from 'rxjs';

import { UnavailabilityAssociatedComponent } from './unavailability-associated.component';

describe('UnavailabilityAssociatedComponent', () => {
  let component: UnavailabilityAssociatedComponent;
  let fixture: ComponentFixture<UnavailabilityAssociatedComponent>;
  let sioAlertService: SioAlertService;
  let actionService: ActionService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UnavailabilityAssociatedComponent ],
      imports: [
        HttpModule,
        RouterTestingModule,
        HttpClientTestingModule,
      ],
      providers: [
        ActionService,
        SioAlertService,
        LoadingScreenService,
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
    fixture = TestBed.createComponent(UnavailabilityAssociatedComponent);
    sioAlertService = TestBed.get(SioAlertService);
    actionService = TestBed.get(ActionService);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // it('should test show modal method', () => {
  //   component.clearFields = () => {}
  //   component.setAllCneElements = () => {}
  //   component.calculateFilters = () => {
  //     const dataSearch = {
  //       'dateFrom': moment(new Date).format('MM/DD/YYYY HH:mm'),
  //       'dateTo': moment(new Date).format('MM/DD/YYYY HH:mm'),
  //       'statusIds': [          
  //       ],
  //       'actionTypeIds': [              
  //       ],
  //       'limitTo': 10000
  //     };
  //     return dataSearch;
  //   }
  //   component.getActionsByDates = () => {}
  //   spyOn(component, 'clearFields');
  //   spyOn(component, 'setAllCneElements');
  //   spyOn(component, 'calculateFilters');
  //   spyOn(component, 'getActionsByDates');
  //   const childComponent = jasmine.createSpyObj('modalAddUnavailability', ['show']);
  //   component.modalAddUnavailability = childComponent;
  //   component.showModal(new Date, new Date, '');
  //   expect(component.modalAddUnavailability.show).toHaveBeenCalled();
  // });

  it('should test calculate filters Method', () => {
    component.startSearchDate = new Date;
    component.endSearchDate = new Date;
    const childComponent = jasmine.createSpyObj('dateRealStart', ['setValue']);
    const childComponent2 = jasmine.createSpyObj('dateRealEnd', ['setValue']);
    component.dateRealStart = childComponent;
    component.dateRealEnd = childComponent2;
    let result = component.calculateFilters('showModal');
    expect(result.limitTo).toEqual(10000);
  });

  it('should test onchangeCheckAction method when dataGridAction.id == action.id', () => {
    component.dataGridAction = {id: '1'};
    let action = {id: '1'};
    component.actionsUnavailable = [{id: '1', propertieCheck: true}];
    component.onchangeCheckAction(action);
    expect(component.actionsUnavailable[0].propertieCheck).toBeFalsy();
  });

  it('should test onchangeCheckAction method when dataGridAction.id != action.id', () => {
    component.dataGridAction = {id: '2'};
    let action = {id: '1'};
    component.actionsUnavailable = [{id: '1', propertieCheck: false}, {id: '2', propertieCheck: true}];
    component.onchangeCheckAction(action);
    expect(component.actionsUnavailable[0].propertieCheck).toBeTruthy();
    expect(component.actionsUnavailable[1].propertieCheck).toBeFalsy();
  });

  it('should test onchangeCheckAction method when dataGridAction is undefined', () => {
    component.dataGridAction = undefined;
    let action = {id: '1'};
    component.actionsUnavailable = [{id: '1', propertieCheck: false}, {id: '2', propertieCheck: true}];
    component.onchangeCheckAction(action);
    expect(component.actionsUnavailable[0].propertieCheck).toBeTruthy();
  });

  it('should search actions by dates', () => {
    component.startDateFilter = new Date();
    component.endDateFilter = new Date();
    spyOn(component, 'getActionsByDates');
    component.searchActionsByDates();
    expect(component.getActionsByDates).toHaveBeenCalled();
  });

  it('should not search actions by dates when startDateFilter < endDateFilter', () => {
    component.startDateFilter = new Date();
    component.endDateFilter = new Date('2021-06-29');
    spyOn(component, 'getActionsByDates');
    component.searchActionsByDates();
    expect(component.messageError).toContain('La fecha final debe ser mayor a la inicial.');
  });

  it('should test getActionsByDates method', () => {
    spyOn(actionService, 'filterActions').and.returnValue(Promise.resolve(JSON.parse(JSON.stringify(actionsToAvailable))));
    component.getActionsByDates({});
    expect(actionService.filterActions).toHaveBeenCalled();
  });

  it('should test service', () => {
    spyOn(actionService, 'filterActions').and.returnValue(Promise.reject({status: 400}));
    component.getActionsByDates({});
    expect(actionService.filterActions).toHaveBeenCalled();
  });

  it('should change starDate when event > endDateFilter', () => {
    component.startDateFilter = '06/30/2021 00:00';
    const childComponent = jasmine.createSpyObj('dateRealStart', ['setValue']);
    component.dateRealStart = childComponent;
    component.valueChangeStartDate(new Date('06/30/2021 00:00'));
    expect(component.startDateFilter).toEqual(new Date('06/30/2021 00:00'));
  });

  it('should change starDate when event < endDateFilter', () => {
    component.startDateFilter = '06/30/2021 00:00';
    component.endDateFilter = '06/30/2021 00:00'; 
    const childComponent = jasmine.createSpyObj('dateRealStart', ['setValue']);
    component.dateRealStart = childComponent;
    const childComponent2 = jasmine.createSpyObj('dateRealEnd', ['setValue']);
    component.dateRealEnd = childComponent2;
    component.valueChangeStartDate(new Date('07/30/2021 00:00'));
    expect(component.dateRealEnd.setValue).toHaveBeenCalled();
  });

  it('should change endDate when event > maxDate', () => {
    component.endDateFilter = '06/30/2021 00:00';
    const childComponent = jasmine.createSpyObj('dateRealEnd', ['setValue']);
    component.dateRealEnd = childComponent;
    component.valueChangeEndDate(new Date('06/30/2021 00:00'));
    expect(component.endDateFilter).toEqual(new Date('06/30/2021 00:00'));
  });

  it('should clear the modal properties', () => {   
    component.clearFields();
    expect(component.availableActionsByElement.length == 0).toBeTrue();
  });

  it('should close the modal', () => {   
    const childComponent = jasmine.createSpyObj('modalAddUnavailability', ['hide']);
    component.modalAddUnavailability = childComponent;
    component.closeModal();
    expect(component.modalAddUnavailability.hide).toHaveBeenCalled();
  });

  it('should change the cardFiltersCollapsed  value', () => {       
    component.cardFiltersCollapsed  = false;
    component.collapseCardFilter();
    expect(component.cardFiltersCollapsed).toBeTrue();
  });

  it('should add unavailable action', () => {
    spyOn(component.addActionUnavailable, 'emit');
    component.modalAddUnavailability = jasmine.createSpyObj('modalAddUnavailability', ['hide', 'show']);
    component.availableActionsByElement = [{idUnavailableAction: '1'}];
    component.dataGridAction = {id: '1'}
    component.mapToActionModel = () => { return {
      id: '',
      startDate: '',
      endDate: '',
      elementName: '',
      elementId: '',
      elementTypeId: '',
      detail: '',
      statusValue: '',
      statusId: '',
      actionTypeName: '',
      elementCompanyShortName : '',
      occurrenceTime : '',
    }}
    component.addAction();
    expect(component.addActionUnavailable.emit).toHaveBeenCalled();
  });  

  it('should show error message', () => {
    spyOn(sioAlertService, 'notifications');    
    component.userMessages('error', 'mensaje de error para pruebas');
    expect(component).toBeTruthy();
  });
  
  it('should test setAllCneElements method', () => {
    component.allCneZones = [{elements: [{elementId: '1', statusTypeId: '1', startDate: new Date(), endDate: new Date()}]}]
    component.setAllCneElements();
    expect(component.allCneElements.length).toBeGreaterThan(0);
  });
});

