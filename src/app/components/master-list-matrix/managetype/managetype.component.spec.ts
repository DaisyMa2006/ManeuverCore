import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ManagetypeComponent } from './managetype.component';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpModule } from '@angular/http';
import { TypeValuesServiceMock } from '@mocks/servicesMock/typeValuesServiceMock';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { actionsMock } from '@mocks/actionsMock';
import { ElementActionTypeService } from 'src/app/api/services/sio/element-action-type';
import { elementsIndexDbMock, elementsMock } from '@mocks/elementsMock';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('ManagetypeComponent', () => {
  let component: ManagetypeComponent;
  let elementActionTypeService: ElementActionTypeService;
  let fixture: ComponentFixture<ManagetypeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        ManagetypeComponent,
        AssetUrlPipe 
      ],
      imports: [
        RouterTestingModule,
        HttpModule,
        HttpClientTestingModule
      ],
      providers: [
        {provide: TypeValuesService,useClass:TypeValuesServiceMock}, 
        ElementActionTypeService,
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
    fixture = TestBed.createComponent(ManagetypeComponent);
    elementActionTypeService = TestBed.get(ElementActionTypeService);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('Should test functionGrid', () => {
    component.allAction = actionsMock.slice();
    component.allDependencies = [{typeOriginId:'400e9e51-951d-b290-70fe-b14f816b7c04', 
    typeTargetId:'400e9e51-951d-b290-70fe-b14f816b7c04', 
    typeTarget:{value:'test'},
    typeOrigin:{typeId:'9303ce99-f32b-47e7-99b8-d233e17e21fb', value: 'test'},
    }]
    component.functionGrid();
    expect(component.allAction).not.toBeNull()
  })

  it('Should test functionFiltroTypeElement', () => {
    const element = [{actionType:{id:'1'}, voltageControl: true, nuevapropiedad: true}];
    component.listActionsPair = [{typeOriginId:'1', typeTargetId:'2'}];
    component.functionFiltroTypeElement(element);
    expect(component.listActionsPair).not.toBeNull();
  })

  it('Should test functionFiltroTypeElement nuevapropiedad false', () => {
    const element = [{actionType:{id:'1'}, voltageControl: true, nuevapropiedad: false}];
    component.listActionsPair = [{typeOriginId:'2', typeTargetId:'1'}];
    component.functionFiltroTypeElement(element);
    expect(component.listActionsPair).not.toBeNull();
  })

  it('Should test onClickElement', () => {
    component.allElementsAction = [{value:{elementType:'1234'}}]
    component.functionGrid = () => {}
    spyOn(component,'functionFiltroTypeElement')
    component.onClickElement(1,'1234')
    expect(component.functionFiltroTypeElement).toHaveBeenCalled();
  })

  it('Should test onchangeCheckAction', () => {
    component.actualstatus = 'actualStatus';
    const promise = Promise.resolve(elementsIndexDbMock.slice())
    component.elementActionType = elementsMock.slice();
    component.elementActionType[0]['actionTypeId '] = 'test'
    spyOn(elementActionTypeService, 'getElementActionType').and.returnValue(promise)
    component.onchangeCheckAction('test', 'prueba');
    expect(elementActionTypeService.getElementActionType).toHaveBeenCalled();
  })

  it('Should test onchangeCheckAction typeTargetId', () => {
    component.actualstatus = 'actualStatus';
    const promise = Promise.resolve(elementsIndexDbMock.slice())
    component.elementActionType = elementsMock.slice();
    component.elementActionType[0]['actionTypeId '] = 'test'
    spyOn(elementActionTypeService, 'getElementActionType').and.returnValue(promise)
    component.onchangeCheckAction('test', null);
    expect(elementActionTypeService.getElementActionType).toHaveBeenCalled();
  })

  it('Should test onchangeCheckAction catch', () => {
    component.actualstatus = 'actualStatus';
    const promise = Promise.reject()
    component.elementActionType = elementsMock.slice();
    component.elementActionType[0]['actionTypeId '] = 'test';
    spyOn(component,'userMessages');
    component.onchangeCheckAction('test', null);
    spyOn(elementActionTypeService, 'getElementActionType').and.returnValue(promise => {
      expect(component.userMessages).toHaveBeenCalled();
    })
  })

  it('Should test functionDeleteAssociation', () => {
    const actionTypeElements = elementsMock.slice();
    component.updateElementActionType = () => {}
    const promise = Promise.resolve({});
    spyOn(elementActionTypeService,'getDeleteElementActionType').and.returnValue(promise)
    component.functionDeleteAssociation(actionTypeElements);
    expect(elementActionTypeService.getDeleteElementActionType).toHaveBeenCalled();
  })

  it('Should test functionDeleteAssociation catch', () => {
    const actionTypeElements = elementsMock.slice();
    component.updateElementActionType = () => {}
    spyOn(component,'userMessages');
    const promise = Promise.reject(false);
    component.functionDeleteAssociation(actionTypeElements);
    spyOn(elementActionTypeService,'getDeleteElementActionType').and.returnValue(promise => {
      expect(component.userMessages).toHaveBeenCalled();
    })
  })

  it('Should test updateElementActionType', () => {
    const actionTypeElements = [{id:'1'},{id:'2'}];
    const promise = Promise.resolve(elementsMock.slice())
    const childComponent = jasmine.createSpyObj('GridComponent', ['refresh', 'renderModule']);
    component.grid = childComponent;
    component.functionFiltroTypeElement = () => {}
    spyOn(elementActionTypeService,'getElementActionType').and.returnValue(promise)
    component.updateElementActionType(actionTypeElements,1);
    expect(elementActionTypeService.getElementActionType).toHaveBeenCalled();
  })

  it('Should test updateElementActionType catch', () => {
    const actionTypeElements = [{id:'1'},{id:'2'}];
    const promise = Promise.reject(false)
    const childComponent = jasmine.createSpyObj('GridComponent', ['refresh']);
    component.grid = childComponent;
    component.functionFiltroTypeElement = () => {}
    spyOn(component, 'userMessages')
    component.updateElementActionType(actionTypeElements,1);
    spyOn(elementActionTypeService,'getElementActionType').and.returnValue(promise => {
      expect(component.userMessages).toHaveBeenCalled();
    })
  })

  it('Should test onchangeCheckVoltage',() => {
    component.allElementsAction = elementsIndexDbMock.slice();
    component.allElementsAction[0]['elementType'] = 'status'; 
    component.allElementsAction[1]['elementType'] = 'status'; 
    component.allElementsAction[0]['actionTypeId'] = 'test'; 
    component.allElementsAction[1]['actionTypeId'] = 'status'; 
    component.allElementsAction[1]['voltageControl'] = true; 
    component.actualstatus = 'status';
    const promise = Promise.resolve(elementsMock.slice())
    spyOn(elementActionTypeService,'getUpdateElementActionType').and.returnValue(promise)
    spyOn(elementActionTypeService,'getElementActionType').and.returnValue(promise)
    component.onchangeCheckVoltage('status', 'test');
    expect(elementActionTypeService.getUpdateElementActionType).toHaveBeenCalled();
  })

  it('Should test onchangeCheckVoltage catch',() => {
    component.allElementsAction = elementsIndexDbMock.slice();
    component.allElementsAction[0]['elementType'] = 'status'; 
    component.allElementsAction[1]['elementType'] = 'status'; 
    component.allElementsAction[0]['actionTypeId'] = 'test'; 
    component.allElementsAction[1]['actionTypeId'] = 'status'; 
    component.allElementsAction[1]['voltageControl'] = true; 
    component.actualstatus = 'status';
    const promise = Promise.reject(false)
    spyOn(elementActionTypeService,'getElementActionType').and.returnValue(promise)
    spyOn(component,'userMessages');
    component.onchangeCheckVoltage('status', 'test');
    spyOn(elementActionTypeService,'getUpdateElementActionType').and.returnValue(promise => {
      expect(component.userMessages).toHaveBeenCalled();
    })
  })
});
