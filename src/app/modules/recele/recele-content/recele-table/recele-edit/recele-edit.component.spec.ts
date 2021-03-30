import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { ReceleMocks } from '@mocks/receleMock';
import { of, throwError } from 'rxjs';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { ReceleService } from 'src/app/api/services/sio/recele.service';
import { ReceleEditComponent } from './recele-edit.component';
require('jquery-ui-dist/jquery-ui');
const $ = require('jquery');

describe('ReceleEditComponent', () => {
  let component: ReceleEditComponent;
  let fixture: ComponentFixture<ReceleEditComponent>;
  let receleServices: ReceleService;
  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReceleEditComponent ],
      imports: [
        HttpClientTestingModule,
        RouterTestingModule,
      ],
      providers: [
        LoadingScreenService,
        ReceleService
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReceleEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('load showModal', () => {
    let receles = new ReceleMocks();
    $.fn.modal = () => {}
    component.showModal(receles.loadDataContentEmitMock().data,receles.loadDataContentEmitMock().list);
    expect(component.dataTableSelect).toEqual(receles.loadDataContentEmitMock().data);
    expect(component.list).toEqual(receles.loadDataContentEmitMock().list);
  });

  it('load showModal RECONFIGURACIONES', () => {
    let receles = new ReceleMocks();
    $.fn.modal = () => {}
    let receleData =  JSON.parse(JSON.stringify(receles.loadDataContentEmitMock().data));
    receleData.category = 'RECONFIGURACIONES';
    component.showModal(receleData,receles.loadDataContentEmitMock().list);
    expect(component.dataTableSelect).toEqual(receleData);
    expect(component.list).toEqual(receles.loadDataContentEmitMock().list);
  });

  it('load addNewListConsigment', () => {
    let receles = new ReceleMocks();
    component.addNewListConsigment(receles.loadListConsigmentsMock());
    expect(component.listConsignament).toBeDefined();
  });

  it('load changeSelectConsigment', () => {
    let event = {'value': 'idselect'}
    component.changeSelectConsigment(event);
    expect(component.consecutiveChange).toEqual(event.value);
  });

  it('load recommendationValue', () => {
    let receles = new ReceleMocks();
    component.dataTableSelect = JSON.parse(JSON.stringify(receles.loadDataContentEmitMock().data));
    let event = {'value': 25}
    component.recommendationValue(event,1);
    expect(component.dataTableSelect.values[1]).toEqual(event.value);
  });

  it('load recommendationValue RECONFIGURACIONES', () => {
    let receles = new ReceleMocks();
    component.dataTableSelect = JSON.parse(JSON.stringify(receles.loadDataContentEmitMock().data));
    component.dataTableSelect.category = 'RECONFIGURACIONES';
    let event = {'target': {'value':'C'}}
    component.recommendationValue(event,1);
    expect(component.dataTableSelect.values[1]).toEqual(event.target.value);
  });

  it('load recommendationValue with null', () => {
    let receles = new ReceleMocks();
    component.dataTableSelect = JSON.parse(JSON.stringify(receles.loadDataContentEmitMock().data));
    let event = {'value': undefined}
    component.recommendationValue(event,1);
    expect(component.dataTableSelect.values[1]).toBeNull();
  });

  it('load changePeriodInit', () => {
    let event = {'value': 1}
    component.changePeriodInit(event);
    expect(component.init).toEqual(event.value);
  });

  it('load changePeriodtEnd', () => {
    let event = {'value': 9}
    component.changePeriodtEnd(event);
    expect(component.end).toEqual(event.value);
  });

  it('load changePeriodValue', () => {
    let event = {'value': 9}
    component.changePeriodValue(event);
    expect(component.value).toEqual(event.value);
  });

  it('load updateDescription', () => {
    let receles = new ReceleMocks();
    component.dataTableSelect = JSON.parse(JSON.stringify(receles.loadDataContentEmitMock().data));
    let event = {'target': {'value': 'dataString'}}
    component.updateDescription(event);
    expect(component.dataTableSelect.description).toEqual(event.target.value);
  });

  it('load addValue', () => {
    let receles = new ReceleMocks();
    component.dataTableSelect = JSON.parse(JSON.stringify(receles.loadDataContentEmitMock().data));
    component.init = 1;
    component.end = 6;
    component.value = 125;
    component.addValue();
    expect(component.dataTableSelect.values[1]).toEqual(component.value);
  });

  it('load clearForm', () => {
    let receles = new ReceleMocks();
    component.dataTableSelect = JSON.parse(JSON.stringify(receles.loadDataContentEmitMock().data));
    $.fn.hide = () => {}
    component.clearForm();
    expect(component.value).toEqual(undefined);
  });

  it('load charCode', () => {
    let event = {'charCode': 97}
    component.charCode(event);
    expect(component).toBeTruthy();
  });

  it('load updateValuesRecommendation', () => {
    $.fn.hide = () => {}
    receleServices =  TestBed.get(ReceleService);
    spyOn(component.updateRecommendationEvent,'emit');
    spyOn(receleServices,'updateRecommendationDetail').and.returnValue(of(true));
    let receles = new ReceleMocks();
    component.consecutiveChange = undefined;
    component.dataTableSelect = JSON.parse(JSON.stringify(receles.loadDataContentEmitMock().data));
    component.listConsignament = receles.loadDataContentEmitMock().listConsignament;
    component.list = receles.loadDataContentEmitMock().list;
    component.updateValuesRecommendation();
    expect(component.updateRecommendationEvent.emit).toHaveBeenCalled();
  });

  it('load updateValuesRecommendation RECONFIGURACIONES', () => {
    $.fn.hide = () => {}
    receleServices =  TestBed.get(ReceleService);
    spyOn(component.updateRecommendationEvent,'emit');
    spyOn(receleServices,'updateRecommendationDetail').and.returnValue(of(true));
    let receles = new ReceleMocks();
    component.consecutiveChange = undefined;
    component.dataTableSelect = JSON.parse(JSON.stringify(receles.loadDataContentEmitMock().data));
    component.dataTableSelect.category = 'RECONFIGURACIONES';
    component.listConsignament = receles.loadDataContentEmitMock().listConsignament;
    component.list = receles.loadDataContentEmitMock().list;
    component.updateValuesRecommendation();
    expect(component.updateRecommendationEvent.emit).toHaveBeenCalled();
  });

  it('load updateValuesRecommendation error', () => {
    $.fn.hide = () => {}
    receleServices =  TestBed.get(ReceleService);
    spyOn(receleServices,'updateRecommendationDetail').and.returnValue(throwError({ error: 'error' }));
    let receles = new ReceleMocks();
    component.consecutiveChange = undefined;
    component.dataTableSelect = JSON.parse(JSON.stringify(receles.loadDataContentEmitMock().data));
    component.listConsignament = receles.loadDataContentEmitMock().listConsignament;
    component.list = receles.loadDataContentEmitMock().list;
    component.updateValuesRecommendation();
    expect(component.updateDataService).toBeDefined();
  });

  it('load updateValuesRecommendation else', () => {
    $.fn.hide = () => {}
    receleServices =  TestBed.get(ReceleService);
    spyOn(component.updateRecommendationEvent,'emit');
    spyOn(receleServices,'updateRecommendationDetail').and.returnValue(of(true));
    let receles = new ReceleMocks();
    component.consecutiveChange = ['C0190127'];
    component.descriptionChange = 'CualquierString';
    component.dataTableSelect = JSON.parse(JSON.stringify(receles.loadDataContentEmitMock().data));
    component.listConsignament = receles.loadDataContentEmitMock().listConsignament;
    component.list = receles.loadDataContentEmitMock().list;
    component.updateValuesRecommendation();
    expect(component.updateRecommendationEvent.emit).toHaveBeenCalled();
  });

});
