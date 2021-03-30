import { DatePipe } from '@angular/common';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { ReceleMocks } from '@mocks/receleMock';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { of, throwError } from 'rxjs';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { ReceleService } from 'src/app/api/services/sio/recele.service';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import { ReceleContentComponent } from '../recele-content/recele-content.component';

import { ReceleReportsComponent } from './recele-reports.component';

describe('ReceleReportsComponent', () => {
  let component: ReceleReportsComponent;
  let fixture: ComponentFixture<ReceleReportsComponent>;
  let receleService: ReceleService;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        ReceleReportsComponent,
        ReceleContentComponent
      ],
      imports: [
        HttpModule,
        HttpClientTestingModule,
        RouterTestingModule,
      ],
      providers: [
        AuthenticationService,
        LoadingScreenService,
        SioAlertService,
        ReceleService,
        DatePipe,
        {provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReceleReportsComponent);
    component = fixture.componentInstance;
    component.receleContent = TestBed.createComponent(ReceleContentComponent).componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load service recele', () => {
    receleService =  TestBed.get(ReceleService);
    let receles = new ReceleMocks();
    spyOn(component.receleContent,'jsonReceleForParts');
    spyOn(receleService, 'getValuesByDate').and.returnValue(of(receles.loadReceleMock()));
    component.serviceReceleByDate('2020-11-16');
    expect(component.receleData).toEqual(receles.loadReceleMock());
  });

  it('should load service recele error', () => {
    receleService =  TestBed.get(ReceleService);
    let receles = new ReceleMocks();
    spyOn(component.receleContent,'jsonReceleForParts');
    spyOn(component,'userMessages');
    spyOn(receleService, 'getValuesByDate').and.returnValue(throwError({ error: 'error' }));
    component.serviceReceleByDate('2020-11-16');
    expect(component.userMessages).toHaveBeenCalled();
  });

  it('should load service recele in null', () => {
    receleService =  TestBed.get(ReceleService);
    let receles = new ReceleMocks();
    spyOn(component.receleContent,'jsonReceleForParts');
    spyOn(receleService, 'getValuesByDate').and.returnValue(of(receles.loadReceleNullMock()));
    component.serviceReceleByDate('2020-11-16');
    expect(component.receleData).toEqual(null);
  });

  it('change page in recele', () => {
    receleService =  TestBed.get(ReceleService);
    let receles = new ReceleMocks();
    const object = {'currentPage': 2} 
    spyOn(component.receleContent,'jsonReceleForParts');
    spyOn(receleService, 'getValuesByDate').and.returnValue(of(receles.loadReceleMock()));
    component.serviceReceleByDate('2020-11-16');
    component.click(object);
    expect(component.receleDataDay).toEqual(component.receleData[1]);
  });

  it('change last page in recele', () => {
    receleService =  TestBed.get(ReceleService);
    let receles = new ReceleMocks();
    const object = {'currentPage': 2} 
    spyOn(component.receleContent,'jsonReceleForParts');
    spyOn(receleService, 'getValuesByDate').and.returnValue(of(receles.loadReceleMock()));
    component.serviceReceleByDate('2020-11-16');
    component.click(object);
    expect(component.receleDataDay).toEqual(component.receleData[1]);
  });

  it('change date in recele', () => {
    receleService =  TestBed.get(ReceleService);
    let receles = new ReceleMocks();
    const object = {'currentPage': 2} 
    spyOn(component.receleContent,'jsonReceleForParts');
    spyOn(receleService, 'getValuesByDate').and.returnValue(of(receles.loadReceleMock()));
    component.searchReceleByDate(new Date());
    expect(component.receleData).toEqual(receles.loadReceleMock());
  });
  
  it('set message notification in recele', () => {
    component.userMessages('error', 'Result unit test');
  });

  it('set changeEditModen in recele', () => {
    component.modeEdit = false;
    component.changeEditMode();
    expect(component.modeEdit).toEqual(true);
  });

  it('set clearForm in recele', () => {
    component.modeEdit = true;
    component.clearForm();
    expect(component.modeEdit).toEqual(false);
  });
});
