import { DatePipe } from '@angular/common';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { actionsMock, actionsOperativeAndNotOperative, actionsToAvailable, actionsFiltered } from '@mocks/actionsMock';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { GridComponent } from '@syncfusion/ej2-angular-grids';
import { ActionService } from 'src/app/api/services/sio/action.service';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { environment } from 'src/environments/environment';

import { AdditionalFieldsUnavailabilityComponent } from './additional-fields-unavailability.component';

declare var require: any;
const $ = require('jquery');

describe('AdditionalFieldsUnavailabilityComponent', () => {
  let component: AdditionalFieldsUnavailabilityComponent;
  let fixture: ComponentFixture<AdditionalFieldsUnavailabilityComponent>;
  let actionsServices: ActionService;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        AdditionalFieldsUnavailabilityComponent,
        GridComponent
      ],
      imports: [
        HttpModule,
        HttpClientTestingModule,
        RouterTestingModule,
        NgbModule
      ],
      providers: [
        AuthenticationService,
        DatePipe,
        ActionService,
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
        {provide: ActivatedRoute, useValue: { 
          snapshot: {
            paramMap: convertToParamMap(
              {
                id: 'C0097843', 
                actualStatus: 'Aprobada', 
                dateFilter: '2013-09-16T17:00:00', 
                consignmentGroup: null, 
                flow: '466882ce-0ac4-4fb9-15f3-08d7f6ac4aee', 
                panel: 'maneuvers'})
              }}},
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AdditionalFieldsUnavailabilityComponent);
    actionsServices = TestBed.get(ActionService);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show modal', () => {
    let action = actionsOperativeAndNotOperative.slice()[0];
    let actions = actionsToAvailable.slice().map(action => {
      action.causeOperationalId = environment.eventCause;
      return action;
    });
    spyOn(actionsServices, 'filterActions').and.returnValue(Promise.resolve(actions));
    $.fn.modal = () => {}
    $.fn.show = () => {}
    $.fn.draggable = () => {}
    component.show(action);
    expect(actionsServices.filterActions).toHaveBeenCalled();
  });

  it('should test service when this return for the catch', () => {
    spyOn(actionsServices, 'filterActions').and.returnValue(Promise.reject({status: 500}));
    component.getActionsByDates({});
    expect(actionsServices.filterActions).toHaveBeenCalled();
  });

  it('should search actions by dates', () => {
    component.startDateFilter = new Date();
    component.endDateFilter = new Date();
    component.action = JSON.parse(JSON.stringify(actionsMock))[0];
    spyOn(component, 'getActionsByDates');
    component.searchActionsByDates();
    expect(component.getActionsByDates).toHaveBeenCalled();
  });

  it('should search filtered actions by dates', () => {
    component.startDateFilter = new Date();
    component.endDateFilter = new Date();
    component.action = JSON.parse(JSON.stringify(actionsMock))[0];
    component.subSystemId = [];
    let actions = JSON.parse(JSON.stringify(actionsFiltered));
    spyOn(actionsServices, 'filterActions').and.returnValue(Promise.resolve(actions));
    component.searchActionsByDates();
    expect(component.messageError).toBeNull();
  });

  it('should not search actions by dates when startDateFilter < endDateFilter', () => {
    component.startDateFilter = new Date();
    component.endDateFilter = new Date('2021-06-29');
    spyOn(component, 'getActionsByDates');
    component.searchActionsByDates();
    expect(component.messageError).toContain('La fecha final debe ser mayor a la inicial.');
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

  it('should change starDate when event > maxDate', () => {
    component.maxDate = '29/06/2021 00:00'
    component.startDateFilter = '06/30/2021 00:00';
    component.valueChangeStartDate(new Date('06/30/2021 00:00'));
    expect(component.startDateFilter).toEqual(new Date('06/30/2021 00:00'));
  });

  it('should change starDate when event < maxDate', () => {
    component.maxDate = '30/06/2021 10:00'
    component.startDateFilter = '06/30/2021 00:00';
    component.valueChangeStartDate(new Date('06/30/2021 00:00'));
    expect(component.startDateFilter).toEqual(new Date('06/30/2021 00:00'));
  });

  it('should change endDate when event > maxDate', () => {
    component.maxDate = '29/06/2021 00:00'
    component.endDateFilter = '06/30/2021 00:00';
    component.valueChangeEndDate(new Date('06/30/2021 00:00'));
    expect(component.endDateFilter).toEqual(new Date('06/30/2021 00:00'));
  });

  it('should change endDate when event < maxDate', () => {
    component.maxDate = '30/06/2021 10:00'
    component.endDateFilter = '06/30/2021 00:00';
    component.valueChangeEndDate(new Date('06/30/2021 00:00'));
    expect(component.endDateFilter).toEqual(new Date('06/30/2021 00:00'));
  });

  it('should add unavailable action', () => {
    spyOn(component.addActionAdditionalFields, 'emit');
    component.action = actionsMock.slice()[0];
    component.action.position = '0';
    component.addActionUnavailable();
    expect(component.addActionAdditionalFields.emit).toHaveBeenCalled();
  });

  it('should test collapseCardFilter method', () => {
    component.cardFiltersCollapsed = false;
    component.collapseCardFilter();
    expect(component.cardFiltersCollapsed).toBeTruthy();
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
