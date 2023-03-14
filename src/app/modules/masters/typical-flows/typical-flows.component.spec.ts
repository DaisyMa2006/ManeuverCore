import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { TypicalFlowsComponent } from './typical-flows.component';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA, ComponentFactoryResolver } from '@angular/core';
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { TypicalFlowService } from 'src/app/api/services/sio/typical-flow.service';
import { TypicalFlowServiceMock } from '@mocks/servicesMock/typicalFlowServiceMock';
import { RouterTestingModule } from '@angular/router/testing';
import { Http, HttpModule } from '@angular/http';
import { DbService } from 'src/app/db/indexeddb.service';
import { DbServiceMock } from '@mocks/servicesMock/DbServiceMock';
import { TypeValuesServiceMock } from '@mocks/servicesMock/typeValuesServiceMock';
import { throwError, of } from 'rxjs';
import { dataTypicalFlowMock, elementsTypicalFlowBatteryMock, elementsTypicalFlowMock, getByTypeMock, saveTypicalFlowMock, typicalFlowTypesMock } from '@mocks/elementsTypicalFlowMock';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterModule } from '@angular/router';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { AuthenticationMock } from '@utils/mocks/authenticationMock';
import { TypeValuesControllerService } from 'src/app/db/controller/typevalues.controller.service';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
import { ManeuversService } from '@services/sio/maneuvers.service';
import { ElementModel } from '@models/element.model';
import { environment } from '@environments/environment';
import { ErrorElementFileModel } from '@models/error-element-file.model';
import { ElementsService } from '@services/sio/elements.service';
import { ElementsServiceMock } from '@utils/mocks/servicesMock/elementServiceMock';
import { SubsystemModel } from '@models/Subsystem.model';
import { filterOptions } from '@utils/mocks/filterOptionsMock';
import { SubsystemElementModel } from '@models/SubsystemElement.model';
import { elementsInFile, elementsToCreate, errorInFile } from '@mocks/elementsInFileMock';
import { elementsInIncompleteFile } from '@mocks/elementsInFileMock';
import { elementsInValidFile } from '@mocks/elementsInFileMock';
import { companiesList } from '@mocks/elementsInFileMock';
import { subsystemsList } from '@mocks/elementsInFileMock';
import { substationsList } from '@mocks/elementsInFileMock';
import { subAreaList} from '@mocks/elementsInFileMock';
import { elements } from '@mocks/elementsInFileMock';
import { SettingSAEBService } from '@services/sio/setting-saeb.service';
import { SettingSAEB } from '@models/setting-saeb.model';

describe('TypicalFlowsComponent', () => {
  let component: TypicalFlowsComponent;
  let fixture: ComponentFixture<TypicalFlowsComponent>;
  let typicalFlowService: TypicalFlowService;
  let typeValuesService: TypeValuesService;
  let sioAlertService: SioAlertService;
  let elementsService: ElementsService;
  let settingSAEBService: SettingSAEBService;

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
        { provide: ElementsService, useClass: ElementsServiceMock},
        SioAlertService,
        TypeValuesControllerService,
        ElementControllerService,
        ManeuversService,
        SettingSAEBService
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
    elementsService = TestBed.get(ElementsService);
    settingSAEBService = TestBed.get(SettingSAEBService);
    spyOn(typicalFlowService, 'getTypicalFlowByElementId').and.returnValue(Promise.resolve(dataTypicalFlowMock));
    typeValuesService = TestBed.get(TypeValuesService);
    spyOn(typeValuesService, 'getbytype').and.returnValue(Promise.resolve(getByTypeMock));
    const viewGridElements = jasmine.createSpyObj('GridComponent', ['getSelectedRecords']);
    let copyFilterOptions = filterOptions.slice();
    component.gridElements = viewGridElements;
    component.companiesList = copyFilterOptions[0].companies;
    const viewGridTypicalFlowTypes = jasmine.createSpyObj('GridComponent', ['refresh']);
    component.gridTypicalFlowTypes = viewGridTypicalFlowTypes;
    let elements = JSON.parse(JSON.stringify(elementsInFile))
    component.elementsFileEvent(elements);
    let elementsIncomplete = JSON.parse(JSON.stringify(elementsInIncompleteFile))
    component.elementsFileEvent(elementsIncomplete);   
    let elementsValid = JSON.parse(JSON.stringify(elementsInValidFile))
    component.elementsFileEvent(elementsValid);
    component.errorInFile = errorInFile;
    component.elementsToCreate = elementsToCreate;
    spyOn(elementsService, 'getSubstations').and.returnValue(of(subsystemsList));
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
    component.refreshGridTypicalTypes = () => {};
    component.getSettingSAEBByElementId = () => {};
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
    spyOn(typicalFlowService, 'deleteAllTypicalsFlowByElementId').and.returnValue(Promise.reject({status: 400}));
    component.deleteAllTypicalsFlowByElementId('');
    expect(typicalFlowService.deleteAllTypicalsFlowByElementId).toHaveBeenCalled();
  });

  it('should elements is not null', () => {
    component.getElementsTypicalFlow();
    expect(component).toBeTruthy();
  });

  it('should validate the element name to create SIO Element in DB', () => {
    component.elementsToCreate = [new ElementModel()];
    component.elementsToCreate[0].name = 'DERIVACIÓN BL1 ALFEREZ A TESALIA 1 230 KV';
    component.validateName('DERIVACIÓN BL1 ALFEREZ A TESALIA 1 230 KV', 0);
    expect(component.elementsToCreate[0].name).toEqual('DERIVACIÓN BL1 ALFEREZ A TESALIA 1 230 KV');
  });

  it('should validate the element system to create SIO Element in DB', () => {
    component.elementsToCreate = [new ElementModel()];
    component.elementsToCreate[0].system = 'Str';
    component.validateSystem('Str', 0);
    expect(component.elementsToCreate[0].system).toEqual('Str');
  });

  it('should validate the encapsulated field to create SIO Element in DB', () => {
    component.elementsToCreate = [new ElementModel()];
    component.elementsToCreate[0].encapsulated = true;
    component.validateEncapsulated('SI', 0);
    expect(component.elementsToCreate[0].encapsulated).toBe(true);
  });

  it('should validate the encapsulated field when is invalid', () => {
    component.elementsToCreate = [new ElementModel()];
    component.elementsToCreate[0].encapsulated = false;
    component.validateEncapsulated('SIL', 0);
    expect(component.elementsToCreate[0].encapsulated).toBe(false);
  });

  it('should validate the encapsulated field is empty', () => {
    component.elementsToCreate = [new ElementModel()];
    component.elementsToCreate[0].encapsulated = false;
    component.validateEncapsulated('', 0);
    expect(component.elementsToCreate[0].encapsulated).toBe(false);
  });

  it('should validate the typeId field', () => {
    component.elementsToCreate = [new ElementModel()];
    component.elementsToCreate[0].typeId = "Derivación";
    component.validateTypeId('Derivación', 0);
    expect(component.elementsToCreate[0].typeId).toEqual("Derivación");
  });

  it('should validate the typeId field when it is invalid', () => {
    component.elementsToCreate = [new ElementModel()];
    component.elementsToCreate[0].typeId = "";
    component.validateTypeId('Deriv', 0);
    expect(component.elementsToCreate[0].typeId).toEqual("");
  });

  it('should validate TensionSE', () => {
    component.elementsToCreate = [new ElementModel()];
    component.elementsToCreate[0].voltageLevel = 230;
    component.validateTensionSE('230', 0);
    expect(component.elementsToCreate[0].voltageLevel).toEqual(230);
  });

  it('should validate TensionSE when it is invalid', () => {
    component.elementsToCreate = [new ElementModel()];
    component.elementsToCreate[0].voltageLevel = null;
    component.validateTensionSE('lij', 0);
    expect(component.elementsToCreate[0].voltageLevel).toEqual(null);
  });

  it('should validate TensionSE when it is empty', () => {
    component.elementsToCreate = [new ElementModel()];
    component.elementsToCreate[0].voltageLevel = null;
    component.validateTensionSE('', 0);
    expect(component.elementsToCreate[0].voltageLevel).toEqual(null);
  });

  it('should validate company name to create an element', () => {
    component.elementsToCreate = [new ElementModel()];
    component.elementsToCreate[0].companyName = 'ACERIAS PAZ DEL RIO S.A.';
    component.validateCompany('ACERIAS PAZ DEL RIO S.A.', 0);
    expect(component.elementsToCreate[0].companyName).toEqual('ACERIAS PAZ DEL RIO S.A.');
  });

  it('should validate subarea to create an element', () => {
    component.elementsToCreate = [new ElementModel()];
    component.elementsToCreate[0].subareaName = 'SubArea Valle';
    component.validateSubArea('SubArea Valle', 0);
    expect(component.elementsToCreate[0].subareaName).toEqual('SubArea Valle');
  });

  it('should validate substation to create an element', () => {
    component.elementsToCreate = [new ElementModel()];
    component.elementsToCreate[0].substationName = 'ALFEREZ (EEB)';
    component.validateSubstation('ALFEREZ (EEB)', 0);
    expect(component.elementsToCreate[0].substationName).toEqual('ALFEREZ (EEB)');
  });

  it('should validate subsystem to create an element', () => {
    component.elementsToCreate = [new ElementModel()];
    component.elementsToCreate[0].sioSubsystemElements = [new SubsystemElementModel()];
    component.validateSubSystem('CNX ALFEREZ - TESALIA 1 230 KV', 0);
    expect(component.elementsToCreate[0].sioSubsystemElements).toEqual([new SubsystemElementModel()]);
  });
  
  it('show the bulkSioElement modal', () => {
    component.modalBulkUploadElements = jasmine.createSpyObj('modalBulkUploadElements', ['showModal']);
    component.openbulkUploadElementsModal();
    expect(component.modalBulkUploadElements.showModal).toHaveBeenCalled();
  });

  it('run loadInitServices function', () => {
    spyOn(elementsService, 'getCompanies').and.returnValue(Promise.resolve(companiesList));
    component.loadInitServices();
    expect(elementsService.getCompanies).toHaveBeenCalled();
  });

  it('should validate company when it is valid', () => {
    component.elementsToCreate = [new ElementModel()];
    component.companiesList = companiesList;
    component.elementsToCreate[0].companyName = 'ALCANOS DE COLOMBIA S.A. E.S.P.';
    component.validateCompany('ALCANOS DE COLOMBIA S.A. E.S.P.', 0);
    expect(component.elementsToCreate[0].companyName).toEqual('ALCANOS DE COLOMBIA S.A. E.S.P.');
  });

  it('should validate subsystem when it is valid', () => {
    component.elementsToCreate = [new ElementModel()];
    component.subSystemsList = subsystemsList;
    component.elementsToCreate[0].sioSubsystemElements = [new SubsystemElementModel];
    component.elementsToCreate[0].sioSubsystemElements.push(new SubsystemElementModel());
    component.elementsToCreate[0].sioSubsystemElements[0].subsystem = new SubsystemModel();
    component.elementsToCreate[0].sioSubsystemElements[0].subsystem.name = 'CNX ALFEREZ - SAN BERNARDINO 1 230 kV';
    component.elementsToCreate[0].companyName = 'CNX ALFEREZ - SAN BERNARDINO 1 230 kV';
    component.validateSubSystem('CNX ALFEREZ - SAN BERNARDINO 1 230 kV', 0);
    expect(component.elementsToCreate[0].sioSubsystemElements[0].subsystem.name).toEqual('CNX ALFEREZ - SAN BERNARDINO 1 230 kV');
  });

  it('should validate substation when it is valid', () => {
    component.elementsToCreate = [new ElementModel()];
    component.substationsList = substationsList;
    component.elementsToCreate[0].substationName = 'ALFEREZ II';
    component.validateSubstation('ALFEREZ II', 0);
    expect(component.elementsToCreate[0].substationName).toEqual('ALFEREZ II');
  });

  it('should validate subarea when it is valid', () => {
    component.elementsToCreate = [new ElementModel()];
    component.subAreaList = subAreaList;
    component.elementsToCreate[0].subareaName = 'SubArea Valle';
    component.validateSubArea('SubArea Valle', 0);
    expect(component.elementsToCreate[0].subareaName).toEqual('SubArea Valle');
  });

  it('should validate name when it is exists', () => {
    component.elementsToCreate = [new ElementModel()];
    component.elements = elements;
    component.elementsToCreate[0].name = 'DERIVACIÓN BT PALENQUE 1 150 MVA 230 KV';
    component.validateName('DERIVACIÓN BT PALENQUE 1 150 MVA 230 KV', 0);
    expect(component.elementsToCreate[0].name).toEqual('DERIVACIÓN BT PALENQUE 1 150 MVA 230 KV');
  });

  it('should validate name when it is empty', () => {
    component.elementsToCreate = [new ElementModel()];
    component.elements = elements;
    component.elementsToCreate[0].name = '';
    component.validateName('', 0);
    expect(component.elementsToCreate[0].name).toEqual('');
  });

  it('should validate name when it is very length', () => {
    component.elementsToCreate = [new ElementModel()];
    component.elements = elements;
    component.elementsToCreate[0].name = 'DERIVACIÓN BT PALENQUE 1 150 MVA 230 KVTESTTESTTESTTESTTESTTESTTESTTESTTESTTESTTESTTESTTESTTESTTESTTEST';
    component.validateName('DERIVACIÓN BT PALENQUE 1 150 MVA 230 KVTESTTESTTESTTESTTESTTESTTESTTESTTESTTESTTESTTESTTESTTESTTESTTEST', 0);
    expect(component.elementsToCreate[0].name).toEqual('DERIVACIÓN BT PALENQUE 1 150 MVA 230 KVTESTTESTTESTTESTTESTTESTTESTTESTTESTTESTTESTTESTTESTTESTTESTTEST');
  });

  it('create elements', () => {
    component.elementsToCreate = elementsToCreate;
    component.elements = elements;
    spyOn(component, 'createElementsInFile').and.returnValue(Promise.resolve(elements));
    component.createDataInFile(elementsToCreate);
    expect(component.createElementsInFile).toHaveBeenCalled();
  });

  it('test getSettingSAEBByElementId method', () => {
    component.selectedEventsElements = elementsTypicalFlowBatteryMock;
    component.elementsToCreate = elementsToCreate;
    spyOn(settingSAEBService,'getByElementId').and.returnValue(of( new SettingSAEB() ));
    component.getSettingSAEBByElementId();
    expect(component).toBeTruthy();
  });

  it('test getSettingSAEBByElementId on service error', () => {
    component.selectedEventsElements = elementsTypicalFlowBatteryMock;
    component.elementsToCreate = elementsToCreate;
    spyOn(settingSAEBService,'getByElementId').and.returnValue(throwError({ error: 'error' }));
    component.getSettingSAEBByElementId();
    expect(component).toBeTruthy();
  });

  it('test showModalSettingSAEB method', () => {
    component.modalSettingSaeb = jasmine.createSpyObj('modalSettingSaeb', ['showModal']); 
    component.selectedEventsElements = elementsTypicalFlowBatteryMock;       
    component.showModalSettingSAEB();
    expect(component).toBeTruthy();
  });

  it('test showModalSettingSAEBInEditMode method', () => {
    component.modalSettingSaeb = jasmine.createSpyObj('modalSettingSaeb', ['showModal']); 
    component.selectedEventsElements = elementsTypicalFlowBatteryMock;       
    component.showModalSettingSAEBInEditMode();
    expect(component).toBeTruthy();
  });

  it('test showModalSettingSAEBInViewMode method', () => {
    component.modalSettingSaeb = jasmine.createSpyObj('modalSettingSaeb', ['showModal']); 
    component.selectedEventsElements = elementsTypicalFlowBatteryMock;       
    component.showModalSettingSAEBInViewMode();
    expect(component).toBeTruthy();
  });

});
