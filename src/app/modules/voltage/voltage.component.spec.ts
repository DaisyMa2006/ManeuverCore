import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { VoltageComponent } from './voltage.component';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { VoltageService } from 'src/app/api/services/sio/voltage.service';
import { VoltageServiceMock } from '@mocks/servicesMock/voltageServiceMock';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpModule } from '@angular/http';
import { MatrixControllerService } from 'src/app/db/controller/matrix.controller.service';
import { MatrixControllerServiceMock } from '@mocks/servicesMock/matrixControllerServiceMock';
import { DbService } from 'src/app/db/indexeddb.service';
import { DbServiceMock } from '@mocks/servicesMock/DbServiceMock';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { TypeValuesServiceMock } from '@mocks/servicesMock/typeValuesServiceMock';
import { environment } from 'src/environments/environment';
import { actionsMock } from '@mocks/actionsMock';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('VoltajeComponent', () => {
  let component: VoltageComponent;
  let fixture: ComponentFixture<VoltageComponent>;
  let voltageService: VoltageService;
  let typeValuesService: TypeValuesService;
  let matrixControllerService: MatrixControllerService;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        VoltageComponent 
      ],
      imports: [
        RouterTestingModule,
        HttpModule,
        HttpClientTestingModule
      ],
      providers: [
        AuthenticationService,
        {provide: TypeValuesService,useClass:TypeValuesServiceMock},
        {provide: VoltageService, useClass: VoltageServiceMock},
        {provide: MatrixControllerService,useClass:MatrixControllerServiceMock},
        {provide: DbService, useClass:DbServiceMock},
        {provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(VoltageComponent);
    component = fixture.componentInstance;
    component.actions = [];
    voltageService = TestBed.get(VoltageService);
    typeValuesService = TestBed.get(TypeValuesService);
    matrixControllerService = TestBed.get(MatrixControllerService);
    const service: AuthenticationService = TestBed.get(AuthenticationService);
    service.user = () => {      
      return { id: 1, name: "Pepito", roles: []};
    };
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should get elements', () => {
    spyOn(voltageService, 'elements').and.returnValue(Promise.resolve([{elementId: '1'}]));
    component.getElements();
    expect(voltageService.elements).toHaveBeenCalled();
  });

  it('should not get elements when the service return for the catch', () => {
    spyOn(voltageService, 'elements').and.returnValue(Promise.reject({status: 500}));
    component.getElements();
    expect(voltageService.elements).toHaveBeenCalled();
  });

  it('should get matrices for cause panel', () => {
    spyOn(typeValuesService, 'getDependenciesMatrix').and.returnValue(Promise.resolve([{typeTargetId: environment.actionOriginPanelIdVoltageControl}]));
    component.getMatrixCausePanel();
    expect(typeValuesService.getDependenciesMatrix).toHaveBeenCalled();
  });

  it('should not get matrices for cause panel when the service return for the catch', () => {
    spyOn(typeValuesService, 'getDependenciesMatrix').and.returnValue(Promise.reject({status: 500}));
    component.getMatrixCausePanel();
    expect(typeValuesService.getDependenciesMatrix).toHaveBeenCalled();
  });

  it('should not get matrices for cause action when the service return for the catch', () => {
    spyOn(typeValuesService, 'getDependenciesMatrix').and.returnValue(Promise.reject({status: 500}));
    component.getMatrixActionCause();
    expect(typeValuesService.getDependenciesMatrix).toHaveBeenCalled();
  });

  it('should get actions when get transitions not return error', () => {
    let actions = actionsMock.slice();
    spyOn(voltageService, 'actions').and.returnValue(Promise.resolve(actions));
    spyOn(component, 'getTransitionsByCollectionIndex').and.returnValue(Promise.resolve([{id: '1'}]));
    component.getActions();
    expect(voltageService.actions).toHaveBeenCalled();
  });

  it('should get actions when get transitions return error', () => {
    let actions = actionsMock.slice();
    spyOn(voltageService, 'actions').and.returnValue(Promise.resolve(actions));
    spyOn(component, 'getTransitionsByCollectionIndex').and.returnValue(Promise.reject({status: 500}));
    component.getActions();
    expect(voltageService.actions).toHaveBeenCalled();
  });

  it('should test getTransitionsByCollectionIndex method when the service return for the catch', () => {
    spyOn(matrixControllerService, 'getTransitionsByTypeTransitions').and.returnValue(Promise.resolve([{id:'1'}]));
    component.getTransitionsByCollectionIndex('ce');
    expect(matrixControllerService.getTransitionsByTypeTransitions).toHaveBeenCalled();
  });

  it('should test getTransitionsByCollectionIndex method when the service return for the catch', () => {
    spyOn(matrixControllerService, 'getTransitionsByTypeTransitions').and.returnValue(Promise.reject({status:500}));
    component.getTransitionsByCollectionIndex('co');
    expect(matrixControllerService.getTransitionsByTypeTransitions).toHaveBeenCalled();
  });
});
