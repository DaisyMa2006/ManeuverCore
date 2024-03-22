import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { SioUploadService } from '@components/sio-upload-files/sio-upload.service';
import { ExceptionLogBitacoraService } from '@services/sio/exception-log-bitacora.service';
import { LoadingScreenService } from '@services/sio/loading-screen.service';
import { SuspensionsService } from '@services/sio/suspensions.service';
import { TypeValuesService } from '@services/sio/type-values.service';
import { DatetimeKendoComponent } from '@shared/components/datetimeKendo/datetime.component';
import { SioAlertService } from '@shared/services/sio-alerts.service';
import { ConsignamentsMocks } from '@utils/mocks/consignmentsMocks';
import { elementsIndexDbMock } from '@utils/mocks/elementsMock';
import { BitacoraControllerServiceMock } from '@utils/mocks/servicesMock/bitacoraMockService';
import * as moment from 'moment';
import { of, throwError } from 'rxjs';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
import { TypeValuesControllerService } from 'src/app/db/controller/typevalues.controller.service';
import { DbService } from 'src/app/db/indexeddb.service';

import { SuspensionModalComponent } from './suspension-modal.component';

describe('SuspensionModalComponent', () => {
  let component: SuspensionModalComponent;
  let fixture: ComponentFixture<SuspensionModalComponent>;
  let suspensionsService: SuspensionsService;
  let sioUploadService: SioUploadService;
  let consignamentsMocks = new ConsignamentsMocks();
  let dataSuspension = [
    {"id":1,"startDate":moment('2013-02-08 09:30').format('YYYY-MM-DDTHH:mm'),"endDate":moment('2013-02-11 15:30').format('YYYY-MM-DDTHH:mm'),"causeId": 'd8494177-e770-4dc7-8ef3-9042a26a8ead', "causeValue": "Relativo al agente","observation":"Lluvias en la zona","modeEdition": false},
    {"id":2,"startDate":moment('2022-02-21 09:30').format('YYYY-MM-DDTHH:mm'),"endDate":moment('2013-02-11 15:30').format('YYYY-MM-DDTHH:mm'),"causeId": 'd8494177-e770-4dc7-8ef3-9042a26a8ead', "causeValue": "Relativo al agente","observation":"Lluvias en la zona","modeEdition": false}
  ];
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SuspensionModalComponent ],
      imports: [
        HttpModule,
        RouterTestingModule,
        HttpClientTestingModule,
      ],
      providers: [
        SuspensionsService,
        TypeValuesService,
        SioUploadService,
        SioAlertService,
        LoadingScreenService,
        TypeValuesControllerService,
        DbService,
        ElementControllerService,
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SuspensionModalComponent);
    suspensionsService = TestBed.get(SuspensionsService);
    sioUploadService = TestBed.get(SioUploadService);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('showModal', () => {
    component.allElements = elementsIndexDbMock;
    component.validated = { 'CRUD_MODAL_SUSPENSIONES': true, 'AGREGAR_ARCHIVO_SUSPENSION': true, 'AGREGAR_ARCHIVO_SUSPENSION_AGENTE': true };
    component.$suspensionModal = jasmine.createSpyObj('DialogComponent', ['show']);
    spyOn(suspensionsService, 'getSuspensionsByConsignment').and.returnValue(of(dataSuspension.slice()));
    let consigment = consignamentsMocks.loadConsignamentMock().slice();
    component.showModal(consigment, consigment[0], moment().toDate());
    expect(component.$suspensionModal.show).toHaveBeenCalled();
  });

  it('showModal', () => {
    component.allElements = elementsIndexDbMock;
    component.validated = { 'CRUD_MODAL_SUSPENSIONES': true, 'AGREGAR_ARCHIVO_SUSPENSION': true, 'AGREGAR_ARCHIVO_SUSPENSION_AGENTE': true };
    component.$suspensionModal = jasmine.createSpyObj('DialogComponent', ['show']);
    spyOn(suspensionsService, 'getSuspensionsByConsignment').and.returnValue(of([]));
    let consigment = consignamentsMocks.loadConsignamentMock().slice();
    component.showModal(consigment, consigment[0], moment().toDate());
    expect(component.$suspensionModal.show).toHaveBeenCalled();
  });

  it('showModal with endDate null', () => {
    component.validated = { 'CRUD_MODAL_SUSPENSIONES': true, 'AGREGAR_ARCHIVO_SUSPENSION': true, 'AGREGAR_ARCHIVO_SUSPENSION_AGENTE': true };
    component.allElements = elementsIndexDbMock;
    let data = dataSuspension.slice();
    data[1].endDate = null;
    component.$suspensionModal = jasmine.createSpyObj('DialogComponent', ['show']);
    spyOn(suspensionsService, 'getSuspensionsByConsignment').and.returnValue(of(data));
    let consigment = consignamentsMocks.loadConsignamentMock().slice();
    component.showModal(consigment, consigment[0], moment().toDate());
    expect(component.$suspensionModal.show).toHaveBeenCalled();
  });

  it('showModal with getSuspensionsByConsignment in error', () => {
    component.validated = { 'CRUD_MODAL_SUSPENSIONES': true, 'AGREGAR_ARCHIVO_SUSPENSION': true, 'AGREGAR_ARCHIVO_SUSPENSION_AGENTE': true };
    component.allElements = elementsIndexDbMock;
    component.$suspensionModal = jasmine.createSpyObj('DialogComponent', ['show']);
    spyOn(suspensionsService, 'getSuspensionsByConsignment').and.returnValue(throwError({status: 400}));
    let consigment = consignamentsMocks.loadConsignamentMock().slice();
    component.showModal(consigment, consigment[0], moment().toDate());
    expect(component.$suspensionModal.show).toHaveBeenCalled();
  });

  it('closeModal', () => {
    component.$suspensionModal = jasmine.createSpyObj('DialogComponent', ['hide']);
    component.closeModal();
    expect(component.$suspensionModal.hide).toHaveBeenCalled();
  });

  it('clickedEdit', () => {
    component.data = dataSuspension.slice();
    component.dataGridSelect = consignamentsMocks.loadConsignamentMock().slice()[0];
    component.causesSuspension = [{id:'b8c13d48-7057-4a2a-b211-b976f6e281a6', value: 'Riesgo de vida'},{id:'b8c13d48-7057-4a2a-b211-b976f6e281a6', value: 'Relativo al agente'}]
    component.clickedEdit(dataSuspension[0]);
    expect(dataSuspension[0].modeEdition).toBeTrue();
  });

  it('clickedSave add new suspension for edit in setDataBeforeUpdate', () => {
    component.data = dataSuspension.slice();
    component.clickedSave(dataSuspension[0]);
    expect(dataSuspension[0].modeEdition).toBeFalse();
  });

  it('clickedSave edit suspension in setDataBeforeUpdate', () => {
    component.data = dataSuspension.slice();
    component.updateSuspensions = dataSuspension;
    component.clickedSave(dataSuspension[0]);
    expect(dataSuspension[0].modeEdition).toBeFalse();
  });

  it('clickedSave new suspension in setDataBeforeCreate', () => {
    component.data = dataSuspension.slice();
    component.data[0].isNew = true;
    component.createSuspensions = [component.data[0]];
    component.clickedSave(component.data[0]);
    expect(dataSuspension[0].modeEdition).toBeFalse();
  });

  it('clickedDelete', () => {
    component.data = dataSuspension.slice();
    component.clickedDelete(dataSuspension[0]);
    expect(component.data.length).toBeLessThan(dataSuspension.slice().length);
  });

  it('changeStartDate', () => {
    component.$startDate = jasmine.createSpyObj(DatetimeKendoComponent, ['ngOnInit']);
    component.startDate = moment('2013-02-08 09:30').format('YYYY-MM-DDTHH:mm');
    component.endDate = moment('2013-02-24 09:30').format('YYYY-MM-DDTHH:mm');
    component.changeStartDate(moment('2013-02-12 09:30').toDate());
    expect(component.startDate).toBeDefined();
  });

  it('changeStartDate for dates Error', () => {
    component.$startDate = jasmine.createSpyObj(DatetimeKendoComponent, ['ngOnInit']);
    component.startDate = moment('2013-02-08 09:30').format('YYYY-MM-DDTHH:mm');
    component.endDate = moment('2013-02-24 09:30').format('YYYY-MM-DDTHH:mm');
    component.changeStartDate(moment('2013-08-12 09:30').toDate());
    expect(component.errorStartDate).toBeTrue();
  });

  it('changeStartDate Error', () => {
    component.changeStartDate(null);
    expect(component.errorStartDate).toBeTrue();
  });

  it('changeEndDate', () => {
    component.$endDate = jasmine.createSpyObj(DatetimeKendoComponent, ['ngOnInit']);
    component.data = dataSuspension.slice();
    component.startDate = moment('2013-02-08 09:30').format('YYYY-MM-DDTHH:mm');
    component.endDate = moment('2013-02-24 09:30').format('YYYY-MM-DDTHH:mm');
    component.changeEndDate(moment('2013-02-25 09:30').toDate(),component.data[1]);
    expect(component.startDate).toBeDefined();
  });

  it('changeEndDate for dates Error', () => {
    component.$endDate = jasmine.createSpyObj(DatetimeKendoComponent, ['ngOnInit']);
    component.data = dataSuspension.slice();
    component.startDate = moment('2013-02-08 09:30').format('YYYY-MM-DDTHH:mm');
    component.endDate = moment('2013-02-24 09:30').format('YYYY-MM-DDTHH:mm');
    component.changeEndDate(moment('2012-02-25 09:30').toDate(),component.data[0]);
    expect(component.errorEndDate).toBeTrue();
  });

  it('changeEndDate for endaDate null', () => {
    component.$endDate = jasmine.createSpyObj(DatetimeKendoComponent, ['ngOnInit']);
    component.data = dataSuspension.slice();
    component.startDate = moment('2013-02-08 09:30').format('YYYY-MM-DDTHH:mm');
    component.endDate = moment('2013-02-24 09:30').format('YYYY-MM-DDTHH:mm');
    component.changeEndDate(null,component.data[1]);
    expect(component.endDate).toBeDefined();
  });

  it('changeEndDate with startDate null', () => {
    component.$endDate = jasmine.createSpyObj(DatetimeKendoComponent, ['ngOnInit']);
    component.data = dataSuspension.slice();
    component.startDate = null;
    component.endDate = moment('2013-02-24 09:30').format('YYYY-MM-DDTHH:mm');
    component.changeEndDate(moment('2013-03-24 09:30').toDate(),component.data[0]);
    expect(component.endDate).toBeDefined();
  });

  it('startDateEditChecked', () => {
    component.errorEndDate = component.errorStartDate = false;
    component.$startDate = jasmine.createSpyObj(DatetimeKendoComponent, ['ngOnInit']);
    component.data = dataSuspension.slice();
    component.startDate = null;
    component.validateDates = () => {}
    component.saveSuspension = () => {}
    component.clickedSave = () => {}
    component.startDateEditChecked(component.data[0], true);
    expect(component.checkCloseModal).toBeTrue();
  });

  it('endDateEditChecked', () => {
    component.errorEndDate = component.errorStartDate = false;
    component.$endDate = jasmine.createSpyObj(DatetimeKendoComponent, ['ngOnInit']);
    component.data = dataSuspension.slice();
    component.startDate = null;
    component.validateDates = () => {}
    component.saveSuspension = () => {}
    component.clickedSave = () => {}
    component.endDateEditChecked(component.data[0], true);
    expect(component.checkCloseModal).toBeTrue();
  });

  it('changeCause', () => {
    const event = {itemData: {id:'id1', value: 'valor 1'}};
    component.data = [consignamentsMocks.loadConsignamentMock().slice()[0]];
    component.changeCause(event, component.data[0]);
    expect(component.causeIdSelect && component.causeValueSelect).toBeDefined();
  });

  it('changeObservation', () => {
    const event = {value: 'valor 1'};
    component.changeObservation(event);
    expect(component.observation).toBeDefined();
  });

  it('saveSuspension', () => {
    component.dataGridSelect = consignamentsMocks.loadConsignamentMock().slice()[0];
    component.data = [consignamentsMocks.loadConsignamentMock().slice()[0]];
    component.dataOld = [];
    component.deleteFiles = ['Archivos.pdf'];
    spyOn(sioUploadService, 'removeFiles').and.returnValue(Promise.resolve(true));
    component.$suspensionModal = jasmine.createSpyObj('DialogComponent', ['hide']);
    component.createSuspensions = component.updateSuspensions = component.deleteSuspensions = dataSuspension.slice();
    spyOn(suspensionsService, 'managementSuspensions').and.returnValue(of(true));
    spyOn(suspensionsService, 'updateFlagSuspension').and.returnValue(of(true));
    component.saveSuspension();
    expect(suspensionsService.managementSuspensions).toHaveBeenCalled();
  });

  it('saveSuspension with resp false', () => {
    component.dataGridSelect = consignamentsMocks.loadConsignamentMock().slice()[0];
    component.data = [consignamentsMocks.loadConsignamentMock().slice()[0]];
    component.dataOld = [];
    component.deleteFiles = ['Archivos.pdf'];
    spyOn(sioUploadService, 'removeFiles').and.returnValue(Promise.resolve(true));
    component.$suspensionModal = jasmine.createSpyObj('DialogComponent', ['hide']);
    component.createSuspensions = component.updateSuspensions = component.deleteSuspensions = dataSuspension.slice();
    spyOn(suspensionsService, 'managementSuspensions').and.returnValue(of(false));
    component.saveSuspension();
    expect(suspensionsService.managementSuspensions).toHaveBeenCalled();
  });

  it('saveSuspension with error in updateFlagSuspension', () => {
    component.dataGridSelect = consignamentsMocks.loadConsignamentMock().slice()[0];
    component.data = [consignamentsMocks.loadConsignamentMock().slice()[0]];
    component.dataOld = [];
    component.deleteFiles = ['Archivos.pdf'];
    spyOn(sioUploadService, 'removeFiles').and.returnValue(Promise.resolve(true));
    component.$suspensionModal = jasmine.createSpyObj('DialogComponent', ['hide']);
    component.createSuspensions = component.updateSuspensions = component.deleteSuspensions = dataSuspension.slice();
    spyOn(suspensionsService, 'managementSuspensions').and.returnValue(of(true));
    spyOn(suspensionsService, 'updateFlagSuspension').and.returnValue(throwError({status: 400}));
    component.saveSuspension();
    expect(suspensionsService.updateFlagSuspension).toHaveBeenCalled();
  });

  it('saveSuspension checkCloseModal', () => {
    component.dataGridSelect = consignamentsMocks.loadConsignamentMock().slice()[0];
    component.data = [consignamentsMocks.loadConsignamentMock().slice()[0]];
    component.dataOld = [];
    component.checkCloseModal = true;
    component.deleteFiles = ['Archivos.pdf'];
    spyOn(sioUploadService, 'removeFiles').and.returnValue(Promise.resolve(true));
    component.$suspensionModal = jasmine.createSpyObj('DialogComponent', ['hide']);
    component.createSuspensions = component.updateSuspensions = component.deleteSuspensions = dataSuspension.slice();
    spyOn(suspensionsService, 'managementSuspensions').and.returnValue(of(true));
    spyOn(suspensionsService, 'updateFlagSuspension').and.returnValue(of(true));
    component.saveSuspension();
    expect(suspensionsService.managementSuspensions).toHaveBeenCalled();
  });

  it('saveSuspension Error', () => {
    component.dataGridSelect = consignamentsMocks.loadConsignamentMock().slice()[0];
    component.data = [consignamentsMocks.loadConsignamentMock().slice()[0]];
    component.dataOld = [];
    component.deleteFiles = ['Archivos.pdf'];
    spyOn(sioUploadService, 'removeFiles').and.returnValue(Promise.reject({status: 400}));
    component.createSuspensions = component.updateSuspensions = component.deleteSuspensions = dataSuspension.slice();
    component.createObjectForsaveSuspensions = () => { return {createSuspensions: component.createSuspensions,updateSuspensions: component.updateSuspensions,deleteSuspensions: component.deleteSuspensions}}
    spyOn(suspensionsService, 'managementSuspensions').and.returnValue(throwError({status: 400}));
    component.saveSuspension();
    expect(suspensionsService.managementSuspensions).toHaveBeenCalled();
  });

  it('createObjectDataOldSuspension', () => {
    component.dataGridSelect = consignamentsMocks.loadConsignamentMock().slice()[0];
    let dataResult = component.createObjectDataOldSuspension(dataSuspension.slice());
    expect(dataResult).toBeDefined();
  });

  it('createObjectForService', () => {
    component.dataGridSelect = consignamentsMocks.loadConsignamentMock().slice()[0];
    let dataResult = component.createObjectForService([{date: moment('2013-02-08 09:30').format('YYYY-MM-DD')},{date: moment('2015-02-08 09:30').format('YYYY-MM-DD')}],[{date: moment('2018-02-08 09:30').format('YYYY-MM-DD')},{date: moment('2016-02-08 09:30').format('YYYY-MM-DD')}]);
    expect(dataResult).toBeDefined();
  });

  it('clickAddDocument', () => {
    component.modalBulkUploadActions = jasmine.createSpyObj('DialogComponent', ['show']);
    component.modalBulkUploadActions.showModal = () => {};
    component.clickAddDocument({});
    expect(component).toBeTruthy();
  });

  it('receivedFileLoad', () => {
    component.modalBulkUploadActions = jasmine.createSpyObj('DialogComponent', ['show']);
    component.data = dataSuspension.slice();
    component.modalBulkUploadActions.showModal = () => {};
    component.clickedEdit = () => {};
    component.clickedSave = () => {};
    component.receivedFileLoad({dataId: dataSuspension[0].id, file: {name: ''}, deleteFile: 'Archivo.pdf'})
    expect(component.deleteFiles[0]).toEqual('Archivo.pdf');
  });
});
