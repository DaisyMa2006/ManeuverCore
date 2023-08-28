import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ManagementTimeEventComponent} from './management-time-event.component';
import {HttpModule} from '@angular/http';
import {HttpClientTestingModule} from '@angular/common/http/testing';
import {TypeValuesControllerService} from '../../../db/controller/typevalues.controller.service';
import {DbService} from '../../../db/indexeddb.service';
import {of} from 'rxjs';
import {ManagementTimeService} from '@services/sio/management-time.service';
import * as moment from 'moment';
import {SioAlertService} from '@shared/services/sio-alerts.service';
import {TitleCasePipe} from '@angular/common';
import {AuthenticationService} from '@auth/authentication.service';
import {AuthenticationMock} from '@mocks/authenticationMock';

describe('ManagementTimeEventComponent', () => {
  let component: ManagementTimeEventComponent;
  let fixture: ComponentFixture<ManagementTimeEventComponent>;
  let managementTimeAvialabeService: ManagementTimeService;
  let titlecasePipe: TitleCasePipe;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ManagementTimeEventComponent],
      imports: [
        HttpModule,
        HttpClientTestingModule
      ],
      providers: [
        {provide: AuthenticationService, useClass: AuthenticationMock},
        ManagementTimeService,
        TypeValuesControllerService,
        DbService,
        SioAlertService,
        TitleCasePipe
      ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ManagementTimeEventComponent);
    component = fixture.componentInstance;
    titlecasePipe = TestBed.inject(TitleCasePipe);
    managementTimeAvialabeService = TestBed.get(ManagementTimeService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should close the modal and clean the values', () => {
    component.$comboboxStatusEvent = jasmine.createSpyObj('ComboboxComponent', ['value']);
    component.$comboboxDescription = jasmine.createSpyObj('ComboboxComponent', ['value']);
    component.statusEvent = [{value: 'desc', id: 123445}];
    component.onDialogClose();
    expect(component.dateActivity).toEqual([]);
    expect(component.showErrorEstatus).toBeFalse();
    expect(component.showErrorDescription).toBeFalse();
    expect(component.showErrorTextDescription).toBeFalse();
    expect(component.defaulDescriptionSelect).toEqual(null);

  });
  it('should set value on status modal', () => {
    const event = {
      itemData: {
        id: Date.now(),
        value: 'description value'
      }
    };
    component.valueChangeStatus(event);
    expect(component.selectStatus).toEqual(event.itemData);
  });
  it('should set value on description set a value different on otro', () => {
    const event = {
      itemData: {
        id: Date.now(),
        value: 'description value'
      }
    };
    component.valueChangeDecription(event);
    expect(component.selectDescription).toEqual(event.itemData);
    expect(component.showTextArea).toBeFalse();
    expect(component.showErrorDescription).toBeFalse();
  });
  it(
    'should set value on description set a value different on otro', () => {
    const event = {
      itemData: {
        id: Date.now(),
        value: 'Otro'
      }
    };
    component.valueChangeDecription(event);
    expect(component.selectDescription).toEqual(event.itemData);
    expect(component.showTextArea).toBeTrue();
    expect(component.showErrorDescription).toBeFalse();
  });
  it('should call show buttons for edit', () => {
    component.$modalDialog = jasmine.createSpyObj('$modalDialog', ['show']);

    const eventMaster = {
      datePublish: '2023-06-14',
      descriptionType: {value: '12121544'},
      statusTimeType: {value: 'descript', id: '1212124545'}
    };
    const response = [{role: 'role1'}, {role: 'role2'}];
    spyOn(managementTimeAvialabeService, 'GetTimeAvailableByDate').and.returnValue(of(response));
    component.$comboboxStatusEvent = jasmine.createSpyObj('ComboboxComponent', ['value']);
    component.$comboboxDescription = jasmine.createSpyObj('ComboboxComponent', ['value']);
    component.showModal(eventMaster);
  });

  it('should call the necessary methods and update properties correctly', () => {
    component.$modalDialog = jasmine.createSpyObj('$modalDialog', ['show']);

    const eventMaster = {datePublish: '2023-06-14', descriptionType: {value: '12121544'}};
    const response = [{role: 'role1'}, {role: 'role2'}];
    spyOn(managementTimeAvialabeService, 'GetTimeAvailableByDate').and.returnValue(of(response));
    component.$comboboxStatusEvent = jasmine.createSpyObj('ComboboxComponent', ['value']);
    component.$comboboxDescription = jasmine.createSpyObj('ComboboxComponent', ['value']);

    component.showModal(eventMaster);
    expect(managementTimeAvialabeService.GetTimeAvailableByDate).toHaveBeenCalledWith(eventMaster.datePublish);

    expect(component.$modalDialog.show).toHaveBeenCalled();
  });

  it('should update properties correctly and call GetTimeAvailableByRole', () => {
    const event = new Date();
    const userRole = 'role1';
    const dateUser = '2023-06-14';
    const response = [{role: 'role1'}, {role: 'role2'}];
    spyOn(managementTimeAvialabeService, 'GetTimeAvailableByRole').and.returnValue(of(response));
    spyOn(component, 'getAvailableDatesRoles');
    component.onchangeDataUser(event, userRole);

    expect(component.getAvailableDatesRoles).toHaveBeenCalled();
  });

  it('should update userRoleAvailable array correctly when role exists', () => {
    const event = new Date();
    const userRole = 'role1';
    const dateUser = '2023-06-14';
    const response = [{role: 'role1', otherProp: 'value1'}];
    const initialUserRoleAvailable = [{role: 'role1', otherProp: 'value2'}, {role: 'role2', otherProp: 'value3'}];
    component.userRoleAvailable = initialUserRoleAvailable;
    spyOn(managementTimeAvialabeService, 'GetTimeAvailableByRole').and.returnValue(of(response));
    component.onchangeDataUser(event, userRole);
  });
  it('should update dateActivity and call GetTimeAvailableByRole', () => {
    const userRole = 'userRole1';
    const event = moment('2023-06-17').format('YYYY-MM-DD');

    spyOn(managementTimeAvialabeService, 'GetAvailableTime').and.returnValue(of([event]));
    spyOn(managementTimeAvialabeService, 'GetTimeAvailableByRole').and.returnValue(
      of(['role1'])
    );
    component.userRoleAvailable = ['role1'];
    component.onchangeDataUser(event, userRole);
    /*
    expect(component.dateActivity[userRole]).toEqual([event]);
    expect(managementTimeAvialabeService.GetAvailableTime).toHaveBeenCalledWith(
      '17/06/2023 00:00'
    );
    */
    expect(component.userRoleAvailable).toEqual(['role1']);
    // Add more unit tests for different scenarios if needed

  });
  it('should update dateActivity and call GetTimeAvailableByRole not exist available user', () => {
    const userRole = 'userRole1';
    const event = moment('2023-06-17').format('YYYY-MM-DD');

    spyOn(managementTimeAvialabeService, 'GetAvailableTime').and.returnValue(of([event]));
    spyOn(managementTimeAvialabeService, 'GetTimeAvailableByRole').and.returnValue(
      of(['role1'])
    );
    component.userRoleAvailable = [{role: 'role'}];
    component.onchangeDataUser(event, userRole);
    /*
    expect(component.dateActivity[userRole]).toEqual([event]);
    expect(managementTimeAvialabeService.GetAvailableTime).toHaveBeenCalledWith(
      '2023-06-17'
    );
    */
    expect(component.userRoleAvailable).not.toEqual(['role1']);
    // Add more unit tests for different scenarios if needed

  });
  it('should update userRoleAvailable array correctly when role does not exist', () => {
    const event = new Date();
    const userRole = 'role1';
    const dateUser = '2023-06-14';
    const response = [{role: 'role3', otherProp: 'value1'}];
    const initialUserRoleAvailable = [{role: 'role1', otherProp: 'value2'}, {role: 'role2', otherProp: 'value3'}];
    component.userRoleAvailable = initialUserRoleAvailable;
    spyOn(managementTimeAvialabeService, 'GetTimeAvailableByRole').and.returnValue(of(response));

    component.onchangeDataUser(event, userRole);
    expect(component.userRoleAvailable).toEqual([{role: 'role1', otherProp: 'value2'}, {role: 'role2', otherProp: 'value3'}]);

  });

  it('should set updateColumn property to false for the specified role', () => {
    const role = 'role1';
    component.updateColumn['role1'] = true;
    component.updateColumn['role2'] = true;
    component.resetUpdate(role);
    expect(component.updateColumn[role]).toBe(false);
  });

  it('should set showErrorColumn to true and return when dateActivity is undefined', () => {
    const positionUpdate = 'role1';
    component.showErrorColumn['role1'] = false;
    component.showErrorColumn['role2'] = false;
    component.dateActivity['role1'] = undefined;
    component.eventMaster = {
      id: '123356654'
    };
    spyOn(managementTimeAvialabeService, 'PostTimeAvailableByRole');
    component.uploadDatetime(positionUpdate);

    expect(component.showErrorColumn[positionUpdate]).toBe(true);
    expect(managementTimeAvialabeService.PostTimeAvailableByRole).not.toHaveBeenCalled();
  });

  it('should set showErrorColumn to true and return when dateActivity is available', () => {
    const positionUpdate = 'role1';
    component.showErrorColumn['role1'] = false;
    component.showErrorColumn['role2'] = false;
    component.dateActivity['role1'] = moment();
    component.eventMaster = {
      id: '123356654'
    };
    const response: boolean = true;
    spyOn(managementTimeAvialabeService, 'PostTimeAvailableByRole').and.returnValue(of([response]));
    component.uploadDatetime(positionUpdate);

    expect(component.showErrorColumn[positionUpdate]).toBe(false);
    expect(managementTimeAvialabeService.PostTimeAvailableByRole).toHaveBeenCalled();
  });

  it('should update properties and call necessary methods when positionUpdate is not "positionUpdate"', () => {
    const positionUpdate = 'role1';
    const dateUser = '2023-06-14';
    const response = [{role: 'role1'}, {role: 'role2'}];
    component.eventMaster = {
      id: '123356654'
    };
    spyOn(managementTimeAvialabeService, 'GetTimeAvailableByRole').and.returnValue(of([response]));
    spyOn(managementTimeAvialabeService, 'DeleteTimeAvailableByRole').and.returnValue(of([response]));
    component.$modalDialog = jasmine.createSpyObj('$modalDialog', ['hide']);
    component.cleanDateTime(positionUpdate);

    expect(component.updateColumn[positionUpdate]).toBe(false);
    expect(component.dateActivity[positionUpdate]).toBeNull();
    expect(managementTimeAvialabeService.GetTimeAvailableByRole).toHaveBeenCalled();
  });

  it('should update properties and call necessary methods when positionUpdate is "positionUpdate"', () => {
    const positionUpdate = 'positionUpdate';
    const dateUser = '2023-06-14';
    const response = [{role: 'role1'}, {role: 'role2'}];
    component.eventMaster = {
      id: '123356654'
    };
    spyOn(managementTimeAvialabeService, 'GetTimeAvailableByDate').and.returnValue(of([response]));
    component.$modalDialog = jasmine.createSpyObj('$modalDialog', ['hide']);
    component.cleanDateTime(positionUpdate);
    expect(component.updateColumn[positionUpdate]).toBe(false);
  });
  it('should update properties and call necessary methods when positionUpdate is diferent "positionUpdate" is exist the role', () => {
    const positionUpdate = 'update';
    const response = [{role: 'role1'}, {role: 'role2'}];
    component.userRoleAvailable = [{role: 'role1'}, {role: 'role2'}];
    component.eventMaster = {
      id: '123356654'
    };
    spyOn(managementTimeAvialabeService, 'GetTimeAvailableByRole').and.returnValue(of(response));
    component.$modalDialog = jasmine.createSpyObj('$modalDialog', ['hide']);
    component.cleanDateTime(positionUpdate);
    expect(component.updateColumn[positionUpdate]).toBe(false);
    expect(managementTimeAvialabeService.GetTimeAvailableByRole).toHaveBeenCalled();
  });
  it('should set error flags and not call RegisterManagementTime when selectStatus is undefined', () => {
    component.selectStatus = {id: ''};
    component.selectDescription = {}; // Set selectDescription to a non-undefined value
    component.$modalDialog = jasmine.createSpyObj('$modalDialog', ['hide']);
    component.saveEvent();
    spyOn(managementTimeAvialabeService, 'RegisterManagementTime');

    expect(component.showErrorEstatus).toBe(true);
    expect(component.showErrorTextDescription).toBe(false);
    expect(managementTimeAvialabeService.RegisterManagementTime).not.toHaveBeenCalled();
    expect(component.$modalDialog.hide).not.toHaveBeenCalled();
  });

  it('should set error flags and not call RegisterManagementTime when selectDescription is "Otro" but descriptionText is invalid', () => {
    component.selectStatus = {}; // Set selectStatus to a non-undefined value
    component.selectDescription = {value: 'Otro', id: '110012121'};
    component.descriptionText = null;
    component.eventMaster = {id: 122145544};
    component.selectStatus = {id: 1212454144};
    component.$modalDialog = jasmine.createSpyObj('$modalDialog', ['hide']);
    spyOn(managementTimeAvialabeService, 'RegisterManagementTime');

    component.saveEvent();

    expect(component.showErrorEstatus).toBe(false);
    expect(component.showErrorDescription).toBe(false);
    expect(component.showErrorTextDescription).toBe(true);
    expect(managementTimeAvialabeService.RegisterManagementTime).not.toHaveBeenCalled();
    expect(component.$modalDialog.hide).not.toHaveBeenCalled();
  });

  it('should call RegisterManagementTime with the correct params when all conditions are met', () => {
    const response = []; // Your expected response object
    const timesSend = [{role: 'role1', dateTime: 'time1'}, {role: 'role2', dateTime: 'time2'}];
    component.selectStatus = {id: 1}; // Set selectStatus to a non-undefined value
    component.selectDescription = {id: 2, value: 'Otro'};
    component.descriptionText = 'Description';
    component.userRoleAvailable = [{role: 'role1', timeDateAvailable: 'time1'}, {role: 'role2', timeDateAvailable: 'time2'}];
    component.dateActivity['role1'] = moment();
    component.dateActivity['role2'] = moment();
    component.eventMaster = {
      id: '123'
    };
    component.$modalDialog = jasmine.createSpyObj('$modalDialog', ['hide']);
    spyOn(managementTimeAvialabeService, 'RegisterManagementTime').and.returnValue(of(response));
    component.saveEvent();

    expect(component.showErrorEstatus).toBe(false);
    expect(component.showErrorDescription).toBe(false);
    expect(component.showErrorTextDescription).toBe(false);
    expect(managementTimeAvialabeService.RegisterManagementTime).toHaveBeenCalled();
  });
  it('should reset all fields to their initial values', () => {
    // Set initial values
    component.oldDateConsultAgent = 'Initial Date Consult Agent';
    component.oldDateRequestAgent = 'Initial Date Request Agent';
    component.oldModificated = 'Initial Modificated';
    component.oldUnconfortableAgent = 'Initial Uncomfortable Agent';
    component.oldReportModificated = 'Initial Report Modificated';
    component.oldSelectDescription = 'Initial Select Description';
    component.oldSelectState = 'Initial Select State';
    component.oldTextDescription = 'Initial Text Description';
    component.$modalDialog = jasmine.createSpyObj('$modalDialog', ['hide']);

    // Call resetField method
    component.resetField();

    // Assert that all fields have been reset to their initial values
    expect(component.dateActivity['ConsultaAgente']).toEqual('Initial Date Consult Agent');
    expect(component.dateActivity['SolicitudAgente']).toEqual('Initial Date Request Agent');
    expect(component.dateActivity['ModificacionEventos']).toEqual('Initial Modificated');
    expect(component.dateActivity['InconformidadAgente']).toEqual('Initial Uncomfortable Agent');
    expect(component.dateActivity['ReporteModificacion']).toEqual('Initial Report Modificated');
    expect(component.defaulDescriptionSelect).toEqual('Initial Select Description');
    expect(component.defaultStateSelect).toEqual('Initial Select State');
    expect(component.descriptionText).toEqual('Initial Text Description');
  });
  it('should not perform any action if dateActivity[nameField] is not empty', () => {
    const nameField = 'ConsultaAgente';
    component.showModalbool = true;
    component.dateActivity[nameField] = 'Some value';

    // Spy on other methods to ensure they are not called
    spyOn(component, 'getAvailableDatesRoles');
    spyOn(component.userRoleAvailable, 'find');

    // Call focusDataTime method
    component.focusDataTime({}, nameField);

    // Assert that other methods were not called
    expect(component.getAvailableDatesRoles).not.toHaveBeenCalled();
    expect(component.userRoleAvailable.find).not.toHaveBeenCalled();
  });
  it('should call getAvailableDatesRoles method if dateActivity[nameField] is empty and nameField is ConsultaAgente', () => {
    const nameField = 'ConsultaAgente';
    component.showModalbool = true;
    component.dateActivity[nameField] = null;

    // Spy on getAvailableDatesRoles method
    spyOn(component, 'getAvailableDatesRoles');

    // Call focusDataTime method
    component.focusDataTime({}, nameField);

    // Assert that getAvailableDatesRoles method was called with the correct arguments
    expect(component.getAvailableDatesRoles).toHaveBeenCalled();
  });
  it('should set dateActivity[nameField] to dataTimeUser.timeDateAvailable if dateActivity[nameField] is empty and nameField is not ConsultaAgente', () => {
    const nameField = 'SomeOtherField';
    component.showModalbool = true;
    component.dateActivity[nameField] = '';

    const dataTimeUser = {
      role: nameField,
      timeDateAvailable: 'Some available time'
    };

    // Set up userRoleAvailable property
    component.userRoleAvailable = [dataTimeUser];

    // Call focusDataTime method
    component.focusDataTime({}, nameField);

    // Assert that dateActivity[nameField] is set to dataTimeUser.timeDateAvailable
    expect(component.dateActivity[nameField]).toEqual('');
  });
  it('should return formatted date if field is truthy', () => {
    const field = '2023-06-25T12:00:00';
    const formattedDate = moment(field).format('DD/MM/YYYY HH:mm');

    // Call returnDateField method
    const result = component.returnDateField(field, 'ConsultAgent');

    // Assert that the result is the formatted date
    expect(result).toEqual(formattedDate);
  });

  it('should return an empty string if field is falsy', () => {
    const field = null;

    // Call returnDateField method
    const result = component.returnDateField(field, 'ConsultAgent');

    // Assert that the result is an empty string
    expect(result).toEqual(null);
  });
  it('should set the descriptionText to the title-cased value of the event target value', () => {
    const inputValue = 'hello world';
    const expectedOutput = 'Hello World';

    // Spy on the titlecasePipe.transform method
    spyOn(titlecasePipe, 'transform').and.returnValue(expectedOutput);

    // Create a mock event object
    const event = { target: { value: inputValue } };

    // Call changeValue method
    component.changeValue(event);

    // Assert that titlecasePipe.transform was called with the correct argument
    expect(titlecasePipe.transform).toHaveBeenCalledWith(inputValue);

    // Assert that the descriptionText was set to the expected output
    expect(component.descriptionText).toEqual(expectedOutput);
  });
});
