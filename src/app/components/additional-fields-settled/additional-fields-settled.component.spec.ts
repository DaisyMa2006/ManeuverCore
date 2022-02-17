import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { actionsMock } from '@mocks/actionsMock';
import { AdditionalFieldsModalsMocks } from '@mocks/additionalFieldsModalsMock';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ManeuversServiceMock } from '@mocks/servicesMock/maneuversServiceMock';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import Utils from 'src/app/utils/utils';

import { AdditionalFieldsSettledComponent } from './additional-fields-settled.component';

declare var require: any;
const $ = require('jquery');

describe('AdditionalFieldsSettledComponent', () => {
  let component: AdditionalFieldsSettledComponent;
  let fixture: ComponentFixture<AdditionalFieldsSettledComponent>;
  let additionalFieldMock = new AdditionalFieldsModalsMocks(); 
  let maneuversService: ManeuversService;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        AdditionalFieldsSettledComponent 
      ],
      imports: [
        RouterTestingModule,
        HttpModule,
        HttpClientTestingModule,
        NgbModule
      ],
      providers: [
        { provide: ManeuversService, useClass: ManeuversServiceMock },
         {provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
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
    maneuversService =  TestBed.get(ManeuversService);
    fixture = TestBed.createComponent(AdditionalFieldsSettledComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  xit('should get default filters by date and calculate starDate less 30 days', () => {
    let realFiters = component.calculateDefaultFilter(); 
    expect(realFiters).toBeDefined();
  });

  it('should sort data from highest date to lowest date', () => {
    let dataSort = component.sortingByHighestDate(additionalFieldMock.loadSettledMock());
    expect(dataSort[0].date).toBeGreaterThan(dataSort[dataSort.length - 1].date);
  });

  it('should set settledNumber in dataSelected when it data is undefined', () => {
    let settledMock = additionalFieldMock.loadSettledMock();
    component.settledNumbers = settledMock;
    component.onchangeCheckSettledNumber(settledMock[0]);
    expect(component.dataSelected.number).toEqual(settledMock[0].number);
  });

  it('should set settledNumber in dataSelected when it have diferent number', () => {
    let settledMock = additionalFieldMock.loadSettledMock();
    component.settledNumbers = settledMock;
    component.dataSelected = settledMock[3];
    component.onchangeCheckSettledNumber(settledMock[1]);
    expect(component.dataSelected.number).toEqual(settledMock[1].number);
  });

  it('should set dataSelected in undefined when dataSelected and settledNumber are equals', () => {
    let settledMock = additionalFieldMock.loadSettledMock();
    component.settledNumbers = settledMock;
    component.dataSelected = settledMock[3];
    component.onchangeCheckSettledNumber(settledMock[3]);
    expect(component.dataSelected).toBeUndefined();
  });

  it('should set filters selected for consult when startDate less than endDate', () => {
    component.startDateFilter = '2020-10-21T17:38:51';
    component.endDateFilter = '2020-10-22T17:38:51';
    component.searchSettledByDates();
    expect(component.messageError).toBeNull();
  });

  it('should not set filters selected for consult when startDate greater than endDate', () => {
    component.startDateFilter = '2020-10-22T17:38:51';
    component.endDateFilter = '2020-10-21T17:38:51';
    component.searchSettledByDates();
    expect(component.messageError).toContain('La fecha final debe ser mayor a la inicial.');
  });

  it('should show modal and test service of consignmentsByDate', () => {
    $.fn.hide = () => {}
    $.fn.modal = () => {}
    let action = JSON.parse(JSON.stringify(actionsMock[0]));
    spyOn(component, "getSettledNumbersByDates");
    component.show(action);
    expect(component.getSettledNumbersByDates).toHaveBeenCalled();
    expect(component.action).toEqual(action);
  });

  it('should test catch in service of settledNumbersByDates', () => {
    spyOn(maneuversService,'getRadicadosByDate').and.returnValue(Promise.reject(false));
    component.getSettledNumbersByDates([]);
    expect(maneuversService.getRadicadosByDate).toHaveBeenCalled();
  });

  it('should change button search when starDate is undefined', () => {
    component.startDateFilter = undefined;
    component.endDateFilter = "16/12/2020";
    component.valueChangeStartDate(undefined);
    expect(component.disabledButtonSearch).toBeTruthy();
  });

  it('should change button search when starDate is defined', () => {
    component.startDateFilter = "16/12/2020";
    component.endDateFilter = undefined;
    component.valueChangeStartDate(component.startDateFilter);
    expect(component.disabledButtonSearch).toBeTruthy();
  });

  it('should change button search when starDate and endDate is defined', () => {
    component.startDateFilter = "16/12/2020";
    component.endDateFilter = "16/12/2020";
    component.valueChangeStartDate(component.startDateFilter);
    expect(component.disabledButtonSearch).toBeFalsy();
  });

  it('should change button search when endDate is defined', () => {
    component.startDateFilter = undefined;
    component.endDateFilter = "16/12/2020";
    component.valueChangeEndDate(undefined);
    expect(component.disabledButtonSearch).toBeTruthy();
  });

  it('should change button search when endDate is undefined', () => {
    component.startDateFilter = "16/12/2020";
    component.endDateFilter = undefined;
    component.valueChangeEndDate(component.endDateFilter);
    expect(component.disabledButtonSearch).toBeTruthy();
  });

  it('should change button search when starDate and endDate is defined', () => {
    component.startDateFilter = "16/12/2020";
    component.endDateFilter = "16/12/2020";
    component.valueChangeEndDate(component.endDateFilter);
    expect(component.disabledButtonSearch).toBeFalsy();
  });

  it('should emit settled number', () => {
    component.dataSelected = "R124505";
    component.action = JSON.parse(JSON.stringify(actionsMock[0]));
    spyOn(component.addSettledNumberOfAdditionalFields, "emit");
    component.addSettledNumber();
    expect(component.addSettledNumberOfAdditionalFields.emit).toHaveBeenCalled();
  });

  it('should clear fields', () => {
    component.clearFields();
    expect(component.startDateFilter && component.endDateFilter && component.messageError).toBeNull();
    expect(component.settledNumbers).toEqual([]);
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
