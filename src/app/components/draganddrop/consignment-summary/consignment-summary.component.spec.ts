import { DatePipe } from '@angular/common';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { ConvertDateDDMMYYYY, ConvertDateFormatPipe, ReplacePipe } from 'src/app/pipe/consignments.pipe';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import { consignmentsGroupListMocks } from '@mocks/consignmentsMocks';
import { ConsignmentSummaryComponent } from './consignment-summary.component';
import { of, throwError } from 'rxjs';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

describe('ConsignmentSummaryComponent', () => {
  let component: ConsignmentSummaryComponent;
  let fixture: ComponentFixture<ConsignmentSummaryComponent>;
  let maneuversService: ManeuversService;
  let service: AuthenticationService;
  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ConsignmentSummaryComponent,
        AssetUrlPipe,
        ConvertDateFormatPipe,
        ConvertDateDDMMYYYY,
        ReplacePipe],
      imports: [RouterTestingModule,
        HttpModule,
        HttpClientTestingModule,
        NgbModule],
      providers: [DatePipe,
        SioAlertService,
        AuthenticationService,
        LoadingScreenService,
        ManeuversService,
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ],
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConsignmentSummaryComponent);
    maneuversService = TestBed.get(ManeuversService);
    service = TestBed.get(AuthenticationService);
    service.user = () => {      
      return { id: 1, name: "Pepito", roles: []};
    };
    component = fixture.componentInstance;
    component.dataListConsigment = []
    component.validated = [];
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('consigmentDatesForAffectation', () => {
    component.consigmentDatesForAffectation(consignmentsGroupListMocks);
    expect(component.dataListConsigment).toBeDefined();
  });

  it('changeConsignmentFlags option 1', () => {
    component.dataListConsigment = consignmentsGroupListMocks;
    spyOn(maneuversService,'updateFlags').and.returnValue(of(true));
    component.changeConsignmentFlags(consignmentsGroupListMocks[0], 1);
    expect(maneuversService.updateFlags).toHaveBeenCalled();
  });

  it('changeConsignmentFlags option 2', () => {
    component.dataListConsigment = consignmentsGroupListMocks;
    spyOn(maneuversService,'updateFlags').and.returnValue(of(true));
    component.changeConsignmentFlags(consignmentsGroupListMocks[0], 2);
    expect(maneuversService.updateFlags).toHaveBeenCalled();
  });

  it('changeConsignmentFlags option 3', () => {
    component.dataListConsigment = consignmentsGroupListMocks;
    spyOn(maneuversService,'updateFlags').and.returnValue(of(true));
    component.changeConsignmentFlags(consignmentsGroupListMocks[0], 3);
    expect(maneuversService.updateFlags).toHaveBeenCalled();
  });

  it('changeConsignmentFlags option 3 with error', () => {
    spyOn(maneuversService,'updateFlags').and.returnValue(throwError(false));
    component.changeConsignmentFlags(consignmentsGroupListMocks[0], 3);
    expect(maneuversService.updateFlags).toHaveBeenCalled();
  });

  it('collapseCardConsignments', () => {
  component.cardConsignmentsCollapsed = true;
    component.collapseCardConsignments();
    expect(component.cardConsignmentsCollapsed).toEqual(false);
  });
});
