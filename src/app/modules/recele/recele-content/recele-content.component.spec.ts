import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { ReceleMocks } from '@mocks/receleMock';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';

import { ReceleContentComponent } from './recele-content.component';

describe('ReceleContentComponent', () => {
  let component: ReceleContentComponent;
  let fixture: ComponentFixture<ReceleContentComponent>;
  class RouterStub{
    getCurrentNavigation(){
      return {
         extras: {
            state:{
              number: 1, 
              errorFlagPI: true, 
              returnPage: 'dashboard'  
            }
          }
        }
      }
   }
  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        ReceleContentComponent 
      ],
      imports: [
        HttpModule,
        HttpClientTestingModule,
        RouterTestingModule,
      ],
      providers: [
        LoadingScreenService,
        {provide: Router, useClass: RouterStub}
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReceleContentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('collapse test', () => {
    component.collapseBody('consignation');
    component.collapseBody('tensions');
    component.collapseBody('operational');
    component.collapseBody('cortes');
    component.collapseBody('planta');
    component.collapseBody('agc');
    component.collapseBody('tdna');
    component.collapseBody('reconfiguracion');
    component.collapseBody('desconexion');
    component.collapseBody('dna');
    expect(component.consignationCollapsed).toBe(true);
    expect(component.tensionsCollapsed).toBe(true);
    expect(component.operationalCollapsed).toBe(true);
    expect(component.cortesCollapsed).toBe(true);
    expect(component.plantaCollapsed).toBe(true);
    expect(component.agcCollapsed).toBe(true);
    expect(component.tdnaCollapsed).toBe(true);
    expect(component.reconfiguracionCollapsed).toBe(true);
    expect(component.desconexionCollapsed).toBe(true);
    expect(component.dnaCollapsed).toBe(true);
  });

  it('should create for page recele', () => {
    let receles = new ReceleMocks();
    component.jsonReceleForParts(receles.loadReceleMock()[0]);
    expect(component.tensions).toBeTruthy();
    expect(component.cortes).toBeTruthy();
    expect(component.operational).toBeTruthy();
    expect(component.planta).toBeTruthy();
  });

  it('test called modal in changeEditOperational', () => {
    let receles = new ReceleMocks();
    const childComponent = jasmine.createSpyObj('receleEditOperational', ['showModal']);
    component.receleEditOperational = childComponent;
    component.changeEditOperational(receles.loadDataContentEmitMock());
    expect(component.receleEditOperational.showModal).toHaveBeenCalled();
  });

  it('test called modal in emitChangeEditContent', () => {
    let receles = new ReceleMocks();
    const childComponent = jasmine.createSpyObj('receleEdit', ['showModal']);
    component.receleEdit = childComponent;
    component.emitChangeEditContent(receles.loadDataContentEmitMock());
    expect(component.receleEdit.showModal).toHaveBeenCalled();
  });

  it('update data init in updateRecommendationReceive Tension', () => {
    let receles = new ReceleMocks();
    component.jsonReceleForParts(JSON.parse(JSON.stringify(receles.loadReceleDataDayMock())));
    component.receleDataDay = JSON.parse(JSON.stringify(receles.loadReceleDataDayMock()));
    component.updateRecommendationReceive(receles.loadObjectDataUpdateMock());
    expect(component.receleDataDay).not.toEqual(receles.loadReceleDataDayMock());
  });

  it('update data init in updateRecommendationReceive Cortes', () => {
    let receles = new ReceleMocks();
    component.jsonReceleForParts(JSON.parse(JSON.stringify(receles.loadReceleDataDayMock())));
    component.receleDataDay = JSON.parse(JSON.stringify(receles.loadReceleDataDayMock()));
    let dataObjectUpdate = receles.loadObjectDataUpdateMock();
    dataObjectUpdate.data.id = '2223ac7e-d1e9-45d5-8d2b-23f16cd45303';
    component.updateRecommendationReceive(dataObjectUpdate);
    expect(component.receleDataDay).not.toEqual(receles.loadReceleDataDayMock());
  });

  it('update data init in updateRecommendationReceive Planta', () => {
    let receles = new ReceleMocks();
    component.jsonReceleForParts(JSON.parse(JSON.stringify(receles.loadReceleDataDayMock())));
    component.receleDataDay = JSON.parse(JSON.stringify(receles.loadReceleDataDayMock()));
    let dataObjectUpdate = receles.loadObjectDataUpdateMock();
    dataObjectUpdate.data.id = '77406a76-5aa4-4cbe-af32-fcb4560058ae';
    component.updateRecommendationReceive(dataObjectUpdate);
    expect(component.receleDataDay).not.toEqual(receles.loadReceleDataDayMock());
  });

  it('update data init in updateRecommendationReceive AGC MW Máx', () => {
    let receles = new ReceleMocks();
    component.jsonReceleForParts(JSON.parse(JSON.stringify(receles.loadReceleDataDayMock())));
    component.receleDataDay = JSON.parse(JSON.stringify(receles.loadReceleDataDayMock()));
    let dataObjectUpdate = receles.loadObjectDataUpdateMock();
    dataObjectUpdate.data.id = '711a3b70-ed87-4e45-8f11-a6b5b1d60612';
    component.updateRecommendationReceive(dataObjectUpdate);
    expect(component.receleDataDay).toEqual(receles.loadReceleDataDayMock());
  });

  it('update data init in updateRecommendationReceive TRASLADO DE CARGA - DEMANDA NO ANTENDIDA  (MW)', () => {
    let receles = new ReceleMocks();
    component.jsonReceleForParts(JSON.parse(JSON.stringify(receles.loadReceleDataDayMock())));
    component.receleDataDay = JSON.parse(JSON.stringify(receles.loadReceleDataDayMock()));
    let dataObjectUpdate = receles.loadObjectDataUpdateMock();
    dataObjectUpdate.data.id = 'c2419e0b-80d5-4c24-baab-7838fa3b7bb2';
    component.updateRecommendationReceive(dataObjectUpdate);
    expect(component.receleDataDay).toEqual(receles.loadReceleDataDayMock());
  });

  it('update data init in updateRecommendationReceive DEMANDAS NO ATENDIDAS (MW)', () => {
    let receles = new ReceleMocks();
    component.jsonReceleForParts(JSON.parse(JSON.stringify(receles.loadReceleDataDayMock())));
    component.receleDataDay = JSON.parse(JSON.stringify(receles.loadReceleDataDayMock()));
    let dataObjectUpdate = receles.loadObjectDataUpdateMock();
    dataObjectUpdate.data.id = 'c882b187-ac7d-4255-9583-7db5bb882b1c';
    component.updateRecommendationReceive(dataObjectUpdate);
    expect(component.receleDataDay).toEqual(receles.loadReceleDataDayMock());
  });

  it('update data init in updateRecommendationReceive DESCONEXION PREVENTIVA DE DEMANDA (MW)', () => {
    let receles = new ReceleMocks();
    component.jsonReceleForParts(JSON.parse(JSON.stringify(receles.loadReceleDataDayMock())));
    component.receleDataDay = JSON.parse(JSON.stringify(receles.loadReceleDataDayMock()));
    let dataObjectUpdate = receles.loadObjectDataUpdateMock();
    dataObjectUpdate.data.id = '8bc1dc14-6c34-4bc6-9ba1-7a0da3f28edd';
    component.updateRecommendationReceive(dataObjectUpdate);
    expect(component.receleDataDay).toEqual(receles.loadReceleDataDayMock());
  });

  it('update data init in updateRecommendationReceive RECONFIGURACIONES', () => {
    let receles = new ReceleMocks();
    component.jsonReceleForParts(JSON.parse(JSON.stringify(receles.loadReceleDataDayMock())));
    component.receleDataDay = JSON.parse(JSON.stringify(receles.loadReceleDataDayMock()));
    let dataObjectUpdate = receles.loadObjectDataUpdateMock();
    dataObjectUpdate.data.id = 'cadd3b22-e372-47d7-9d5f-36e07f52607a';
    component.updateRecommendationReceive(dataObjectUpdate);
    expect(component.receleDataDay).toEqual(receles.loadReceleDataDayMock());
  });

});
