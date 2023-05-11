import {ComponentFixture, TestBed} from '@angular/core/testing';

import {SeguimientoCnoComponent} from './seguimiento-cno.component';
import {HttpClientTestingModule, HttpTestingController} from '@angular/common/http/testing';
import {LoadingScreenService} from '@services/sio/loading-screen.service';
import {FollowUpService} from '@services/sio/follow-up.service';
import {GridAllModule, GridModule, RowSelectEventArgs, ToolbarItems} from '@syncfusion/ej2-angular-grids';
import {DialogComponent} from '@syncfusion/ej2-angular-popups';
import {NgbModule} from '@ng-bootstrap/ng-bootstrap';
import {ModalSeguimientoCnoComponent} from '@components/modal-seguimiento-cno/modal-seguimiento-cno.component';
import * as moment from 'moment';
import {of} from 'rxjs';
import {finalize} from 'rxjs/operators';
import {CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA} from '@angular/core';
import {LoadingScreenServiceMock} from '@mocks/servicesMock/LoadingScreenService.Mock';
import {DateComponent} from '@components/date/date.component';
import {SioAlertService} from '@shared/services/sio-alerts.service';
import {HttpModule} from '@angular/http';
import {AuthenticationService} from '@auth/authentication.service';
import {AuthenticationMock} from '@mocks/authenticationMock';
import {ElementControllerService} from '../../../../db/controller/element.controller.service';
import {ElementControllerServiceMock} from '@mocks/servicesMock/elementControllerServiceMock';
import {ElementsServiceEvent} from '../../../../events/elements.service.event';
import {elementsMock} from '@mocks/elementsMock';
import {ConsignamentsMocks} from '@mocks/consignmentsMocks';
import {eventMock} from '@mocks/eventsMock';

describe('SeguimientoCnoComponent', () => {
  let component: SeguimientoCnoComponent;
  const consignmentsMocks = new ConsignamentsMocks();
  let fixture: ComponentFixture<SeguimientoCnoComponent>;
  let followUpService: FollowUpService;
  let sioAlertService: SioAlertService;
  let loadingScreenServiceSpy: LoadingScreenService;
  let column: any;

  beforeEach(async () => {
    column = {
      columnName1: {width: 10},
      columnName2: {width: 15}
    };
    await TestBed.configureTestingModule({
      imports: [
        HttpModule,
        HttpClientTestingModule,
        GridModule,
        GridAllModule,
        NgbModule,
      ],
      declarations: [
        SeguimientoCnoComponent,
        ModalSeguimientoCnoComponent,
        DialogComponent,
        DateComponent
      ],
      providers: [
        FollowUpService,
        ElementsServiceEvent,
        LoadingScreenService,
        SioAlertService,
        {provide: AuthenticationService, useClass: AuthenticationMock},
        {provide: ElementControllerService, useClass: ElementControllerServiceMock},
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ],
    })
      .compileComponents();
    component = TestBed.createComponent(SeguimientoCnoComponent).componentInstance;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SeguimientoCnoComponent);
    component = fixture.componentInstance;
    followUpService = TestBed.inject(FollowUpService);
    loadingScreenServiceSpy = TestBed.get(LoadingScreenService);
    sioAlertService = TestBed.get(SioAlertService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call setGridConf method on init', () => {
    spyOn(component, 'setGridConf');
    component.ngOnInit();
    expect(component.setGridConf).toHaveBeenCalled();
  });
  it('should open modal when btnNewEventsCno button is clicked', () => {
    spyOn(component.$modalSeguimientoCno, 'showModal');
    const args = {item: {id: 'btnNewEventsCno'}};
    component.toolbarClick(args);
    expect(component.$modalSeguimientoCno.showModal).toHaveBeenCalled();
  });
  it('should set initial date value', () => {
    component.initialDate = jasmine.createSpyObj('initialDate', ['setValue']);
    const date = new Date('08/31/2021 15:20');
    component.changeData(date, 'initialDate');
    expect(component.initialDate.setValue).toHaveBeenCalled();
  });

  it('should set end date value', () => {
    component.endDate = jasmine.createSpyObj('endDate', ['setValue']);
    const date = new Date('08/31/2021 15:20');
    component.changeData(date, 'endDate');
    expect(component.endDate.setValue).toHaveBeenCalled();
  });
  it('should clean all data times', () => {
    component.endDate = jasmine.createSpyObj('endDate', ['setValue']);
    component.initialDate = jasmine.createSpyObj('initialDate', ['setValue']);
    component.clearSearch();
    expect(component.endDate.setValue).toHaveBeenCalled();
    expect(component.initialDate.setValue).toHaveBeenCalled();
  });

  it('should call the services and return data from services', () => {

    const paramsSend = {StartDateEvent: new Date(), EndDateEvent: new Date()};
    const response = [{id: 1, name: 'Item 1'}, {id: 2, name: 'Item 2'}];
    spyOn(followUpService, 'getFollowUpCno').and.returnValue(of(response));
    spyOn(loadingScreenServiceSpy, 'startLoading');
    component.initialDate.date = paramsSend.StartDateEvent;
    component.endDate.date = paramsSend.EndDateEvent;
    component.onSearchCno();
    spyOn(loadingScreenServiceSpy, 'stopLoading');
    expect(loadingScreenServiceSpy.startLoading).toHaveBeenCalled();
    expect(followUpService.getFollowUpCno).toHaveBeenCalledWith(paramsSend);
    expect(component.dataSourceSeguimiento).toEqual(response);

  });
  it('Should test rowSelectedOrDeselected', () => {
    component.gridSecuencial = jasmine.createSpyObj('GridComponent', ['getSelectedRecords']);
    component.gridSecuencial.getSelectedRecords = () => {
      return elementsMock.slice();
    };
    component.rowSelectedOrDeselected();
    expect(component.selectedEvents.length).toBeGreaterThan(0);
  });

  it('Should test rowSelectedOrDeselected', () => {
    let args: RowSelectEventArgs;
    args = {data: {}};
    args.data = JSON.parse(JSON.stringify(consignmentsMocks.loadConsignamentMock()[0]));
    component.gridSecuencial = jasmine.createSpyObj('GridComponent', ['getSelectedRecords']);
    component.gridSecuencial.getSelectedRecords = () => {
      return elementsMock.slice();
    };
    component.rowSelected(args);
    expect(component.selectedEvents.length).toBeGreaterThan(1);
  });
  it('should set column width to length of columnId if width is less than or equal to 0', () => {
    const result = component.setColumnWidthForHeaders(column, 'columnName1', 'value');
    expect(column.columnName1.width).toEqual('columnName1'.length);
    expect(result).toEqual('value');
  });
  it('should not change column width if it is greater than 0 and value event is not provided', () => {
    const result = component.setColumnWidthForHeaders(column, 'columnName1', null);
    expect(column.columnName1.width).toEqual(10);
    expect(result).toBeNull();
  });
  it('should set column width to length of valueEventToValidate if it is greater than current column width', () => {
    const result = component.setColumnWidthForHeaders(column, 'columnName2', 'value that is longer than column width');
    expect(column.columnName2.width).toEqual('value that is longer than column width'.length);
    expect(result).toEqual('value that is longer than column width');
  });
  it('should set column width to length of valueEventToValidate if it is greater than current column width', () => {
    const columnWidth = {
      columnName1: {width: 0},
    };
    const result = component.setColumnWidthForHeaders(columnWidth, 'columnName1', 'value that is longer than column width');
    expect(column.columnName1.width).toEqual('columnName'.length);
    expect(result).toEqual('value that is longer than column width');
  });
  it('should set toolbar options to add, edit, delete and export excel when 1 event is selected', () => {
    // arrange
    component.selectedEvents = [1];
    // act
    component.hideOptionsInGRid();
    // assert
    expect(component.toolbarOptions).toEqual([
      {text: 'Añadir', tooltipText: 'Añadir', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewEvents'},
      {text: 'Editar', tooltipText: 'Editar', prefixIcon: 'sio-icon ico-editar', id: 'btnEditEvents'},
      {text: 'Eliminar', tooltipText: 'Eliminar', prefixIcon: 'sio-icon ico-eliminar', id: 'btnDeleteEvents'},
      {
        text: 'Exportar Excel',
        tooltipText: 'Exportar Excel',
        prefixIcon: 'sio-icon ico-exportar-excel',
        id: 'btnExcelExport',
        align: 'Right'
      }
    ]);
  });
  it('should set toolbar options to add, delete and export excel when more than 1 event is selected', () => {
    // arrange
    component.selectedEvents = [1, 2];

    // act
    component.hideOptionsInGRid();

    // assert
    expect(component.toolbarOptions).toEqual([
      {text: 'Añadir', tooltipText: 'Añadir', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewEvents'},
      {text: 'Eliminar', tooltipText: 'Eliminar', prefixIcon: 'sio-icon ico-eliminar', id: 'btnDeleteEvents'},
      {
        text: 'Exportar Excel',
        tooltipText: 'Exportar Excel',
        prefixIcon: 'sio-icon ico-exportar-excel',
        id: 'btnExcelExport',
        align: 'Right'
      }
    ]);
  });

  it('should set toolbar options to add, and export excel if no events are selected', () => {
    // arrange
    component.selectedEvents = [];
    // act
    component.hideOptionsInGRid();
    // assert
    expect(component.toolbarOptions).toEqual([
      {
        text: 'Exportar Excel',
        tooltipText: 'Exportar Excel',
        prefixIcon: 'sio-icon ico-exportar-excel',
        id: 'btnExcelExport',
        align: 'Right'
      },
      {text: 'Añadir', tooltipText: 'Añadir', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewEventsCno', align: 'Left'}
    ]);
  });
  it('select btnNewEvents click toolbar', () => {
    // Arrange
    const args = {
      item: {
        id: 'btnNewEvents'
      }
    };
    spyOn(component.$modalSeguimientoCno, 'showModal');
    // Act
    component.toolbarClick(args);
    // Assert
    expect(component.$modalSeguimientoCno.showModal).toHaveBeenCalled();
  });
  it('call delete items and select items', () => {
    // Arrange
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve({}));
    const args = {
      item: {
        id: 'btnDeleteEvents'
      }
    };
    // Act
    component.toolbarClick(args);
    // Assert
    expect(sioAlertService.alert).toHaveBeenCalled();
  });
  it('call delete items is select true', () => {
    // Arrange
    // Arrange
    const args = {
      item: {
        id: 'btnDeleteEvents'
      }
    };
    const idsDelete = '123';
    spyOn(sioAlertService, 'alert').and.returnValue(of({
      value: true
    }));
    // @ts-ignore
    spyOn(followUpService, 'deleteFolloUpCno').and.returnValue(of(true));
    // Act
    component.toolbarClick(args);
    // Assert
    expect(followUpService.deleteFolloUpCno).toHaveBeenCalled();
  });
  it('select other option on toolbar', () => {
    spyOn(component.$modalSeguimientoCno, 'showModal');
    // Arrange
    const args = {
      item: {
        id: 'anyOtherButton'
      }
    };
    const selectedEvents = [/* test data */];
    component.gridSecuencial = jasmine.createSpyObj('GridComponent', ['getSelectedRecords']);
    component.gridSecuencial.getSelectedRecords = () => {
      return elementsMock.slice();
    };
    // Act
    component.toolbarClick(args);
    // Assert
    expect(component.$modalSeguimientoCno.showModal).toHaveBeenCalledWith(selectedEvents[0]);
  });
  it('select for export excel on toolbar', () => {
    // Arrange
    const args = {
      item: {
        id: 'btnExcelExport'
      }
    };
    const dataExportExcel = [/* test data */];
    component.gridSecuencial = jasmine.createSpyObj('GridComponent', ['getSelectedRecords']);
    component.gridSecuencial.getSelectedRecords = () => {
      return elementsMock.slice();
    };
    // Act
    component.toolbarClick(args);
    // Assert
    expect(component.exportExcel).toHaveBeenCalled();
  });

});
