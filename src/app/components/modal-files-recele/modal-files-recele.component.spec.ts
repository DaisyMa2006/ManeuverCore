import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { ExceptionLogBitacoraService } from '@services/sio/exception-log-bitacora.service';
import { ReceleService } from '@services/sio/recele.service';
import { BitacoraControllerServiceMock } from '@utils/mocks/servicesMock/bitacoraMockService';
import * as moment from 'moment';
import { of, throwError } from 'rxjs';

import { ModalFilesReceleComponent } from './modal-files-recele.component';

describe('ModalFilesReceleComponent', () => {
  let component: ModalFilesReceleComponent;
  let fixture: ComponentFixture<ModalFilesReceleComponent>;
  let receleService: ReceleService;
  let mockDataFilesRecele =	[
                              {
                                "id": "a5951ea5-b030-4632-ac40-93f66167832a",
                                "name": "RecEle10Corto",
                                "publicationDate": "2023-02-22T09:08:03.673",
                                "week": 10
                              },
                              {
                                "id": "8a9dc32c-144c-4eef-b4fb-211d0a921deb",
                                "name": "RecEle10aCorto",
                                "publicationDate": "2023-02-22T09:33:51.3",
                                "week": 10
                              }
                            ]
  beforeEach(async () => {
    TestBed.configureTestingModule({
      declarations: [ModalFilesReceleComponent],
      imports: [
        RouterTestingModule,
        HttpModule,
        HttpClientTestingModule
      ],
      providers: [
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock },
        ReceleService
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalFilesReceleComponent);
    receleService = TestBed.get(ReceleService);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('showModal with service', () => {
    component.$gridFiles = jasmine.createSpyObj('GridComponent', ['goToPage']);
    spyOn(receleService,'getListReportsByDate').and.returnValue(of(mockDataFilesRecele));
    component.$receleModal = jasmine.createSpyObj('DialogComponent', ['show','hide']);
    component.showModal(moment().date);
    expect(component.$receleModal.show).toHaveBeenCalled();
  });

  it('showModal with service error', () => {
    component.$gridFiles = jasmine.createSpyObj('GridComponent', ['goToPage']);
    spyOn(receleService,'getListReportsByDate').and.returnValue(throwError({ status: 400 }));
    component.$receleModal = jasmine.createSpyObj('DialogComponent', ['show','hide']);
    component.showModal(moment().date);
    expect(receleService.getListReportsByDate).toHaveBeenCalled();
  });

  it('loadReportsById with service', () => {
    component.$receleModal = jasmine.createSpyObj('DialogComponent', ['show','hide']);
    spyOn(receleService,'loadReportsById').and.returnValue(of(true));
    component.$gridFiles = jasmine.createSpyObj('GridComponent', ['getSelectedRecords']);
    component.$gridFiles.getSelectedRecords = () => [mockDataFilesRecele[0]];
    component.objectDate = {
      year: 2023,
      week: 10,
      dayOfWeek: 'tuesday',
      formatServer: '2023-03-29'
    }
    component.date = moment().date;
    component.loadReportsById();
    expect(receleService.loadReportsById).toHaveBeenCalled();
  });

  it('loadReportsById with service error', () => {
    component.$receleModal = jasmine.createSpyObj('DialogComponent', ['show','hide']);
    spyOn(receleService,'loadReportsById').and.returnValue(throwError({ status: 400 }));
    component.$gridFiles = jasmine.createSpyObj('GridComponent', ['getSelectedRecords']);
    component.$gridFiles.getSelectedRecords = () => [mockDataFilesRecele[0]];
    component.objectDate = {
      year: 2023,
      week: 10,
      dayOfWeek: 'tuesday',
      formatServer: '2023-03-29'
    }
    component.date = moment().date;
    component.loadReportsById();
    expect(receleService.loadReportsById).toHaveBeenCalled();
  });

  it('actionComplete have been with refresh', () => {
    component.$gridFiles = jasmine.createSpyObj('GridComponent', ['selectRow']);
    const event = {requestType: "refresh",rows: ['test','test2']};
    component.actionComplete(event);
    expect(component.$gridFiles.selectRow).toHaveBeenCalled();
  });

  it('actionComplete have been selectRow with paging', () => {
    component.$gridFiles = jasmine.createSpyObj('GridComponent', ['selectRow','clearSelection']);
    const event = {requestType: "paging",currentPage: 1 ,rows: ['test','test2']};
    component.actionComplete(event);
    expect(component.$gridFiles.selectRow).toHaveBeenCalled();
  });
  it('actionComplete have been clearSelection wiht paging', () => {
    component.$gridFiles = jasmine.createSpyObj('GridComponent', ['selectRow','clearSelection']);
    const event = {requestType: "paging",currentPage: 2 ,rows: ['test','test2']};
    component.actionComplete(event);
    expect(component.$gridFiles.clearSelection).toHaveBeenCalled();
  });

  it('closeModal', () => {
    component.$receleModal = jasmine.createSpyObj('DialogComponent', ['show','hide']);
    component.closeModal();
    expect(component.$receleModal.hide).toHaveBeenCalled();
  });

  it('rowSelecting', () => {
    component.$gridFiles = jasmine.createSpyObj('GridComponent', ['getSelectedRecords','clearSelection']);
    component.$gridFiles.getSelectedRecords = () => {return [{}]}
    component.rowSelecting();
    expect(component.$gridFiles.clearSelection).toHaveBeenCalled();
  });
});
