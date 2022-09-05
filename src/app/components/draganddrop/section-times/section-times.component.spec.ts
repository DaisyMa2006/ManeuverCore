import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { SectionTimesComponent } from './section-times.component';
import { FormBuilder } from '@angular/forms';
import { DragManeuverServiceEvent } from 'src/app/events/drag-maneuver.service.Event';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { RouterTestingModule } from '@angular/router/testing';
import { DatePipe } from '@angular/common';
import { actionsMock } from '@mocks/actionsMock';
import { environment } from 'src/environments/environment';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { DatetimeComponent } from '@components/datetime/datetime.component';

declare var require: any;
const $ = require('jquery');

describe('SectionTimesComponent', () => {
  let component: SectionTimesComponent;
  let fixture: ComponentFixture<SectionTimesComponent>;
  let service: AuthenticationService;
  let dateTimeComponent: DatetimeComponent;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ SectionTimesComponent ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ],
      imports: [NgbModule, RouterTestingModule.withRoutes([])],
      providers:[FormBuilder,DragManeuverServiceEvent,AuthenticationService,DatePipe,
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    service = TestBed.get(AuthenticationService);
    service.user = () => {      
      return { id: 1, name: "Pepito", roles: []};
    };
    fixture = TestBed.createComponent(SectionTimesComponent);
    component = fixture.componentInstance;
    component.validated = [];
    dateTimeComponent = jasmine.createSpyObj('DatetimeComponent', ['setValue']);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should set start date', () => {
    spyOn(component.sendDatesInitials, 'emit');
    let event = new Date('30/12/2020 15:30');
    component.startDateDateTimePicker = dateTimeComponent;
    component.setStartDates(event);
    expect(component.startDateManeuver && component.endDateManeuver).toEqual(event);
    expect(component.sendDatesInitials.emit).toHaveBeenCalled();
  });

  it('should set start dates in edit', () => {
    let event = {
      startDateManeuver: '30/12/2020 15:30', 
      endDateManeuver: '31/12/2020 15:30', 
      realStartDate: '30/12/2020 16:30', 
      realEndDate: '31/12/2020 16:30'
    };
    spyOn(component, 'functionflagDate');
    component.startDateDateTimePicker = dateTimeComponent;
    component.endDateDateTimePicker = dateTimeComponent;
    component.setStartDatesInEdit(event);
    expect(component.functionflagDate).toHaveBeenCalled();
  });

  it('should set end date', () => {
    component.startDateDateTimePicker = dateTimeComponent;
    component.endDateDateTimePicker = dateTimeComponent;
    spyOn(component.sendChangeDates, 'emit');
    let event = new Date('2020-12-30T19:55');
    component.setChangeEndDate(event);
    expect(component.endDateManeuver).toEqual(event);
    expect(component.sendChangeDates.emit).toHaveBeenCalled();
  });

  it('should open calendar end date', () => {
    component.startDateDateTimePicker = dateTimeComponent;
    component.endDateDateTimePicker = dateTimeComponent;
    component.realStartDateManeuver = new Date('2020-12-30T19:55');
    component.dateRealStart.ngOnInit = function() {};
    spyOn(component.dateRealStart, 'ngOnInit');
    component.openCalendarStartRealDate();
    expect(component.dateRealStart.ngOnInit).toHaveBeenCalled();
  });

  it('should open calendar start date', () => {
    component.startDateDateTimePicker = dateTimeComponent;
    component.endDateDateTimePicker = dateTimeComponent;
    component.realEndDateManeuver = new Date('2020-12-30T19:55');
    component.dateRealEnd.ngOnInit = function() {};
    spyOn(component.dateRealEnd, 'ngOnInit');
    component.openCalendarEndRealDate();
    expect(component.dateRealEnd.ngOnInit).toHaveBeenCalled();
  });

  it('should change start date maneuver', () => {
    let event = new Date('2020-12-30T19:55');
    spyOn(component.sendChangeDates,'emit');
    spyOn(component.valueChangeStartDate,'emit');
    component.actions = JSON.parse(JSON.stringify(actionsMock));
    component.changeStartDateManeuver(event);
    expect(component.startDateManeuver).toEqual(event);
    expect(component.sendChangeDates.emit).toHaveBeenCalled();
    expect(component.valueChangeStartDate.emit).toHaveBeenCalled();
  });

  it('should change start date maneuver when actions.length = 0', () => {
    let event = new Date('2020-12-30T19:55');
    spyOn(component.sendChangeDates,'emit');
    spyOn(component.valueChangeStartDateFlow,'emit');
    component.actions = [];
    component.endDateManeuver = new Date('2020-12-29T19:55');
    component.changeStartDateManeuver(event);
    expect(component.startDateManeuver).toEqual(event);
    expect(component.sendChangeDates.emit).toHaveBeenCalled();
    expect(component.valueChangeStartDateFlow.emit).toHaveBeenCalled();
  });

  it('should change end date maneuver', () => {
    let event = '2020-12-30T19:55';
    spyOn(component.sendChangeDates,'emit');
    spyOn(component.changeEndDateTemplateEmit,'emit');
    component.changeEndDateManeuver(event);
    expect(component.sendChangeDates.emit).toHaveBeenCalled();
    expect(component.changeEndDateTemplateEmit.emit).toHaveBeenCalled();
  }); 

  it('should change end date maneuver when endDate < startDate', () => {
    let event = '2020-12-30T19:55';
    spyOn(component.sendChangeDates,'emit');
    spyOn(component.changeEndDateTemplateEmit,'emit');
    component.startDateManeuver = new Date('2020-12-29T19:55');
    component.changeEndDateManeuver(event);
    expect(component.sendChangeDates.emit).toHaveBeenCalled();
    expect(component.changeEndDateTemplateEmit.emit).toHaveBeenCalled();
  });

  it('should test changeRealStartDateManeuver method', () => {
    let event = new Date('2020-12-30T19:55');
    component.changeRealStartDateManeuver(event);
    expect(component.realStartDateManeuver).toEqual(event);
  });

  it('should test changeRealEndDateManeuver method', () => {
    let event = new Date('2020-12-30T19:55');
    component.changeRealEndDateManeuver(event);
    expect(component.realEndDateManeuver).toEqual(event);
  });

  it('should test clearRealEndDate method', () => {
    component.realEndDateManeuverTemp = new Date('2020-12-30T19:55');
    component.clearRealEndDate();
    expect(component.realEndDateManeuver).toEqual(component.realEndDateManeuverTemp);
  });

  it('should test clearRealStartDate method', () => {
    component.realStartDateManeuverTemp = new Date('2020-12-30T19:55');
    component.clearRealStartDate();
    expect(component.realStartDateManeuver).toEqual(component.realStartDateManeuverTemp);
  });

  it('should collapse card', () => {
    component.cardFiltersCollapsed = false;
    component.collapseCardFilter();
    expect(component.cardFiltersCollapsed).toBeTruthy();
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

  it('shoudl update real start date', () => {
    spyOn(component.realStartDateManeuverEmit, 'emit');
    $.fn.modal = () => {}
    $.fn.hide = () => {}
    component.functionflagDate = () => {};
    component.updateRealStartDate();
    expect(component.realStartDateManeuverEmit.emit).toHaveBeenCalled();
  });

  it('shoudl update real start date', () => {
    spyOn(component.realEndDateManeuverEmit, 'emit');
    $.fn.modal = () => {}
    $.fn.hide = () => {}
    component.functionflagDate = () => {};
    component.updateRealEndDate();
    expect(component.realEndDateManeuverEmit.emit).toHaveBeenCalled();
  });

  it('should test mouseOverCalendarStartRealDate when actualStatus is Ejecutada', () => {
    component.maneuverStatus = [{id: 'Ejecutada', value: 'Ejecutada'}];
    component.actualstatus = 'Ejecutada';
    component.mouseOverCalendarStartRealDate();
    expect(component.realStartDateIsOk).toBeTruthy();
  });

  it('should test mouseOverCalendarStartRealDate when actualStatus is Cancelada', () => {
    component.maneuverStatus = [{id: 'Cancelada', value: 'Cancelada'}];
    component.actualstatus = 'Cancelada';
    component.mouseOverCalendarStartRealDate();
    expect(component.realStartDateIsOk).toBeFalsy();
  });

  it('should test mouseOverCalendarEndRealDate when actualStatus is Ejecutada', () => {
    component.maneuverStatus = [{id: 'Ejecutada', value: 'Ejecutada'}];
    component.actualstatus = 'Ejecutada';
    component.realStartDateManeuver = new Date();
    component.mouseOverCalendarEndRealDate();
    expect(component.realEndDateIsOk).toBeTruthy();
  });

  it('should test mouseOverCalendarEndRealDate when actualStatus is Cancelada', () => {
    component.maneuverStatus = [{id: 'Cancelada', value: 'Cancelada'}];
    component.actualstatus = 'Cancelada';
    component.mouseOverCalendarEndRealDate();
    expect(component.realEndDateIsOk).toBeFalsy();
  });

  it('should test onChangeTemplateStatus', () => {
    spyOn(component.actualstatusEmit, 'emit');
    let event = {itemData: {id: '1'}};
    component.notChangeStatus = true;
    component.onChangeTemplateStatus(event);
    expect(component.actualstatusEmit.emit).toHaveBeenCalled();
  });

  it('should test onChangeTemplateStatusEdit', () => {
    spyOn(component.actualstatusEmit, 'emit');
    let event = {typeStatus: '154f52f4f5f', statusTypeId: 'Aprobada'};
    component.onChangeTemplateStatusEdit(event);
    expect(component.actualstatusEmit.emit).toHaveBeenCalled();
  });

  it('should test changeValueDescription', () => {
    let event = {value: 'Prueba'};
    spyOn(component.descriptionEmit, 'emit');
    component.changeValueDescription(event);
    expect(component.descriptionEmit.emit).toHaveBeenCalled();
  });

  it('should test changeValueDescription', () => {
    let event = 'Prueba';
    spyOn(component.descriptionEmit, 'emit');
    component.changeValueDescription(event);
    expect(component.descriptionEmit.emit).toHaveBeenCalled();
  });

  it('should test consecutive method', () => {
    let event = {flow: {}, panelDash: 'event', typePanel: 'Event'}
    component.consecutive(event);
    expect(component.panelDash).toEqual(event.panelDash);
    expect(component.typePanel).toEqual(event.typePanel);
  });
});
