import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ConsignmentReportComponent } from './consignment-report.component';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpModule } from '@angular/http';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { ConvertDateFormatPipe, ReplacePipe } from 'src/app/pipe/consignments.pipe';
import { ConsignamentsMocks } from '@mocks/consignmentsMocks';
import { ActivatedRoute, convertToParamMap, Router } from '@angular/router';
import { GridModule, RowSelectEventArgs } from '@syncfusion/ej2-angular-grids';
import UtilsSecuences from 'src/app/utils/utilsSecuences';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { DatePipe } from '@angular/common';
import { SignalRService } from 'src/app/events/signalr.service';
import { SignalrRecelePI } from 'src/app/events/signalrRecelePI.service';
import { AuthenticationMock } from '@utils/mocks/authenticationMock';
import { FlowService } from '@services/sio/flow.service';
import { flowsMock } from '@utils/mocks/eventsMock';

describe('ConsignmentReportComponent', () => {
  let component: ConsignmentReportComponent;
  let fixture: ComponentFixture<ConsignmentReportComponent>;
  let consignmentsMocks = new ConsignamentsMocks();
  let dataConsignametFlows = new ConsignamentsMocks();
  let router: Router;
  let maneuversService: ManeuversService;
  let flowService: FlowService;
  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [
        ConsignmentReportComponent,
        AssetUrlPipe,
        ConvertDateFormatPipe,
        ReplacePipe
      ],
      imports: [
        RouterTestingModule,
        GridModule,
        HttpModule,
        HttpClientTestingModule
      ],
      providers: [
        ManeuversService,
        DatePipe,
        SignalRService,
        SignalrRecelePI,
        FlowService,
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock },
        { provide: AuthenticationService, useClass: AuthenticationMock }
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConsignmentReportComponent);
    router = TestBed.get(Router);
    maneuversService = TestBed.get(ManeuversService);
    flowService = TestBed.get(FlowService);
    component = fixture.componentInstance;
    component.utilsSecuences = new UtilsSecuences();
    const serviceSignal: SignalRService = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback('foo');
    }
    const signalrRecelePI: SignalrRecelePI = TestBed.get(SignalrRecelePI);
    signalrRecelePI.broadCastListener = function (any, callback, component) {
      callback({data:[{isOk:true}]});
    }
    component.utilsSecuences.asignationStructFlag = () => true;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should test ngOninit', () => {
    component.dataUrlConstructor = {
      extras: {
        state: {
          panel: 'maneuvers',
          consignmentId: 'C0097843',
          data: encodeURIComponent(JSON.stringify(consignmentsMocks.loadConsignamentMock()[0])),
          dataGridReport: encodeURIComponent(JSON.stringify(consignmentsMocks.loadConsignamentMock())),
          dateConsult: '05-05-2021'
        }
      }
    }
    component.ngOnInit();
    expect(component).toBeTruthy();
  });

  it('should load rowIndex and dataConsultConsignment', () => {
    let dataGrid = JSON.parse(JSON.stringify(consignmentsMocks.loadConsignamentMock()));
    component.consecutiveConsignment = 'C0097843';
    component.functionGrid(dataGrid);
    expect(component.rowIndex.length).toEqual(1);
    expect(component.dataConsultConsignment).toEqual(dataGrid);
  });

  it('should select row in grid', () => {
    let args: RowSelectEventArgs;
    args = { data: new Object }
    args.data = JSON.parse(JSON.stringify(consignmentsMocks.loadConsignamentMock()[0]));
    component.dataConsultConsignment = JSON.parse(JSON.stringify(consignmentsMocks.loadConsignamentMock()));
    component.rowSelected(args);
    expect(component.agent).toEqual(args.data['element'].companyShortName);
    expect(component.entryType).toEqual(args.data['entryTypeId']);
    expect(component.origin).toEqual(args.data['maintenanceOrigin']);
  });

  it('should order data', () => {
    let data = [];
    for (let i = 0; i < 2; i++) {
      data.push(JSON.parse(JSON.stringify(consignmentsMocks.loadConsignamentMock()[0])));
      if (i == 1) {
        data.push(JSON.parse(JSON.stringify(consignmentsMocks.loadConsignamentMock()[0])));
        data[i].scheduledStartDate = "2013-08-16T08:00:00";
      }
    }
    let dataOrder = component.functionOrder(data);
    expect(dataOrder[0].scheduledStartDate).toContain("2013-08-15T08:00:00");
  });

  it('should redirect to link', () => {
    spyOn(router, 'navigate');
    component.purl = null;
    component.redirectLink();
    expect(router.navigate).toHaveBeenCalledWith([component.purl]);
  });

  it('should set fields for show modal flows when group = 0', () => {
    let consignment = JSON.parse(JSON.stringify(consignmentsMocks.loadConsignamentMock()[0]))
    component.modalFlows(consignment.flows, consignment, consignment.consecutive, 0)
    expect(component.tittleConsecutive).toEqual(consignment.consecutive);
    expect(component.modalFlow.data).toEqual(consignment);
    expect(component.modalFlow.flows).toEqual(consignment.flows);
  });

  it('should set fields for show modal flows when group is diferent of 0', () => {
    let consignment = JSON.parse(JSON.stringify(consignmentsMocks.loadConsignamentMock()[0]))
    component.modalFlows(consignment.flows, consignment, consignment.consecutive, 1)
    expect(component.tittleConsecutive).toEqual(1);
    expect(component.modalFlow.data).toEqual(consignment);
    expect(component.modalFlow.flows).toEqual(consignment.flows);
  });

  it('Should defined consignmentImpact QuestionOne', () => {
    let consignmentMock = dataConsignametFlows.loadConsignamentMock().slice();
    spyOn(maneuversService, 'updateConsignmentImpact').and.returnValue(Promise.resolve('ok'));
    component.data = consignmentMock;
    component.changeLevelImpactEvent(consignmentMock[0], consignmentMock, '06/03/2021 07:43');
    expect(maneuversService.updateConsignmentImpact).toHaveBeenCalled();
  });

  it('Should updataDataGride', () => {
    let consignmentMock = dataConsignametFlows.loadConsignamentMock().slice();
    component.dataGridReport = consignmentMock;
    component.updataDataGrid(consignmentMock[0]);
    expect(component.dataGridReport).toEqual(consignmentMock);
  });

  it('Should defined consignmentImpact error service', () => {
    let consignmentMock = dataConsignametFlows.loadConsignamentMock().slice();
    spyOn(maneuversService, 'updateConsignmentImpact').and.returnValue(Promise.reject('false'));
    component.data = consignmentMock;
    component.changeLevelImpactEvent(consignmentMock[0], consignmentMock, '06/03/2021 07:43');
    expect(maneuversService.updateConsignmentImpact).toHaveBeenCalled();
  });

  it('Should open modal', () => {
    const childComponent = jasmine.createSpyObj('createManeuver', ['showModal']);
    component.createManeuver = childComponent;
    component.modalCreateManeuver({});
    expect(component.createManeuver.showModal).toHaveBeenCalled();
  });

  it('Should open modal associate group', () => {
    const childComponent = jasmine.createSpyObj('$selectGroup', ['showModal']);
    component.$selectGroup = childComponent;
    component.openAsociationGroup({});
    expect(component.$selectGroup.showModal).toHaveBeenCalled();
  });

  it('Should emit new flow', () => {
    component.dataGridReport = [{ id: 5, flows: [] }]
    component.newFlowEmit({ consignmentId: 5 });
    expect(component.dataGridReport.length).toBeGreaterThan(0);
  });

  it('Should redirect', () => {
    component.redirectTo({ id: 5, flowConsignmentGroup: { groupNumber: 50 }, actualStatus: { id: 1 } }, { flowId: 25 });
    expect(component).toBeTruthy();
  });

  it('Should call action', () => {
    component.actionBegin({ requestType: 'sorting', direction: 'direction' });
    expect(component.actionOrderDirection).toEqual('direction');
  });

  it('should enable button for pre authorization flows', () => {
    let flows = flowsMock.slice();
    component.enablePreAuthorization(flows);
    expect(component.enableRowPreAuthorization).toBeTruthy();
  });

  it('should pre authorization all flows of the consignment', () => {
    let consignment = dataConsignametFlows.loadConsignamentMock().slice()[0];
    spyOn(flowService, 'updatePreauthorizationByAction').and.returnValue(Promise.resolve());
    component.preAuthorizationFlowsByConsigment(consignment, 'Ninguna');
    expect(flowService.updatePreauthorizationByAction).toHaveBeenCalled();
  });

  it('should not pre authorization all flows of the consignment', () => {
    let consignment = dataConsignametFlows.loadConsignamentMock().slice()[0];
    spyOn(flowService, 'updatePreauthorizationByAction').and.returnValue(Promise.reject({status: 500}));
    component.preAuthorizationFlowsByConsigment(consignment, 'Ninguna');
    expect(flowService.updatePreauthorizationByAction).toHaveBeenCalled();
  });
});
