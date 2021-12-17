import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { FlowModel } from '../../../model/Flow.model';
import { ConsignacionesModel } from 'src/app/model/consignaciones.model';
import { Observable, BehaviorSubject } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { getUser } from '@sio/utility-auth';
import { FlowUpdate } from '@models/flowUpdate.model';
import * as moment from 'moment';

@Injectable()

export class FlowService {

  flowSubject = new BehaviorSubject<FlowModel>(null);
  flowObservable = this.flowSubject.asObservable();

  constructor(private http: Http, private httpClient: HttpClient) { }

  saveFlow(flow: FlowModel, userCND: boolean): Promise<any> {
    flow.notification = this.getDataUserNotCND(userCND);
    return this.http
      .post('flow/create', flow)
      .toPromise()
      .then(this.extractDataResponse)
      .catch(this.handleError);
  }

  getFlowById(id: string): Observable<any> {
    return this.httpClient.get(`flow/${id}`)
  }

  getFlowByIdConsignment(id: string): Promise<any> {
    return this.http
      .get(`flow/getflowbyidconsignment/${id}`)
      .toPromise()
      .then(this.extractArrayData)
      .catch(this.handleError);
  }

  update(flow: FlowModel, userCND: boolean, dateFilter: Date): Promise<any> {
    flow.notification = this.getDataUserNotCND(userCND);
    let flowUpdate = new FlowUpdate();
    flowUpdate.dateConsult = dateFilter;
    flowUpdate.flowToUpdate = flow;
    return this.http
      .post('flow/update', flowUpdate)
      .toPromise()
      .then(this.extractDataResponse)
      .catch(this.handleError);
  }

  getMatrixById(id): Promise<any> {
    return this.http
      .get(`flow/transitionmatrix/${id}`)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  deleteFlow(id, userCND: boolean): Promise<any> {
    const notification = this.getDataUserNotCND(userCND);
    let result = this.http
      .post(`Flow/delete/${id}`, notification)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
    return result;
  }

  getFlowsForDashboard(): Promise<any> {
    return this.http
      .get(`flow/getFlowsForDashboard`)
      .toPromise()
      .then(this.extractArrayData)
      .catch(this.handleError);
  }

  setUserEditing(userEditing: any): Promise<any> {
    return this.http
      .post('flow/setUserEditing', userEditing)
      .toPromise()
      .then(this.extractDataResponse)
      .catch(this.handleError);
  }

  historicalFlowGetByElementId(idElement: string): Promise<any> {
    return this.http
      .get(`flow/historical/${idElement}`)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  updatePreauthorizationByAction(isPreAuthorization: boolean, flowsIds: Array<any>, dateConsult: string): Promise<any> {
    dateConsult = moment(dateConsult).format("MM-DD-YYYY")
    return this.http
      .post(`flow/updatePreauthorizationByAction/${isPreAuthorization}/${dateConsult}`, flowsIds)
      .toPromise()
      .then(this.extractDataResponse)
      .catch(this.handleError);
  }

  private extractArrayData(res: Response) {
    const body = res.json();
    return body || [];
  }

  private extractData(res: Response) {
    if (res.text() === 'true') {
      return {};
    }
    const body: any = res.json()
      .map((model: FlowModel) => new FlowModel().deserialize(model));
    return body || {};
  }

  private extractDataResponse(res: Response) {
    if (res.text() === 'true') {
      return {};
    }
    const body = res.json();
    return body || {};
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
