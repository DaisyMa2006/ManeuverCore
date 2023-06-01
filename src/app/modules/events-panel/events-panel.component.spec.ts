import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { statusEventMock } from '@mocks/statusMock';
import { AuthenticationMock } from '@utils/mocks/authenticationMock';
import { UserMocks } from '@utils/mocks/userLogginMock';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { AuthenticationService } from 'src/app/auth/authentication.service';

import { EventsPanelComponent } from './events-panel.component';
import { SioAlertService } from '@shared/services/sio-alerts.service';

describe('EventsPanelComponent', () => {
  let component: EventsPanelComponent;
  let fixture: ComponentFixture<EventsPanelComponent>;
  let typeValuesService: TypeValuesService;
  let service: AuthenticationService;
  let userLogginMock = new UserMocks();

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        EventsPanelComponent 
      ],
      imports: [
        HttpModule,
        HttpClientTestingModule,
        RouterTestingModule
      ],
      providers: [
        TypeValuesService,
        { provide: AuthenticationService, useClass: AuthenticationMock },
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
        {provide: ActivatedRoute, useValue: {
          snapshot: {
            paramMap: convertToParamMap(
              {
                id: 'C0097843', 
                actualStatus: 'Aprobada', 
                dateFilter: '2013-09-16T17:00:00', 
                consignmentGroup: null, 
                flow: '466882ce-0ac4-4fb9-15f3-08d7f6ac4aee', 
                panel: 'maneuvers'})
              }
            }
        },
        SioAlertService
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EventsPanelComponent);
    typeValuesService = TestBed.get(TypeValuesService);
    service = TestBed.get(AuthenticationService);
    service.user = () => {
      return userLogginMock.loadUserLogginMock();
    };
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should test service when this return for the then', () => {
    spyOn(typeValuesService, 'getbytype').and.resolveTo({});
    component.getStatusEvent();
    expect(typeValuesService.getbytype).toHaveBeenCalled();
  });
});
