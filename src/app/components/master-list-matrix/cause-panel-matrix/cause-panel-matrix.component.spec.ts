import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { causesMock, eventMock, eventErrorMock, panelsMock, dependenciesMock } from '@mocks/causesMock';
import { CausePanelMatrixComponent } from './cause-panel-matrix.component';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { TypeValuesServiceMock } from '@mocks/servicesMock/typeValuesServiceMock';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { MasterListServiceEvent } from 'src/app/events/masterList.service.Event';
import { HttpModule } from '@angular/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { allDependencies } from '@mocks/masterListMocks';
import { GridComponent, FilterEventArgs } from '@syncfusion/ej2-angular-grids';

import { TypeValuesModel } from 'src/app/model/type-values.model';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { RouterTestingModule } from '@angular/router/testing';

require('jquery-ui-dist/jquery-ui');
const $ = require('jquery');

describe('CausePanelMatrixComponent', () => {
  let component: CausePanelMatrixComponent;
  let fixture: ComponentFixture<CausePanelMatrixComponent>;
  let typesValuesService: TypeValuesService;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        CausePanelMatrixComponent
        
      ],
      imports: [
        HttpModule,
        HttpClientTestingModule,
        RouterTestingModule
      ],
      providers:[
        {provide: TypeValuesService,useClass:TypeValuesServiceMock}, 
        {provide: MasterListServiceEvent, useClass:MasterListServiceEvent},
        TypeValuesService,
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
    fixture = TestBed.createComponent(CausePanelMatrixComponent);
    typesValuesService = TestBed.get(TypeValuesService);
    component = fixture.componentInstance;
    component.allDependenciesByGroup = allDependencies;
  });

  it('should not show error message', () => {
    component.causesList = causesMock;
    component.valueChangeText(eventMock)
    expect(component.errorMessage).toBeNull();
  })

  it('should set new cause', () => {
    component.causesList = causesMock;
    component.valueChangeText(eventMock)
    expect(component.cause.value).toEqual("test");
  })

  it('should set checks in matrix', () => {
    component.panels = panelsMock;
    component.allDependenciesByGroup = dependenciesMock;
    let res = component.setPanelsCheck(causesMock)
    expect(res[0].consignaciones).toEqual(true);
    expect(res[0].eventos).toEqual(true);
    expect(res[0].controlvoltaje).toEqual(true);
    expect(res[0].historico).toEqual(false);
    expect(res[0].tipicas).toEqual(false);
  })

  it('should show error message', () => {
    component.allDependenciesByGroup = allDependencies
    component.causesList = causesMock;
    component.valueChangeText(eventErrorMock)
    expect(component.errorMessage).not.toBeNull();
  })

  it('Should test ngOnInit', () =>{
    spyOn(component['loadingScreenService'],'startLoading');
    component.getPanels = () => {};
    component.getDepencies = () => {};
    component.ngOnInit();
    expect(component.permissionGridPageOptions.pageSize).toEqual(15)
  })

  it('Should test getPanels', () => {
    spyOn(component.sioAlert,'userMessages');
    const promise = Promise.resolve([{id:'1'}])
    spyOn(typesValuesService,'getbytype').and.returnValue(promise)
    component.getPanels();
    expect(typesValuesService.getbytype).toHaveBeenCalled();
  })

  it('Should test getPanel catch', () => {
    spyOn(component.sioAlert,'userMessages');
    const promise = Promise.reject(false)
    component.getPanels();
    spyOn(typesValuesService,'getbytype').and.returnValue(promise => {
      expect(component.sioAlert.userMessages).toHaveBeenCalled();
    })
  })

  it('Should test getDependencies', () => {
    spyOn(component,'getCauses');
    spyOn(component['masterListServiceEvent'],'loadDependencies');
    spyOn(component.sioAlert,'userMessages');
    const promise = Promise.resolve([{id:'1'}])
    spyOn(typesValuesService,'getDependenciesMatrix').and.returnValue(promise);
    component.getDepencies(true);
    expect(typesValuesService.getDependenciesMatrix).toHaveBeenCalled()
  })

  it('Should test getDependencies call getCauses', () => {
    spyOn(component,'getCauses');
    spyOn(component['masterListServiceEvent'],'loadDependencies');
    spyOn(component.sioAlert,'userMessages');
    const promise = Promise.resolve([{id:'1'}])
    spyOn(typesValuesService,'getDependenciesMatrix').and.returnValue(promise);
    component.getDepencies(false);
    expect(typesValuesService.getDependenciesMatrix).toHaveBeenCalled()
  })

  it('Should test getDependencies call getCauses catch', () => {
    spyOn(component,'getCauses');
    spyOn(component['masterListServiceEvent'],'loadDependencies');
    spyOn(component.sioAlert,'userMessages');
    const promise = Promise.reject([{id:'1'}])
    component.getDepencies(false);
    spyOn(typesValuesService,'getDependenciesMatrix').and.returnValue(promise => {
      expect(component.sioAlert.userMessages).toHaveBeenCalled()
    });
  })

  it('Should test getPanelId', () => {
    component.panels = [{id:'1',name:'event',value:'event'},{id:'2',name:'maneuvers',value:'maneuvers'}]
    const result = component.getPanelId('event')
    expect(result).toEqual('1');
  })

  it('Should test changeStatus',() => {
    spyOn(component,'updateDataGrid').and.returnValue([{id:'1'}]);
    spyOn(component.updateColumns,'emit');
    const promise = Promise.resolve(true);
    spyOn(typesValuesService,'updateTypeValue').and.returnValue(promise);
    const data = {disabled:true};
    const event = {checked:false};
    component.changeStatus(event,data)
    expect(typesValuesService.updateTypeValue).toHaveBeenCalled();
  })

  it('Should test changeStatus catch',() => {
    spyOn(component,'updateDataGrid').and.returnValue([{id:'1'}]);
    spyOn(component.sioAlert,'userMessages');
    const promise = Promise.reject(true);
    spyOn(typesValuesService,'updateTypeValue').and.returnValue(promise);
    const data = {disabled:true};
    const event = {checked:false};
    component.changeStatus(event,data)
    expect(typesValuesService.updateTypeValue).toHaveBeenCalled();
  })

  it('Should test updateDataGrid', () => {
    const dataSource = [{description:'descripcion', disabled: true}, {description:'test', disabled: false}];
    const data = {description:'test'};
    const result = component.updateDataGrid(data, dataSource);
    expect(result[1].disabled).toBeTruthy();
  })

  it('Should test changeDependency', () => {
    const data = {id:'1', index:0};
    const event = {checked: true};
    component.getPanelId = () => '123-asdf';
    component.causesList = [new TypeValuesModel()];
    spyOn(typesValuesService,'getCreateDependency').and.callThrough();
    component.changeDependency(event,data,'event');
    expect(component.causesList[0]['event']).toBeTruthy();
  })

  it('Should test changeDependency chekced false', () => {
    const data = {id:'1', index:0};
    const event = {checked: false};
    component.getPanelId = () => '123-asdf';
    spyOn(component,'getDepencies');
    component.causesList = [new TypeValuesModel()];
    spyOn(typesValuesService,'getCreateDependency').and.callThrough();
    component.changeDependency(event,data,'event');
    expect(component.getDepencies).toHaveBeenCalled();
  })

  it('Should test saveNewCauses', () => {
    component.errorMessage = null;
    component.getDepencies = () => {}
    $.fn.modal = () => {}
    spyOn($.fn, 'modal');
    $.fn.removeClass = () => {}
    spyOn($.fn, 'removeClass');
    $.fn.removeClass = () => {}
    spyOn($.fn, 'removeClass');
    $.fn.remove = () => {}
    spyOn($.fn, 'remove');
    spyOn(component,'clearInput')
    const childComponent = jasmine.createSpyObj('GridComponent', ['refresh', 'renderModule']);
    component.grid = childComponent;
    const promise = Promise.resolve({id:'123'}) 
    spyOn(typesValuesService,'createTypeValue').and.returnValue(promise)
    component.saveNewCause();
    expect(component.clearInput).toHaveBeenCalled();
  })

  it('Should test saveNewCauses', () => {
    component.errorMessage = null;
    spyOn(component,'clearInput')
    const childComponent = jasmine.createSpyObj('GridComponent', ['refresh', 'renderModule']);
    component.grid = childComponent;
    spyOn(component.sioAlert,'userMessages')
    const promise = Promise.reject(true) 
    component.saveNewCause();
    spyOn(typesValuesService,'createTypeValue').and.returnValue(promise => {
      expect(component.sioAlert.userMessages).toHaveBeenCalled();
    })
  })

  it('Should test saveNewCauses errorMessage', () => {
    component.errorMessage = 'error';
    spyOn(component,'clearInput')
    component.saveNewCause();
    expect(component.clearInput).not.toHaveBeenCalled();
  })

  it('Should test getCauses', () => {
    const data = [{disabled:true},{disabled:false}]
    const promise = Promise.resolve(data)
    spyOn(component, 'setPanelsCheck').and.returnValue(data);
    spyOn(component['loadingScreenService'],'stopLoading')
    spyOn(typesValuesService,'getbytype').and.returnValue(promise)
    component.getCauses();
    expect(typesValuesService.getbytype).toHaveBeenCalled()
  })

  it('Should test getCauses catch', () => {
    const data = [{disabled:true},{disabled:false}]
    const promise = Promise.reject(data)
    spyOn(component, 'setPanelsCheck').and.returnValue(data);
    spyOn(component['loadingScreenService'],'stopLoading')
    spyOn(component.sioAlert, 'userMessages')
    component.getCauses();
    spyOn(typesValuesService,'getbytype').and.returnValue(promise => {
      expect(component.sioAlert.userMessages).toHaveBeenCalled()
    })
  })

  it('Should test clearInput',() => {
    spyOn($.fn, 'val');
    $.fn.val = () => {}
    component.clearInput();
    expect(component.cause).not.toBeNull();
  })

});
