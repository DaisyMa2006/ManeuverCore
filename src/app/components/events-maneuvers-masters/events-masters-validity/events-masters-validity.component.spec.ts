import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { EventsMastersService } from '@services/sio/events-masters.service';
import { ExceptionLogBitacoraService } from '@services/sio/exception-log-bitacora.service';
import { LoadingScreenService } from '@services/sio/loading-screen.service';
import { SioAlertService } from '@shared/services/sio-alerts.service';
import { BitacoraControllerServiceMock } from '@utils/mocks/servicesMock/bitacoraMockService';
import { of, throwError } from 'rxjs';

import { EventsMastersValidityComponent } from './events-masters-validity.component';

describe('EventsMastersValidityComponent', () => {
  let component: EventsMastersValidityComponent;
  let fixture: ComponentFixture<EventsMastersValidityComponent>;
  let eventsMastersService: EventsMastersService;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        HttpModule,
        HttpClientTestingModule,
        RouterTestingModule
      ],
      providers:[
        EventsMastersService,
        SioAlertService,
        LoadingScreenService,
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
      ],

      declarations: [ EventsMastersValidityComponent],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EventsMastersValidityComponent);
    eventsMastersService = TestBed.get(EventsMastersService);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });
  
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('showModal', () => {
    component.getUnavailabilitiesMasterEvents = () => {};
    component.modalMastersEventValidity = jasmine.createSpyObj('DialogComponent', ['show']);
    component.showModal();
    expect(component.modalMastersEventValidity.show).toHaveBeenCalled();
  });

  it('closeModal', () => {
    component.modalMastersEventValidity = jasmine.createSpyObj('DialogComponent', ['hide']);
    component.closeModal();
    expect(component.modalMastersEventValidity.hide).toHaveBeenCalled();
  });

  it('getUnavailabilitiesMasterEvents', () => {
    spyOn(eventsMastersService,'getUnavailabilitiesMasterEvents').and.returnValue(of([]));
    component.getUnavailabilitiesMasterEvents();
    expect(eventsMastersService.getUnavailabilitiesMasterEvents).toHaveBeenCalled();
  });

  it('getUnavailabilitiesMasterEvents => Error', () => {
    spyOn(eventsMastersService,'getUnavailabilitiesMasterEvents').and.returnValue(throwError({ status: 400 }));
    component.getUnavailabilitiesMasterEvents();
    expect(eventsMastersService.getUnavailabilitiesMasterEvents).toHaveBeenCalled();
  });

});
