import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { TypicalFlowsComponent } from './typical-flows.component';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA, ComponentFactoryResolver } from '@angular/core';
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { TypicalFlowService } from 'src/app/api/services/sio/typical-flow.service';
import { TypicalFlowServiceMock } from '@mocks/servicesMock/typicalFlowServiceMock';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpModule } from '@angular/http';
import { DbService } from 'src/app/db/indexeddb.service';
import { DbServiceMock } from '@mocks/servicesMock/DbServiceMock';
import { TypeValuesServiceMock } from '@mocks/servicesMock/typeValuesServiceMock';
import { throwError, of } from 'rxjs';
import { dataTypicalFlowMock, elementsTypicalFlowMock, getByTypeMock, saveTypicalFlowMock, typicalFlowTypesMock } from '@mocks/elementsTypicalFlowMock';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterModule } from '@angular/router';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { AuthenticationMock } from '@utils/mocks/authenticationMock';

describe('TypicalFlowsComponent', () => {
  let component: TypicalFlowsComponent;
  let fixture: ComponentFixture<TypicalFlowsComponent>;
  let typicalFlowService: TypicalFlowService;
  let typeValuesService: TypeValuesService;
  let sioAlertService: SioAlertService;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [
        TypicalFlowsComponent,
        AssetUrlPipe,
      ],
      imports: [
        RouterTestingModule,
        HttpModule,
        HttpClientTestingModule,
        RouterModule.forRoot([], { relativeLinkResolution: 'legacy' }),
      ],
      providers: [
        { provide: TypeValuesService, useClass: TypeValuesServiceMock },
        { provide: TypicalFlowService, useClass: TypicalFlowServiceMock },
        { provide: DbService, useClass: DbServiceMock },
        {provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
        { provide: AuthenticationService, useClass: AuthenticationMock },
        SioAlertService,
        // AuthenticationService

      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
      .compileComponents();

    //Nuevo
    TestBed.configureTestingModule({
      declarations: [TypicalFlowsComponent]
    }).createComponent(TypicalFlowsComponent);
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TypicalFlowsComponent);
    component = fixture.componentInstance;
    typicalFlowService = TestBed.get(TypicalFlowService);
    sioAlertService = TestBed.get(SioAlertService);
    spyOn(typicalFlowService, 'getTypicalFlowByElementId').and.returnValue(Promise.resolve(dataTypicalFlowMock));
    typeValuesService = TestBed.get(TypeValuesService);
    spyOn(typeValuesService, 'getbytype').and.returnValue(Promise.resolve(getByTypeMock));
    const viewGridElements = jasmine.createSpyObj('GridComponent', ['getSelectedRecords']);
    component.gridElements = viewGridElements;
    const viewGridTypicalFlowTypes = jasmine.createSpyObj('GridComponent', ['refresh']);
    component.gridTypicalFlowTypes = viewGridTypicalFlowTypes;
    component.ngOnInit();
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('set message notification', () => {
    spyOn(sioAlertService, 'notifications');
    component.userMessages('error', 'Result unit test');
    expect(sioAlertService.notifications).toHaveBeenCalled();
  });

  it('should test rowSelectedElements method', () => {
    component.gridElements = jasmine.createSpyObj('gridElements', ['getSelectedRecords']);
    component.gridElements.getSelectedRecords = () => { return []}
    component.refreshGridTypicalTypes = () => {}
    component.rowSelectedElements();
    expect(component.selectedEventsElements.length).toEqual(0);
  });

  it('load refreshGridTypicalTypes', () => {
    const childComponent = jasmine.createSpyObj('GridComponent', ['refresh', 'renderModule']);
    component.gridTypicalFlowTypes = childComponent;
    component.gridTypicalFlowTypes.refresh = () => {};
    component.typicalFlowTypes = typicalFlowTypesMock;
    component.selectedEventsElements = elementsTypicalFlowMock;
    component.refreshGridTypicalTypes();
    expect(component.typicalFlowService.getTypicalFlowByElementId).toHaveBeenCalled();
  });

  it('load saveFlowTypical', () => {
    spyOn(typicalFlowService, 'saveTypicalFlow').and.returnValue(Promise.resolve(dataTypicalFlowMock.slice()[0]));
    component.redirectLink = () => {};
    component.saveManeuver(saveTypicalFlowMock);
    expect(component.typicalFlowService.saveTypicalFlow).toHaveBeenCalled();
  });

  it('not load saveFlowTypical', () => {
    spyOn(typicalFlowService, 'saveTypicalFlow').and.returnValue(Promise.reject({status:400}));
    component.redirectLink = () => {};
    component.saveManeuver(saveTypicalFlowMock);
    expect(component.typicalFlowService.saveTypicalFlow).toHaveBeenCalled();
  });

  it('load init filter in if', () => {
    let args = {
      requestType: 'filtering',
      columns: [{ operator: '' }],
      currentFilteringColumn: 'name'
    };
    component.begin(args);
    expect(args.columns[0].operator).toEqual('contains');
  });

  it('load init filter in else', () => {
    let args = {
      requestType: 'filterchoicerequest',
      columns: [{ operator: '' }],
      currentFilteringColumn: 'name',
      filterChoiceCount: 0
    };
    component.begin(args);
    expect(args.filterChoiceCount).toEqual(20000);
  });

  it('shpuld test deleteAllTypicalsFlowByElementId method when service return for the then', () => {
    component.refreshGridTypicalTypes = () => {};
    spyOn(typicalFlowService, 'deleteAllTypicalsFlowByElementId').and.returnValue(Promise.resolve());
    component.deleteAllTypicalsFlowByElementId('');
    expect(typicalFlowService.deleteAllTypicalsFlowByElementId).toHaveBeenCalled();
  });

  it('shpuld test deleteAllTypicalsFlowByElementId method when service return for the catch', () => {
    spyOn(typicalFlowService, 'deleteAllTypicalsFlowByElementId').and.returnValue(Promise.reject({status: 500}));
    component.deleteAllTypicalsFlowByElementId('');
    expect(typicalFlowService.deleteAllTypicalsFlowByElementId).toHaveBeenCalled();
  });

  //describe('When getElementsTypicalFlow() is called', () => {
    it('should handle error', () => {
      //Método Espía spyOn
      spyOn(component.typicalFlowService, 'getElementsTypicalFlow').and.returnValue(Promise.reject(throwError({ error: 'error' }))); //throwError: Con error
      component.getElementsTypicalFlow();
      expect(component.elements).toBeTruthy();//Esperamos que sea verdadero
    });

    it('should elements is not null', () => {
      component.getElementsTypicalFlow();
      expect(component).toBeTruthy();
    });
  //});
});
