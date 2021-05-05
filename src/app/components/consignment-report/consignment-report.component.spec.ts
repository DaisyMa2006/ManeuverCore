import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsignmentReportComponent } from './consignment-report.component';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpModule } from '@angular/http';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { ConvertDateFormatPipe } from 'src/app/pipe/consignments.pipe';
import { ConsignamentsMocks } from '@mocks/consignmentsMocks';
import { ActivatedRoute, convertToParamMap, Router } from '@angular/router';
import { GridModule, RowSelectEventArgs } from '@syncfusion/ej2-angular-grids';
import UtilsSecuences from 'src/app/utils/utilsSecuences';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('ConsignmentReportComponent', () => {
  let component: ConsignmentReportComponent;
  let fixture: ComponentFixture<ConsignmentReportComponent>;
  let consignmentsMocks = new ConsignamentsMocks();
  let router: Router;
  
  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        ConsignmentReportComponent,
        AssetUrlPipe,
        ConvertDateFormatPipe,
      ],
      imports: [
        RouterTestingModule,
        GridModule,
        HttpModule,
        HttpClientTestingModule
      ],
      providers: [
        ManeuversService,
        AuthenticationService,
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
        // {provide: Router, useClass: RouterStub},
        // {provide: ActivatedRoute, useValue: { 
        //   snapshot: {
        //     paramMap: convertToParamMap(
        //       {
        //         data: encodeURIComponent(JSON.stringify(consignmentsMocks.loadConsignamentMock())),
        //         dataGridReport: encodeURIComponent(JSON.stringify(consignmentsMocks.loadConsignamentMock())),
        //         consignmentId: 'C0097843',
        //       })}}},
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
    component = fixture.componentInstance;
    component.utilsSecuences = new UtilsSecuences();
    component.utilsSecuences.asignationStructFlag = () => true
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should test ngOninit', () => {
    component.dataUrlConstructor = {extras: {
        state:{ 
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

  // it('Should defined consignmentImpact', () => {
  //   let consignmentMock = dataConsignametFlows.loadConsignamentMock().slice();
  //   component.data = consignmentMock;
  //   component.openLockedAuthorization(consignmentMock[0]);
  //   expect(component.consignmentImpact).toBeDefined();
  //   fixture.destroy();
  // });
  // it('Change flag authomatization', () => {
  //   component.consignmentImpact.lockedAuthorization = false;
  //   component.QuestionThree();
  //   expect(component.consignmentImpact.lockedAuthorization).toBeTruthy();
  // });
  // it('Change flag operativeImpact', () => {
  //   component.consignmentImpact.operativeImpact = false;
  //   component.QuestionOne();
  //   expect(component.consignmentImpact.operativeImpact).toBeTruthy();
  // });
  // it('Should set recele true', () => {
  //   component.QuestionTwo({checked:true});
  //   expect(component.consignmentImpact.recele).toBeTruthy();
  // })

  // it('Should call changeReceleOrOperativeImpact from updateRecele',() => {
  //   spyOn(component,'changeReceleOrOperativeImpact');
  //   component.updateRecele();
  //   expect(component.changeReceleOrOperativeImpact).toHaveBeenCalled();
  // })
  // it('Should test changeAuthorizationOrLevelImpact',() => {
  //   const type = 1;
  //   const data = {}
  //   spyOn(component,'openLockedAuthorization')
  //   spyOn(component,'updateOperativeLevelImpact')
  //   spyOn(component,'QuestionThree')
  //   spyOn(component,'QuestionOne')
  //   component.changeAutorizationOrLevelImpact(data,type)
  //   expect(component.QuestionThree).toHaveBeenCalled();
  // })

  // it('Should test changeAuthorizationOrLevelImpact call questionOne',() => {
  //   const type = 2;
  //   const data = {}
  //   spyOn(component,'openLockedAuthorization')
  //   spyOn(component,'updateOperativeLevelImpact')
  //   spyOn(component,'QuestionThree')
  //   spyOn(component,'QuestionOne')
  //   component.changeAutorizationOrLevelImpact(data,type)
  //   expect(component.QuestionOne).toHaveBeenCalled();
  // })
  // it('Should test openLevelImpact', () => {
  //   const data = {id:'12',consecutive:'1'};
  //   component.data = [
  //     {consecutive:'1', 
  //     realStartDate:'01/01/2020', 
  //     scheduledStartDate:'01/01/2020',
  //     flagStartColor:'red', 
  //     causeRealStartDateChangeId:'12345',
  //     id:'12',
  //     realEndDate:'01/01/2020', 
  //     affectations:[{realStartDate:null, id:'33',consignmentId:'12'}],
  //     actualStatusId:'1234556',
  //     causeStatusChangeId:'111',
  //     statusChangeDate:'999',
  //     statusChangeObservation:'asdf',
  //     levelImpactId:'asdf'
  //   }];
  //   component.openLevelImpact(data)
  //   expect(component.model.Id).toEqual('12')
  //   expect(component.model.Consecutive).toEqual('1')
  //   expect(component.levelImpactValue).toEqual('asdf')
  // })
  // it('Should call changeReceleOrOperativeImpact', () => {
  //   spyOn(component,'changeReceleOrOperativeImpact')
  //   component.updateOperativeLevelImpact();
  //   expect(component.changeReceleOrOperativeImpact).toHaveBeenCalled();
  // })
  // it('Should test QuestionOne with opeartiveImpact false', () => {
  //   component.consignmentImpact = new OperativeImpactLevelModel();
  //   component.consignmentImpact.operativeImpact = true;
  //   component.QuestionOne();
  //   expect(component.consignmentImpact.operativeImpactManually).toBeFalsy()
  // })

  // it('Should test QuestionThree with lockedAuthorizationManually  false', () => {
  //   component.consignmentImpact = new OperativeImpactLevelModel();
  //   component.consignmentImpact.lockedAuthorization = true;
  //   component.QuestionThree();
  //   expect(component.consignmentImpact.lockedAuthorization).toBeFalsy()
  // })

  // it('Should test changeReceleOrOperativeImpact', () => {
  //   component.consignmentImpact = new OperativeImpactLevelModel();
  //   let data = null;
  //   component.utils = new utils();
  //   spyOn(component,'UpdateImpactOperativeLevel').and.callThrough()
  //   spyOn(component.utils,'setYearMonthDayInDate');
  //   component.consignmentImpact.date = '01/01/2020'
  //   component.changeReceleOrOperativeImpact();
  //   expect(component.utils.setYearMonthDayInDate).not.toHaveBeenCalled()
  // })

  // it('Should test changeReceleOrOperativeImpact', () => {
  //   component.consignmentImpact = new OperativeImpactLevelModel();
  //   let data = null;
  //   component.utils = new utils();
  //   spyOn(component,'UpdateImpactOperativeLevel').and.callThrough()
  //   spyOn(component.utils,'setYearMonthDayInDate');
  //   component.consignmentImpact.date = undefined
  //   component.changeReceleOrOperativeImpact();
  //   expect(component.utils.setYearMonthDayInDate).toHaveBeenCalled()
  // });

  // it('Should test service in UpdateImpactOperativeLevel method', () => {
  //   spyOn(maneuversService,'updateConsignmentImpact').and.returnValue(Promise.resolve([{id:'1'}]));
  //   component.UpdateImpactOperativeLevel({});
  //   expect(maneuversService.updateConsignmentImpact).toHaveBeenCalled()
  // });
});
