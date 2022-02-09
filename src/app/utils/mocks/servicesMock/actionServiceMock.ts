import { Injectable } from '@angular/core';
import { Response } from '@angular/http';
import { ActionsModel } from '../../../model/Actions.model';
import { getUser } from '@sio/utility-auth';

@Injectable({
  providedIn: 'root'
})
export class ActionServiceMock {

  constructor() { }

  updateFields(actions: ActionsModel, id: string, userCND?): Promise<any> {
    actions.notification = this.getDataUserNotCND(userCND);
    return Promise.resolve('ok');
  }

  getLastAcionsTransitionsByElementsVc(elements, actionInstructionTime): Promise<any> {
    return Promise.resolve('ok');
  }

  getLastAcionsTransitionsByElementsByScheduleStartDate(elements,date,flowStatusTypeId, flowId): Promise<any> {
    return Promise.resolve('ok');
  }

  getLastActionsAroundByElement(data: any): Promise<any>{
    return Promise.resolve('ok');
  }

  filterActions(parameters: any): Promise<any>{
    return Promise.resolve('ok');
  }

  getActionsForDashboard(data: any): Promise<any>{
    return Promise.resolve('ok');
  }

  getFilterOptions(): Promise<any> {
    return Promise.resolve('ok');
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
