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

describe('ConsignmentReportComponent', () => {
  let component: ConsignmentReportComponent;
  let fixture: ComponentFixture<ConsignmentReportComponent>;
  let consignmentsMocks = new ConsignamentsMocks();
  let router: Router;
  let route: ActivatedRoute;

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
        HttpModule
      ],
      providers: [
        {provide: ActivatedRoute, useValue: { 
          snapshot: {
            paramMap: convertToParamMap(
              {
                data: encodeURIComponent(JSON.stringify(consignmentsMocks.loadConsignamentMock())),
                dataGridReport: encodeURIComponent(JSON.stringify(consignmentsMocks.loadConsignamentMock())),
                consignmentId: 'C0097843',
              })}}},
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
    route = TestBed.get(ActivatedRoute);
    component = fixture.componentInstance;
    component.utilsSecuences = new UtilsSecuences();
    component.utilsSecuences.asignationStructFlag = () => true
    fixture.detectChanges();
  });

  it('should create', () => {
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
});
