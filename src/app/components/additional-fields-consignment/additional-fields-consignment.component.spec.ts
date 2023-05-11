import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA, } from '@angular/core';
import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { ManeuversServiceMock } from '@mocks/servicesMock/maneuversServiceMock';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { ConvertDateFormatPipe } from 'src/app/pipe/consignments.pipe';
import Utils from 'src/app/utils/utils';
import { actionsMock } from '@mocks/actionsMock';
import { ActionsServiceEvent } from 'src/app/events/actions.service.Event';
import { AdditionalFieldsConsignmentComponent } from './additional-fields-consignment.component';
import { AdditionalFieldsModalsMocks } from '@mocks/additionalFieldsModalsMock';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ConsignamentsMocks } from '@mocks/consignmentsMocks';

declare var require: any;
const $ = require('jquery');

describe('AdditionalFieldsConsignmentComponent', () => {
  let component: AdditionalFieldsConsignmentComponent;
  let fixture: ComponentFixture<AdditionalFieldsConsignmentComponent>;
  let additionalFieldMock = new AdditionalFieldsModalsMocks();
  let maneuversService: ManeuversService;
  let actionsServiceEvent: ActionsServiceEvent;
  let consignamentsMocks = new ConsignamentsMocks();

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [
        AdditionalFieldsConsignmentComponent,
        ConvertDateFormatPipe,
      ],
      imports: [
        RouterTestingModule,
        HttpModule,
        HttpClientTestingModule,
        NgbModule
      ],
      providers: [
        { provide: ManeuversService, useClass: ManeuversServiceMock },
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock },
        ActionsServiceEvent,
        Utils
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    maneuversService = TestBed.get(ManeuversService);
    actionsServiceEvent = TestBed.get(ActionsServiceEvent);
    fixture = TestBed.createComponent(AdditionalFieldsConsignmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should get default filters by date and element action', () => {
    component.action = actionsMock[0];
    let realFiters = component.calculateDefaultFilter();
    expect(realFiters).toBeDefined();
  });

  it('should sort data from highest date to lowest date', () => {
    let dataSort = component.sortingByHighestDate(additionalFieldMock.loadConsignmentsMock());
    expect(dataSort[0].scheduledStartDate).toBeGreaterThan(dataSort[dataSort.length - 1].scheduledStartDate);
  });

  it('should set consignment in dataGridConsignment when it data is undefined', () => {
    let consignmentMock = additionalFieldMock.loadConsignmentsMock();
    component.consignments = consignmentMock;
    component.onchangeCheckConsignment(consignmentMock[0]);
    expect(component.dataGridConsignment.id).toEqual(consignmentMock[0].id);
  });

  it('should set consignment in dataGridConsignment when it have diferent id', () => {
    let consignmentMock = additionalFieldMock.loadConsignmentsMock();
    component.consignments = consignmentMock;
    component.dataGridConsignment = consignmentMock[3];
    component.onchangeCheckConsignment(consignmentMock[1]);
    expect(component.dataGridConsignment.id).toEqual(consignmentMock[1].id);
  });

  it('should set dataGridConsignment in undefined when dataGridConsignment and consignment are equals', () => {
    let consignmentMock = additionalFieldMock.loadConsignmentsMock();
    component.consignments = consignmentMock;
    component.dataGridConsignment = consignmentMock[3];
    component.onchangeCheckConsignment(consignmentMock[3]);
    expect(component.dataGridConsignment).toBeUndefined();
  });

  it('should set filters selected for consult when startDate less than endDate', () => {
    component.action = actionsMock[0];
    component.startDateFilter = new Date(2020,12,21);
    component.endDateFilter = new Date(2020,12,22);
    component.searchConsignmentsByDates();
    expect(component.messageError).toBeNull();
  });

  it('should not set filters selected for consult when startDate greater than endDate', () => {
    component.action = actionsMock[0];
    component.startDateFilter = new Date(2020,12,22);
    component.endDateFilter = new Date(2020,12,21);
    component.searchConsignmentsByDates();
    expect(component.messageError).toContain('La fecha final debe ser mayor a la inicial.');
  });

  it('should show modal and test service of consignmentsByDate', () => {
    $.fn.hide = () => { }
    $.fn.modal = () => { }
    let action = JSON.parse(JSON.stringify(actionsMock[0]));
    let panel = "maneuvers";
    spyOn(component, "getConsignmentsByDates");
    spyOn(maneuversService, 'getConsignmentsByDate').and.returnValue(Promise.resolve(consignamentsMocks.loadConsignamentMock()))
    component.show(action, panel);
    expect(component.getConsignmentsByDates).toHaveBeenCalled();
    expect(component.action).toEqual(action);
  });

  it('should test catch in service of consignmentsByDate', () => {
    spyOn(maneuversService, 'getConsignmentsByDate').and.returnValue(Promise.reject({ status: 'Prueba', statusText: 'Prueba de catch' }));
    component.getConsignmentsByDates([]);
    expect(maneuversService.getConsignmentsByDate).toHaveBeenCalled();
  });

  it('should change button search when starDate is undefined', () => {
    component.startDateFilter = undefined;
    component.endDateFilter = new Date(2020,12,16);
    component.valueChangeStartDate(null);
    expect(component.disabledButtonSearch).toBeTruthy();
  });

  it('should change button search when starDate is defined', () => {
    component.startDateFilter = new Date(2020,12,16);
    component.endDateFilter = undefined;
    component.valueChangeStartDate(component.startDateFilter);
    expect(component.disabledButtonSearch).toBeTruthy();
  });

  it('should change button search when starDate and endDate is defined', () => {
    component.startDateFilter = new Date(2020,12,16);
    component.endDateFilter = new Date(2020,12,16);
    component.valueChangeStartDate(component.startDateFilter);
    expect(component.disabledButtonSearch).toBeFalsy();
  });

  it('should change button search when endDate is defined', () => {
    component.startDateFilter = undefined;
    component.endDateFilter = new Date(2020,12,16);
    component.valueChangeEndDate(undefined);
    expect(component.disabledButtonSearch).toBeTruthy();
  });

  it('should change button search when endDate is undefined', () => {
    component.startDateFilter = new Date(2020,12,16);
    component.endDateFilter = undefined;
    component.valueChangeEndDate(component.endDateFilter);
    expect(component.disabledButtonSearch).toBeTruthy();
  });

  it('should change button search when starDate and endDate is defined', () => {
    component.startDateFilter = new Date(2020,12,16);
    component.endDateFilter = new Date(2020,12,16);
    component.valueChangeEndDate(component.endDateFilter);
    expect(component.disabledButtonSearch).toBeFalsy();
  });

  it('should emit consignment when panel is defined', () => {
    component.dataGridConsignment = "C0019232";
    component.panel = "maneuvers";
    component.action = JSON.parse(JSON.stringify(actionsMock[0]));
    spyOn(component.addConsignmentAdditionalFields, "emit");
    component.addConsignment();
    expect(component.addConsignmentAdditionalFields.emit).toHaveBeenCalledWith({ "consignment": component.dataGridConsignment, "positionAction": component.action.position });
  });

  it('should emit consignment when panel is undefined', () => {
    component.dataGridConsignment = "C0019232";
    component.panel = undefined;
    component.action = JSON.parse(JSON.stringify(actionsMock[0]));
    spyOn(actionsServiceEvent, "aditionalFields");
    component.addConsignment();
    expect(actionsServiceEvent.aditionalFields).toHaveBeenCalledWith({ "consignment": component.dataGridConsignment, "positionAction": component.action.position });
  });

  it('should clear fields', () => {
    component.clearFields();
    expect(component.startDateFilter && component.endDateFilter && component.messageError).toBeNull();
    expect(component.consignments).toEqual([]);
    expect(component.disabledButtonSearch).toBeTruthy();
  });

  it('should change value of cardFilterCollapsed', () => {
    component.cardFiltersCollapsed = true;
    component.collapseCardFilter();
    expect(component.cardFiltersCollapsed).toBeFalsy();
  });

  it('should begin', () => {
    let args = {
      requestType: 'filtering',
      currentFilteringColumn: 'current',
      columns: [
        {
          operator: '',
          field: 'typeId'
        }
      ]
    }
    component.begin(args);
    expect(args.columns[0].operator).toEqual('startswith');
  });
});
