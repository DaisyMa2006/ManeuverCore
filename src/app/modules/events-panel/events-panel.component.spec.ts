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
import { AuthenticationService } from 'src/app/auth/authentication.service';

import { EventsPanelComponent } from './events-panel.component';
import { SioAlertService } from '@shared/services/sio-alerts.service';
import { TypeValuesControllerService } from 'src/app/db/controller/typevalues.controller.service';
import { DbServiceMock } from '@utils/mocks/servicesMock/DbServiceMock';
import { DbService } from 'src/app/db/indexeddb.service';

describe('EventsPanelComponent', () => {
  let component: EventsPanelComponent;
  let fixture: ComponentFixture<EventsPanelComponent>;
  let service: AuthenticationService;
  let userLogginMock = new UserMocks();
  let typeValuesControllerService: TypeValuesControllerService;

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
        TypeValuesControllerService,
        { provide: AuthenticationService, useClass: AuthenticationMock },
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
        {provide: DbService, useClass:DbServiceMock},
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
    typeValuesControllerService = TestBed.get(TypeValuesControllerService);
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
    spyOn(typeValuesControllerService,'typeValuesFilter').and.returnValue([{id:'1'}])
    component.getStatusEvent();
    expect(typeValuesControllerService.typeValuesFilter).toHaveBeenCalled();
  });
});
