import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ConsignmentGroupGridComponent } from './consignment-group-grid.component';
import { ConvertDateFormatPipe } from '../../../pipe/consignments.pipe';
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { ManeuversServiceMock } from '@mocks/servicesMock/maneuversServiceMock';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { HttpModule } from '@angular/http';
import { HttpClientModule } from '@angular/common/http'
import { FlowService } from 'src/app/api/services/sio/flow.service';
import { FlowServiceMock } from '@mocks/servicesMock/flowServiceMock';
import { ElementPartnerControllerService } from 'src/app/db/controller/elementpartner.controller.service';
import { DatePipe } from '@angular/common';
import { DbService } from 'src/app/db/indexeddb.service';
import { DbServiceMock } from '@mocks/servicesMock/DbServiceMock';
import { Router, RouterModule } from '@angular/router';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { EventManeuverServiceEvent } from 'src/app/events/events-maneuver.service.Event';
import { ConsignamentsMocks } from '@mocks/consignmentsMocks';
import { FlowsMocks } from '@mocks/flowMock';
import { ManeuverStateTracker } from 'src/app/api/services/sio/maneuver-state-tracker.service';
import { environment } from 'src/environments/environment';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { AuthenticationMock } from '@utils/mocks/authenticationMock';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { elementsIndexDbMock, elementsMock } from '@utils/mocks/elementsMock';

describe('ConsignmentGroupGridComponent', () => {
  let component: ConsignmentGroupGridComponent;
  let fixture: ComponentFixture<ConsignmentGroupGridComponent>;
  let maneuversService: ManeuversService;
  let consignamentsMocks = new ConsignamentsMocks;
  let flowsMock = new FlowsMocks;
  let service: AuthenticationService;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ConsignmentGroupGridComponent,ConvertDateFormatPipe,  AssetUrlPipe ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ],
      providers:[DatePipe,
                ElementPartnerControllerService,
                EventManeuverServiceEvent,
                ManeuversService,
                ManeuverStateTracker,
                //  { provide: ManeuversService, useClass: ManeuversServiceMock },
                { provide: AuthenticationService, useClass: AuthenticationMock },
                { provide: FlowService, useClass: FlowServiceMock },
                { provide: DbService, useClass: DbServiceMock },
                { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
              ],
      imports: [HttpModule, HttpClientModule, NgbModule, RouterModule.forRoot([], { relativeLinkResolution: 'legacy' }),]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConsignmentGroupGridComponent);
    maneuversService = TestBed.get(ManeuversService);
    service = TestBed.get(AuthenticationService);
    service.user = () => {      
      return { id: 1, name: "Pepito", roles: []};
    };
    component = fixture.componentInstance;
    component.consignmentGroupGrid = []
    component.validated = [];
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should test ngOninit', () => {
    component.consignmentGroupGrid = {
      consignmentId: 'C0097843', 
      consignmentGroup: 0, 
      flowId: '69d7135c-746c-4726-1f70-08d7fb12b2b5', 
      dateFilter: '2020-12-30T09:36',
      actualStatusConsignment: 'ac652d90-474a-49c2-ac66-70d158202f25'
    };
    component.flow = {};
    component.ngOnInit();
    expect(component).toBeTruthy();
  });

  it('should test load grid in create when service return then', () => {
    let consignment = JSON.parse(JSON.stringify(consignamentsMocks.loadConsignamentMock()));
    spyOn(maneuversService, 'getConsigmentsGroup').and.returnValue(Promise.resolve(consignment));
    component.loadGridInCreate();
    expect(maneuversService.getConsigmentsGroup).toHaveBeenCalled();
  });

  it('should test load grid in create when service return catch', () => {
    spyOn(maneuversService,'getConsigmentsGroup').and.returnValue(Promise.reject({status: 500}));
    component.loadGridInCreate();
    expect(maneuversService.getConsigmentsGroup).toHaveBeenCalled();
  });

  it('should get elements by consignment', () => {
    let consignment = JSON.parse(JSON.stringify(consignamentsMocks.loadConsignamentMock()));
    let event = {data: {affectations: consignment[0].affectations}};
    component.getElementsByConsignmentId(event);
    expect(component.detail.length).toBeGreaterThanOrEqual(0);
  });

  it('should test setAffectationInAsociatedElement method', () => {
    component.partnersElements = elementsMock.slice();
    let data = [{elementId: 'Aso2110', element: elementsIndexDbMock.slice()[1]}]
    component.setAffectationInAsociatedElement(data);
    expect(component.partnersElements.length).toBeGreaterThan(0);
  });

  it('should get lower date', () => {
    let consignment = JSON.parse(JSON.stringify(consignamentsMocks.loadConsignamentMock()));
    component.dateConsignment = '2013-08-16T08:00:00';
    let lowerDate = component.getLowerDate(consignment);
    expect(lowerDate).toEqual('2013-08-17T08:00:00');
  });

  it('should collapse cardFilter', () => {
    component.cardFiltersCollapsed = false;
    component.collapseCardFilter();
    expect(component.cardFiltersCollapsed).toBeTruthy();
  });

  it('should set associated elements with affectation', () => {
    spyOn(maneuversService, 'getConsigmentsGroup').and.returnValue(Promise.resolve(JSON.parse(JSON.stringify(consignamentsMocks.loadConsignamentMock()))));
    component.partnersElements = [];
    component.consignmentGroupGrid = {flowId: '0c95ce9c-9544-496b-4f1f-08d7f76b91db'};
    component.setAsociatedElementsAndAffectations(JSON.parse(JSON.stringify(flowsMock.loadFlowMock())));
    expect(component.partnersElements.length).toBeGreaterThanOrEqual(0);
  });

  it('should test service when return catch', () => {
    spyOn(maneuversService,'getConsigmentsGroup').and.returnValue(Promise.reject({status: 500}));
    component.setAsociatedElementsAndAffectations(JSON.parse(JSON.stringify(flowsMock.loadFlowMock())));
    expect(maneuversService.getConsigmentsGroup).toHaveBeenCalled();
  });

  it('should open consignmentReportModal', () => {
    let maneuverStateTracker: ManeuverStateTracker;
    maneuverStateTracker = TestBed.get(ManeuverStateTracker);
    let eventManeuverServiceEvent: EventManeuverServiceEvent;
    eventManeuverServiceEvent = TestBed.get(EventManeuverServiceEvent);
    spyOn(maneuverStateTracker, 'GetManeuverEditing').and.returnValue(true);
    spyOn(eventManeuverServiceEvent, 'openModalConfirmationExitSidebar');
    let data = [{consecutive: 'C03452354'}];
    component.openconsignmentReportModal(data,data);
    expect(eventManeuverServiceEvent.openModalConfirmationExitSidebar).toHaveBeenCalled();
  });
  
  it('should open consignmentReportModal', () => {
    let maneuverStateTracker: ManeuverStateTracker;
    maneuverStateTracker = TestBed.get(ManeuverStateTracker);
    let router: Router;
    router = TestBed.get(Router);
    spyOn(maneuverStateTracker, 'GetManeuverEditing').and.returnValue(false);
    spyOn(router, 'navigateByUrl');
    let data = [{consecutive: 'C03452354'}];
    component.openconsignmentReportModal(data,data);
    expect(router.navigateByUrl).toHaveBeenCalled();
  });

  it('should get permission', () => {
    let permissions = component.permissions;
    expect(permissions).toBeDefined();
  });

  it('should test hasPermission method', () => {
    spyOn(service, "hasUserPermissions").and.returnValue(true);
    component.hasPermission(environment.permissions.AGRUPAR_CONSIGNACIONES);
    expect(service.hasUserPermissions).toHaveBeenCalled();
  });

  it('should validate role', () => {
    spyOn(service, "hasUserRoles").and.returnValue(true);
    component.hasRole(environment.rolEditFlow);
    expect(service.hasUserRoles).toHaveBeenCalled();
  });

  it('should test validateDatesInAffectation method', () => {
    component.dateFilter = "2021-09-24";
    let validate = component.validateDatesInAffectation("2021-09-25");
    expect(validate).toBeTruthy();
  });
});
