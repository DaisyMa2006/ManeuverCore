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

  getSuspensionsByConsignment(consignmentId): Observable<any> {
    return this.httpClient.get(`Suspensions/GetSuspensionsByConsignment?consignmentId=${consignmentId}`, consignmentId);
  }
  // editActionTemporary(actions): Observable<any> {
  //   return this.httpClient.post('actionsTemporary/EditActionTemporary', actions);
  // }
  // deleteActionTemporary(actionsId): Observable<any> {
  //   return this.httpClient.post('actionsTemporary/DeleteActionTemporary', actionsId);
  // }
}
