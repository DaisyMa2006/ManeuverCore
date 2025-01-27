import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import * as moment from 'moment';

import { CreateEventMasterComponent } from './create-event-master.component';
import { environment } from 'src/environments/environment';
import { classificationListMock, eventMasters } from '@mocks/eventsMock';
import { EventsMastersService } from 'src/app/api/services/sio/events-masters.service';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import { EventsMastersModel } from 'src/app/model/event-master.model';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { TypeValuesService } from '@services/sio/type-values.service';
import { of, throwError } from 'rxjs';
import { MarketService } from '@services/sio/market.service';
import { CneZoneService } from '@services/sio/cne-zone.service';
import { ElementsService } from '@services/sio/elements.service';
import { MasterEventsEnergyNotSupplied } from '@models/event-master-EnergyNotSupplied.model';
import { ActionService } from '@services/sio/action.service';
import { actionsMock } from '@utils/mocks/actionsMock';
import { MasterEventsAction } from '@models/event-master-actions.model';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
import { DbService } from 'src/app/db/indexeddb.service';
import { TypeValuesControllerService } from 'src/app/db/controller/typevalues.controller.service';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

describe('CreateEventMasterComponent', () => {
  let component: CreateEventMasterComponent;
  let fixture: ComponentFixture<CreateEventMasterComponent>;
  let eventsMastersService: EventsMastersService;
  let sioAlertService: SioAlertService;
  let typeValuesService: TypeValuesService;
  let marketService: MarketService;
  let cneZoneService: CneZoneService;
  let elementsService: ElementsService;
  let actionService: ActionService;
  let typeValuesControllerService: TypeValuesControllerService;
  let elementControllerService: ElementControllerService;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        CreateEventMasterComponent 
      ],
      imports: [
        HttpModule,
        HttpClientTestingModule,
        RouterTestingModule,
        NgbModule,
        BrowserAnimationsModule
      ],
      providers: [
        AuthenticationService,
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
        TypeValuesService,
        ElementControllerService,
        DbService,
        TypeValuesControllerService
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateEventMasterComponent);
    eventsMastersService = TestBed.get(EventsMastersService);
    sioAlertService = TestBed.get(SioAlertService);
    typeValuesService = TestBed.get(TypeValuesService);
    marketService = TestBed.get(MarketService);
    cneZoneService = TestBed.get(CneZoneService);
    elementsService = TestBed.get(ElementsService);
    actionService = TestBed.get(ActionService);
    typeValuesControllerService = TestBed.get(TypeValuesControllerService);
    elementControllerService = TestBed.get(ElementControllerService);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show modal when the eventType is create', () => {
    component.modalEventsMaster = jasmine.createSpyObj('modalEventsMaster', ['show']);
    component.startDateCreateZone = jasmine.createSpyObj('startDateCreateZone', ['setValue']);
    component.endDateCreateZone = jasmine.createSpyObj('endDateCreateZone', ['setValue']);
    component.showModal();
    expect(component.modalEventsMaster.show).toHaveBeenCalled();
  });

  it('should show modal when the eventType is edit', () => {
    component.modalEventsMaster = jasmine.createSpyObj('modalEventsMaster', ['show']);
    component.startDateCreateZone = jasmine.createSpyObj('startDateCreateZone', ['setValue']);
    component.endDateCreateZone = jasmine.createSpyObj('endDateCreateZone', ['setValue']);
    component.agentList = [{id: '1', value: 'AURES BAJO'}];
    component.calculateClassifications = () => {}
    component.showModal(eventMasters.slice()[0]);
    expect(component.modalEventsMaster.show).toHaveBeenCalled();
  });

  it('should test ensDataBound with permission', () => {
    component.grid = jasmine.createSpyObj('GridComponent', ['clearSelection', 'refresh', 'toolbarModule', 'Toolbar', 'renderModule']);
    component.grid.refresh = () => { };
    component.grid.clearSelection = () => { };
    component.grid.toolbarModule = jasmine.createSpyObj('Toolbar', ['enableItems']);
    component.grid.toolbarModule.enableItems = () => { };
    component.gridEns = jasmine.createSpyObj('GridComponent', ['clearSelection', 'refresh', 'toolbarModule', 'Toolbar', 'renderModule']);
    component.gridEns.refresh = () => { };
    component.gridEns.clearSelection = () => { };
    component.gridEns.toolbarModule = jasmine.createSpyObj('Toolbar', ['enableItems']);
    component.gridEns.toolbarModule.enableItems = () => { };
    component.validated = {EVM_CREAR_EVENTO_MAESTRO: true};
    component.ensDataBound();
    expect(component).toBeTruthy();
  });

  it('should test ensDataBound without permission', () => {
    component.grid = jasmine.createSpyObj('GridComponent', ['clearSelection', 'refresh', 'toolbarModule', 'Toolbar', 'renderModule']);
    component.grid.refresh = () => { };
    component.grid.clearSelection = () => { };
    component.grid.toolbarModule = jasmine.createSpyObj('Toolbar', ['enableItems']);
    component.grid.toolbarModule.enableItems = () => { };
    component.gridEns = jasmine.createSpyObj('GridComponent', ['clearSelection', 'refresh', 'toolbarModule', 'Toolbar', 'renderModule']);
    component.gridEns.refresh = () => { };
    component.gridEns.clearSelection = () => { };
    component.gridEns.toolbarModule = jasmine.createSpyObj('Toolbar', ['enableItems']);
    component.gridEns.toolbarModule.enableItems = () => { };
    component.validated = {EVM_CREAR_EVENTO_MAESTRO: false};
    component.ensDataBound();
    expect(component).toBeTruthy();
  });

  it('should change startDate when exist date', () => {
    component.startDateCreateZone = jasmine.createSpyObj('startDateCreateZone', ['setValue']);
    component.onChangeStartDate(new Date("08/31/2021 15:21"));
    expect(component.startDateEvent).toEqual(moment(new Date("08/31/2021 15:21")).format('MM/DD/YYYY HH:mm'));
  });

  it('should not change startDate when exist date', () => {
    component.onChangeStartDate(undefined);
    expect(component.startDateEvent).toBeUndefined();
  });

  it('should change endDate when startDate > endDate', () => {
    component.startDateEvent = moment(new Date("08/31/2021 15:21")).format('MM/DD/YYYY HH:mm');
    component.endDateCreateZone = jasmine.createSpyObj('endDateCreateZone', ['ngOnChanges']);
    component.onChangeEndDate(moment(new Date("08/30/2021 15:21")).format('MM/DD/YYYY HH:mm'));
    expect(component.endDateEvent).toEqual(component.startDateEvent);
  });

  it('should change endDate when startDate <= endDate', () => {
    component.startDateEvent = moment(new Date("08/30/2021 15:21")).format('MM/DD/YYYY HH:mm');
    component.endDateCreateZone = jasmine.createSpyObj('endDateCreateZone', ['ngOnChanges']);
    component.onChangeEndDate(moment(new Date("08/31/2021 15:21")).format('MM/DD/YYYY HH:mm'));
    expect(component.endDateEvent).toEqual(moment(new Date("08/31/2021 15:21")).format('MM/DD/YYYY HH:mm'));
  });

  it('should not change endDate when event = undefined', () => {
    component.onChangeEndDate(undefined);
    expect(component.endDateEvent).toBeUndefined();
  });

  it('should change agent', () => {
    let event = {itemData: {id: 'C001542', value: 'XM'}};
    component.onChangeAgent(event);
    expect(component.defaultAgent).toEqual(event.itemData.id);
  });

  it('should change status', () => {
    let event = {itemData: {id: 'C001542', value: 'XM'}};
    component.onChangeStatus(event);
    expect(component.defaultStatus).toEqual(event.itemData.id);
  });

  it('should change description', () => {
    let event = {target: {value: 'Prueba descripción'}};
    component.onChangeDescription(event);
    expect(component.valueDescription).toEqual(event.target.value);
  });

  it('should change cause when the cause is environment.causeTypeElementMaster.eventInStn', () => {
    component.grid = jasmine.createSpyObj('GridComponent', ['toolbarModule', 'Toolbar']);
    component.grid.refresh = () => { };
    component.grid.clearSelection = () => { };
    component.grid.toolbarModule = jasmine.createSpyObj('Toolbar', ['enableItems']);
    component.grid.toolbarModule.enableItems = () => { };
    let event = {itemData: {id: environment.causeTypeElementMaster.eventInStn}};
    spyOn(component, 'setClassificationList');
    component.onChangeCause(event);
    expect(component.setClassificationList).toHaveBeenCalled();
  });

  it('should change cause when the cause is environment.causeTypeElementMaster.eventInStr', () => {
    component.grid = jasmine.createSpyObj('GridComponent', ['toolbarModule', 'Toolbar']);
    component.grid.refresh = () => { };
    component.grid.clearSelection = () => { };
    component.grid.toolbarModule = jasmine.createSpyObj('Toolbar', ['enableItems']);
    component.grid.toolbarModule.enableItems = () => { };
    let event = {itemData: {id: environment.causeTypeElementMaster.eventInStr}};
    spyOn(component, 'setClassificationList');
    component.onChangeCause(event);
    expect(component.setClassificationList).toHaveBeenCalled();
  });

  it('should change cause when the cause is environment.causeTypeElementMaster.eventInSdl', () => {
    component.grid = jasmine.createSpyObj('GridComponent', ['toolbarModule', 'Toolbar']);
    component.grid.refresh = () => { };
    component.grid.clearSelection = () => { };
    component.grid.toolbarModule = jasmine.createSpyObj('Toolbar', ['enableItems']);
    component.grid.toolbarModule.enableItems = () => { };
    let event = {itemData: {id: environment.causeTypeElementMaster.eventInSdl}};
    spyOn(component, 'setClassificationList');
    component.onChangeCause(event);
    expect(component.setClassificationList).toHaveBeenCalled();
  });

  it('should set classification list',  () => {
    component.classifications = classificationListMock.slice();
    component.setClassificationList(environment.classificationsForSTNEvent);
    expect(component.classificationList.length).toBeGreaterThan(0);
  });

  it('should change classification', () => {
    let event = {itemData: {id: '17513abb-c58e-4004-a8f3-eb46b966b6bd'}};
    component.onChangeClassification(event);
    expect(component.defaultClassification).toEqual(event.itemData.id);
  });

  it('should change DNA', () => {
    let event = {checked: true};
    component.onChangeDNA(event);
    expect(component.checkDNA).toBeTruthy();
  });

  it('should change ENS', () => {
    let event = {checked: true};
    component.onChangeENS(event);
    expect(component.checkENS).toBeTruthy();
  });

  it('should change ENS', () => {
    let event = {checked: true};
    component.onChangeCNO(event);
    expect(component.checkCNO).toBeTruthy();
  });

  it('should test clickHandler method', () => {
    let args = {item: {id: 'btnNewActions'}};
    component.unavailabilityAssociatedComponent = jasmine.createSpyObj('unavailabilityAssociatedComponent', ['showModal']);
    component.clickHandler(args);
    expect(component.unavailabilityAssociatedComponent.showModal).toHaveBeenCalled();
  });

  it('should test ensclickHandler method', () => {
    let args = {item: {id: 'btnNewENS'}};
    component.modalCreateOrEditEnsRegistry = jasmine.createSpyObj('modalCreateOrEditEnsRegistry', ['showModal']);
    component.ensclickHandler(args);
    expect(component.modalCreateOrEditEnsRegistry.showModal).toHaveBeenCalled();
  });

  it('should return false when all fields are undefined', () => {
    component.startDateEvent = undefined;
    component.endDateEvent = undefined;
    component.defaultAgent = undefined;
    component.valueDescription = undefined;
    component.defaultCause = undefined;
    component.defaultClassification = undefined;
    component.checkDNA = undefined;
    component.checkENS = undefined;
    component.checkCNO = undefined;
    let validate = component.validateForm();
    expect(validate).toBeFalsy();
  });

  it('should return false when all fields are undefined', () => {
    component.startDateEvent = "08/31/2021 15:21";
    component.endDateEvent = "08/31/2021 15:21";
    component.defaultAgent = "XM";
    component.valueDescription = "Prueba";
    component.defaultCause = "bcafd0ba-0795-4df3-aec1-6d7c1c19586f";
    component.defaultClassification = "cba2db6b-e8e5-48b8-b8de-5017533609aa";
    component.checkDNA = true;
    component.checkENS = false;
    component.checkCNO = true;
    spyOn(eventsMastersService, 'createEvent').and.returnValue(Promise.resolve());
    component.createOrEdit = true;
    component.modalEventsMaster = jasmine.createSpyObj('modalEventsMaster', ['hide']);
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve());
    component.createOrEditEventMaster();
    expect(eventsMastersService.createEvent).toHaveBeenCalled();
  });

  it('should call method for edit event', () => {
    component.createOrEdit = false;
    spyOn(component, 'editEventMaster');
    component.validateForm = () => { return true}
    component.createOrEditEventMaster();
    expect(component.editEventMaster).toHaveBeenCalled();
  });

  it('should test service when this retur for the catch', () => { //Falla
    spyOn(eventsMastersService, 'createEvent').and.returnValue(Promise.reject({status: 500}));
    component.actionsEvent = [];
    component.createEventMasterModel = () => {return new EventsMastersModel()}
    component.createEventMaster();
    expect(eventsMastersService.createEvent).toHaveBeenCalled();
  });

  it('should edit event master', () => {
    component.startDateEvent = "08/31/2021 15:21";
    component.endDateEvent = "08/31/2021 15:21";
    component.defaultAgent = "XM";
    component.valueDescription = "Prueba";
    component.defaultCause = "bcafd0ba-0795-4df3-aec1-6d7c1c19586f";
    component.defaultClassification = "cba2db6b-e8e5-48b8-b8de-5017533609aa";
    component.checkDNA = true;
    component.checkENS = false;
    component.checkCNO = true;
    component.defaultStatus = environment.statusForEventMaster.created;
    component.dataEditEvent = eventMasters.slice()[0];
    component.actionsEvent = component.dataEditEvent.masterEventsActions;
    component.startDateCreateZone = jasmine.createSpyObj('startDateCreateZone', ['setValue']);
    component.endDateCreateZone = jasmine.createSpyObj('endDateCreateZone', ['setValue']);
    component.agentList = [];
    spyOn(eventsMastersService, 'updateEvent').and.returnValue(of(true));
    component.createOrEditThen = () => {}
    component.editEventMaster();
    expect(eventsMastersService.updateEvent).toHaveBeenCalled();
  });

  it('should edit event master', () => {
    component.startDateEvent = "08/31/2021 15:21";
    component.endDateEvent = "08/31/2021 15:21";
    component.defaultAgent = "XM";
    component.valueDescription = "Prueba";
    component.defaultCause = "bcafd0ba-0795-4df3-aec1-6d7c1c19586f";
    component.defaultClassification = "cba2db6b-e8e5-48b8-b8de-5017533609aa";
    component.checkDNA = true;
    component.checkENS = false;
    component.checkCNO = true;
    component.defaultStatus = environment.statusForEventMaster.created;
    component.dataEditEvent = eventMasters.slice()[0];
    component.actionsEvent = component.dataEditEvent.masterEventsActions;
    spyOn(eventsMastersService, 'updateEvent').and.returnValue(throwError({ status: 400 }));
    component.startDateCreateZone = jasmine.createSpyObj('startDateCreateZone', ['setValue']);
    component.endDateCreateZone = jasmine.createSpyObj('endDateCreateZone', ['setValue']);
    component.agentList = [];
    component.createOrEditThen = () => {}
    component.editEventMaster();
    expect(eventsMastersService.updateEvent).toHaveBeenCalled();
  });

  it('should test modalNotificationForZoneTemp method', () => {
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve());
    component.modalNotificationForZoneTemp('Prueba', 'success', '', 'text', 'create');
    expect(sioAlertService.alert).toHaveBeenCalled();
  });

  it('should test getMarketList method', () => {
    spyOn(marketService, 'getAllMarketList').and.returnValue(Promise.resolve([]));
    component.getMarketList();
    expect(marketService.getAllMarketList).toHaveBeenCalled();
  });

  it('should test getCneZoneList method', () => {
    spyOn(cneZoneService, 'filterZones').and.returnValue(Promise.resolve([]));
    component.getCneZoneList();
    expect(cneZoneService.filterZones).toHaveBeenCalled();
  });

  it('should test getTypeEnsList method', () => {
    spyOn(typeValuesControllerService, 'typeValuesFilter').and.returnValue(Promise.resolve([]));
    component.getTypeEnsList();
    expect(typeValuesControllerService.typeValuesFilter).toHaveBeenCalled();
  });

  it('should test setElements method', () => {
    spyOn(elementControllerService, 'index').and.returnValue(Promise.resolve([]));
    component.setElements();
    expect(elementControllerService.index).toHaveBeenCalled();
  });

  it('should test addOrEditENSRegistryEvent method case 1', () => {
    let event = {id: '1'}
    let ensAllRecords: MasterEventsEnergyNotSupplied = new MasterEventsEnergyNotSupplied();
    ensAllRecords.id = '1'
    component.ensAllRecords = [ensAllRecords];
    component.addOrEditENSRegistryEvent(event);
    expect(component.ensAllRecords.length).toBeGreaterThan(0);
  });

  it('should test addOrEditENSRegistryEvent method case 2', () => {
    let event = {id: '1'}
    let ensAllRecords: MasterEventsEnergyNotSupplied = new MasterEventsEnergyNotSupplied();
    ensAllRecords.id = '2'
    component.ensAllRecords = [ensAllRecords];
    component.addOrEditENSRegistryEvent(event);
    expect(component.ensAllRecords.length).toBeGreaterThan(0);
  });

  it('should test deleteENSRegistry method', () => {
    let ensAllRecords: MasterEventsEnergyNotSupplied = new MasterEventsEnergyNotSupplied();
    ensAllRecords.id = '2'
    component.ensAllRecords = [ensAllRecords];
    component.deleteENSRegistry({id: '2'});
    expect(component.ensAllRecords.length).toEqual(0);
  });

  it('should test editENSRegistry method', () => {
    let ensAllRecords: MasterEventsEnergyNotSupplied = new MasterEventsEnergyNotSupplied();
    ensAllRecords.id = '2'
    component.ensAllRecords = [ensAllRecords];
    component.modalCreateOrEditEnsRegistry = jasmine.createSpyObj('modalCreateOrEditEnsRegistry', ['showModal']);
    component.editENSRegistry({id: '2'})
    expect(component.modalCreateOrEditEnsRegistry.showModal).toHaveBeenCalled();
  });
  
  it('should test addActionUnavailableEvent method', () => {
    let event = [{
      id: '2', 
      actionTypeName: 'Prueba', 
      detail: 'detalle', 
      occurrenceTime: new Date(), 
      elementId: 'el1', 
      elementCompanyShortName: 'company',
      endDate: new Date()
    }]
    component.endDateCreateZone = jasmine.createSpyObj('endDateCreateZone', ['setValue']);
    let actions = [actionsMock.slice()[0]]
    actions[0].causeOrigin = '1022gfbgtg';
    spyOn(actionService, 'filterActions').and.returnValue(Promise.resolve(actions));
    component.addActionUnavailableEvent(event);
    expect(actionService.filterActions).toHaveBeenCalled();
  });

  it('should test service', () => {
    spyOn(actionService, 'filterActions').and.returnValue(Promise.reject({status: 400}));
    component.getActionsByDates({});
    expect(actionService.filterActions).toHaveBeenCalled();
  });

  it('should test deleteActionOfZone method', () => {
    let actions: MasterEventsAction = new MasterEventsAction();
    actions.id = '1';
    component.actionsEvent = [actions];
    component.deleteActionOfZone({id: '1'})
    expect(component.actionsEvent.length).toEqual(0);
  });
});
