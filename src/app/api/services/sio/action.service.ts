import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { ActionsModel } from '../../../model/Actions.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { getUser } from '@sio/utility-auth';

@Injectable({
  providedIn: 'root'
})
export class ActionService {

  constructor(private http: Http, private httpClient: HttpClient) { }

  updateFields(actions: ActionsModel, id: string, userCND?): Promise<any> {
    actions.notification = this.getDataUserNotCND(userCND);
    return this.http
      .post(`action/updatefields/${id}`, actions)
      .toPromise()
      .then(this.extracDataAny)
      .catch(this.handleError);
  }

  getLastAcionsTransitionsByElementsVc(elements, actionInstructionTime): Promise<any> {
    return this.http
      .post(`actionTransitionValidation/getLastActionStatusVC?actionInstructionTime=${actionInstructionTime}`, elements)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  getLastAcionsTransitionsByElementsByScheduleStartDate(elements,date,flowStatusTypeId, flowId): Promise<any> {
    return this.http
      // .post(`action/getlastactionstatus?date=${date}&flowStatusTypeId=${flowStatusTypeId}&flowId=${flowId}`, elements)
      .post(`actionTransitionValidation/getlastactionstatus`, {elements, date, flowStatusTypeId, flowId})
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  getLastActionsAroundByElement(data: any): Promise<any>{
    return this.http
      .post('actionTransitionValidation/getLastActionsAroundByElement', data)
      .toPromise()
      .then(this.extractArrayData)
      .catch(this.handleError);
  }

  filterActions(parameters: any): Promise<any>{
    return this.http
      .post('action/filterActions', parameters)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  getActionsForDashboard(data: any): Promise<any>{
    return this.http
      .post('action/GetActionsForDashboard', data)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  getFilterOptions(): Promise<any> {
    return this.http
      .get('action/getFilterOptions')
      .toPromise()
      .then(this.extractArrayData)
      .catch(this.handleError);
  }

  private extractData(res: Response) {
    if (res.text() === 'true' ) 
      return {};
    let body = res.json()
    .map((model: ActionsModel) => new ActionsModel().deserialize(model));
    return body || {};
  }

  private extractArrayData(res: Response) {
    let body = res.json();
    return body || [];
  }

  extracDataAny(res: Response) {
    let body = res.json();
    return body;
  }

  private handleError(error: any): Promise<any> {
    return Promise.reject(error.message || error);
  }

  private getDataUserNotCND(userCND: boolean) {
    let notification = null;
    if (!userCND) {
      const user: any = getUser();
      notification = {
        userName: user.name,
        companyId: user.company.companiaID,
        companyName: user.company.nombre,
        companyShortName: user.company.sigla
      };
    }

    return notification;
  }

}
