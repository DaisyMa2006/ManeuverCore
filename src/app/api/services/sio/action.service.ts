import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { ActionsModel } from '../../../model/Actions.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ActionService {

  constructor(private http: Http, private httpClient: HttpClient) { }

  saveActions(actions: ActionsModel): Promise<any> {
    return this.http
      .post('action/create',actions)
      .toPromise()
      .then(this.extractDataCreate)
      .catch(this.handleError);
  }

  updateFields(actions: ActionsModel, id: string): Promise<any> {
    return this.http
      .post(`action/updatefields/${id}`, actions)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  updateActions(actions:Array<ActionsModel>): Promise<any> {
    return this.http
    .post('action/updateActions/', actions)
    .toPromise()
    .then(this.extractData)
    .catch(this.handleError);
  }

  deleteActions(actions: ActionsModel): Promise<any> {
    return this.http
      .post('action/delete', actions)
      .toPromise()
      .then(this.extracDataAny)
      .catch(this.handleError);
  }

  getLastAcionsTransitionsByElements(elements, actionInstructionTime): Promise<any> {
    return this.http
      .post(`action/getLastActionStatusVC?actionInstructionTime=${actionInstructionTime}`, elements)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  getLastAcionsTransitionsByElementsByScheduleStartDate(elements,date,flowStatusTypeId, flowId): Promise<any> {
    return this.http
      // .post(`action/getlastactionstatus?date=${date}&flowStatusTypeId=${flowStatusTypeId}&flowId=${flowId}`, elements)
      .post(`action/getlastactionstatus`, {elements, date, flowStatusTypeId, flowId})
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  filterActions(parameters: any): Promise<any>{
    return this.http
      .post('action/filterActions', parameters)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  getFilterActions(filters: any): Observable<any> {
    return this.httpClient.post('Action/filterActions',filters)
  }
  getFilterOptions(): Observable<any> {
    return this.httpClient.get('Action/getFilterOptions')
  }

  getActionsForDashboard(data: any): Promise<any>{
    return this.http
      .post('action/GetActionsForDashboard', data)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  getUnavailableActionsByAction(data): Observable<any> {
    return this.httpClient.post('Action/getUnavailableActionsByAction', data)
  }

  getLastActionsAroundByElement(data: any): Promise<any>{
    return this.http
      .post('action/getLastActionsAroundByElement', data)
      .toPromise()
      .then(this.extractArrayData)
      .catch(this.handleError);
  }

  getLastActionsForManyActions(data: Array<any>): Promise<any>{
    return this.http
      .post('action/getLastActionsForManyActions', data)
      .toPromise()
      .then(this.extractArrayData)
      .catch(this.handleError);
  }

  private extractArrayData(res: Response) {
    let body = res.json();
    return body || [];
  }

  private extractData(res: Response) {
    if (res.text() === 'true' ) 
      return {};
    let body = res.json()
    .map((model: ActionsModel) => new ActionsModel().deserialize(model));
    return body || {};
  }

  private extractDataCreate(res: Response) {
    if (res.statusText === 'Created' ) 
      return {};
    let body = res.json()
    .map((model: ActionsModel) => new ActionsModel().deserialize(model));
    return body || {};
  }

  extracDataAny(res: Response) {
    let body = res.json();
    return body;
  }

  private handleError(error: any): Promise<any> {
    return Promise.reject(error.message || error);
  }

}
