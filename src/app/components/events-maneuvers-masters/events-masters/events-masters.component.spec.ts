import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { causesEventMasters, classificationListMock, eventMasters } from '@mocks/eventsMock';
import { filterOptions } from '@mocks/filterOptionsMock';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ActionService } from 'src/app/api/services/sio/action.service';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import * as moment from 'moment';

import { EventsMastersComponent } from './events-masters.component';
import { EventsMastersService } from 'src/app/api/services/sio/events-masters.service';
import { AuthenticationMock } from '@utils/mocks/authenticationMock';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

describe('EventsMastersComponent', () => {
  let component: EventsMastersComponent;
  let fixture: ComponentFixture<EventsMastersComponent>;
  let actionService: ActionService;
  let typeValuesService: TypeValuesService;
  let eventsMastersService: EventsMastersService;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        EventsMastersComponent 
      ],
      imports: [
        HttpModule,
        HttpClientTestingModule,
        RouterTestingModule,
        NgbModule
      ],
      providers: [
        TypeValuesService,
        // AuthenticationService,
        { provide: AuthenticationService, useClass: AuthenticationMock },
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
    fixture = TestBed.createComponent(EventsMastersComponent);
    actionService = TestBed.get(ActionService);
    typeValuesService = TestBed.get(TypeValuesService);
    eventsMastersService = TestBed.get(EventsMastersService);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should test dataBound method', () => {
    component.enableOrDisableButtons = () => {};
    spyOn(component, 'enableOrDisableButtons');
    component.dataBound({});
    expect(component.enableOrDisableButtons).toHaveBeenCalled();
  });

  it('should get agents', () => {
    spyOn(actionService, 'getFilterOptions').and.returnValue(Promise.resolve(filterOptions.slice()[0]));
    component.user = {companies: {nombre: 'XM S.A E.S.P'}};
    component.getAgents();
    expect(actionService.getFilterOptions).toHaveBeenCalled();
  });

  it('should get classification list', () => {
    spyOn(typeValuesService, 'getbytype').and.returnValue(Promise.resolve(classificationListMock.slice()));
    component.getClassificationList();
    expect(typeValuesService.getbytype).toHaveBeenCalled();
  });

  it('should get causes list', () => {
    spyOn(typeValuesService, 'getbytype').and.returnValue(Promise.resolve(causesEventMasters.slice()));
    component.getCauses();
    expect(typeValuesService.getbytype).toHaveBeenCalled();
  });

  it('should change startDate filter', () => {
    component.changeStartDateFilter(new Date("08/31/2021 15:20"));
    expect(component.dateStartFilter).toEqual(moment(new Date("08/31/2021 15:20")).format('MM/DD/YYYY'));
  });

  it('should change EndDateFilter', () => {
    component.changeEndDateFilter(new Date("08/31/2021 15:20"));
    expect(component.dateEndFilter).toEqual(moment(new Date("08/31/2021 15:20")).format('MM/DD/YYYY'));
  });

  it('should search events masters', () => {
    spyOn(eventsMastersService, 'getEventsMastersByFilters').and.returnValue(Promise.resolve(eventMasters.slice()));
    component.searchEventsMasters();
    expect(eventsMastersService.getEventsMastersByFilters).toHaveBeenCalled();
  });

  it('should show modal create event master', () => {
    let args = {item: {id: 'btnNewEventsMasters'}};
    component.modalCreateOrEditEventsMaster = jasmine.createSpyObj('modalCreateOrEditEventsMaster', ['showModal']);
    component.toolbarClick(args);
    expect(component.modalCreateOrEditEventsMaster.showModal).toHaveBeenCalled();
  });
  
  it('should test when select a row in grid', () => {
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords']);
    component.grid.getSelectedRecords = () => {return [{id:1}]};
    let buttons = ['btnNewEventsMasters', 'btnEditEventsMasters', 'btnDeleteEventsMasters', 'btnGenerate', 'btnLoadEns', 'btnExcelExport']
    spyOn(component, 'setToolbarGrid');
    component.enableOrDisableButtons = () => {}
    component.rowSelectOrDeselect({});
    expect(component.setToolbarGrid).toHaveBeenCalledWith(buttons);
  });

  it('should test when select many row in grid', () => {
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords']);
    component.grid.getSelectedRecords = () => {return [{id:1}, {id:2}]};
    let buttons = ['btnNewEventsMasters', 'btnEditEventsMasters', 'btnDeleteEventsMasters', 'btnValidateSelected', 'btnGenerate', 'btnLoadEns', 'btnExcelExport']
    spyOn(component, 'setToolbarGrid');
    component.enableOrDisableButtons = () => {}
    component.rowSelectOrDeselect({});
    expect(component.setToolbarGrid).toHaveBeenCalledWith(buttons);
  });

  it('should test when deselect many row in grid', () => {
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords']);
    component.grid.getSelectedRecords = () => {return []};
    let buttons = ['btnNewEventsMasters', 'btnGenerate', 'btnLoadEns', 'btnExcelExport']
    spyOn(component, 'setToolbarGrid');
    component.enableOrDisableButtons = () => {}
    component.rowSelectOrDeselect({});
    expect(component.setToolbarGrid).toHaveBeenCalledWith(buttons);
  });

  it('should clear filters', () => {
    component.operadorValue = [{id:1}];
    component.clearSearch();
    expect(component.operadorValue.length).toEqual(0);
  });

  it('should test collapseCardFilter method', () => {
    component.cardFiltersCollapsed = false;
    component.collapseCardFilter();
    expect(component.cardFiltersCollapsed).toBeTruthy();
  });

  it('should call searchEventsMasters method', () => {
    component.searchEventsMasters = () => {};
    spyOn(component, 'searchEventsMasters');
    component.createOrEditEvent();
    expect(component.searchEventsMasters).toHaveBeenCalled();
  });
});
