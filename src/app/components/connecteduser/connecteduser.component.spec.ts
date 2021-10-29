import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { UserServiceEvent } from 'src/app/events/user.service.Event';
import { ConnecteduserComponent } from './connecteduser.component';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { SessionStorageService } from 'src/app/api/services/session-storage.service';
import { UserMocks } from '@mocks/userLogginMock';
import { UserModel } from 'src/app/model/user.model';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';

describe('ConnecteduserComponent', () => {
  let component: ConnecteduserComponent;
  let fixture: ComponentFixture<ConnecteduserComponent>;
  let userMocks = new UserMocks();


  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ConnecteduserComponent ],
      imports:[],
      providers:[{provide:UserServiceEvent, useClass:UserServiceEvent},
                SessionStorageService,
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
    fixture = TestBed.createComponent(ConnecteduserComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    component.ngOnInit();
    expect(component).toBeTruthy();
  });

  it('should update user status', () => {
    let userConect = new UserModel();
    userConect.user = 'Admon';
    userConect.name = 'Administrador';
    userConect.roles = [];
    userConect.company = 'XM';
    component.connectedUsers = [userConect];
    component.company = 'XM';
    component.updateUserStatus();
    expect(component.isOnline).toBeTruthy();
  });
});
