import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ManagementTimeEventComponent} from './management-time-event.component';
import {HttpModule} from '@angular/http';
import {HttpClientTestingModule} from '@angular/common/http/testing';
import {TypeValuesControllerService} from '../../../db/controller/typevalues.controller.service';
import {DbService} from '../../../db/indexeddb.service';
import {of} from 'rxjs';
import {ManagementTimeService} from '@services/sio/management-time.service';
import * as moment from 'moment';

describe('ManagementTimeEventComponent', () => {
  let component: ManagementTimeEventComponent;
  let fixture: ComponentFixture<ManagementTimeEventComponent>;
  let managementTimeAvialabeService: ManagementTimeService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ManagementTimeEventComponent],
      imports: [
        HttpModule,
        HttpClientTestingModule
      ],
      providers: [
        ManagementTimeService,
        TypeValuesControllerService,
        DbService
      ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ManagementTimeEventComponent);
    component = fixture.componentInstance;
    managementTimeAvialabeService = TestBed.get(ManagementTimeService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should close the modal and clean the values', () => {
    component.onDialogClose();
    expect(component.dateActivity).toEqual([]);
    expect(component.showErrorEstatus).toBeFalse();
    expect(component.showErrorDescription).toBeFalse();
    expect(component.showErrorTextDescription).toBeFalse();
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
  it('should set value on description set a value different on otro', () => {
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
  it('should call the necessary methods and update properties correctly', () => {
    component.$modalDialog = jasmine.createSpyObj('$modalDialog', ['show']);

    const eventMaster = {date: '2023-06-14'};
    const response = [{role: 'role1'}, {role: 'role2'}];
    spyOn(managementTimeAvialabeService, 'GetTimeAvailableByDate').and.returnValue(of(response));

    component.showModal(eventMaster);
    expect(managementTimeAvialabeService.GetTimeAvailableByDate).toHaveBeenCalledWith(eventMaster.date);

    expect(component.$modalDialog.show).toHaveBeenCalled();
  });

  it('should update properties correctly and call GetTimeAvailableByRole', () => {
    const event = new Date();
    const userRole = 'role1';
    const dateUser = '2023-06-14';
    const response = [{role: 'role1'}, {role: 'role2'}];
    spyOn(managementTimeAvialabeService, 'GetTimeAvailableByRole').and.returnValue(of(response));

    component.onchangeDataUser(event, userRole);

    expect(component.dateActivity[userRole]).toBe(event);
    expect(component.showErrorColumn[userRole]).toBe(false);
    expect(managementTimeAvialabeService.GetTimeAvailableByRole).toHaveBeenCalledWith(dateUser, userRole);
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
    expect(component.userRoleAvailable).toEqual([{role: 'role1', otherProp: 'value1'}, {role: 'role2', otherProp: 'value3'}]);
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

    expect(component.userRoleAvailable).toEqual([{role: 'role1', otherProp: 'value2'}, {role: 'role2', otherProp: 'value3'}, {
      role: 'role3',
      otherProp: 'value1'
    }]);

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
    expect(managementTimeAvialabeService.DeleteTimeAvailableByRole).toHaveBeenCalled();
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
    expect(managementTimeAvialabeService.GetTimeAvailableByDate).toHaveBeenCalled();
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
    component.selectStatus = undefined;
    component.selectDescription = {}; // Set selectDescription to a non-undefined value
    component.$modalDialog = jasmine.createSpyObj('$modalDialog', ['hide']);
    component.saveEvent();
    spyOn(managementTimeAvialabeService, 'RegisterManagementTime');

    expect(component.showErrorEstatus).toBe(true);
    expect(component.showErrorDescription).toBe(false);
    expect(component.showErrorTextDescription).toBe(false);
    expect(managementTimeAvialabeService.RegisterManagementTime).not.toHaveBeenCalled();
    expect(component.$modalDialog.hide).not.toHaveBeenCalled();
  });

  it('should set error flags and not call RegisterManagementTime when selectDescription is undefined', () => {
    component.selectStatus = {}; // Set selectStatus to a non-undefined value
    component.selectDescription = undefined;
    component.$modalDialog = jasmine.createSpyObj('$modalDialog', ['hide']);
    spyOn(managementTimeAvialabeService, 'RegisterManagementTime');

    component.saveEvent();

    expect(component.showErrorEstatus).toBe(false);
    expect(component.showErrorDescription).toBe(true);
    expect(component.showErrorTextDescription).toBe(false);
    expect(managementTimeAvialabeService.RegisterManagementTime).not.toHaveBeenCalled();
    expect(component.$modalDialog.hide).not.toHaveBeenCalled();
  });
  it('should set error flags and not call RegisterManagementTime when selectDescription is "Otro" but descriptionText is invalid', () => {
    component.selectStatus = {}; // Set selectStatus to a non-undefined value
    component.selectDescription = {value: 'Otro'};
    component.descriptionText = '';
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
});
