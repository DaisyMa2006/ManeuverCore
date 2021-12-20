import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { HistoricalComponent } from './historical.component';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpModule } from '@angular/http';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
import { ElementControllerServiceMock } from '@mocks/servicesMock/elementControllerServiceMock';
import { DbService } from 'src/app/db/indexeddb.service';
import { DbServiceMock } from '@mocks/servicesMock/DbServiceMock';
import { FlowService } from 'src/app/api/services/sio/flow.service';
import { FlowServiceMock } from '@mocks/servicesMock/flowServiceMock';
import { historicalsAndTypicalsMock } from '@mocks/historicalsAndTypicalsMock';
import { elementsMock, elementsMockClass } from '@mocks/elementsMock';
import { ElementsService } from 'src/app/api/services/sio/elements.service';
import { elementsServiceMock } from '@mocks/servicesMock/elementsServiceMock';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { ConsignamentsMocks } from '@mocks/consignmentsMocks';
import { actionsHistoricals } from '@mocks/actionsHistoricalMock';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { actionsMock } from '@mocks/actionsMock';
require('jquery-ui-dist/jquery-ui');
const $ = require('jquery');

describe('HistoricalComponent', () => {
  let component: HistoricalComponent;
  let fixture: ComponentFixture<HistoricalComponent>;
  let historicalMock = new historicalsAndTypicalsMock();
  let consignamentsMock = new ConsignamentsMocks();

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        HistoricalComponent,
        AssetUrlPipe
      ],
      imports: [
        RouterTestingModule,
        HttpModule,
        HttpClientTestingModule
      ],
      providers: [
        {provide: ElementControllerService, useClass: ElementControllerServiceMock},
        {provide: DbService, useClass:DbServiceMock},
        {provide: ElementsService, useClass:elementsServiceMock},
        {provide: FlowService, useClass: FlowServiceMock},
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
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HistoricalComponent);
    component = fixture.componentInstance;
    component.element = {id: 'Aso2110'};
    component.ngOnInit();
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('test with data null in funtion getHistoryFlowForId', () => {
    let flowPromiseService  = TestBed.get(FlowService);
    spyOn(flowPromiseService ,'historicalFlowGetByElementId').and.returnValue(Promise.resolve([]));
    component.consignment = consignamentsMock.loadConsignamentMock();
    component.getHistoryFlowForId('Beq0376');
    expect(component).toBeTruthy();
  });

  it('test with data in funtion getHistoryFlowForId', () => {
    let flowPromiseService  = TestBed.get(FlowService);
    spyOn(flowPromiseService ,'historicalFlowGetByElementId').and.returnValue(Promise.resolve(historicalMock.loadHistoricalsMock()));
    component.consignment = consignamentsMock.loadConsignamentMock();
    component.getHistoryFlowForId('Beq0376');
    expect(component).toBeTruthy();
  });

  it('test in funtion catch getHistoryFlowForId', () => {
    component.consignment = consignamentsMock.loadConsignamentMock();
    component.getHistoryFlowForId('Beq0376');
    expect(component).toBeTruthy();
  });

  it('test show modal', () => {
    component.validate = false;
    $.fn.modal = () => {}
    component.show('Beq0376');
    expect(component.validate).toEqual(true);
  });

  it('test listActionsFlowsHistorical', () => {
    const childComponent = jasmine.createSpyObj('GridComponent', ['refresh', 'renderModule']);
    component.grid = childComponent;
    component.grid.refresh = () => {};
    let historicalActions = historicalMock.loadHistoricalsMock()[0]
    historicalActions.actions[0].actionType.id = 'd5918fdd-b954-496d-b931-4de88f052fc6';
    historicalActions.actions[0].consignmentId = 'C0097843';
    historicalActions.actions[1].actionType.id = '5ef0ea69-6adf-41b3-a8bc-1b64371a4c3e';
    historicalActions.actions[1].consignmentId = 'C0097843';
    component.listConsignmentHistory = [];
    component.listActionsFlowsHistorical(historicalActions);
    expect(component).toBeTruthy();
  });
  
  it('test null in listActionsFlowsHistorical', () => {
    component.dataMessage.visibility = false;
    component.listActionsFlowsHistorical(null);
    expect(component.dataMessage.visibility).toEqual(true);
  });

  it('test insertHistoricalFlows', () => {
    component.actionsHistoricals = actionsHistoricals.slice();
    component.actionsHistoricals[0].consignmentId = "C0097843";
    component.dataConsignmentHistory = [{consignmentForAction: "C0097843"}]
    component.nameElementsHistoricals = elementsMock.slice();
    component.elements = elementsMock.slice();
    component.insertHistoricalFlows();
    expect(component).toBeTruthy();
  });

  it('should change value combo when event.item != null', () => {
    let event = {itemData: {consecutive: '1'}};
    component.consinaciones = [{consecutive: '1'}]
    component.dataConsignmentHistory = [{consecutiveAssociated: ''}]
    component.valueChangeCombo(event, 0, {});
    expect(component).toBeTruthy();
  });

  it('should change value combo when event.item != null and dataConsignmentHistory[i] = null', () => {
    let event = {itemData: {consecutive: '1'}};
    component.consinaciones = [{consecutive: '1'}]
    component.dataConsignmentHistory = [{consecutiveAssociated: ''}];
    let action = actionsMock.slice()[0];
    component.valueChangeCombo(event, 1, action);
    expect(component).toBeTruthy();
  });

  it('should change value combo when event.item != null and dataConsignmentHistory.length = 0', () => {
    let event = {itemData: {consecutive: '1'}};
    component.consinaciones = [{consecutive: '1'}]
    component.dataConsignmentHistory = [];
    let action = actionsMock.slice()[0];
    component.valueChangeCombo(event, 1, action);
    expect(component).toBeTruthy();
  });

  it('should set selected actions', () => {
    component.grid = jasmine.createSpyObj('GridComponent', ['getSelectedRecords']);
    component.grid.getSelectedRecords = () => { return [] }
    component.rowSelectOrDeselect()
    expect(component.selectedActions.length).toEqual(0);
  });
});
