import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ActionsTemporaryService {

  constructor(private httpClient: HttpClient) { }

  createActionTemporary(actions): Observable<any> {
    return this.httpClient.post('actionsTemporary/CreateActionTemporary', actions);
  }
  editActionTemporary(actions): Observable<any> {
    return this.httpClient.post('actionsTemporary/EditActionTemporary', actions);
  }
  createActionTemporaryAll(actions): Observable<any> {
    return this.httpClient.post('actionsTemporary/CreateActionTemporaryAll', actions);
  }
  editActionTemporaryAll(actions): Observable<any> {
    return this.httpClient.post('actionsTemporary/EditActionTemporaryAll', actions);
  }
  editUserInActionTemporary(actions): Observable<any> {
    return this.httpClient.post('actionsTemporary/EditUserInActionTemporary', actions);
  }
  deleteActionTemporary(actionsId): Observable<any> {
    return this.httpClient.post('actionsTemporary/DeleteActionTemporary', actionsId);
  }
  getActionById(actionId): Observable<any> {
    return this.httpClient.get(`actionsTemporary/GetActionById?id=${actionId}`, actionId);
  }
  GetActionObjectId(actionObjectId): Observable<any> {
    return this.httpClient.get(`actionsTemporary/GetActionObjectId?actionObjectId=${actionObjectId}`, actionObjectId);
  }
}
