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
import { SioAlertService } from '@shared/services/sio-alerts.service';
import { environment } from '@environments/environment';
import { of, throwError } from 'rxjs';
import { TypeValuesControllerService } from 'src/app/db/controller/typevalues.controller.service';
import { DbService } from 'src/app/db/indexeddb.service';
import { eventsList, marketList, masterEventsInFile, masterEventsInFileIncomplete, typeList } from '@utils/mocks/eventsMastersInFileMock';

describe('EventsMastersComponent', () => {
  let component: EventsMastersComponent;
  let fixture: ComponentFixture<EventsMastersComponent>;
  let actionService: ActionService;
  let typeValuesService: TypeValuesService;
  let eventsMastersService: EventsMastersService;
  let sioAlertService: SioAlertService;
  let typeValuesControllerService: TypeValuesControllerService;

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
        TypeValuesControllerService,
        DbService,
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
    sioAlertService = TestBed.get(SioAlertService);
    typeValuesControllerService = TestBed.get(TypeValuesControllerService);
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
    spyOn(typeValuesControllerService, 'typeValuesFilter').and.returnValue(Promise.resolve(classificationListMock.slice()));
    component.getClassificationList();
    expect(typeValuesControllerService.typeValuesFilter).toHaveBeenCalled();
  });

  it('should get causes list', () => {
    spyOn(typeValuesControllerService, 'typeValuesFilter').and.returnValue(Promise.resolve(causesEventMasters.slice()));
    component.getCauses();
    expect(typeValuesControllerService.typeValuesFilter).toHaveBeenCalled();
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
    spyOn(eventsMastersService, 'getAllMasterEventsByFilters').and.returnValue(Promise.resolve(eventMasters.slice()));
    component.searchEventsMasters();
    expect(eventsMastersService.getAllMasterEventsByFilters).toHaveBeenCalled();
  });

  it('should show modal create event master', () => {
    let args = {item: {id: 'btnNewEventsMasters'}};
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords','clearSelection']);
    component.modalCreateOrEditEventsMaster = jasmine.createSpyObj('modalCreateOrEditEventsMaster', ['showModal']);
    component.toolbarClick(args);
    expect(component.modalCreateOrEditEventsMaster.showModal).toHaveBeenCalled();
  });

  it('should show modal edit event master when the events selected are 1', () => {
    let args = {item: {id: 'btnEditEventsMasters'}};
    component.modalCreateOrEditEventsMaster = jasmine.createSpyObj('modalCreateOrEditEventsMaster', ['showModal']);
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection']);
    component.grid.getSelectedRecords = () => { return [{id:1}]}
    component.toolbarClick(args);
    expect(component.modalCreateOrEditEventsMaster.showModal).toHaveBeenCalled();
  });

  it('should show modal edit event master when the events selected are 2', () => {
    let args = {item: {id: 'btnEditEventsMasters'}};
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords','clearSelection']);
    component.grid.getSelectedRecords = () => { return [{id:1}, {id:2}]}
    spyOn(sioAlertService, 'alert');
    component.toolbarClick(args);
    expect(sioAlertService.alert).toHaveBeenCalled();
  });

  it('should test toolbarClick when the button selected is btnDeleteEventsMasters', () => {
    let args = {item: {id: 'btnDeleteEventsMasters'}};
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords','clearSelection']);
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve({value: true}));
    component.deleteEvents = () => {}
    component.toolbarClick(args);
    expect(sioAlertService.alert).toHaveBeenCalled();
  });

  it('should test toolbarClick when the button selected is btnValidateSelected', () => {
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords','clearSelection']);
    let args = {item: {id: 'btnValidateSelected'}};
    component.validateEvents = () => {}
    spyOn(component, 'validateEvents');
    component.toolbarClick(args);
    expect(component.validateEvents).toHaveBeenCalled();
  });

  it('should test toolbarClick when the button selected is btnExcelExport', () => {
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords','clearSelection']);
    let args = {item: {id: 'btnExcelExport'}};
    component.exportQueryToExcel = () => {}
    spyOn(component, 'exportQueryToExcel');
    component.toolbarClick(args);
    expect(component.exportQueryToExcel).toHaveBeenCalled();
  });
  
  it('should test when select a row in grid', () => {
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection']);
    component.grid.getSelectedRecords = () => {return [{id:1}]};
    let buttons = [ 'btnNewEventsMasters', 'btnEditEventsMasters', 'btnDeleteEventsMasters', 'btnValidateSelected', 'btnGenerate', 'btnLoadEns', 'btnExcelExport' ]
    component.enableOrDisableButtons = () => {}
    component.rowSelectOrDeselect({});
    expect(component.toolbarOptions).toBeDefined(buttons);
  });

  it('should test when select many row in grid', () => {
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection']);
    component.grid.getSelectedRecords = () => {return [{id:1}, {id:2}]};
    let buttons = ['btnNewEventsMasters', 'btnEditEventsMasters', 'btnDeleteEventsMasters', 'btnValidateSelected', 'btnGenerate', 'btnLoadEns', 'btnExcelExport']
    component.enableOrDisableButtons = () => {}
    component.rowSelectOrDeselect({});
    expect(component.toolbarOptions).toBeDefined(buttons);
  });

  it('should test when deselect many row in grid', () => {
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection']);
    component.grid.getSelectedRecords = () => {return []};
    let buttons = ['btnNewEventsMasters', 'btnGenerate', 'btnLoadEns', 'btnExcelExport']
    component.enableOrDisableButtons = () => {}
    component.rowSelectOrDeselect({});
    expect(component.toolbarOptions).toBeDefined(buttons);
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
    component.grid = jasmine.createSpyObj('grid', ['clearSelection'])
    spyOn(component, 'searchEventsMasters');
    component.createOrEditEvent();
    expect(component.searchEventsMasters).toHaveBeenCalled();
  });

  it('should delete events masters', () => {
    spyOn(eventsMastersService, 'deleteEvents').and.returnValue(of(true));
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve({value: true}));
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection']);
    component.grid.getSelectedRecords = () => { return [{id: 1, statusTypeId: environment.statusForEventMaster.created}, {id:2, statusTypeId: environment.statusForEventMaster.created}]}
    component.searchEventsMasters = () => {};
    component.deleteEvents();
    expect(eventsMastersService.deleteEvents).toHaveBeenCalled();
  });

  it('should not delete events masters', () => {
    spyOn(eventsMastersService, 'deleteEvents').and.returnValue(throwError({ status: 400 }));
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection']);
    component.grid.getSelectedRecords = () => { return [{id: 1, statusTypeId: environment.statusForEventMaster.created}, {id:2, statusTypeId: environment.statusForEventMaster.created}]}
    component.deleteEvents();
    expect(eventsMastersService.deleteEvents).toHaveBeenCalled();
  });

  it('should not delete events masters 1', () => {
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection']);
    component.grid.getSelectedRecords = () => { return [] }
    spyOn(sioAlertService, 'alert');
    component.deleteEvents();
    expect(sioAlertService.alert).toHaveBeenCalled();
  });

  it('should validate events masters', () => {
    spyOn(eventsMastersService, 'validateEvents').and.returnValue(of(true));
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve({value: true}));
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection']);
    component.grid.getSelectedRecords = () => { return [{id: 1, statusTypeId: environment.statusForEventMaster.created}, {id:2, statusTypeId: environment.statusForEventMaster.created}]}
    component.searchEventsMasters = () => {};
    component.validateEvents();
    expect(eventsMastersService.validateEvents).toHaveBeenCalled();
  });

  it('should not validate events masters', () => {
    spyOn(eventsMastersService, 'validateEvents').and.returnValue(throwError({ status: 400 }));
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection']);
    component.grid.getSelectedRecords = () => { return [{id: 1, statusTypeId: environment.statusForEventMaster.created}, {id:2, statusTypeId: environment.statusForEventMaster.created}]}
    component.validateEvents();
    expect(eventsMastersService.validateEvents).toHaveBeenCalled();
  });

  it('should not validate events masters 1', () => {
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection']);
    component.grid.getSelectedRecords = () => { return [] }
    spyOn(sioAlertService, 'alert');
    component.validateEvents();
    expect(sioAlertService.alert).toHaveBeenCalled();
  });

  it('Should get data to export', () => {
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords','clearSelection']);
    component.getDataToExcelExport(eventMasters.slice())
    expect(component).toBeTruthy();
  });

  it('should load the events masters file', () => {
    let masterEvents = JSON.parse(JSON.stringify(masterEventsInFile));
    component.validated = [{ 'USUARIO_CND': false }];
    component.user = [];
    component.user.company = [];
    component.user.company.companiaID = "Cia5862";
    let events = JSON.parse(JSON.stringify(eventsList));
    component.eventsMatersFile = events;
    let marketsList = JSON.parse(JSON.stringify(marketList));
    component.marketList = marketsList;
    let typesList = JSON.parse(JSON.stringify(typeList));
    component.typeList = typesList;
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords','clearSelection']);
    component.modalBulkUploadEns = jasmine.createSpyObj('modalBulkUploadEns', ['closeModal']);
    component.modalValidateEns = jasmine.createSpyObj('modalValidateEns', ['showModal']);
    component.ensFileEvent(masterEvents);
    expect(component.ensesToCreate.length).toBeGreaterThan(0);
  });

  it('should load the events masters file incomplete', () => {
    let masterEvents = JSON.parse(JSON.stringify(masterEventsInFileIncomplete));
    component.validated = [{ 'USUARIO_CND': false }];
    component.user = [];
    component.user.company = [];
    component.user.company.companiaID = "Cia5862";
    component.modalBulkUploadEns = jasmine.createSpyObj('modalBulkUploadEns', ['closeModal']);
    component.modalValidateEns = jasmine.createSpyObj('modalValidateEns', ['showModal']);
    component.ensFileEvent(masterEvents);
    expect(component).toBeTruthy();
  });

  it('should load the events masters file after validate them', () => {
    component.modalBulkUploadEns = jasmine.createSpyObj('modalBulkUploadEns', ['showModal']);
    component.showModalAfterValidate();
    expect(component.modalBulkUploadEns.showModal).toHaveBeenCalled();
  });
});
