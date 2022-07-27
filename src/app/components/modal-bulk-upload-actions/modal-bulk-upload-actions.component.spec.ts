import { ComponentFixture, TestBed } from '@angular/core/testing';
import * as moment from 'moment';

import { ModalBulkUploadActionsComponent } from './modal-bulk-upload-actions.component';

describe('ModalBulkUploadActionsComponent', () => {
  let component: ModalBulkUploadActionsComponent;
  let fixture: ComponentFixture<ModalBulkUploadActionsComponent>;
  let dataSuspension = [
    {"id":1,"startDate":moment('2013-02-08 09:30').format('YYYY-MM-DDTHH:mm'),"endDate":moment('2013-02-11 15:30').format('YYYY-MM-DDTHH:mm'),"causeId": 'd8494177-e770-4dc7-8ef3-9042a26a8ead', "causeValue": "Relativo al agente","observation":"Lluvias en la zona","modeEdition": false, "fileName":"Archivo.pdf"},
    {"id":2,"startDate":moment('2022-02-21 09:30').format('YYYY-MM-DDTHH:mm'),"endDate":moment('2013-02-11 15:30').format('YYYY-MM-DDTHH:mm'),"causeId": 'd8494177-e770-4dc7-8ef3-9042a26a8ead', "causeValue": "Relativo al agente","observation":"Lluvias en la zona","modeEdition": false, "fileName":undefined}
  ];
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalBulkUploadActionsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalBulkUploadActionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });
  
    it('should create', () => {
      expect(component).toBeTruthy();
    });

  it('should showModal with file', () => {
    component.modalbulkUpdloadActions = jasmine.createSpyObj('DialogComponent', ['show']);
    component.showModal(dataSuspension[0]);
    expect(component.fileNameReceive).toBeTruthy();
  });

  it('should showModal without file', () => {
    component.modalbulkUpdloadActions = jasmine.createSpyObj('DialogComponent', ['show']);
    component.loadFile = jasmine.createSpyObj('SioUploadFilesComponent', ['clearAll']);
    component.showModal(dataSuspension[1]);
    expect(component.modalbulkUpdloadActions.show).toHaveBeenCalled();
  });

  it('should onFileRemove', () => {
    component.fileName = 'Test.pdf';
    component.loadFile = jasmine.createSpyObj('SioUploadFilesComponent', ['clearAll']);
    component.onFileRemove();
    component.clearModal = () => {};
    expect(component.deleteFile).toEqual('Test.pdf');
  });

  it('should loadSelectFile', () => {
    component.modalbulkUpdloadActions = jasmine.createSpyObj('DialogComponent', ['hide']);
    component.loadFile = jasmine.createSpyObj('SioUploadFilesComponent', ['clearAll']);
    component.data = {id: 'yo soy un id'};
    component.fileLoadData = {data: dataSuspension[0].fileName};
    component.deleteFile = '';
    component.loadSelectFile();
    expect(component.modalbulkUpdloadActions.hide).toHaveBeenCalled();
  });

  it('should eventUploadFiles with file', () => {
    component.eventUploadFiles({name: dataSuspension[0].fileName});
    expect(component.fileName).toEqual(dataSuspension[0].fileName);
  });

  it('should eventUploadFiles without file', () => {
    component.loadFile = jasmine.createSpyObj('SioUploadFilesComponent', ['clearAll']);
    component.eventUploadFiles(null);
    component.clearModal = () => {};
    expect(component.fileName).toEqual('');
  });


});
