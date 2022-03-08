import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { AuthenticationService } from '@auth/authentication.service';
import { ExceptionLogBitacoraService } from '@services/sio/exception-log-bitacora.service';
import { AuthenticationMock } from '@utils/mocks/authenticationMock';
import { BitacoraControllerServiceMock } from '@utils/mocks/servicesMock/bitacoraMockService';

import { UnavailabilityAssociatedComponent } from './unavailability-associated.component';

describe('UnavailabilityAssociatedComponent', () => {
  let component: UnavailabilityAssociatedComponent;
  let fixture: ComponentFixture<UnavailabilityAssociatedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ 
        UnavailabilityAssociatedComponent 
      ],
      imports: [
        RouterTestingModule,
        HttpModule,
        HttpClientTestingModule
      ],
      providers: [
        { provide: AuthenticationService, useClass: AuthenticationMock },
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock },
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UnavailabilityAssociatedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
