import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SuspensionsService {

  constructor(private httpClient: HttpClient) { }

  createActionTemporary(suspension): Observable<any> {
    return this.httpClient.post('Suspensions/CreateActionTemporary', suspension);
  }

  editActionTemporary(suspension): Observable<any> {
    return this.httpClient.post('Suspensions/EditActionTemporary', suspension);
  }

  deleteActionTemporary(suspension): Observable<any> {
    return this.httpClient.post('Suspensions/DeleteActionTemporary', suspension);
  }

  getSuspensionsByConsignment(consignmentId): Observable<any> {
    return this.httpClient.get(`Suspensions/GetSuspensionsByConsignment?consignmentId=${consignmentId}`, consignmentId);
  }
  
  updateFlagSuspension(suspensions): Observable<any> {
    return this.httpClient.post('Suspensions/UpdateFlagSuspension', suspensions);
  }

  managementSuspensions(suspensions): Observable<any> {
    return this.httpClient.post('Suspensions/ManagementSuspensions', suspensions);
  }
}
