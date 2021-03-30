import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { DetailedCauseSystemMatrixComponent } from './detailed-cause-system-matrix.component';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { HttpModule } from '@angular/http';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { MasterListServiceEvent } from 'src/app/events/masterList.service.Event';
import { TypeValuesServiceMock } from '@mocks/servicesMock/typeValuesServiceMock';
import { dependenciesSystem, systemsAfterChanged, systems, detailedCauses } from '@mocks/masterListMocks';
import { DatePipe } from '@angular/common';
import { GridComponent } from '@syncfusion/ej2-angular-grids';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { RouterTestingModule } from '@angular/router/testing';

require('jquery-ui-dist/jquery-ui');
const $ = require('jquery');

describe('DetailedCauseSystemMatrixComponent', () => {
  let component: DetailedCauseSystemMatrixComponent;
  let fixture: ComponentFixture<DetailedCauseSystemMatrixComponent>;
  let typesValuesService: TypeValuesService;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DetailedCauseSystemMatrixComponent ],
      providers: [
        DatePipe,
        { provide: TypeValuesService, useClass: TypeValuesServiceMock },
        { provide: MasterListServiceEvent, useClass: MasterListServiceEvent }, 
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
        TypeValuesService
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ],
      imports: [
        HttpModule,
        HttpClientTestingModule,
        RouterTestingModule,
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DetailedCauseSystemMatrixComponent);
    typesValuesService = TestBed.get(TypeValuesService);
    component = fixture.componentInstance;
    component.detailedCauses = detailedCauses;
    component.grid.refresh = function(){}; 
    fixture.detectChanges();
  });

  it('should set the systems', () =>{
    component.allDependenciesByGroup = dependenciesSystem;
    component.systems = systems;
    component.getSystemsByDetailedCause("c24455a0-c863-4cd8-a495-b53d3708f909")
    expect(component.systems).toEqual(systemsAfterChanged);
  })

  it('should set elementType', () => {
    component.allDependenciesByGroup = dependenciesSystem;
    component.systems = systems;
    component.onClickElement(0, "c24455a0-c863-4cd8-a495-b53d3708f909");
    expect(component.detailedCause).toEqual("c24455a0-c863-4cd8-a495-b53d3708f909");
  })

  it('Should test updateDataFromMasterComponent', () => {
    const data = [{disabled:false, id:'1'},{disabled:true, id:'2'}];
    const childComponent = jasmine.createSpyObj('GridComponent', ['refresh', 'renderModule']);
    component.grid = childComponent;
    component.udpateDataFromMasterComponent(data);
    expect(component.detailedCausesActived[0].id).toEqual('2')
  })

  it('Should test saveNewCause', () => {
    component.errorMessage = '';
    const childComponent = jasmine.createSpyObj('GridComponent', ['refresh', 'renderModule']);
    component.grid = childComponent;
    spyOn(component,'clearInput')
    spyOn($.fn, 'removeClass');
    $.fn.removeClass = () => {}
    spyOn($.fn, 'remove');
    $.fn.remove = () => {}
    $.fn.modal = () => {}
    const promise = Promise.resolve([{id:'1'}])
    spyOn(typesValuesService,'createTypeValue').and.returnValue(promise)
    component.saveNewCause();
    expect(typesValuesService.createTypeValue).toHaveBeenCalled()
  })
  
  it('Should test saveNewCause catch', () => {
    component.errorMessage = '';
    const promise = Promise.reject(true)
    component.saveNewCause();
    spyOn(typesValuesService,'createTypeValue').and.returnValue(promise => {
      expect(component.userMessages).toHaveBeenCalled()
    })
  })

  it('Should test saveNewCause return null', () => {
    component.errorMessage = 'test';
    const promise = Promise.reject(true)
    spyOn(component, 'clearInput');
    component.saveNewCause();
    expect(component.clearInput).not.toHaveBeenCalled()
  })

  it('Should test getDependencies', () => {
    const promise = Promise.resolve([{id:'1'}]);
    spyOn(component['masterListServiceEvent'], 'loadDependencies');
    spyOn(typesValuesService, 'getDependenciesMatrix').and.returnValue(promise)
    component.getDependencies(true)
    expect(typesValuesService.getDependenciesMatrix).toHaveBeenCalled()
  })

  it('Should test changeCheck',() => {
    const event = {checked: true};
    const data = {id:'0', index:'0'}
    component.detailedCause = ''
    component.getDependencies = () => {}
    component.dataGrid = [{disabled:false},{disabled:true}]
    const promise = Promise.resolve({id:'1'})
    spyOn(typesValuesService, 'getCreateDependency').and.returnValue(promise);
    component.changeCheck(event, data);
    expect(typesValuesService.getCreateDependency).toHaveBeenCalled();
  })

  it('Should test changeCheck catch',() => {
    const event = {checked: true};
    const data = {id:'0', index:'0'}
    component.detailedCause = ''
    component.getDependencies = () => {}
    component.dataGrid = [{disabled:false},{disabled:true}]
    const promise = Promise.reject(true)
    component.changeCheck(event, data);
    spyOn(typesValuesService, 'getCreateDependency').and.returnValue(promise => {
      expect(component.userMessages).toHaveBeenCalled();
    });
  })
    
  it('Should test changeCheck check false',() => {
    const event = {checked: false};
    const data = {id:'0', index:'0'}
    component.detailedCause = ''
    spyOn(component, 'getDependencies');
    component.dataGrid = [{disabled:false},{disabled:true}]
    component.changeCheck(event, data);
    expect(component.getDependencies).toHaveBeenCalled();
  })

});
