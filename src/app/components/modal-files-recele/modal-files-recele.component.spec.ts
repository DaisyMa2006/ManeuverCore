import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { ExceptionLogBitacoraService } from '@services/sio/exception-log-bitacora.service';
import { BitacoraControllerServiceMock } from '@utils/mocks/servicesMock/bitacoraMockService';

import { ModalFilesReceleComponent } from './modal-files-recele.component';

describe('ModalFilesReceleComponent', () => {
  let component: ModalFilesReceleComponent;
  let fixture: ComponentFixture<ModalFilesReceleComponent>;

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
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalFilesReceleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('showModal', () => {
    component.$receleModal = jasmine.createSpyObj('DialogComponent', ['show','hide']);
    component.showModal();
    expect(component.$receleModal.show).toHaveBeenCalled();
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
