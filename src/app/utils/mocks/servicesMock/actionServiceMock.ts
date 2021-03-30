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


  updateFields(actions: ActionsModel, id: string): Promise<any> {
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

  getActionsForDashboard(data: any): Promise<any>{
    return Promise.resolve("ok");
  }
}