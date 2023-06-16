import { TestBed } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';
import { of } from 'rxjs';

import { ManagementTimeService } from './management-time.service';

describe('ManagementTimeService', () => {
  let service: ManagementTimeService;
  let httpClient: jasmine.SpyObj<HttpClient>;

  beforeEach(() => {
    httpClient = jasmine.createSpyObj('HttpClient', ['get', 'post']);
    service = new ManagementTimeService(httpClient);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should send a post request to the correct endpoint with the provided parameters', () => {
    const paramsTime = {}; // Your sample paramsTime object
    const response = []; // Your expected response array

    httpClient.post.and.returnValue(of(response));

    service.DeleteTimeAvailableByRole(paramsTime).subscribe(res => {
      expect(res).toBe(response);
      expect(httpClient.post).toHaveBeenCalledWith('ManagementTime/Delete', paramsTime);
    });
  });
  it('should send a get request to the correct endpoint with the provided timeEnable parameter', () => {
    const timeEnable = '2023-06-14';
    const response = []; // Your expected response array

    httpClient.get.and.returnValue(of(response));

    service.GetTimeAvailableByDate(timeEnable).subscribe(res => {
      expect(res).toBe(response);
      expect(httpClient.get).toHaveBeenCalledWith(`ManagementTime/GetTimeAvailableByDate?timeDay=${timeEnable}`);
    });
  });
  it('should send a get request to the correct endpoint with the provided timeEnable and userRole parameters', () => {
    const timeEnable = '2023-06-14';
    const userRole = 'role1';
    const response = []; // Your expected response array

    httpClient.get.and.returnValue(of(response));

    service.GetTimeAvailableByRole(timeEnable, userRole).subscribe(res => {
      expect(res).toBe(response);
      expect(httpClient.get).toHaveBeenCalledWith(`ManagementTime/GetTimeAvailableByRole?timeDay=${timeEnable}&userRole=${userRole}`);
    });
  });
  it('should send a post request to the correct endpoint with the provided parameters', () => {
    const paramsTime = {}; // Your sample paramsTime object
    const response = []; // Your expected response array

    httpClient.post.and.returnValue(of(response));

    service.PostTimeAvailableByRole(paramsTime).subscribe(res => {
      expect(res).toBe(response);
      expect(httpClient.post).toHaveBeenCalledWith('ManagementTime/Create', paramsTime);
    });
  });
  it('should send a post request to the correct endpoint with the provided parameters', () => {
    const params = {}; // Your sample params object
    const response = []; // Your expected response array

    httpClient.post.and.returnValue(of(response));

    service.RegisterManagementTime(params).subscribe(res => {
      expect(res).toBe(response);
      expect(httpClient.post).toHaveBeenCalledWith('ManagementTime/RegisteredManagement', params);
    });
  });
});
