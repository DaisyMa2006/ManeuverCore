import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { ActionsTemporaryService } from '@services/sio/actionTemporary.service';
import { EventsService } from '@services/sio/events.service';
import { ExceptionLogBitacoraService } from '@services/sio/exception-log-bitacora.service';
import { LoadingScreenService } from '@services/sio/loading-screen.service';
import { SioAlertService } from '@shared/services/sio-alerts.service';
import { BitacoraControllerServiceMock } from '@utils/mocks/servicesMock/bitacoraMockService';

import { CreateNewEventComponent } from './create-new-event.component';

fdescribe('CreateNewEventComponent', () => {
  let component: CreateNewEventComponent;
  let fixture: ComponentFixture<CreateNewEventComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateNewEventComponent ],
      imports: [
        HttpModule,
        HttpClientTestingModule,
        RouterTestingModule
      ],
      providers: [
        SioAlertService,
        LoadingScreenService,
        EventsService,
        ActionsTemporaryService,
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
    fixture = TestBed.createComponent(CreateNewEventComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
