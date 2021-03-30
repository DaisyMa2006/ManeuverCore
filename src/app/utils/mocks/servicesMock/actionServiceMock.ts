import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { ActionsModel } from '../../../model/Actions.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { HistoryActionsMock } from '@mocks/historyActionsValidateMock';
@Injectable({
  providedIn: 'root'
})
export class ActionServiceMock {

  constructor(private http: Http, private httpClient: HttpClient) { }

  saveActions(actions: ActionsModel): Promise<any> {
    return Promise.resolve("ok");
  }

  updateFields(actions: ActionsModel, id: string): Promise<any> {
    return Promise.resolve("ok");
  }

  deleteActions(actions: ActionsModel): Promise<any> {
    return Promise.resolve("ok");
  }

  getLastAcionsTransitionsByElements(elements, actionInstructionTime): Promise<any> {
    return Promise.resolve("ok");
  }

  getLastAcionsTransitionsByElementsByScheduleStartDate(elements,date,flowStatusTypeId, flowId): Promise<any> {
    return Promise.resolve("ok");
  }

  filterActions(parameters: any): Promise<any>{
    return Promise.resolve("ok");
  }

  getFilterActions(filters: any): Promise<any> {
    return Promise.resolve("ok");
  }
  getFilterOptions(): Promise<any> {
   return Promise.resolve("ok");
  }

  getActionsForDashboard(data: any): Promise<any>{
    return Promise.resolve("ok");
  }

  getUnavailableActionsByAction(data): Observable<any> {
    return this.httpClient.get('action/getUnavailableActionsByAction')
  }

  getLastActionsAroundByElement(data: any): Promise<any>{
    let historyActionsToValite = new HistoryActionsMock();
    return Promise.resolve(historyActionsToValite.loadHistoryActionsMock());
  }
}