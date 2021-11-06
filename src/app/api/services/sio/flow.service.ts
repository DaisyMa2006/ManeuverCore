import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { FlowModel } from '../../../model/Flow.model';
import { ConsignacionesModel } from 'src/app/model/consignaciones.model';
import { Observable, BehaviorSubject } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable()

export class FlowService {

  flowSubject = new  BehaviorSubject<FlowModel>(null);
  flowObservable = this.flowSubject.asObservable();

  constructor(private http: Http, private httpClient: HttpClient) { }

  saveFlow(flow: FlowModel): Promise<any> {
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

  update(flow: FlowModel): Promise<any> {    
    return this.http
      .post('flow/update', flow)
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

  deleteFlow(id): Promise<any> {
    let result = this.http
      .post(`Flow/delete/${id}`, id)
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

  updatePreauthorizationByAction(isPreAuthorization: boolean, flowsIds: Array<any>): Promise<any> {
    return this.http
      .post(`flow/updatePreauthorizationByAction/${isPreAuthorization}`, flowsIds)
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
}
