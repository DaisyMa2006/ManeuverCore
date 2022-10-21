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

import { EventsMastersValidityComponent } from './events-masters-validity.component';

describe('EventsMastersValidityComponent', () => {
  let component: EventsMastersValidityComponent;
  let fixture: ComponentFixture<EventsMastersValidityComponent>;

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
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
