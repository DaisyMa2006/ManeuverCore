import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import * as moment from 'moment';

import { CreateEventMasterComponent } from './create-event-master.component';

fdescribe('CreateEventMasterComponent', () => {
  let component: CreateEventMasterComponent;
  let fixture: ComponentFixture<CreateEventMasterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        CreateEventMasterComponent 
      ],
      imports: [
        HttpModule,
        HttpClientTestingModule,
        RouterTestingModule
      ],
      providers: [
        AuthenticationService,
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
    fixture = TestBed.createComponent(CreateEventMasterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show modal', () => {
    component.modalEventsMaster = jasmine.createSpyObj('modalEventsMaster', ['show']);
    component.showModal();
  });

  it('should change startDate when exist date', () => {
    component.onChangeStartDate(new Date("08/31/2021 15:21"));
    expect(component.startDateEvent).toEqual(moment(new Date("08/31/2021 15:21")).format('MM/DD/YYYY HH:mm'));
  });

  it('should not change startDate when exist date', () => {
    component.onChangeStartDate(undefined);
    expect(component.startDateEvent).toBeUndefined();
  });
});
