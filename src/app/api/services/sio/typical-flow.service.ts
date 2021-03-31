import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { TypicalFlowsModel } from 'src/app/model/TypicalFlows.model';
import { ConsignacionesModel } from 'src/app/model/consignaciones.model';
import { Observable, BehaviorSubject } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable()

export class TypicalFlowService {

  flowSubject = new  BehaviorSubject<TypicalFlowsModel>(null);
  flowObservable = this.flowSubject.asObservable();

  constructor(private http: Http, private httpClient: HttpClient) { }

  getTypicalFlowByElementId(idElement: string): Promise<any> {
    return this.http
      .get(`typicalflow/getbyelement/${idElement}`)
      .toPromise()
      .then(this.extractArrayData)
      .catch(this.handleError);
  }

  saveTypicalFlow(typicalflow: TypicalFlowsModel): Promise<any> {
    return this.http
      .post('typicalflow/create', typicalflow)
      .toPromise()
      .then(this.extractDataResponse)
      .catch(this.handleError);
  }

  updateTypical(typicalflow: TypicalFlowsModel): Promise<any> {
    return this.http
      .post('typicalflow/update', typicalflow)
      .toPromise()
      .then(this.extractDataResponse)
      .catch(this.handleError);
  }

  getTypicalFlowById(id: string): Observable<any> {
    return this.httpClient.get(`typicalflow/${id}`)
  }

  getElementsTypicalFlow(): Promise<any> {
    return this.http
    .get('TypicalFlow/getElements')
    .toPromise()
    .then(this.extractDataResponse)
    .catch(this.handleError);
  }

  deleteFlow(typicalflow): Promise<any> {
    return this.http
      .get(`typicalflow/delete/${typicalflow.elementId}/${typicalflow.flowTypeId}`, typicalflow)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  deleteAllTypicalsFlowByElementId(elementId): Promise<any> {
    return this.http
      .get(`typicalflow/deleteAllByElementId/${elementId}`)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  typicalFlowGetByElementId(idElement: string): Promise<any> {
    return this.http
      .get(`typicalflow/getbyelement/${idElement}`)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  private extractData(res: Response) {
    if (res.text() === 'true') {
      return {};
    }
    const body: any = res.json()
      .map((model: TypicalFlowsModel) => new TypicalFlowsModel().deserialize(model));
    return body || {};
  }

  private extractDataResponse(res: Response) {
    if (res.text() === 'true') {
      return {};
    }
    const body = res.json();
    return body || {};
  }

  private extractArrayData(res: Response) {
    let body = res.json();
    return body || [];
  }

  private handleError(error: any): Promise<any> {
    return Promise.reject(error.message || error);
  }

}