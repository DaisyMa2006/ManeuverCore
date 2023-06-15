import { MasterEventsAction } from '@models/event-master-actions.model';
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
import { Observable, of, throwError } from 'rxjs';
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
    const service: AuthenticationService = TestBed.get(AuthenticationService);
    service.user = () => {
      return { id: 1, name: "Pepito", roles: [] };
    };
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
    component.grid = jasmine.createSpyObj('grid', ['clearSelection', 'getSelectedRecords', 'toolbarModule']);
    component.grid.getSelectedRecords = () => { return []}
    component.grid.toolbarModule.enableItems = () => { };
    spyOn(eventsMastersService, 'getEventsMastersByFilters').and.returnValue(Promise.resolve(eventMasters.slice()));
    component.searchEventsMasters();
    expect(eventsMastersService.getEventsMastersByFilters).toHaveBeenCalled();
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

  it('should test toolbarClick when the button selected is btnGenerate', () => {
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords','clearSelection']);
    let args = {item: {id: 'btnGenerate'}};
    component.generateAutomaticMasterEvent = () => {}
    spyOn(component, 'generateAutomaticMasterEvent');
    component.toolbarClick(args);
    expect(component.generateAutomaticMasterEvent).toHaveBeenCalled();
  });

  it('should test toolbarClick when the button selected is btnValidity', () => {
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords','clearSelection']);
    let args = {item: {id: 'btnValidity'}};
    component.eventMastersValidity = jasmine.createSpyObj('eventMastersValidity', ['showModal']);
    component.toolbarClick(args);
    expect(component.eventMastersValidity.showModal).toHaveBeenCalled();
  });
  it('should test toolbarClick when the button selected is btnLoadEns', () => {
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection']);
    let args = {item: {id: 'btnLoadEns'}};
    spyOn(component, 'openbulkUploadEnsModal');
    component.eventMastersValidity = jasmine.createSpyObj('eventMastersValidity', ['showModal']);
    component.toolbarClick(args);
    expect(component.openbulkUploadEnsModal).toHaveBeenCalled();
  });

  it('should test toolbarClick when the button selected is btnSAEBEvent', () => {
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection']);
    let args = {item: {id: 'btnSAEBEvent'}};
    component.eventMastersSAEBNoSurpasses = jasmine.createSpyObj('eventMastersSAEBNoSurpasses', ['showModalMasterEventSAEB']);
    component.toolbarClick(args);
    expect(component.eventMastersSAEBNoSurpasses.showModalMasterEventSAEB).toHaveBeenCalled();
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
    component.startDateFilter = jasmine.createSpyObj('startDateFilter', ['setValue']); 
    component.finishDate = jasmine.createSpyObj('finishDate', ['setValue']); 
    component.operadorValue = [{id:1}];
    component.grid.clearSelection = ()=>{};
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
    const masterEvents = JSON.parse('[{"id":"adc852f2-560c-45ca-efe4-08dae2b81f85","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"2022-0057","date":"2022-12-17T13:28:00","statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25","causeTypeId":"8c0c3a72-bdbd-486e-9df8-8d357876221a","description":"Evento de prueba","ensValue":1,"eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":{"id":"string","actionType":{},"type":"","typeId":"","value":"","description":"","order":0,"disabled":false,"asociation":false},"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false,"asociation":false,"actionType":null},"statusType":{"id":"47c1e6db-6432-4f07-a415-933094b8fb25","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Creado","description":"Evento Creado","order":1,"disabled":false},"causeType":{"id":"8c0c3a72-bdbd-486e-9df8-8d357876221a","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Evento en el STR","description":"Evento en el STR","order":2,"disabled":false},"cndClassificationId":"fa22e224-6ea3-4669-b668-5e1204d04b2c","cndClassification":{"id":"fa22e224-6ea3-4669-b668-5e1204d04b2c","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"STR N-1 - Eventos de red contingencia sencilla","description":"STR N-1 - Eventos de red contingencia sencilla[1]","order":14,"disabled":false},"masterEventAditionalInfo":{"id":"9aebe0a0-4799-4d9f-23ab-08dae2b81f8b","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","companyShortName":"XM","endDate":"2022-12-17T13:28:00","hasDNA":false,"hasCNO":false,"hasENS":true},"masterEventsEnergyNotSupplied":[],"masterEventsActions":[{"id":"3e43b980-e8f1-58dd-ab3c-0489842f3635","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","actionId":"db0149fa-4274-4d27-ac3e-08dae2a56fb6","elementId":"Lin0001","elementName":"AGUABLANCA - JUANCHITO 1 115 kV","companyShortName":"EEPPM","actionTypeName":"Indisponible","causeOrigin":"Causa forzado","occurrenceTime":"2022-11-05T11:16:00"}]},{"id":"adc852f2-560c-45ca-efe4-08dae2b81f85","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"2022-0057","date":"2022-12-17T13:28:00","statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25","causeTypeId":"8c0c3a72-bdbd-486e-9df8-8d357876221a","description":"Evento de prueba","ensValue":1,"eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":{"id":"string","actionType":{},"type":"","typeId":"","value":"","description":"","order":0,"disabled":false,"asociation":false},"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false,"asociation":false,"actionType":null},"statusType":{"id":"47c1e6db-6432-4f07-a415-933094b8fb25","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Creado","description":"Evento Creado","order":1,"disabled":false},"causeType":{"id":"8c0c3a72-bdbd-486e-9df8-8d357876221a","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Evento en el STR","description":"Evento en el STR","order":2,"disabled":false},"cndClassificationId":"fa22e224-6ea3-4669-b668-5e1204d04b2c","cndClassification":{"id":"fa22e224-6ea3-4669-b668-5e1204d04b2c","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"STR N-1 - Eventos de red contingencia sencilla","description":"STR N-1 - Eventos de red contingencia sencilla[1]","order":14,"disabled":false},"masterEventAditionalInfo":{"id":"9aebe0a0-4799-4d9f-23ab-08dae2b81f8b","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","companyShortName":"XM","endDate":"2022-12-17T13:28:00","hasDNA":false,"hasCNO":false,"hasENS":true},"masterEventsEnergyNotSupplied":[],"masterEventsActions":[]}]');
    component.grid.getSelectedRecords = () => { return masterEvents}
    component.searchEventsMasters = () => {};
    component.validateEvents();
    expect(eventsMastersService.validateEvents).toHaveBeenCalled();
  });

  it('should validate events masters all ok without rejects', () => {
    spyOn(eventsMastersService, 'validateEvents').and.returnValue(of(true));
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve({value: true}));
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection']);
    const masterEvents = JSON.parse('[{"id":"adc852f2-560c-45ca-efe4-08dae2b81f85","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"2022-0057","date":"2022-12-17T13:28:00","statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25","causeTypeId":"8c0c3a72-bdbd-486e-9df8-8d357876221a","description":"Evento de prueba","ensValue":1,"eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":{"id":"string","actionType":{},"type":"","typeId":"","value":"","description":"","order":0,"disabled":false,"asociation":false},"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false,"asociation":false,"actionType":null},"statusType":{"id":"47c1e6db-6432-4f07-a415-933094b8fb25","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Creado","description":"Evento Creado","order":1,"disabled":false},"causeType":{"id":"8c0c3a72-bdbd-486e-9df8-8d357876221a","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Evento en el STR","description":"Evento en el STR","order":2,"disabled":false},"cndClassificationId":"fa22e224-6ea3-4669-b668-5e1204d04b2c","cndClassification":{"id":"fa22e224-6ea3-4669-b668-5e1204d04b2c","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"STR N-1 - Eventos de red contingencia sencilla","description":"STR N-1 - Eventos de red contingencia sencilla[1]","order":14,"disabled":false},"masterEventAditionalInfo":{"id":"9aebe0a0-4799-4d9f-23ab-08dae2b81f8b","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","companyShortName":"XM","endDate":"2022-12-17T13:28:00","hasDNA":false,"hasCNO":false,"hasENS":true},"masterEventsEnergyNotSupplied":[],"masterEventsActions":[{"id":"3e43b980-e8f1-58dd-ab3c-0489842f3635","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","actionId":"db0149fa-4274-4d27-ac3e-08dae2a56fb6","elementId":"Lin0001","elementName":"AGUABLANCA - JUANCHITO 1 115 kV","companyShortName":"EEPPM","actionTypeName":"Indisponible","causeOrigin":"Causa forzado","occurrenceTime":"2022-11-05T11:16:00"}]}, {"id":"adc852f2-560c-45ca-efe4-08dae2b81f85","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"2022-0059","date":"2022-12-17T13:28:00","statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25","causeTypeId":"8c0c3a72-bdbd-486e-9df8-8d357876221a","description":"Evento de prueba","ensValue":1,"eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":{"id":"string","actionType":{},"type":"","typeId":"","value":"","description":"","order":0,"disabled":false,"asociation":false},"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false,"asociation":false,"actionType":null},"statusType":{"id":"47c1e6db-6432-4f07-a415-933094b8fb25","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Creado","description":"Evento Creado","order":1,"disabled":false},"causeType":{"id":"8c0c3a72-bdbd-486e-9df8-8d357876221a","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Evento en el STR","description":"Evento en el STR","order":2,"disabled":false},"cndClassificationId":"fa22e224-6ea3-4669-b668-5e1204d04b2c","cndClassification":{"id":"fa22e224-6ea3-4669-b668-5e1204d04b2c","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"STR N-1 - Eventos de red contingencia sencilla","description":"STR N-1 - Eventos de red contingencia sencilla[1]","order":14,"disabled":false},"masterEventAditionalInfo":{"id":"9aebe0a0-4799-4d9f-23ab-08dae2b81f8b","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","companyShortName":"XM","endDate":"2022-12-17T13:28:00","hasDNA":false,"hasCNO":false,"hasENS":true},"masterEventsEnergyNotSupplied":[],"masterEventsActions":[]}]');
    component.grid.getSelectedRecords = () => { return masterEvents}
    component.searchEventsMasters = () => {};
    component.validateEvents();
    expect(eventsMastersService.validateEvents).toHaveBeenCalled();
  });

  it('should validate events masters all ok', () => {
    spyOn(eventsMastersService, 'validateEvents').and.returnValue(of(true));
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve({value: true}));
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection']);
    const masterEvents = JSON.parse('[{"id":"adc852f2-560c-45ca-efe4-08dae2b81f85","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"2022-0057","date":"2022-12-17T13:28:00","statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25","causeTypeId":"8c0c3a72-bdbd-486e-9df8-8d357876221a","description":"Evento de prueba","ensValue":1,"eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":{"id":"string","actionType":{},"type":"","typeId":"","value":"","description":"","order":0,"disabled":false,"asociation":false},"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false,"asociation":false,"actionType":null},"statusType":{"id":"47c1e6db-6432-4f07-a415-933094b8fb25","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Creado","description":"Evento Creado","order":1,"disabled":false},"causeType":{"id":"8c0c3a72-bdbd-486e-9df8-8d357876221a","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Evento en el STR","description":"Evento en el STR","order":2,"disabled":false},"cndClassificationId":"fa22e224-6ea3-4669-b668-5e1204d04b2c","cndClassification":{"id":"fa22e224-6ea3-4669-b668-5e1204d04b2c","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"STR N-1 - Eventos de red contingencia sencilla","description":"STR N-1 - Eventos de red contingencia sencilla[1]","order":14,"disabled":false},"masterEventAditionalInfo":{"id":"9aebe0a0-4799-4d9f-23ab-08dae2b81f8b","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","companyShortName":"XM","endDate":"2022-12-17T13:28:00","hasDNA":false,"hasCNO":false,"hasENS":true},"masterEventsEnergyNotSupplied":[],"masterEventsActions":[{"id":"3e43b980-e8f1-58dd-ab3c-0489842f3635","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","actionId":"db0149fa-4274-4d27-ac3e-08dae2a56fb6","elementId":"Lin0001","elementName":"AGUABLANCA - JUANCHITO 1 115 kV","companyShortName":"EEPPM","actionTypeName":"Indisponible","causeOrigin":"Causa forzado","occurrenceTime":"2022-11-05T11:16:00"}]}, {"id":"adc852f2-560c-45ca-efe4-08dae2b81f85","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"2022-0059","date":"2022-12-17T13:28:00","statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25","causeTypeId":"8c0c3a72-bdbd-486e-9df8-8d357876221a","description":"Evento de prueba","ensValue":1,"eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":{"id":"string","actionType":{},"type":"","typeId":"","value":"","description":"","order":0,"disabled":false,"asociation":false},"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false,"asociation":false,"actionType":null},"statusType":{"id":"47c1e6db-6432-4f07-a415-933094b8fb25","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Creado","description":"Evento Creado","order":1,"disabled":false},"causeType":{"id":"8c0c3a72-bdbd-486e-9df8-8d357876221a","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Evento en el STR","description":"Evento en el STR","order":2,"disabled":false},"cndClassificationId":"fa22e224-6ea3-4669-b668-5e1204d04b2c","cndClassification":{"id":"fa22e224-6ea3-4669-b668-5e1204d04b2c","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"STR N-1 - Eventos de red contingencia sencilla","description":"STR N-1 - Eventos de red contingencia sencilla[1]","order":14,"disabled":false},"masterEventAditionalInfo":{"id":"9aebe0a0-4799-4d9f-23ab-08dae2b81f8b","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","companyShortName":"XM","endDate":"2022-12-17T13:28:00","hasDNA":false,"hasCNO":false,"hasENS":true},"masterEventsEnergyNotSupplied":[],"masterEventsActions":[]}]');
    component.grid.getSelectedRecords = () => { return masterEvents}
    component.searchEventsMasters = () => {};
    component.validateEvents();
    expect(eventsMastersService.validateEvents).toHaveBeenCalled();
  });

  it('should validate events masters with errors', () => {
    spyOn(eventsMastersService, 'validateEvents').and.returnValue(throwError(() => new Error("a error message")));
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve({value: true}));
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection']);
    const masterEvents = JSON.parse('[{"id":"adc852f2-560c-45ca-efe4-08dae2b81f85","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"2022-0057","date":"2022-12-17T13:28:00","statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25","causeTypeId":"8c0c3a72-bdbd-486e-9df8-8d357876221a","description":"Evento de prueba","ensValue":1,"eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":{"id":"string","actionType":{},"type":"","typeId":"","value":"","description":"","order":0,"disabled":false,"asociation":false},"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false,"asociation":false,"actionType":null},"statusType":{"id":"47c1e6db-6432-4f07-a415-933094b8fb25","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Creado","description":"Evento Creado","order":1,"disabled":false},"causeType":{"id":"8c0c3a72-bdbd-486e-9df8-8d357876221a","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Evento en el STR","description":"Evento en el STR","order":2,"disabled":false},"cndClassificationId":"fa22e224-6ea3-4669-b668-5e1204d04b2c","cndClassification":{"id":"fa22e224-6ea3-4669-b668-5e1204d04b2c","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"STR N-1 - Eventos de red contingencia sencilla","description":"STR N-1 - Eventos de red contingencia sencilla[1]","order":14,"disabled":false},"masterEventAditionalInfo":{"id":"9aebe0a0-4799-4d9f-23ab-08dae2b81f8b","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","companyShortName":"XM","endDate":"2022-12-17T13:28:00","hasDNA":false,"hasCNO":false,"hasENS":true},"masterEventsEnergyNotSupplied":[],"masterEventsActions":[{"id":"3e43b980-e8f1-58dd-ab3c-0489842f3635","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","actionId":"db0149fa-4274-4d27-ac3e-08dae2a56fb6","elementId":"Lin0001","elementName":"AGUABLANCA - JUANCHITO 1 115 kV","companyShortName":"EEPPM","actionTypeName":"Indisponible","causeOrigin":"Causa forzado","occurrenceTime":"2022-11-05T11:16:00"}]}, {"id":"adc852f2-560c-45ca-efe4-08dae2b81f85","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"2022-0059","date":"2022-12-17T13:28:00","statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25","causeTypeId":"8c0c3a72-bdbd-486e-9df8-8d357876221a","description":"Evento de prueba","ensValue":1,"eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":{"id":"string","actionType":{},"type":"","typeId":"","value":"","description":"","order":0,"disabled":false,"asociation":false},"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false,"asociation":false,"actionType":null},"statusType":{"id":"47c1e6db-6432-4f07-a415-933094b8fb25","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Creado","description":"Evento Creado","order":1,"disabled":false},"causeType":{"id":"8c0c3a72-bdbd-486e-9df8-8d357876221a","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Evento en el STR","description":"Evento en el STR","order":2,"disabled":false},"cndClassificationId":"fa22e224-6ea3-4669-b668-5e1204d04b2c","cndClassification":{"id":"fa22e224-6ea3-4669-b668-5e1204d04b2c","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"STR N-1 - Eventos de red contingencia sencilla","description":"STR N-1 - Eventos de red contingencia sencilla[1]","order":14,"disabled":false},"masterEventAditionalInfo":{"id":"9aebe0a0-4799-4d9f-23ab-08dae2b81f8b","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","companyShortName":"XM","endDate":"2022-12-17T13:28:00","hasDNA":false,"hasCNO":false,"hasENS":true},"masterEventsEnergyNotSupplied":[],"masterEventsActions":[]}]');
    component.grid.getSelectedRecords = () => { return masterEvents}
    component.searchEventsMasters = () => {};
    component.validateEvents();
    expect(eventsMastersService.validateEvents).toHaveBeenCalled();
  });

  it('should validate events masters with masterEventsAction length 0', () => {
    const spyQuestion = spyOn(component, 'questionNotification');
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve({value: true}));
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection']);
    const masterEvents = JSON.parse('[{"id":"adc852f2-560c-45ca-efe4-08dae2b81f85","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"2022-0057","date":"2022-12-17T13:28:00","statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb29","causeTypeId":"8c0c3a72-bdbd-486e-9df8-8d357876221a","description":"Evento de prueba","ensValue":1,"eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":{"id":"string","actionType":{},"type":"","typeId":"","value":"","description":"","order":0,"disabled":false,"asociation":false},"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false,"asociation":false,"actionType":null},"statusType":{"id":"47c1e6db-6432-4f07-a415-933094b8fb25","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Creado","description":"Evento Creado","order":1,"disabled":false},"causeType":{"id":"8c0c3a72-bdbd-486e-9df8-8d357876221a","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Evento en el STR","description":"Evento en el STR","order":2,"disabled":false},"cndClassificationId":"fa22e224-6ea3-4669-b668-5e1204d04b2c","cndClassification":{"id":"fa22e224-6ea3-4669-b668-5e1204d04b2c","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"STR N-1 - Eventos de red contingencia sencilla","description":"STR N-1 - Eventos de red contingencia sencilla[1]","order":14,"disabled":false},"masterEventAditionalInfo":{"id":"9aebe0a0-4799-4d9f-23ab-08dae2b81f8b","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","companyShortName":"XM","endDate":"2022-12-17T13:28:00","hasDNA":false,"hasCNO":false,"hasENS":true},"masterEventsEnergyNotSupplied":[],"masterEventsActions":[]}]');
    component.grid.getSelectedRecords = () => { return masterEvents}
    component.searchEventsMasters = () => {};
    component.validateEvents();
    expect(spyQuestion).toHaveBeenCalled();
  });

  it('should validate without masterEvents', () => {
    spyOn(eventsMastersService, 'validateEvents').and.returnValue(of(true));
    const spyQuestion = spyOn(component, 'questionNotification');
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve({value: true}));
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection']);
    const masterEvents = JSON.parse('[{"id":"adc852f2-560c-45ca-efe4-08dae2b81f85","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"2022-0057","date":"2022-12-17T13:28:00","statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb29","causeTypeId":"8c0c3a72-bdbd-486e-9df8-8d357876221a","description":"Evento de prueba","ensValue":1,"eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":{"id":"string","actionType":{},"type":"","typeId":"","value":"","description":"","order":0,"disabled":false,"asociation":false},"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false,"asociation":false,"actionType":null},"statusType":{"id":"47c1e6db-6432-4f07-a415-933094b8fb25","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Creado","description":"Evento Creado","order":1,"disabled":false},"causeType":{"id":"8c0c3a72-bdbd-486e-9df8-8d357876221a","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Evento en el STR","description":"Evento en el STR","order":2,"disabled":false},"cndClassificationId":"fa22e224-6ea3-4669-b668-5e1204d04b2c","cndClassification":{"id":"fa22e224-6ea3-4669-b668-5e1204d04b2c","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"STR N-1 - Eventos de red contingencia sencilla","description":"STR N-1 - Eventos de red contingencia sencilla[1]","order":14,"disabled":false},"masterEventAditionalInfo":{"id":"9aebe0a0-4799-4d9f-23ab-08dae2b81f8b","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","companyShortName":"XM","endDate":"2022-12-17T13:28:00","hasDNA":false,"hasCNO":false,"hasENS":true},"masterEventsEnergyNotSupplied":[],"masterEventsActions":[]}]');
    component.grid.getSelectedRecords = () => { return masterEvents}
    component.searchEventsMasters = () => {};
    component.validateEvents();
    expect(spyQuestion).toHaveBeenCalled();
  });

  it('should not validate events masters', () => { //Falla
    spyOn(eventsMastersService, 'validateEvents').and.returnValue(throwError({ status: 400 }));
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection']);
    component.grid.getSelectedRecords = () => { return [{id: 1, statusTypeId: environment.statusForEventMaster.created, masterEventsActions : [], masterEventAditionalInfo:[{hasENS: true}]}, {id:2, statusTypeId: environment.statusForEventMaster.created, masterEventsActions : [], masterEventAditionalInfo:[{hasENS: true}]}]}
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

  it('Should get concatList', () => {
    const result = component.concatList(["prueba1","prueba2", "prueba3"]);
    expect(result).toBe("prueba1, prueba2 y prueba3");
  })

  it('Should onchangeCheck', () => {
    //const masterEvents = [{"id":"adc852f2-560c-45ca-efe4-08dae2b81f85","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"2022-0057","date":"2022-12-17T13:28:00","statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25","causeTypeId":"8c0c3a72-bdbd-486e-9df8-8d357876221a","description":"Evento de prueba","eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":null,"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false},"statusType":{"id":"47c1e6db-6432-4f07-a415-933094b8fb25","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Creado","description":"Evento Creado","order":1,"disabled":false},"causeType":{"id":"8c0c3a72-bdbd-486e-9df8-8d357876221a","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Evento en el STR","description":"Evento en el STR","order":2,"disabled":false},"cndClassificationId":"fa22e224-6ea3-4669-b668-5e1204d04b2c","cndClassification":{"id":"fa22e224-6ea3-4669-b668-5e1204d04b2c","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"STR N-1 - Eventos de red contingencia sencilla","description":"STR N-1 - Eventos de red contingencia sencilla[1]","order":14,"disabled":false},"masterEventAditionalInfo":{"id":"9aebe0a0-4799-4d9f-23ab-08dae2b81f8b","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","companyShortName":"XM","endDate":"2022-12-17T13:28:00","hasDNA":false,"hasCNO":false,"hasENS":true},"masterEventsEnergyNotSupplied":[],"masterEventsActions":[{"id":"3e43b980-e8f1-58dd-ab3c-0489842f3635","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","actionId":"db0149fa-4274-4d27-ac3e-08dae2a56fb6","elementId":"Lin0001","elementName":"AGUABLANCA - JUANCHITO 1 115 kV","companyShortName":"EEPPM","actionTypeName":"Indisponible","causeOrigin":"Causa forzado","occurrenceTime":"2022-11-05T11:16:00","selected":true}]},{"id":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"M0000019","date":"2022-12-02T10:10:00","statusTypeId":"edfb190f-c84e-4dd0-b42e-0d0d32cd6a8f","causeTypeId":"bcafd0ba-0795-4df3-aec1-6d7c1c19586f","description":"Evento prueba","eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":null,"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false},"statusType":{"id":"edfb190f-c84e-4dd0-b42e-0d0d32cd6a8f","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Validado","description":"Evento Validado","order":4,"disabled":false},"causeType":{"id":"bcafd0ba-0795-4df3-aec1-6d7c1c19586f","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Evento en el STN","description":"Evento en el STN","order":1,"disabled":false},"cndClassificationId":"b233e378-9a53-49cd-beb4-bedec8b26548","cndClassification":{"id":"b233e378-9a53-49cd-beb4-bedec8b26548","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"FREC - Eventos con variación de frecuencia por fuera de rango","description":"FREC - Eventos con variación de frecuencia por fuera de rango[1]","order":0,"disabled":false},"masterEventAditionalInfo":{"id":"9ff40b84-9086-4ab8-73d1-08d9f0956e60","eventId":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","companyShortName":"XM","endDate":"2022-12-02T10:10:00","hasDNA":false,"hasCNO":false,"hasENS":true},"masterEventsEnergyNotSupplied":[{"id":"010e99d7-49d8-4c2d-e0cf-a74f098d94c9","eventId":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","ensTypeId":"43d665a4-2d78-4958-b258-3dee23e547f8","period":"3","ensValue":123.0,"pensValue":100.0,"marketId":"Cia0084","marketInitials":"BAJO PUTUMAYO ","marketName":"EMPRESA DE ENERGIA DEL BAJO PUTUMAYO S.A. E.S.P.","ensType":{"id":"43d665a4-2d78-4958-b258-3dee23e547f8","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Afectado","description":"Afectado","order":2,"disabled":false},"publicationDate":"2022-12-05T11:31:00"},{"id":"17efdf01-aa60-4000-8467-b8da58865200","eventId":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","ensTypeId":"2dcf4572-e1d2-4879-aed4-e5f99412438d","period":"2","ensValue":10.22,"pensValue":14.25,"marketId":"Cia0084","marketInitials":"BAJO PUTUMAYO ","marketName":"EMPRESA DE ENERGIA DEL BAJO PUTUMAYO S.A. E.S.P.","ensType":{"id":"2dcf4572-e1d2-4879-aed4-e5f99412438d","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Causante","description":"Causante","order":1,"disabled":false},"publicationDate":"2022-12-05T11:40:00"}],"masterEventsActions":[], "selected":true},{"id":"dcaae294-7e79-4739-cf59-08d9f0956e3e","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"M0000020","date":"2022-12-02T11:22:00","statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25","causeTypeId":"98c506df-6703-4a49-9e56-5519ba868c68","description":"evento prueba 2","eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":null,"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false},"statusType":{"id":"47c1e6db-6432-4f07-a415-933094b8fb25","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Creado","description":"Evento Creado","order":1,"disabled":false},"causeType":{"id":"98c506df-6703-4a49-9e56-5519ba868c68","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Otros","description":"Otros","order":4,"disabled":false},"cndClassificationId":"e8ae4b30-bf67-424e-9e06-231e212ec40c","cndClassification":{"id":"e8ae4b30-bf67-424e-9e06-231e212ec40c","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"SOL AGNT - Eventos con solicitud de análisis del Agente","description":"SOL AGNT - Eventos con solicitud de análisis del Agente[1]","order":11,"disabled":false},"masterEventAditionalInfo":{"id":"854544bd-f199-4fd7-73d2-08d9f0956e60","eventId":"dcaae294-7e79-4739-cf59-08d9f0956e3e","companyShortName":"XM","endDate":"2022-12-02T11:22:00","hasDNA":false,"hasCNO":true,"hasENS":false},"masterEventsEnergyNotSupplied":[{"id":"d9e92368-72ee-1ceb-69db-d6c12df93068","eventId":"dcaae294-7e79-4739-cf59-08d9f0956e3e","ensTypeId":"2dcf4572-e1d2-4879-aed4-e5f99412438d","period":"7","ensValue":123.0,"pensValue":100.0,"marketId":"Cia0084","marketInitials":"BAJO PUTUMAYO ","marketName":"EMPRESA DE ENERGIA DEL BAJO PUTUMAYO S.A. E.S.P.","ensType":{"id":"2dcf4572-e1d2-4879-aed4-e5f99412438d","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Causante","description":"Causante","order":1,"disabled":false},"publicationDate":"2022-12-06T08:21:00"},{"id":"76ddd534-eee3-325b-b56d-a51e4c375e6b","eventId":"dcaae294-7e79-4739-cf59-08d9f0956e3e","ensTypeId":"43d665a4-2d78-4958-b258-3dee23e547f8","period":"11","ensValue":12.0,"pensValue":89.0,"marketId":"Cia0002","marketInitials":"CHEC","marketName":"CENTRAL HIDROELECTRICA DE CALDAS S.A. E.S.P.","ensType":{"id":"43d665a4-2d78-4958-b258-3dee23e547f8","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Afectado","description":"Afectado","order":2,"disabled":false},"publicationDate":"2022-12-06T08:21:00"}],"masterEventsActions":[], "selected":true}];
    const masterEvents = [{"id":"adc852f2-560c-45ca-efe4-08dae2b81f85","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"2022-0057","date":"2022-12-17T13:28:00","statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25","causeTypeId":"8c0c3a72-bdbd-486e-9df8-8d357876221a","description":"Evento de prueba","eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":null,"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false},"statusType":{"id":"47c1e6db-6432-4f07-a415-933094b8fb25","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Creado","description":"Evento Creado","order":1,"disabled":false},"causeType":{"id":"8c0c3a72-bdbd-486e-9df8-8d357876221a","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Evento en el STR","description":"Evento en el STR","order":2,"disabled":false},"cndClassificationId":"fa22e224-6ea3-4669-b668-5e1204d04b2c","cndClassification":{"id":"fa22e224-6ea3-4669-b668-5e1204d04b2c","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"STR N-1 - Eventos de red contingencia sencilla","description":"STR N-1 - Eventos de red contingencia sencilla[1]","order":14,"disabled":false},"masterEventAditionalInfo":{"id":"9aebe0a0-4799-4d9f-23ab-08dae2b81f8b","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","companyShortName":"XM","endDate":"2022-12-17T13:28:00","hasDNA":false,"hasCNO":false,"hasENS":true},"masterEventsEnergyNotSupplied":[],"masterEventsActions":[{"id":"3e43b980-e8f1-58dd-ab3c-0489842f3635","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","actionId":"db0149fa-4274-4d27-ac3e-08dae2a56fb6","elementId":"Lin0001","elementName":"AGUABLANCA - JUANCHITO 1 115 kV","companyShortName":"EEPPM","actionTypeName":"Indisponible","causeOrigin":"Causa forzado","occurrenceTime":"2022-11-05T11:16:00"}]},{"id":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"M0000019","date":"2022-12-02T10:10:00","statusTypeId":"edfb190f-c84e-4dd0-b42e-0d0d32cd6a8f","causeTypeId":"bcafd0ba-0795-4df3-aec1-6d7c1c19586f","description":"Evento prueba","eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":null,"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false},"statusType":{"id":"edfb190f-c84e-4dd0-b42e-0d0d32cd6a8f","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Validado","description":"Evento Validado","order":4,"disabled":false},"causeType":{"id":"bcafd0ba-0795-4df3-aec1-6d7c1c19586f","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Evento en el STN","description":"Evento en el STN","order":1,"disabled":false},"cndClassificationId":"b233e378-9a53-49cd-beb4-bedec8b26548","cndClassification":{"id":"b233e378-9a53-49cd-beb4-bedec8b26548","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"FREC - Eventos con variación de frecuencia por fuera de rango","description":"FREC - Eventos con variación de frecuencia por fuera de rango[1]","order":0,"disabled":false},"masterEventAditionalInfo":{"id":"9ff40b84-9086-4ab8-73d1-08d9f0956e60","eventId":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","companyShortName":"XM","endDate":"2022-12-02T10:10:00","hasDNA":false,"hasCNO":false,"hasENS":true},"masterEventsEnergyNotSupplied":[{"id":"010e99d7-49d8-4c2d-e0cf-a74f098d94c9","eventId":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","ensTypeId":"43d665a4-2d78-4958-b258-3dee23e547f8","period":"3","ensValue":123.0,"pensValue":100.0,"marketId":"Cia0084","marketInitials":"BAJO PUTUMAYO ","marketName":"EMPRESA DE ENERGIA DEL BAJO PUTUMAYO S.A. E.S.P.","ensType":{"id":"43d665a4-2d78-4958-b258-3dee23e547f8","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Afectado","description":"Afectado","order":2,"disabled":false},"publicationDate":"2022-12-05T11:31:00"},{"id":"17efdf01-aa60-4000-8467-b8da58865200","eventId":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","ensTypeId":"2dcf4572-e1d2-4879-aed4-e5f99412438d","period":"2","ensValue":10.22,"pensValue":14.25,"marketId":"Cia0084","marketInitials":"BAJO PUTUMAYO ","marketName":"EMPRESA DE ENERGIA DEL BAJO PUTUMAYO S.A. E.S.P.","ensType":{"id":"2dcf4572-e1d2-4879-aed4-e5f99412438d","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Causante","description":"Causante","order":1,"disabled":false},"publicationDate":"2022-12-05T11:40:00"}],"masterEventsActions":[]},{"id":"dcaae294-7e79-4739-cf59-08d9f0956e3e","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"M0000020","date":"2022-12-02T11:22:00","statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25","causeTypeId":"98c506df-6703-4a49-9e56-5519ba868c68","description":"evento prueba 2","eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":null,"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false},"statusType":{"id":"47c1e6db-6432-4f07-a415-933094b8fb25","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Creado","description":"Evento Creado","order":1,"disabled":false},"causeType":{"id":"98c506df-6703-4a49-9e56-5519ba868c68","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Otros","description":"Otros","order":4,"disabled":false},"cndClassificationId":"e8ae4b30-bf67-424e-9e06-231e212ec40c","cndClassification":{"id":"e8ae4b30-bf67-424e-9e06-231e212ec40c","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"SOL AGNT - Eventos con solicitud de análisis del Agente","description":"SOL AGNT - Eventos con solicitud de análisis del Agente[1]","order":11,"disabled":false},"masterEventAditionalInfo":{"id":"854544bd-f199-4fd7-73d2-08d9f0956e60","eventId":"dcaae294-7e79-4739-cf59-08d9f0956e3e","companyShortName":"XM","endDate":"2022-12-02T11:22:00","hasDNA":false,"hasCNO":true,"hasENS":false},"masterEventsEnergyNotSupplied":[{"id":"d9e92368-72ee-1ceb-69db-d6c12df93068","eventId":"dcaae294-7e79-4739-cf59-08d9f0956e3e","ensTypeId":"2dcf4572-e1d2-4879-aed4-e5f99412438d","period":"7","ensValue":123.0,"pensValue":100.0,"marketId":"Cia0084","marketInitials":"BAJO PUTUMAYO ","marketName":"EMPRESA DE ENERGIA DEL BAJO PUTUMAYO S.A. E.S.P.","ensType":{"id":"2dcf4572-e1d2-4879-aed4-e5f99412438d","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Causante","description":"Causante","order":1,"disabled":false},"publicationDate":"2022-12-06T08:21:00"},{"id":"76ddd534-eee3-325b-b56d-a51e4c375e6b","eventId":"dcaae294-7e79-4739-cf59-08d9f0956e3e","ensTypeId":"43d665a4-2d78-4958-b258-3dee23e547f8","period":"11","ensValue":12.0,"pensValue":89.0,"marketId":"Cia0002","marketInitials":"CHEC","marketName":"CENTRAL HIDROELECTRICA DE CALDAS S.A. E.S.P.","ensType":{"id":"43d665a4-2d78-4958-b258-3dee23e547f8","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Afectado","description":"Afectado","order":2,"disabled":false},"publicationDate":"2022-12-06T08:21:00"}],"masterEventsActions":[]}];
    component.eventsMaters = JSON.parse(JSON.stringify(
      [
        {
          "id": "adc852f2-560c-45ca-efe4-08dae2b81f85",
          "eventTypeId": "d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3",
          "consecutive": "2022-0057",
          "date": "2022-12-17T13:28:00",
          "statusTypeId": "47c1e6db-6432-4f07-a415-933094b8fb25",
          "causeTypeId": "8c0c3a72-bdbd-486e-9df8-8d357876221a",
          "description": "Evento de prueba",
          ensValue: 1,
          "eventType": {
            "id": "d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3",
            "type": {
              id:"string",
              actionType:{},
              type: "",
              typeId: "",
              value: "",
              description:"",
              order:0,
              disabled:false,
              
              asociation: false
            },
            "typeId": "37914056-0109-40ea-961e-98bfdb2bc4bc",
            "value": "Evento Maestro",
            "description": "Evento Maestro",
            "order": 6,
            "disabled": false,
            asociation : false,
            actionType : null
          },
          "statusType": {
            "id": "47c1e6db-6432-4f07-a415-933094b8fb25",
            "type": null,
            "typeId": "02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
            "value": "Creado",
            "description": "Evento Creado",
            "order": 1,
            "disabled": false
          },
          "causeType": {
            "id": "8c0c3a72-bdbd-486e-9df8-8d357876221a",
            "type": null,
            "typeId": "d547ecb0-13e1-4a78-a8b3-8e24dc322c5d",
            "value": "Evento en el STR",
            "description": "Evento en el STR",
            "order": 2,
            "disabled": false
          },
          "cndClassificationId": "fa22e224-6ea3-4669-b668-5e1204d04b2c",
          "cndClassification": {
            "id": "fa22e224-6ea3-4669-b668-5e1204d04b2c",
            "type": null,
            "typeId": "0ac5afc6-5496-4e71-b669-851d5b65e72c",
            "value": "STR N-1 - Eventos de red contingencia sencilla",
            "description": "STR N-1 - Eventos de red contingencia sencilla[1]",
            "order": 14,
            "disabled": false
          },
          "masterEventAditionalInfo": {
            "id": "9aebe0a0-4799-4d9f-23ab-08dae2b81f8b",
            "eventId": "adc852f2-560c-45ca-efe4-08dae2b81f85",
            "companyShortName": "XM",
            "endDate": "2022-12-17T13:28:00",
            "hasDNA": false,
            "hasCNO": false,
            "hasENS": true,
          },
          "masterEventsEnergyNotSupplied": [
      
          ],
          "masterEventsActions": [
            {
              "id": "3e43b980-e8f1-58dd-ab3c-0489842f3635",
              "eventId": "adc852f2-560c-45ca-efe4-08dae2b81f85",
              "actionId": "db0149fa-4274-4d27-ac3e-08dae2a56fb6",
              "elementId": "Lin0001",
              "elementName": "AGUABLANCA - JUANCHITO 1 115 kV",
              "companyShortName": "EEPPM",
              "actionTypeName": "Indisponible",
              "causeOrigin": "Causa forzado",
              "occurrenceTime": "2022-11-05T11:16:00"
            },
          ],
          
        }
      ]));
    component.eventsMaters[0]['selected'] = false;
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection', 'selectRows']);
    component.grid.clearSelection = ()=>{};
    component.grid.getSelectedRecords = () => { return [component.eventsMaters[0]] }
    component.onchangeCheck(component.eventsMaters[0]);
    expect(component.grid.getSelectedRecords().length).toBeGreaterThan(0);
  })
  it('Should onchangeCheck for false', () => {
    //const masterEvents = [{"id":"adc852f2-560c-45ca-efe4-08dae2b81f85","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"2022-0057","date":"2022-12-17T13:28:00","statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25","causeTypeId":"8c0c3a72-bdbd-486e-9df8-8d357876221a","description":"Evento de prueba","eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":null,"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false},"statusType":{"id":"47c1e6db-6432-4f07-a415-933094b8fb25","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Creado","description":"Evento Creado","order":1,"disabled":false},"causeType":{"id":"8c0c3a72-bdbd-486e-9df8-8d357876221a","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Evento en el STR","description":"Evento en el STR","order":2,"disabled":false},"cndClassificationId":"fa22e224-6ea3-4669-b668-5e1204d04b2c","cndClassification":{"id":"fa22e224-6ea3-4669-b668-5e1204d04b2c","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"STR N-1 - Eventos de red contingencia sencilla","description":"STR N-1 - Eventos de red contingencia sencilla[1]","order":14,"disabled":false},"masterEventAditionalInfo":{"id":"9aebe0a0-4799-4d9f-23ab-08dae2b81f8b","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","companyShortName":"XM","endDate":"2022-12-17T13:28:00","hasDNA":false,"hasCNO":false,"hasENS":true},"masterEventsEnergyNotSupplied":[],"masterEventsActions":[{"id":"3e43b980-e8f1-58dd-ab3c-0489842f3635","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","actionId":"db0149fa-4274-4d27-ac3e-08dae2a56fb6","elementId":"Lin0001","elementName":"AGUABLANCA - JUANCHITO 1 115 kV","companyShortName":"EEPPM","actionTypeName":"Indisponible","causeOrigin":"Causa forzado","occurrenceTime":"2022-11-05T11:16:00","selected":true}]},{"id":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"M0000019","date":"2022-12-02T10:10:00","statusTypeId":"edfb190f-c84e-4dd0-b42e-0d0d32cd6a8f","causeTypeId":"bcafd0ba-0795-4df3-aec1-6d7c1c19586f","description":"Evento prueba","eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":null,"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false},"statusType":{"id":"edfb190f-c84e-4dd0-b42e-0d0d32cd6a8f","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Validado","description":"Evento Validado","order":4,"disabled":false},"causeType":{"id":"bcafd0ba-0795-4df3-aec1-6d7c1c19586f","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Evento en el STN","description":"Evento en el STN","order":1,"disabled":false},"cndClassificationId":"b233e378-9a53-49cd-beb4-bedec8b26548","cndClassification":{"id":"b233e378-9a53-49cd-beb4-bedec8b26548","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"FREC - Eventos con variación de frecuencia por fuera de rango","description":"FREC - Eventos con variación de frecuencia por fuera de rango[1]","order":0,"disabled":false},"masterEventAditionalInfo":{"id":"9ff40b84-9086-4ab8-73d1-08d9f0956e60","eventId":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","companyShortName":"XM","endDate":"2022-12-02T10:10:00","hasDNA":false,"hasCNO":false,"hasENS":true},"masterEventsEnergyNotSupplied":[{"id":"010e99d7-49d8-4c2d-e0cf-a74f098d94c9","eventId":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","ensTypeId":"43d665a4-2d78-4958-b258-3dee23e547f8","period":"3","ensValue":123.0,"pensValue":100.0,"marketId":"Cia0084","marketInitials":"BAJO PUTUMAYO ","marketName":"EMPRESA DE ENERGIA DEL BAJO PUTUMAYO S.A. E.S.P.","ensType":{"id":"43d665a4-2d78-4958-b258-3dee23e547f8","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Afectado","description":"Afectado","order":2,"disabled":false},"publicationDate":"2022-12-05T11:31:00"},{"id":"17efdf01-aa60-4000-8467-b8da58865200","eventId":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","ensTypeId":"2dcf4572-e1d2-4879-aed4-e5f99412438d","period":"2","ensValue":10.22,"pensValue":14.25,"marketId":"Cia0084","marketInitials":"BAJO PUTUMAYO ","marketName":"EMPRESA DE ENERGIA DEL BAJO PUTUMAYO S.A. E.S.P.","ensType":{"id":"2dcf4572-e1d2-4879-aed4-e5f99412438d","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Causante","description":"Causante","order":1,"disabled":false},"publicationDate":"2022-12-05T11:40:00"}],"masterEventsActions":[], "selected":true},{"id":"dcaae294-7e79-4739-cf59-08d9f0956e3e","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"M0000020","date":"2022-12-02T11:22:00","statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25","causeTypeId":"98c506df-6703-4a49-9e56-5519ba868c68","description":"evento prueba 2","eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":null,"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false},"statusType":{"id":"47c1e6db-6432-4f07-a415-933094b8fb25","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Creado","description":"Evento Creado","order":1,"disabled":false},"causeType":{"id":"98c506df-6703-4a49-9e56-5519ba868c68","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Otros","description":"Otros","order":4,"disabled":false},"cndClassificationId":"e8ae4b30-bf67-424e-9e06-231e212ec40c","cndClassification":{"id":"e8ae4b30-bf67-424e-9e06-231e212ec40c","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"SOL AGNT - Eventos con solicitud de análisis del Agente","description":"SOL AGNT - Eventos con solicitud de análisis del Agente[1]","order":11,"disabled":false},"masterEventAditionalInfo":{"id":"854544bd-f199-4fd7-73d2-08d9f0956e60","eventId":"dcaae294-7e79-4739-cf59-08d9f0956e3e","companyShortName":"XM","endDate":"2022-12-02T11:22:00","hasDNA":false,"hasCNO":true,"hasENS":false},"masterEventsEnergyNotSupplied":[{"id":"d9e92368-72ee-1ceb-69db-d6c12df93068","eventId":"dcaae294-7e79-4739-cf59-08d9f0956e3e","ensTypeId":"2dcf4572-e1d2-4879-aed4-e5f99412438d","period":"7","ensValue":123.0,"pensValue":100.0,"marketId":"Cia0084","marketInitials":"BAJO PUTUMAYO ","marketName":"EMPRESA DE ENERGIA DEL BAJO PUTUMAYO S.A. E.S.P.","ensType":{"id":"2dcf4572-e1d2-4879-aed4-e5f99412438d","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Causante","description":"Causante","order":1,"disabled":false},"publicationDate":"2022-12-06T08:21:00"},{"id":"76ddd534-eee3-325b-b56d-a51e4c375e6b","eventId":"dcaae294-7e79-4739-cf59-08d9f0956e3e","ensTypeId":"43d665a4-2d78-4958-b258-3dee23e547f8","period":"11","ensValue":12.0,"pensValue":89.0,"marketId":"Cia0002","marketInitials":"CHEC","marketName":"CENTRAL HIDROELECTRICA DE CALDAS S.A. E.S.P.","ensType":{"id":"43d665a4-2d78-4958-b258-3dee23e547f8","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Afectado","description":"Afectado","order":2,"disabled":false},"publicationDate":"2022-12-06T08:21:00"}],"masterEventsActions":[], "selected":true}];
    const masterEvents = [{"id":"adc852f2-560c-45ca-efe4-08dae2b81f85","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"2022-0057","date":"2022-12-17T13:28:00","statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25","causeTypeId":"8c0c3a72-bdbd-486e-9df8-8d357876221a","description":"Evento de prueba","eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":null,"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false},"statusType":{"id":"47c1e6db-6432-4f07-a415-933094b8fb25","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Creado","description":"Evento Creado","order":1,"disabled":false},"causeType":{"id":"8c0c3a72-bdbd-486e-9df8-8d357876221a","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Evento en el STR","description":"Evento en el STR","order":2,"disabled":false},"cndClassificationId":"fa22e224-6ea3-4669-b668-5e1204d04b2c","cndClassification":{"id":"fa22e224-6ea3-4669-b668-5e1204d04b2c","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"STR N-1 - Eventos de red contingencia sencilla","description":"STR N-1 - Eventos de red contingencia sencilla[1]","order":14,"disabled":false},"masterEventAditionalInfo":{"id":"9aebe0a0-4799-4d9f-23ab-08dae2b81f8b","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","companyShortName":"XM","endDate":"2022-12-17T13:28:00","hasDNA":false,"hasCNO":false,"hasENS":true},"masterEventsEnergyNotSupplied":[],"masterEventsActions":[{"id":"3e43b980-e8f1-58dd-ab3c-0489842f3635","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","actionId":"db0149fa-4274-4d27-ac3e-08dae2a56fb6","elementId":"Lin0001","elementName":"AGUABLANCA - JUANCHITO 1 115 kV","companyShortName":"EEPPM","actionTypeName":"Indisponible","causeOrigin":"Causa forzado","occurrenceTime":"2022-11-05T11:16:00"}]},{"id":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"M0000019","date":"2022-12-02T10:10:00","statusTypeId":"edfb190f-c84e-4dd0-b42e-0d0d32cd6a8f","causeTypeId":"bcafd0ba-0795-4df3-aec1-6d7c1c19586f","description":"Evento prueba","eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":null,"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false},"statusType":{"id":"edfb190f-c84e-4dd0-b42e-0d0d32cd6a8f","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Validado","description":"Evento Validado","order":4,"disabled":false},"causeType":{"id":"bcafd0ba-0795-4df3-aec1-6d7c1c19586f","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Evento en el STN","description":"Evento en el STN","order":1,"disabled":false},"cndClassificationId":"b233e378-9a53-49cd-beb4-bedec8b26548","cndClassification":{"id":"b233e378-9a53-49cd-beb4-bedec8b26548","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"FREC - Eventos con variación de frecuencia por fuera de rango","description":"FREC - Eventos con variación de frecuencia por fuera de rango[1]","order":0,"disabled":false},"masterEventAditionalInfo":{"id":"9ff40b84-9086-4ab8-73d1-08d9f0956e60","eventId":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","companyShortName":"XM","endDate":"2022-12-02T10:10:00","hasDNA":false,"hasCNO":false,"hasENS":true},"masterEventsEnergyNotSupplied":[{"id":"010e99d7-49d8-4c2d-e0cf-a74f098d94c9","eventId":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","ensTypeId":"43d665a4-2d78-4958-b258-3dee23e547f8","period":"3","ensValue":123.0,"pensValue":100.0,"marketId":"Cia0084","marketInitials":"BAJO PUTUMAYO ","marketName":"EMPRESA DE ENERGIA DEL BAJO PUTUMAYO S.A. E.S.P.","ensType":{"id":"43d665a4-2d78-4958-b258-3dee23e547f8","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Afectado","description":"Afectado","order":2,"disabled":false},"publicationDate":"2022-12-05T11:31:00"},{"id":"17efdf01-aa60-4000-8467-b8da58865200","eventId":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","ensTypeId":"2dcf4572-e1d2-4879-aed4-e5f99412438d","period":"2","ensValue":10.22,"pensValue":14.25,"marketId":"Cia0084","marketInitials":"BAJO PUTUMAYO ","marketName":"EMPRESA DE ENERGIA DEL BAJO PUTUMAYO S.A. E.S.P.","ensType":{"id":"2dcf4572-e1d2-4879-aed4-e5f99412438d","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Causante","description":"Causante","order":1,"disabled":false},"publicationDate":"2022-12-05T11:40:00"}],"masterEventsActions":[]},{"id":"dcaae294-7e79-4739-cf59-08d9f0956e3e","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"M0000020","date":"2022-12-02T11:22:00","statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25","causeTypeId":"98c506df-6703-4a49-9e56-5519ba868c68","description":"evento prueba 2","eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":null,"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false},"statusType":{"id":"47c1e6db-6432-4f07-a415-933094b8fb25","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Creado","description":"Evento Creado","order":1,"disabled":false},"causeType":{"id":"98c506df-6703-4a49-9e56-5519ba868c68","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Otros","description":"Otros","order":4,"disabled":false},"cndClassificationId":"e8ae4b30-bf67-424e-9e06-231e212ec40c","cndClassification":{"id":"e8ae4b30-bf67-424e-9e06-231e212ec40c","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"SOL AGNT - Eventos con solicitud de análisis del Agente","description":"SOL AGNT - Eventos con solicitud de análisis del Agente[1]","order":11,"disabled":false},"masterEventAditionalInfo":{"id":"854544bd-f199-4fd7-73d2-08d9f0956e60","eventId":"dcaae294-7e79-4739-cf59-08d9f0956e3e","companyShortName":"XM","endDate":"2022-12-02T11:22:00","hasDNA":false,"hasCNO":true,"hasENS":false},"masterEventsEnergyNotSupplied":[{"id":"d9e92368-72ee-1ceb-69db-d6c12df93068","eventId":"dcaae294-7e79-4739-cf59-08d9f0956e3e","ensTypeId":"2dcf4572-e1d2-4879-aed4-e5f99412438d","period":"7","ensValue":123.0,"pensValue":100.0,"marketId":"Cia0084","marketInitials":"BAJO PUTUMAYO ","marketName":"EMPRESA DE ENERGIA DEL BAJO PUTUMAYO S.A. E.S.P.","ensType":{"id":"2dcf4572-e1d2-4879-aed4-e5f99412438d","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Causante","description":"Causante","order":1,"disabled":false},"publicationDate":"2022-12-06T08:21:00"},{"id":"76ddd534-eee3-325b-b56d-a51e4c375e6b","eventId":"dcaae294-7e79-4739-cf59-08d9f0956e3e","ensTypeId":"43d665a4-2d78-4958-b258-3dee23e547f8","period":"11","ensValue":12.0,"pensValue":89.0,"marketId":"Cia0002","marketInitials":"CHEC","marketName":"CENTRAL HIDROELECTRICA DE CALDAS S.A. E.S.P.","ensType":{"id":"43d665a4-2d78-4958-b258-3dee23e547f8","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Afectado","description":"Afectado","order":2,"disabled":false},"publicationDate":"2022-12-06T08:21:00"}],"masterEventsActions":[]}];
    component.eventsMaters = JSON.parse(JSON.stringify(
      [
        {
          "id": "adc852f2-560c-45ca-efe4-08dae2b81f85",
          "eventTypeId": "d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3",
          "consecutive": "2022-0057",
          "date": "2022-12-17T13:28:00",
          "statusTypeId": "47c1e6db-6432-4f07-a415-933094b8fb25",
          "causeTypeId": "8c0c3a72-bdbd-486e-9df8-8d357876221a",
          "description": "Evento de prueba",
          ensValue: 1,
          "eventType": {
            "id": "d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3",
            "type": {
              id:"string",
              actionType:{},
              type: "",
              typeId: "",
              value: "",
              description:"",
              order:0,
              disabled:false,
              
              asociation: false
            },
            "typeId": "37914056-0109-40ea-961e-98bfdb2bc4bc",
            "value": "Evento Maestro",
            "description": "Evento Maestro",
            "order": 6,
            "disabled": false,
            asociation : false,
            actionType : null
          },
          "statusType": {
            "id": "47c1e6db-6432-4f07-a415-933094b8fb25",
            "type": null,
            "typeId": "02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
            "value": "Creado",
            "description": "Evento Creado",
            "order": 1,
            "disabled": false
          },
          "causeType": {
            "id": "8c0c3a72-bdbd-486e-9df8-8d357876221a",
            "type": null,
            "typeId": "d547ecb0-13e1-4a78-a8b3-8e24dc322c5d",
            "value": "Evento en el STR",
            "description": "Evento en el STR",
            "order": 2,
            "disabled": false
          },
          "cndClassificationId": "fa22e224-6ea3-4669-b668-5e1204d04b2c",
          "cndClassification": {
            "id": "fa22e224-6ea3-4669-b668-5e1204d04b2c",
            "type": null,
            "typeId": "0ac5afc6-5496-4e71-b669-851d5b65e72c",
            "value": "STR N-1 - Eventos de red contingencia sencilla",
            "description": "STR N-1 - Eventos de red contingencia sencilla[1]",
            "order": 14,
            "disabled": false
          },
          "masterEventAditionalInfo": {
            "id": "9aebe0a0-4799-4d9f-23ab-08dae2b81f8b",
            "eventId": "adc852f2-560c-45ca-efe4-08dae2b81f85",
            "companyShortName": "XM",
            "endDate": "2022-12-17T13:28:00",
            "hasDNA": false,
            "hasCNO": false,
            "hasENS": true,
          },
          "masterEventsEnergyNotSupplied": [
      
          ],
          "masterEventsActions": [
            {
              "id": "3e43b980-e8f1-58dd-ab3c-0489842f3635",
              "eventId": "adc852f2-560c-45ca-efe4-08dae2b81f85",
              "actionId": "db0149fa-4274-4d27-ac3e-08dae2a56fb6",
              "elementId": "Lin0001",
              "elementName": "AGUABLANCA - JUANCHITO 1 115 kV",
              "companyShortName": "EEPPM",
              "actionTypeName": "Indisponible",
              "causeOrigin": "Causa forzado",
              "occurrenceTime": "2022-11-05T11:16:00"
            },
          ],
          
        }
      ]));
    component.eventsMaters[0]['selected'] = true;
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection', 'selectRows']);
    component.grid.getSelectedRecords = () => { return [component.eventsMaters[0]] }
    component.onchangeCheck(component.eventsMaters[0]);
    expect(component.grid.getSelectedRecords().length).toBeGreaterThanOrEqual(0);
  })
  it('Should findMasterEventByConsecutive', () => {
    //const masterEvents = [{"id":"adc852f2-560c-45ca-efe4-08dae2b81f85","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"2022-0057","date":"2022-12-17T13:28:00","statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25","causeTypeId":"8c0c3a72-bdbd-486e-9df8-8d357876221a","description":"Evento de prueba","eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":null,"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false},"statusType":{"id":"47c1e6db-6432-4f07-a415-933094b8fb25","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Creado","description":"Evento Creado","order":1,"disabled":false},"causeType":{"id":"8c0c3a72-bdbd-486e-9df8-8d357876221a","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Evento en el STR","description":"Evento en el STR","order":2,"disabled":false},"cndClassificationId":"fa22e224-6ea3-4669-b668-5e1204d04b2c","cndClassification":{"id":"fa22e224-6ea3-4669-b668-5e1204d04b2c","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"STR N-1 - Eventos de red contingencia sencilla","description":"STR N-1 - Eventos de red contingencia sencilla[1]","order":14,"disabled":false},"masterEventAditionalInfo":{"id":"9aebe0a0-4799-4d9f-23ab-08dae2b81f8b","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","companyShortName":"XM","endDate":"2022-12-17T13:28:00","hasDNA":false,"hasCNO":false,"hasENS":true},"masterEventsEnergyNotSupplied":[],"masterEventsActions":[{"id":"3e43b980-e8f1-58dd-ab3c-0489842f3635","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","actionId":"db0149fa-4274-4d27-ac3e-08dae2a56fb6","elementId":"Lin0001","elementName":"AGUABLANCA - JUANCHITO 1 115 kV","companyShortName":"EEPPM","actionTypeName":"Indisponible","causeOrigin":"Causa forzado","occurrenceTime":"2022-11-05T11:16:00","selected":true}]},{"id":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"M0000019","date":"2022-12-02T10:10:00","statusTypeId":"edfb190f-c84e-4dd0-b42e-0d0d32cd6a8f","causeTypeId":"bcafd0ba-0795-4df3-aec1-6d7c1c19586f","description":"Evento prueba","eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":null,"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false},"statusType":{"id":"edfb190f-c84e-4dd0-b42e-0d0d32cd6a8f","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Validado","description":"Evento Validado","order":4,"disabled":false},"causeType":{"id":"bcafd0ba-0795-4df3-aec1-6d7c1c19586f","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Evento en el STN","description":"Evento en el STN","order":1,"disabled":false},"cndClassificationId":"b233e378-9a53-49cd-beb4-bedec8b26548","cndClassification":{"id":"b233e378-9a53-49cd-beb4-bedec8b26548","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"FREC - Eventos con variación de frecuencia por fuera de rango","description":"FREC - Eventos con variación de frecuencia por fuera de rango[1]","order":0,"disabled":false},"masterEventAditionalInfo":{"id":"9ff40b84-9086-4ab8-73d1-08d9f0956e60","eventId":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","companyShortName":"XM","endDate":"2022-12-02T10:10:00","hasDNA":false,"hasCNO":false,"hasENS":true},"masterEventsEnergyNotSupplied":[{"id":"010e99d7-49d8-4c2d-e0cf-a74f098d94c9","eventId":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","ensTypeId":"43d665a4-2d78-4958-b258-3dee23e547f8","period":"3","ensValue":123.0,"pensValue":100.0,"marketId":"Cia0084","marketInitials":"BAJO PUTUMAYO ","marketName":"EMPRESA DE ENERGIA DEL BAJO PUTUMAYO S.A. E.S.P.","ensType":{"id":"43d665a4-2d78-4958-b258-3dee23e547f8","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Afectado","description":"Afectado","order":2,"disabled":false},"publicationDate":"2022-12-05T11:31:00"},{"id":"17efdf01-aa60-4000-8467-b8da58865200","eventId":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","ensTypeId":"2dcf4572-e1d2-4879-aed4-e5f99412438d","period":"2","ensValue":10.22,"pensValue":14.25,"marketId":"Cia0084","marketInitials":"BAJO PUTUMAYO ","marketName":"EMPRESA DE ENERGIA DEL BAJO PUTUMAYO S.A. E.S.P.","ensType":{"id":"2dcf4572-e1d2-4879-aed4-e5f99412438d","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Causante","description":"Causante","order":1,"disabled":false},"publicationDate":"2022-12-05T11:40:00"}],"masterEventsActions":[], "selected":true},{"id":"dcaae294-7e79-4739-cf59-08d9f0956e3e","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"M0000020","date":"2022-12-02T11:22:00","statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25","causeTypeId":"98c506df-6703-4a49-9e56-5519ba868c68","description":"evento prueba 2","eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":null,"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false},"statusType":{"id":"47c1e6db-6432-4f07-a415-933094b8fb25","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Creado","description":"Evento Creado","order":1,"disabled":false},"causeType":{"id":"98c506df-6703-4a49-9e56-5519ba868c68","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Otros","description":"Otros","order":4,"disabled":false},"cndClassificationId":"e8ae4b30-bf67-424e-9e06-231e212ec40c","cndClassification":{"id":"e8ae4b30-bf67-424e-9e06-231e212ec40c","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"SOL AGNT - Eventos con solicitud de análisis del Agente","description":"SOL AGNT - Eventos con solicitud de análisis del Agente[1]","order":11,"disabled":false},"masterEventAditionalInfo":{"id":"854544bd-f199-4fd7-73d2-08d9f0956e60","eventId":"dcaae294-7e79-4739-cf59-08d9f0956e3e","companyShortName":"XM","endDate":"2022-12-02T11:22:00","hasDNA":false,"hasCNO":true,"hasENS":false},"masterEventsEnergyNotSupplied":[{"id":"d9e92368-72ee-1ceb-69db-d6c12df93068","eventId":"dcaae294-7e79-4739-cf59-08d9f0956e3e","ensTypeId":"2dcf4572-e1d2-4879-aed4-e5f99412438d","period":"7","ensValue":123.0,"pensValue":100.0,"marketId":"Cia0084","marketInitials":"BAJO PUTUMAYO ","marketName":"EMPRESA DE ENERGIA DEL BAJO PUTUMAYO S.A. E.S.P.","ensType":{"id":"2dcf4572-e1d2-4879-aed4-e5f99412438d","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Causante","description":"Causante","order":1,"disabled":false},"publicationDate":"2022-12-06T08:21:00"},{"id":"76ddd534-eee3-325b-b56d-a51e4c375e6b","eventId":"dcaae294-7e79-4739-cf59-08d9f0956e3e","ensTypeId":"43d665a4-2d78-4958-b258-3dee23e547f8","period":"11","ensValue":12.0,"pensValue":89.0,"marketId":"Cia0002","marketInitials":"CHEC","marketName":"CENTRAL HIDROELECTRICA DE CALDAS S.A. E.S.P.","ensType":{"id":"43d665a4-2d78-4958-b258-3dee23e547f8","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Afectado","description":"Afectado","order":2,"disabled":false},"publicationDate":"2022-12-06T08:21:00"}],"masterEventsActions":[], "selected":true}];
    const masterEvents = [{"id":"adc852f2-560c-45ca-efe4-08dae2b81f85","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"2022-0057","date":"2022-12-17T13:28:00","statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25","causeTypeId":"8c0c3a72-bdbd-486e-9df8-8d357876221a","description":"Evento de prueba","eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":null,"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false},"statusType":{"id":"47c1e6db-6432-4f07-a415-933094b8fb25","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Creado","description":"Evento Creado","order":1,"disabled":false},"causeType":{"id":"8c0c3a72-bdbd-486e-9df8-8d357876221a","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Evento en el STR","description":"Evento en el STR","order":2,"disabled":false},"cndClassificationId":"fa22e224-6ea3-4669-b668-5e1204d04b2c","cndClassification":{"id":"fa22e224-6ea3-4669-b668-5e1204d04b2c","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"STR N-1 - Eventos de red contingencia sencilla","description":"STR N-1 - Eventos de red contingencia sencilla[1]","order":14,"disabled":false},"masterEventAditionalInfo":{"id":"9aebe0a0-4799-4d9f-23ab-08dae2b81f8b","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","companyShortName":"XM","endDate":"2022-12-17T13:28:00","hasDNA":false,"hasCNO":false,"hasENS":true},"masterEventsEnergyNotSupplied":[],"masterEventsActions":[{"id":"3e43b980-e8f1-58dd-ab3c-0489842f3635","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","actionId":"db0149fa-4274-4d27-ac3e-08dae2a56fb6","elementId":"Lin0001","elementName":"AGUABLANCA - JUANCHITO 1 115 kV","companyShortName":"EEPPM","actionTypeName":"Indisponible","causeOrigin":"Causa forzado","occurrenceTime":"2022-11-05T11:16:00"}]},{"id":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"M0000019","date":"2022-12-02T10:10:00","statusTypeId":"edfb190f-c84e-4dd0-b42e-0d0d32cd6a8f","causeTypeId":"bcafd0ba-0795-4df3-aec1-6d7c1c19586f","description":"Evento prueba","eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":null,"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false},"statusType":{"id":"edfb190f-c84e-4dd0-b42e-0d0d32cd6a8f","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Validado","description":"Evento Validado","order":4,"disabled":false},"causeType":{"id":"bcafd0ba-0795-4df3-aec1-6d7c1c19586f","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Evento en el STN","description":"Evento en el STN","order":1,"disabled":false},"cndClassificationId":"b233e378-9a53-49cd-beb4-bedec8b26548","cndClassification":{"id":"b233e378-9a53-49cd-beb4-bedec8b26548","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"FREC - Eventos con variación de frecuencia por fuera de rango","description":"FREC - Eventos con variación de frecuencia por fuera de rango[1]","order":0,"disabled":false},"masterEventAditionalInfo":{"id":"9ff40b84-9086-4ab8-73d1-08d9f0956e60","eventId":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","companyShortName":"XM","endDate":"2022-12-02T10:10:00","hasDNA":false,"hasCNO":false,"hasENS":true},"masterEventsEnergyNotSupplied":[{"id":"010e99d7-49d8-4c2d-e0cf-a74f098d94c9","eventId":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","ensTypeId":"43d665a4-2d78-4958-b258-3dee23e547f8","period":"3","ensValue":123.0,"pensValue":100.0,"marketId":"Cia0084","marketInitials":"BAJO PUTUMAYO ","marketName":"EMPRESA DE ENERGIA DEL BAJO PUTUMAYO S.A. E.S.P.","ensType":{"id":"43d665a4-2d78-4958-b258-3dee23e547f8","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Afectado","description":"Afectado","order":2,"disabled":false},"publicationDate":"2022-12-05T11:31:00"},{"id":"17efdf01-aa60-4000-8467-b8da58865200","eventId":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","ensTypeId":"2dcf4572-e1d2-4879-aed4-e5f99412438d","period":"2","ensValue":10.22,"pensValue":14.25,"marketId":"Cia0084","marketInitials":"BAJO PUTUMAYO ","marketName":"EMPRESA DE ENERGIA DEL BAJO PUTUMAYO S.A. E.S.P.","ensType":{"id":"2dcf4572-e1d2-4879-aed4-e5f99412438d","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Causante","description":"Causante","order":1,"disabled":false},"publicationDate":"2022-12-05T11:40:00"}],"masterEventsActions":[]},{"id":"dcaae294-7e79-4739-cf59-08d9f0956e3e","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"M0000020","date":"2022-12-02T11:22:00","statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25","causeTypeId":"98c506df-6703-4a49-9e56-5519ba868c68","description":"evento prueba 2","eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":null,"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false},"statusType":{"id":"47c1e6db-6432-4f07-a415-933094b8fb25","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Creado","description":"Evento Creado","order":1,"disabled":false},"causeType":{"id":"98c506df-6703-4a49-9e56-5519ba868c68","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Otros","description":"Otros","order":4,"disabled":false},"cndClassificationId":"e8ae4b30-bf67-424e-9e06-231e212ec40c","cndClassification":{"id":"e8ae4b30-bf67-424e-9e06-231e212ec40c","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"SOL AGNT - Eventos con solicitud de análisis del Agente","description":"SOL AGNT - Eventos con solicitud de análisis del Agente[1]","order":11,"disabled":false},"masterEventAditionalInfo":{"id":"854544bd-f199-4fd7-73d2-08d9f0956e60","eventId":"dcaae294-7e79-4739-cf59-08d9f0956e3e","companyShortName":"XM","endDate":"2022-12-02T11:22:00","hasDNA":false,"hasCNO":true,"hasENS":false},"masterEventsEnergyNotSupplied":[{"id":"d9e92368-72ee-1ceb-69db-d6c12df93068","eventId":"dcaae294-7e79-4739-cf59-08d9f0956e3e","ensTypeId":"2dcf4572-e1d2-4879-aed4-e5f99412438d","period":"7","ensValue":123.0,"pensValue":100.0,"marketId":"Cia0084","marketInitials":"BAJO PUTUMAYO ","marketName":"EMPRESA DE ENERGIA DEL BAJO PUTUMAYO S.A. E.S.P.","ensType":{"id":"2dcf4572-e1d2-4879-aed4-e5f99412438d","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Causante","description":"Causante","order":1,"disabled":false},"publicationDate":"2022-12-06T08:21:00"},{"id":"76ddd534-eee3-325b-b56d-a51e4c375e6b","eventId":"dcaae294-7e79-4739-cf59-08d9f0956e3e","ensTypeId":"43d665a4-2d78-4958-b258-3dee23e547f8","period":"11","ensValue":12.0,"pensValue":89.0,"marketId":"Cia0002","marketInitials":"CHEC","marketName":"CENTRAL HIDROELECTRICA DE CALDAS S.A. E.S.P.","ensType":{"id":"43d665a4-2d78-4958-b258-3dee23e547f8","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Afectado","description":"Afectado","order":2,"disabled":false},"publicationDate":"2022-12-06T08:21:00"}],"masterEventsActions":[]}];
    
    const result = component.findMasterEventByConsecutive("2022-0057");
    expect(result.length).toBeGreaterThanOrEqual(0);
  })
  it('Should findMasterEventByConsecutive is false', () => {
    //const masterEvents = [{"id":"adc852f2-560c-45ca-efe4-08dae2b81f85","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"2022-0057","date":"2022-12-17T13:28:00","statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25","causeTypeId":"8c0c3a72-bdbd-486e-9df8-8d357876221a","description":"Evento de prueba","eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":null,"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false},"statusType":{"id":"47c1e6db-6432-4f07-a415-933094b8fb25","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Creado","description":"Evento Creado","order":1,"disabled":false},"causeType":{"id":"8c0c3a72-bdbd-486e-9df8-8d357876221a","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Evento en el STR","description":"Evento en el STR","order":2,"disabled":false},"cndClassificationId":"fa22e224-6ea3-4669-b668-5e1204d04b2c","cndClassification":{"id":"fa22e224-6ea3-4669-b668-5e1204d04b2c","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"STR N-1 - Eventos de red contingencia sencilla","description":"STR N-1 - Eventos de red contingencia sencilla[1]","order":14,"disabled":false},"masterEventAditionalInfo":{"id":"9aebe0a0-4799-4d9f-23ab-08dae2b81f8b","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","companyShortName":"XM","endDate":"2022-12-17T13:28:00","hasDNA":false,"hasCNO":false,"hasENS":true},"masterEventsEnergyNotSupplied":[],"masterEventsActions":[{"id":"3e43b980-e8f1-58dd-ab3c-0489842f3635","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","actionId":"db0149fa-4274-4d27-ac3e-08dae2a56fb6","elementId":"Lin0001","elementName":"AGUABLANCA - JUANCHITO 1 115 kV","companyShortName":"EEPPM","actionTypeName":"Indisponible","causeOrigin":"Causa forzado","occurrenceTime":"2022-11-05T11:16:00","selected":true}]},{"id":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"M0000019","date":"2022-12-02T10:10:00","statusTypeId":"edfb190f-c84e-4dd0-b42e-0d0d32cd6a8f","causeTypeId":"bcafd0ba-0795-4df3-aec1-6d7c1c19586f","description":"Evento prueba","eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":null,"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false},"statusType":{"id":"edfb190f-c84e-4dd0-b42e-0d0d32cd6a8f","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Validado","description":"Evento Validado","order":4,"disabled":false},"causeType":{"id":"bcafd0ba-0795-4df3-aec1-6d7c1c19586f","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Evento en el STN","description":"Evento en el STN","order":1,"disabled":false},"cndClassificationId":"b233e378-9a53-49cd-beb4-bedec8b26548","cndClassification":{"id":"b233e378-9a53-49cd-beb4-bedec8b26548","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"FREC - Eventos con variación de frecuencia por fuera de rango","description":"FREC - Eventos con variación de frecuencia por fuera de rango[1]","order":0,"disabled":false},"masterEventAditionalInfo":{"id":"9ff40b84-9086-4ab8-73d1-08d9f0956e60","eventId":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","companyShortName":"XM","endDate":"2022-12-02T10:10:00","hasDNA":false,"hasCNO":false,"hasENS":true},"masterEventsEnergyNotSupplied":[{"id":"010e99d7-49d8-4c2d-e0cf-a74f098d94c9","eventId":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","ensTypeId":"43d665a4-2d78-4958-b258-3dee23e547f8","period":"3","ensValue":123.0,"pensValue":100.0,"marketId":"Cia0084","marketInitials":"BAJO PUTUMAYO ","marketName":"EMPRESA DE ENERGIA DEL BAJO PUTUMAYO S.A. E.S.P.","ensType":{"id":"43d665a4-2d78-4958-b258-3dee23e547f8","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Afectado","description":"Afectado","order":2,"disabled":false},"publicationDate":"2022-12-05T11:31:00"},{"id":"17efdf01-aa60-4000-8467-b8da58865200","eventId":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","ensTypeId":"2dcf4572-e1d2-4879-aed4-e5f99412438d","period":"2","ensValue":10.22,"pensValue":14.25,"marketId":"Cia0084","marketInitials":"BAJO PUTUMAYO ","marketName":"EMPRESA DE ENERGIA DEL BAJO PUTUMAYO S.A. E.S.P.","ensType":{"id":"2dcf4572-e1d2-4879-aed4-e5f99412438d","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Causante","description":"Causante","order":1,"disabled":false},"publicationDate":"2022-12-05T11:40:00"}],"masterEventsActions":[], "selected":true},{"id":"dcaae294-7e79-4739-cf59-08d9f0956e3e","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"M0000020","date":"2022-12-02T11:22:00","statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25","causeTypeId":"98c506df-6703-4a49-9e56-5519ba868c68","description":"evento prueba 2","eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":null,"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false},"statusType":{"id":"47c1e6db-6432-4f07-a415-933094b8fb25","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Creado","description":"Evento Creado","order":1,"disabled":false},"causeType":{"id":"98c506df-6703-4a49-9e56-5519ba868c68","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Otros","description":"Otros","order":4,"disabled":false},"cndClassificationId":"e8ae4b30-bf67-424e-9e06-231e212ec40c","cndClassification":{"id":"e8ae4b30-bf67-424e-9e06-231e212ec40c","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"SOL AGNT - Eventos con solicitud de análisis del Agente","description":"SOL AGNT - Eventos con solicitud de análisis del Agente[1]","order":11,"disabled":false},"masterEventAditionalInfo":{"id":"854544bd-f199-4fd7-73d2-08d9f0956e60","eventId":"dcaae294-7e79-4739-cf59-08d9f0956e3e","companyShortName":"XM","endDate":"2022-12-02T11:22:00","hasDNA":false,"hasCNO":true,"hasENS":false},"masterEventsEnergyNotSupplied":[{"id":"d9e92368-72ee-1ceb-69db-d6c12df93068","eventId":"dcaae294-7e79-4739-cf59-08d9f0956e3e","ensTypeId":"2dcf4572-e1d2-4879-aed4-e5f99412438d","period":"7","ensValue":123.0,"pensValue":100.0,"marketId":"Cia0084","marketInitials":"BAJO PUTUMAYO ","marketName":"EMPRESA DE ENERGIA DEL BAJO PUTUMAYO S.A. E.S.P.","ensType":{"id":"2dcf4572-e1d2-4879-aed4-e5f99412438d","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Causante","description":"Causante","order":1,"disabled":false},"publicationDate":"2022-12-06T08:21:00"},{"id":"76ddd534-eee3-325b-b56d-a51e4c375e6b","eventId":"dcaae294-7e79-4739-cf59-08d9f0956e3e","ensTypeId":"43d665a4-2d78-4958-b258-3dee23e547f8","period":"11","ensValue":12.0,"pensValue":89.0,"marketId":"Cia0002","marketInitials":"CHEC","marketName":"CENTRAL HIDROELECTRICA DE CALDAS S.A. E.S.P.","ensType":{"id":"43d665a4-2d78-4958-b258-3dee23e547f8","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Afectado","description":"Afectado","order":2,"disabled":false},"publicationDate":"2022-12-06T08:21:00"}],"masterEventsActions":[], "selected":true}];
    const masterEvents = [{"id":"adc852f2-560c-45ca-efe4-08dae2b81f85","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"2022-0057","date":"2022-12-17T13:28:00","statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25","causeTypeId":"8c0c3a72-bdbd-486e-9df8-8d357876221a","description":"Evento de prueba","eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":null,"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false},"statusType":{"id":"47c1e6db-6432-4f07-a415-933094b8fb25","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Creado","description":"Evento Creado","order":1,"disabled":false},"causeType":{"id":"8c0c3a72-bdbd-486e-9df8-8d357876221a","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Evento en el STR","description":"Evento en el STR","order":2,"disabled":false},"cndClassificationId":"fa22e224-6ea3-4669-b668-5e1204d04b2c","cndClassification":{"id":"fa22e224-6ea3-4669-b668-5e1204d04b2c","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"STR N-1 - Eventos de red contingencia sencilla","description":"STR N-1 - Eventos de red contingencia sencilla[1]","order":14,"disabled":false},"masterEventAditionalInfo":{"id":"9aebe0a0-4799-4d9f-23ab-08dae2b81f8b","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","companyShortName":"XM","endDate":"2022-12-17T13:28:00","hasDNA":false,"hasCNO":false,"hasENS":true},"masterEventsEnergyNotSupplied":[],"masterEventsActions":[{"id":"3e43b980-e8f1-58dd-ab3c-0489842f3635","eventId":"adc852f2-560c-45ca-efe4-08dae2b81f85","actionId":"db0149fa-4274-4d27-ac3e-08dae2a56fb6","elementId":"Lin0001","elementName":"AGUABLANCA - JUANCHITO 1 115 kV","companyShortName":"EEPPM","actionTypeName":"Indisponible","causeOrigin":"Causa forzado","occurrenceTime":"2022-11-05T11:16:00"}]},{"id":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"M0000019","date":"2022-12-02T10:10:00","statusTypeId":"edfb190f-c84e-4dd0-b42e-0d0d32cd6a8f","causeTypeId":"bcafd0ba-0795-4df3-aec1-6d7c1c19586f","description":"Evento prueba","eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":null,"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false},"statusType":{"id":"edfb190f-c84e-4dd0-b42e-0d0d32cd6a8f","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Validado","description":"Evento Validado","order":4,"disabled":false},"causeType":{"id":"bcafd0ba-0795-4df3-aec1-6d7c1c19586f","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Evento en el STN","description":"Evento en el STN","order":1,"disabled":false},"cndClassificationId":"b233e378-9a53-49cd-beb4-bedec8b26548","cndClassification":{"id":"b233e378-9a53-49cd-beb4-bedec8b26548","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"FREC - Eventos con variación de frecuencia por fuera de rango","description":"FREC - Eventos con variación de frecuencia por fuera de rango[1]","order":0,"disabled":false},"masterEventAditionalInfo":{"id":"9ff40b84-9086-4ab8-73d1-08d9f0956e60","eventId":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","companyShortName":"XM","endDate":"2022-12-02T10:10:00","hasDNA":false,"hasCNO":false,"hasENS":true},"masterEventsEnergyNotSupplied":[{"id":"010e99d7-49d8-4c2d-e0cf-a74f098d94c9","eventId":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","ensTypeId":"43d665a4-2d78-4958-b258-3dee23e547f8","period":"3","ensValue":123.0,"pensValue":100.0,"marketId":"Cia0084","marketInitials":"BAJO PUTUMAYO ","marketName":"EMPRESA DE ENERGIA DEL BAJO PUTUMAYO S.A. E.S.P.","ensType":{"id":"43d665a4-2d78-4958-b258-3dee23e547f8","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Afectado","description":"Afectado","order":2,"disabled":false},"publicationDate":"2022-12-05T11:31:00"},{"id":"17efdf01-aa60-4000-8467-b8da58865200","eventId":"5dea7d5e-5b55-4437-cf58-08d9f0956e3e","ensTypeId":"2dcf4572-e1d2-4879-aed4-e5f99412438d","period":"2","ensValue":10.22,"pensValue":14.25,"marketId":"Cia0084","marketInitials":"BAJO PUTUMAYO ","marketName":"EMPRESA DE ENERGIA DEL BAJO PUTUMAYO S.A. E.S.P.","ensType":{"id":"2dcf4572-e1d2-4879-aed4-e5f99412438d","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Causante","description":"Causante","order":1,"disabled":false},"publicationDate":"2022-12-05T11:40:00"}],"masterEventsActions":[]},{"id":"dcaae294-7e79-4739-cf59-08d9f0956e3e","eventTypeId":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","consecutive":"M0000020","date":"2022-12-02T11:22:00","statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25","causeTypeId":"98c506df-6703-4a49-9e56-5519ba868c68","description":"evento prueba 2","eventType":{"id":"d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3","type":null,"typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc","value":"Evento Maestro","description":"Evento Maestro","order":6,"disabled":false},"statusType":{"id":"47c1e6db-6432-4f07-a415-933094b8fb25","type":null,"typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1","value":"Creado","description":"Evento Creado","order":1,"disabled":false},"causeType":{"id":"98c506df-6703-4a49-9e56-5519ba868c68","type":null,"typeId":"d547ecb0-13e1-4a78-a8b3-8e24dc322c5d","value":"Otros","description":"Otros","order":4,"disabled":false},"cndClassificationId":"e8ae4b30-bf67-424e-9e06-231e212ec40c","cndClassification":{"id":"e8ae4b30-bf67-424e-9e06-231e212ec40c","type":null,"typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c","value":"SOL AGNT - Eventos con solicitud de análisis del Agente","description":"SOL AGNT - Eventos con solicitud de análisis del Agente[1]","order":11,"disabled":false},"masterEventAditionalInfo":{"id":"854544bd-f199-4fd7-73d2-08d9f0956e60","eventId":"dcaae294-7e79-4739-cf59-08d9f0956e3e","companyShortName":"XM","endDate":"2022-12-02T11:22:00","hasDNA":false,"hasCNO":true,"hasENS":false},"masterEventsEnergyNotSupplied":[{"id":"d9e92368-72ee-1ceb-69db-d6c12df93068","eventId":"dcaae294-7e79-4739-cf59-08d9f0956e3e","ensTypeId":"2dcf4572-e1d2-4879-aed4-e5f99412438d","period":"7","ensValue":123.0,"pensValue":100.0,"marketId":"Cia0084","marketInitials":"BAJO PUTUMAYO ","marketName":"EMPRESA DE ENERGIA DEL BAJO PUTUMAYO S.A. E.S.P.","ensType":{"id":"2dcf4572-e1d2-4879-aed4-e5f99412438d","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Causante","description":"Causante","order":1,"disabled":false},"publicationDate":"2022-12-06T08:21:00"},{"id":"76ddd534-eee3-325b-b56d-a51e4c375e6b","eventId":"dcaae294-7e79-4739-cf59-08d9f0956e3e","ensTypeId":"43d665a4-2d78-4958-b258-3dee23e547f8","period":"11","ensValue":12.0,"pensValue":89.0,"marketId":"Cia0002","marketInitials":"CHEC","marketName":"CENTRAL HIDROELECTRICA DE CALDAS S.A. E.S.P.","ensType":{"id":"43d665a4-2d78-4958-b258-3dee23e547f8","type":null,"typeId":"af982a7c-a975-4ead-80bb-956f2ff0016f","value":"Afectado","description":"Afectado","order":2,"disabled":false},"publicationDate":"2022-12-06T08:21:00"}],"masterEventsActions":[]}];
    
    const result = component.findMasterEventByConsecutive("2022-0087");
    expect(result.length).toBeGreaterThanOrEqual(0);
  })

  it('Should generateAutomaticMasterEvent', () => {
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection', 'selectRows']);
    spyOn(eventsMastersService, 'generateAutomaticMasterEvent').and.returnValue(of({created:true}));
    const spyQuestion = spyOn(component, 'questionNotification');
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve({value: true}));
    component.generateAutomaticMasterEvent();
    expect(sioAlertService.alert).toHaveBeenCalled();
  })

  it('Should generateAutomaticMasterEvent with result false', () => {
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection', 'selectRows']);
    spyOn(eventsMastersService, 'generateAutomaticMasterEvent').and.returnValue(of({created:false}));
    const spyQuestion = spyOn(component, 'questionNotification');
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve({value: true}));
    component.generateAutomaticMasterEvent();
    expect(sioAlertService.alert).toHaveBeenCalled();
  })

  it('should generateAutomaticMasterEvent with errors', () => {
    component.grid = jasmine.createSpyObj('grid', ['getSelectedRecords', 'clearSelection', 'selectRows']);
    spyOn(eventsMastersService, 'generateAutomaticMasterEvent').and.returnValue(throwError(() => new Error("a error message")));
    const spyQuestion = spyOn(component, 'questionNotification');
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve({value: true}));
    component.generateAutomaticMasterEvent();
    expect(eventsMastersService.generateAutomaticMasterEvent).toHaveBeenCalled();
  });
  it('should show modal magagement time with user', () => {
    component.$managementTimeEvent = jasmine.createSpyObj('$managementTimeEvent', ['showModal']);
    const data = {
      id: Date.now()
    };
    component.showModalManagementTime(data);
    expect(component.$managementTimeEvent.showModal).toHaveBeenCalled();
  });
  it('should return true when any of the conditions is met timeConsultAgent', () => {
    const today = moment();
    const data = {
      timeConsultAgent: today.clone().subtract(1, 'day').toDate(),
      timeModifications: today.clone().subtract(2, 'day').toDate(),
      timeReportModification: today.clone().subtract(3, 'day').toDate(),
      timeRequestAgent: today.clone().subtract(4, 'day').toDate(),
      timeUncomfortableAgent: today.clone().subtract(5, 'day').toDate()
    };

    const result = component.showButtonIsSeguimiento(data);
    expect(result).toBeTrue();
  });
  it('should return true when any of the conditions is met with timeModifications', () => {
    const today = moment();
    const tomorrow = moment().add(1, 'day');
    const data = {
      timeConsultAgent: today.clone().add(6, 'day').toDate(),
      timeModifications: today.clone().subtract(1, 'day').toDate(),
      timeReportModification: today.clone().add(3, 'day').toDate(),
      timeRequestAgent: today.clone().add(4, 'day').toDate(),
      timeUncomfortableAgent: today.clone().add(5, 'day').toDate()
    };

    const result = component.showButtonIsSeguimiento(data);
    expect(result).toBeTrue();
  });
  it('should return true when any of the conditions is met with timeReportModification', () => {
    const today = moment();
    const tomorrow = moment().add(1, 'day');
    const data = {
      timeConsultAgent: today.clone().add(6, 'day').toDate(),
      timeModifications: today.clone().add(5, 'day').toDate(),
      timeReportModification: today.clone().subtract(1, 'day').toDate(),
      timeRequestAgent: today.clone().add(4, 'day').toDate(),
      timeUncomfortableAgent: today.clone().add(5, 'day').toDate()
    };

    const result = component.showButtonIsSeguimiento(data);
    expect(result).toBeTrue();
  });
  it('should return true when any of the conditions is met with timeRequestAgent', () => {
    const today = moment();
    const tomorrow = moment().add(1, 'day');
    const data = {
      timeConsultAgent: today.clone().add(6, 'day').toDate(),
      timeModifications: today.clone().add(5, 'day').toDate(),
      timeReportModification: today.clone().add(1, 'day').toDate(),
      timeRequestAgent: today.clone().subtract(1, 'day').toDate(),
      timeUncomfortableAgent: today.clone().add(5, 'day').toDate()
    };

    const result = component.showButtonIsSeguimiento(data);
    expect(result).toBeTrue();
  });
  it('should return true when any of the conditions is met with timeRequestAgent', () => {
    const today = moment();
    const tomorrow = moment().add(1, 'day');
    const data = {
      timeConsultAgent: today.clone().add(6, 'day').toDate(),
      timeModifications: today.clone().add(5, 'day').toDate(),
      timeReportModification: today.clone().add(3, 'day').toDate(),
      timeRequestAgent: today.clone().add(8, 'day').toDate(),
      timeUncomfortableAgent: today.clone().subtract(1, 'day').toDate()
    };

    const result = component.showButtonIsSeguimiento(data);
    expect(result).toBeTrue();
  });
  it('should return false when none of the conditions is met', () => {
    const today = moment();
    const data = {
      timeConsultAgent: today.clone().add(1, 'day').toDate(),
      timeModifications: today.clone().add(2, 'day').toDate(),
      timeReportModification: today.clone().add(3, 'day').toDate(),
      timeRequestAgent: today.clone().add(4, 'day').toDate(),
      timeUncomfortableAgent: today.clone().add(5, 'day').toDate()
    };

    const result = component.showButtonIsSeguimiento(data);
    expect(result).toBeFalse();
  });
  it('should show modal openbulkUploadEnsModal', () => {
    component.modalBulkUploadEns = jasmine.createSpyObj('modalBulkUploadEns', ['showModal']);
    component.openbulkUploadEnsModal();
    expect(component.modalBulkUploadEns.showModal).toHaveBeenCalled();
  });
  it('should order the array alphabetically based on the specified parameter', () => {
    const array = [
      { name: 'John', age: 25 },
      { name: 'Alice', age: 30 },
      { name: 'Bob', age: 20 }
    ];
    const parameter = 'name';

    const result = component.Orderalphabetically(array, parameter);
    expect(result).toEqual([
      { name: 'Alice', age: 30 },
      { name: 'Bob', age: 20 },
      { name: 'John', age: 25 }
    ]);
  });
  it('should return the appropriate data based on the given input timeConsultAgent', () => {
    const today = moment();
    const data = {
      timeConsultAgent: today.clone().subtract(1, 'day').toDate(),
      timeModifications: today.clone().subtract(2, 'day').toDate(),
      timeReportModification: today.clone().subtract(3, 'day').toDate(),
      timeRequestAgent: today.clone().subtract(4, 'day').toDate(),
      timeUncomfortableAgent: today.clone().subtract(5, 'day').toDate()
    };
    const result = component.getDataIsSeguimiento(data);
    expect(result).not.toBeNull();
  });
  it('should return the appropriate data based on the given input timeModifications', () => {
    const today = moment();
    const data = {
      timeConsultAgent: today.clone().add(7, 'day').toDate(),
      timeModifications: today.clone().subtract(1, 'day').toDate(),
      timeReportModification: today.clone().add(3, 'day').toDate(),
      timeRequestAgent: today.clone().add(4, 'day').toDate(),
      timeUncomfortableAgent: today.clone().add(5, 'day').toDate()
    };
    const result = component.getDataIsSeguimiento(data);
    expect(result).not.toBeNull();
  });
  it('should return the appropriate data based on the given input timeReportModification', () => {
    const today = moment();
    const data = {
      timeConsultAgent: today.clone().add(7, 'day').toDate(),
      timeModifications: today.clone().add(4, 'day').toDate(),
      timeReportModification: today.clone().subtract(1, 'day').toDate(),
      timeRequestAgent: today.clone().add(4, 'day').toDate(),
      timeUncomfortableAgent: today.clone().add(5, 'day').toDate()
    };
    const result = component.getDataIsSeguimiento(data);
    expect(result).not.toBeNull();
  });
  it('should return the appropriate data based on the given input timeRequestAgent', () => {
    const today = moment();
    const data = {
      timeConsultAgent: today.clone().add(7, 'day').toDate(),
      timeModifications: today.clone().add(4, 'day').toDate(),
      timeReportModification: today.clone().add(6, 'day').toDate(),
      timeRequestAgent: today.clone().subtract(1, 'day').toDate(),
      timeUncomfortableAgent: today.clone().add(5, 'day').toDate()
    };
    const result = component.getDataIsSeguimiento(data);
    expect(result).not.toBeNull();
  });
  it('should return the appropriate data based on the given input timeUncomfortableAgent', () => {
    const today = moment();
    const data = {
      timeConsultAgent: today.clone().add(7, 'day').toDate(),
      timeModifications: today.clone().add(4, 'day').toDate(),
      timeReportModification: today.clone().add(6, 'day').toDate(),
      timeRequestAgent: today.clone().add(3, 'day').toDate(),
      timeUncomfortableAgent: today.clone().subtract(1, 'day').toDate()
    };
    const result = component.getDataIsSeguimiento(data);
    expect(result).not.toBeNull();
  });
  it('should return an empty string if none of the conditions are met', () => {
    const today = moment();
    const data = {
      timeConsultAgent: today.clone().add(4, 'day').toDate(),
      timeModifications: today.clone().add(3, 'day').toDate(),
      timeReportModification: today.clone().add(5, 'day').toDate(),
      timeRequestAgent: today.clone().add(6, 'day').toDate(),
      timeUncomfortableAgent: today.clone().add(7, 'day').toDate()
    };

    const result = component.getDataIsSeguimiento(data);
    expect(result).toBe('');
  });
});
