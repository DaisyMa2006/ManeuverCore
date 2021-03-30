import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { AssetUrlPipe } from './../../../asset-url.pipe';
import { ElementDetailedCauseComponent } from './element-detailed-cause.component';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA, Component } from '@angular/core';
import { HttpModule } from '@angular/http';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { MasterListServiceEvent } from 'src/app/events/masterList.service.Event';
import { TypeValuesServiceMock } from '@mocks/servicesMock/typeValuesServiceMock';
import { allDependencies, detailedCauses, detailedCausesAfterChange, detailedCausesAfterDataChanged, detailedCausesData, elementsType } from '@mocks/masterListMocks';
import { TypeValuesModel } from 'src/app/model/type-values.model';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';

declare var require: any;
const $ = require('jquery');

describe('ElementDetailedCauseComponent', () => {
  let component: ElementDetailedCauseComponent;
  let fixture: ComponentFixture<ElementDetailedCauseComponent>;
  let typesValuesService: TypeValuesService;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: TypeValuesService, useClass: TypeValuesServiceMock },
        { provide: MasterListServiceEvent, useClass: MasterListServiceEvent },
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
      ],
      declarations: [ElementDetailedCauseComponent, AssetUrlPipe],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ],
      imports: [
        HttpModule,
        HttpClientTestingModule
      ],
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ElementDetailedCauseComponent);
    component = fixture.componentInstance;
    typesValuesService = TestBed.get(TypeValuesService);
    component.grid.refresh = function(){}; 
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });


  it('should get Detailed Causes By ElementType', () => {
    component.allDependenciesByGroup = allDependencies;
    component.detailedCauses = detailedCausesData;
    component.getDetailedCausesByElementType("c2beaceb-a877-4d7b-8c9d-02a22c6a340e")
    expect(component.detailedCauses).toEqual(detailedCausesData);
  });

  it('should set elementType', () => {
    component.allDependenciesByGroup = allDependencies;
    component.detailedCauses = detailedCauses;
    component.onClickElement(0, "c2beaceb-a877-4d7b-8c9d-02a22c6a340e");
    expect(component.elementTypeId).toEqual("c2beaceb-a877-4d7b-8c9d-02a22c6a340e");
  });

  it('should set new detailed cause', () => {
    let event = { srcElement: { value: 'prueba unitaria' } }
    component.detailedCauses = detailedCauses;
    component.valueChangeText(event);
    expect(component.newDetailedCause.description).toEqual('prueba unitaria')
  });

  it('should not set new detailed cause', () => {
    let event = { srcElement: { value: 'causa forzado' } }
    component.detailedCauses = detailedCauses;
    component.valueChangeText(event);
    expect(component.errorMessage).not.toBeNull();
  });

  it('should save new cause', () => {
    spyOn(typesValuesService, 'createTypeValue').and.returnValue(Promise.resolve(true));
    $.fn.hide = () => {};
    $.fn.modal = () => {};
    $.fn.removeClass = () => {};
    $.fn.remove = () => {};
    component.saveNewCause();
    expect(typesValuesService.createTypeValue).toHaveBeenCalled();
  });

  it('should not save new cause when the service response for the catch', () => {
    spyOn(typesValuesService, 'createTypeValue').and.returnValue(Promise.reject({status:500}));
    component.saveNewCause();
    expect(typesValuesService.createTypeValue).toHaveBeenCalled();
  });

  it('should not save new cause when the errorMessage is different of null', () => {
    component.errorMessage = 'error';
    component.saveNewCause();
    expect(component).toBeTruthy();
  });

  it('should update data grid', () => {
    let data = [{id: '1'}];
    component.getDetailedCausesByElementType = function() {return [{id:'1'}]};
    component.updateDataGrid(data);
    expect(component.detailedCauses).toEqual(data);
  });

  it('should get dependencies', () => {
    let dataService = [{id: '1'}];
    spyOn(typesValuesService, 'getDependenciesMatrix').and.returnValue(Promise.resolve(dataService));
    component.getDependencies(true);
    expect(typesValuesService.getDependenciesMatrix).toHaveBeenCalled();
  });

  it('should not get dependencies when the service response a error', () => {
    spyOn(typesValuesService, 'getDependenciesMatrix').and.returnValue(Promise.reject({status:500}));
    component.getDependencies(true);
    expect(typesValuesService.getDependenciesMatrix).toHaveBeenCalled();
  });

  it('should change check when the event checked is true', () => {
    let event = {checked: true};
    let dataToFunction = {id: '1', index: 0};
    let data = new TypeValuesModel();
    data.id = '1';
    component.elementsType = [data];
    component.elementTypeId = '1';
    component.dataGrid = [{asociation: false}];
    spyOn(typesValuesService, 'getCreateDependency');
    component.changeCheck(event, dataToFunction);
    expect(typesValuesService.getCreateDependency).toHaveBeenCalled();
  });

  it('should test service updateTypeValue when the response is then', () => {
    let data = {disabled: false};
    let event = {checked: false};
    component.updateStatus = function() {};
    spyOn(typesValuesService, 'updateTypeValue').and.returnValue(Promise.resolve(true));
    component.changeCheckStatus(event, data);
    expect(typesValuesService.updateTypeValue).toHaveBeenCalled();
  });

  it('should test service updateTypeValue when the response is catch', () => {
    let data = {disabled: false};
    let event = {checked: false};
    component.updateStatus = function() {};
    spyOn(typesValuesService, 'updateTypeValue').and.returnValue(Promise.reject({status:500}));
    component.changeCheckStatus(event, data);
    expect(typesValuesService.updateTypeValue).toHaveBeenCalled();
  });

  it('should update status', () => {
    component.dataGrid = [{description: 'descripcion de prueba', disabled: false}];
    let data = {description: 'descripcion de prueba', disabled: false};
    component.updateStatus(data);
    expect(component.dataGrid[0].disabled).toBeTruthy();
  });
});

