import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { TypicalComponent } from './typical.component';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpModule } from '@angular/http';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
import { ElementControllerServiceMock } from '@mocks/servicesMock/elementControllerServiceMock';
import { DbService } from 'src/app/db/indexeddb.service';
import { DbServiceMock } from '@mocks/servicesMock/DbServiceMock';
import { historicalsAndTypicalsMock } from '@mocks/historicalsAndTypicalsMock';
import { elementsMockClass } from '@mocks/elementsMock';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TypicalFlowService } from 'src/app/api/services/sio/typical-flow.service';
import { ConsignamentsMocks } from '@utils/mocks/consignmentsMocks';
require('jquery-ui-dist/jquery-ui');
const $ = require('jquery');

describe('TypicalComponent', () => {
  let component: TypicalComponent;
  let fixture: ComponentFixture<TypicalComponent>;
  let typicalsMock = new historicalsAndTypicalsMock();
  let elementsIndexDb = new elementsMockClass();
  let typicalFlowService: TypicalFlowService;
  let consignamentsMocks = new ConsignamentsMocks();

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        TypicalComponent,
        AssetUrlPipe 
      ],
      imports: [
        HttpModule,
        RouterTestingModule,
        HttpClientTestingModule,
      ],
      providers: [
        {provide: ElementControllerService, useClass: ElementControllerServiceMock},
        {provide: DbService, useClass:DbServiceMock},
        {provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
        TypicalFlowService
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TypicalComponent);
    component = fixture.componentInstance;
    component.element = {id: 'Aso2110'};
    typicalFlowService = TestBed.get(TypicalFlowService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should assign event', () => {
    let event = {itemData: {consecutive: '1'}}
    component.asignationEvent(event);
    expect(component.consignmentId).toEqual(event.itemData.consecutive);
  });

  it('show modal typicals', () => {
    $.fn.modal = () => {}
    component.consignment = consignamentsMocks.loadConsignamentMock().slice();
    spyOn(typicalFlowService, 'typicalFlowGetByElementId').and.returnValue(Promise.resolve(typicalsMock.loadTypicalsMock().slice()));
    component.show('Beq0376');
    expect(component.typicals).toBeDefined();
  });

  it('insert list typicals', () => {
    component.actionsTypicals = typicalsMock.loadTypicalsMock().slice()[0].actions;
    component.insertTypicalFlow();
    expect(component.actionsTypicals).toBeDefined();
  });
  
  it('show modal list typicals', () => {
    const childComponent = jasmine.createSpyObj('GridComponent', ['refresh', 'renderModule']);
    component.grid = childComponent;
    component.grid.refresh = () => {};
    component.listActionsFlowsTypical(typicalsMock.loadTypicalsMock().slice()[0]);
    expect(component.actionsTypicals).toBeDefined();
  });

  it('should verificate current elements', () => {
    let consecutivesTypicals = typicalsMock.loadTypicalsMock();
    component.elementsIndexDb = elementsIndexDb.loadElementsIndexDbMock();
    component.typicals = component.allElementsForConsecutive(typicalsMock.loadTypicalsMock());
    expect(component.typicals).toBe(consecutivesTypicals);
  });

  it('should set selected actions', () => {
    component.grid = jasmine.createSpyObj('GridComponent', ['getSelectedRecords']);
    component.grid.getSelectedRecords = () => { return [] }
    component.rowSelectOrDeselect()
    expect(component.selectedActions.length).toEqual(0);
  });
});
