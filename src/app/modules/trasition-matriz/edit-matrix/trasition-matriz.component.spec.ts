import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TrasitionMatrizComponent } from './trasition-matriz.component';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpModule } from '@angular/http';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { TypeValuesServiceMock } from '@mocks/servicesMock/typeValuesServiceMock';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { getDependenciesMatrix } from '@mocks/transition-matrix';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('TrasitionMatrizComponent', () => {
  let component: TrasitionMatrizComponent;
  let fixture: ComponentFixture<TrasitionMatrizComponent>;
  let typeValuesService: TypeValuesService;
  let sioAlertService: SioAlertService;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TrasitionMatrizComponent 
      ],
      imports: [
        RouterTestingModule,
        HttpModule,
        HttpClientTestingModule
      ],
      providers: [
        {provide: TypeValuesService,useClass:TypeValuesServiceMock},
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
        SioAlertService
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TrasitionMatrizComponent);
    component = fixture.componentInstance;
    typeValuesService = TestBed.get(TypeValuesService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should get all actions', () => {
    spyOn(typeValuesService, 'getbytype').and.returnValue([{action: 'Abrir'}]);
    component.functionAllAction();
    expect(typeValuesService.getbytype).toHaveBeenCalled();
  });

  it('should sort data', () => {
    let actions = [{value: 'Cerrar'}, {value: 'Abrir'}, {value: 'Bajar'}, {value: 'Abrir'}];
    let actionsSort = component.functionOrderAction(actions);
    expect(actionsSort[0].value).toEqual('Abrir');
    expect(actionsSort[actionsSort.length - 1].value).toEqual('Cerrar');
  });

  it('should filter by typeId', () => {
    component.allAction = [{id: 'asdf1452'}, {id: 'dfrsdfd452'}];
    component.dependenciesMatrix = [{typeOrigin: {id: 'asdf1452'}, typeTarget: {id: 'dfrsdfd452'}}, {typeOrigin: {id: 'dghsdf1452'}, typeTarget: {id: 'dfaesdfd452'}}];
    component.functionFiltroTypeId();
    expect(component.allAction[0].nuevapropiedad).toBeTruthy();
    expect(component.dependenciesMatrix[component.dependenciesMatrix.length - 1].nuevapropiedad).toBeFalsy();
  });

  it('should create matrix', () => {
    spyOn(typeValuesService, 'getDependenciesMatrix').and.returnValue(Promise.resolve(getDependenciesMatrix));
    let actionsActive = [{id: 'f1871341-78e5-40e0-b3ae-ac80c2c32916', value: 'Abrir'}, {id: '8ca5131a-b1c1-4365-b0cf-0b511930e0d8', value: 'Aterrizar Equipo'}, {id: 'df866346-4a16-4aa9-86f9-2f83c8599ca7', value: 'Cerrar'}];
    component.functioncreateMatrix(actionsActive);
    expect(component.transitionMatriz.length).toBeGreaterThanOrEqual(0);
  });

  it('should create dependency', () => {
    spyOn(typeValuesService, 'getCreateDependency').and.returnValue(Promise.resolve(true));
    component.functionCreateDependency({});
    expect(typeValuesService.getCreateDependency).toHaveBeenCalled();
  });

  it('should delete dependency', () => {
    spyOn(typeValuesService, 'getDeleteDependency').and.returnValue(Promise.resolve(true));
    let findDependency = [{id: '125s4e'}];
    let callFunction = 'deleteManyActions';
    component.functionDeleteDependency(findDependency, callFunction);
    expect(typeValuesService.getDeleteDependency).toHaveBeenCalled();
  });

  it('should list dependencies to delete', () => {
    component.actionAdd = 'Abrir';
    component.allAction = component.allActionFilter = [{value: 'Abrir'}];
    component.dependenciesMatrix = getDependenciesMatrix.slice();
    spyOn(component, 'functionDeleteDependency');
    component.functionListDependenciesDelete();
    expect(component.functionDeleteDependency).toHaveBeenCalled();
  });

  it('should filter by action', () => {
    let res = component.functionFilterAction('Abrir', 'Abrir');
    expect(res).toBeTruthy();
  });

  it('should test when change check Action', () => {
    component.actualstatus = 'Mantriz 1';
    component.allAction = component.allActionFilter =  [{id: 'asdf1452', nuevapropiedad: true, value: 'Abrir'}];
    component.columnsTable = [{value: 'Aterrizar Equipo'}, {value: 'Cerrar'}]
    spyOn(component, 'functioncreateMatrix');
    component.onchangeCheckAction('Abrir', {});
    expect(component.functioncreateMatrix).toHaveBeenCalled();
  }); 

  it('should test when change check Action 1', () => {
    component.actualstatus = 'Mantriz 1';
    component.allAction = component.allActionFilter =  [{id: 'asdf1452', nuevapropiedad: true, value: 'Accion'}];
    component.columnsTable = [{value: 'Accion'}, {value: 'Cerrar'}];
    component.dependenciesMatrix = getDependenciesMatrix.slice();
    spyOn(component, 'functioncreateMatrix');
    component.onchangeCheckAction('Accion', {});
    expect(component.functioncreateMatrix).toHaveBeenCalled();
  });

  it('should test when change check Action 2', () => {
    component.actualstatus = 'Mantriz 1';
    component.allAction = component.allActionFilter =  [{id: 'asdf1452', nuevapropiedad: true, value: 'Abrir'}];
    component.columnsTable = [{value: 'Abrir'}, {value: 'Cerrar'}];
    component.dependenciesMatrix = getDependenciesMatrix.slice();
    const chilComponent = jasmine.createSpyObj('modalConfirmDeleteAction', ['show']);
    component.modalConfirmDeleteAction = chilComponent;
    component.modalConfirmDeleteAction.show = () => {};
    let addAction = 'Abrir';
    component.onchangeCheckAction(addAction, {});
    expect(component.actionAdd).toEqual(addAction);
  });

  it('should get dependencies by matrix', () => {
    spyOn(typeValuesService, 'getDependenciesMatrix').and.returnValue(Promise.resolve(getDependenciesMatrix));
    component.columnsTable = [{id: '8ca5131a-b1c1-4365-b0cf-0b511930e0d8'}];
    component.actualstatus = '12sdwqdfqw00';
    component.onchageCheckMatrix(0,1);
    expect(typeValuesService.getDependenciesMatrix).toHaveBeenCalled();
  });

  it('should change filterAction', () => {
    let event = {target: {value: 'Abrir'}};
    component.allActionFilter =  [{id: 'asdf1452', nuevapropiedad: true, value: 'Abrir'}];
    component.onchagefilterAction(event);
    expect(component.allAction.length).toBeGreaterThanOrEqual(0);
  });

  it('should export to excel matrix', () => {
    component.columnsTable = [{value: 'Abrir'}];
    component.exportToExcel();
    expect(component).toBeTruthy();
  });

  it('should set message error', () => {
    let message = 'Error en servicio';
    let type = 'error';
    sioAlertService = TestBed.get(SioAlertService);
    spyOn(sioAlertService, 'notifications');
    component.userMessages(type, message);
    expect(sioAlertService.notifications).toHaveBeenCalled();
  });
  
  it('should test when the user will confirm in modal', () => {
    const chilComponent = jasmine.createSpyObj('modalConfirmDeleteAction', ['hide']);
    component.modalConfirmDeleteAction = chilComponent;
    component.modalConfirmDeleteAction.hide = () => {};
    spyOn(component, 'functionListDependenciesDelete');
    component.confirmDlgBtnClick();
    expect(component.functionListDependenciesDelete).toHaveBeenCalled();
  });

  it('should cancel dialog', () => {
    component.actionAdd = 'Abrir';
    component.allAction = [{id: 'asdf1452', nuevapropiedad: true, value: 'Abrir'}];
    const chilComponent = jasmine.createSpyObj('modalConfirmDeleteAction', ['hide']);
    component.modalConfirmDeleteAction = chilComponent;
    component.modalConfirmDeleteAction.hide = () => {};
    spyOn(component, 'functioncreateMatrix');
    component.cancelDlgBtnClick();
    expect(component.functioncreateMatrix).toHaveBeenCalled();
  });
});
