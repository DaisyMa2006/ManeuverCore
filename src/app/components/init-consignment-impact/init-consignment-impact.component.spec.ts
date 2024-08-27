import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { AuthenticationService } from '@auth/authentication.service';
import { environment } from '@environments/environment';
import { ExceptionLogBitacoraService } from '@services/sio/exception-log-bitacora.service';
import { LoadingScreenService } from '@services/sio/loading-screen.service';
import { ManeuversService } from '@services/sio/maneuvers.service';
import { SioAlertService } from '@shared/services/sio-alerts.service';
import { maneuversMocksService } from '@utils/mocks/maneuversMocks';
import { BitacoraControllerServiceMock } from '@utils/mocks/servicesMock/bitacoraMockService';
import * as moment from 'moment';
import { of, throwError } from 'rxjs';

import { InitConsignmentImpactComponent } from './init-consignment-impact.component';

fdescribe('InitConsignmentImpactComponent', () => {
  let component: InitConsignmentImpactComponent;
  let fixture: ComponentFixture<InitConsignmentImpactComponent>;
  let dataConsignamet = new maneuversMocksService();
  let sioAlertService: SioAlertService;
  let maneuversService: ManeuversService;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InitConsignmentImpactComponent ],
      imports: [
        RouterTestingModule,
        HttpModule,
        HttpClientTestingModule
      ],
      providers: [
        ManeuversService,
        LoadingScreenService,
        SioAlertService,
        AuthenticationService,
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
    fixture = TestBed.createComponent(InitConsignmentImpactComponent);
    component = fixture.componentInstance;
    sioAlertService = TestBed.get(SioAlertService);
    maneuversService = TestBed.get(ManeuversService);
    const mockLocalStorage = {
      getItem: (key: any): any => {
        let resp = JSON.stringify({ "id":"191", "name":"SIO-Pruebas01",  "roles":"SIO_Administrador_XM,SIO_OP_Administrador_XM,Normales,MDC-INTEGRACIONES,AGENTES", "unique_name":"SIO-Pruebas01"});
        return resp;
      }
    };
    spyOn(localStorage, 'getItem').and.callFake(mockLocalStorage.getItem);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('validated showNotification whit impact', fakeAsync(() => {
    component.dataConsignmentsFiltered = [{}];
    const date = moment().format("DD/MM/YYYY");
    let dataConsignments = dataConsignamet.loadConsignamentMock().slice();
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve({value:true}));
    spyOn(maneuversService, 'updateConsignmentsAutomatic').and.returnValue(of(true));
    dataConsignments[0].consignmentImpact.operativeImpact = true;
    dataConsignments[0].scheduledStartDate = moment().format("YYYY-DD-MMTHH:mm:ss");
    dataConsignments[0].scheduledEndDate = moment().add(8,'h').format("YYYY-DD-MMTHH:mm:ss");
    dataConsignments[0].actualStatusId  = environment.type_values.statusConsignmentApproved;
    dataConsignments[0].realStartDate = null;
    dataConsignments[0].realEndDate = null;
    component.showNotification(true,dataConsignments,date);
    fixture.detectChanges();
    expect(component.dataConsignmentsFiltered.length).toBeGreaterThan(0);
  }));

  it('validated showNotification whit impact error', fakeAsync(() => {
    component.dataConsignmentsFiltered = [{}];
    const date = moment().format("DD/MM/YYYY");
    let dataConsignments = dataConsignamet.loadConsignamentMock().slice();
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve({value:true}));
    spyOn(maneuversService, 'updateConsignmentsAutomatic').and.returnValue(throwError({ status: 400 }));
    dataConsignments[0].consignmentImpact.operativeImpact = true;
    dataConsignments[0].scheduledStartDate = moment().format("YYYY-DD-MMTHH:mm:ss");
    dataConsignments[0].scheduledEndDate = moment().add(8,'h').format("YYYY-DD-MMTHH:mm:ss");
    dataConsignments[0].actualStatusId  = environment.type_values.statusConsignmentApproved;
    dataConsignments[0].realStartDate = null;
    dataConsignments[0].realEndDate = null;
    component.showNotification(true,dataConsignments,date);
    fixture.detectChanges();
    expect(component.dataConsignmentsFiltered.length).toBeGreaterThan(0);
  }));

  it('validated message notification in updateConsigmentsAndAffectations', () => {
    component.dataConsignmentsFiltered = [];
    component.updateConsigmentsAndAffectations();
    expect(component.dataConsignmentsFiltered.length).toEqual(0);
  });

  it('validated dividirArray', () => {
    const result = component.dividirArray([{},{},{},{}]);
    expect(result.length).toEqual(2);
  });

  it('validated showNotification no impact',() => {
    component.dataConsignmentsFiltered = [{}];
    const date = moment().format("DD/MM/YYYY");
    let dataConsignments = dataConsignamet.loadConsignamentMock().slice();
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve({value:true}));
    spyOn(maneuversService, 'updateConsignmentsAutomatic').and.returnValue(of(true));
    dataConsignments[0].consignmentImpact.operativeImpact = false;
    dataConsignments[0].scheduledStartDate = moment().format("YYYY-DD-MMTHH:mm:ss");
    dataConsignments[0].scheduledEndDate = moment().add(8,'h').format("YYYY-DD-MMTHH:mm:ss");
    dataConsignments[0].actualStatusId  = environment.type_values.statusConsignmentApproved;
    dataConsignments[0].affectations[2].scheduledStartDate =  moment().format("YYYY-DD-MMTHH:mm:ss");
    dataConsignments[0].affectations[2].scheduledEndDate = moment().add(8,'h').format("YYYY-DD-MMTHH:mm:ss");
    dataConsignments[0].affectations[2].realStartDate = null;
    dataConsignments[0].affectations[2].realEndDate = null;
    dataConsignments[0].realStartDate = null;
    dataConsignments[0].realEndDate = null;
    component.showNotification(false,dataConsignments,date);
    expect(component.dataConsignmentsFiltered.length).toBeGreaterThan(0);
  });
});
