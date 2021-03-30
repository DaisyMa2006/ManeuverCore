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

  getAllTypicalFlows(): Promise<any> {
    return this.http
      .get('TypicalFlow')
      .toPromise()
      .then(this.extractArrayData)
      .catch(this.handleError);
  }

  getTypicalTypesFlowByElementId(idElement: string): Promise<any> {
    return this.http
      .get(`typicalflow/gettypesbyelement/${idElement}`)
      .toPromise()
      .then(this.extractArrayData)
      .catch(this.handleError);
  }

  getTypicalFlowByElementId(idElement: string): Promise<any> {
    return this.http
      .get(`typicalflow/getbyelement/${idElement}`)
      .toPromise()
      .then(this.extractArrayData)
      .catch(this.handleError);
  }

  private extractArrayData(res: Response) {
    let body = res.json();
    return body || [];
  }

  private handleError(error: any): Promise<any> {
    return Promise.reject(error.message || error);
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

  updateTypicalFlow(typicalflow, idTypicalflow: string): Promise<any> {
    return this.http
      .post(`typicalflow/updatefields/${idTypicalflow}`, typicalflow)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  getTypicalFlowById(id: string): Observable<any> {
    return this.httpClient.get(`typicalflow/${id}`)
  }

  // getTypicalFlowById(id: string): Promise<any> {
  //   return this.http
  //     .get(`typicalflow/${id}`)
  //     .toPromise()
  //     .then(this.extractDataResponse)
  //     .catch(this.handleError);
  // }

  getElementsTypicalFlow(): Promise<any> {
    return this.http
    .get('TypicalFlow/getElements')
    .toPromise()
    .then(this.extractDataResponse)
    .catch(this.handleError);
  }

  getFlowByIdConsignment(id: string): Promise<any> {
    return this.http
      .get(`typicalflow/getflowbyidconsignment/${id}`)
      .toPromise()
      .then(this.extractArrayData)
      .catch(this.handleError);
  }

  getAllTypicalFlow(): Promise<any> {
    return this.http
      .get('typicalflow')
      .toPromise()
      .then(this.extractArrayData)
      .catch(this.handleError);
  }

  getConsignment(Consignment: ConsignacionesModel) {
    let result = this.http
      .post('consignment/get', Consignment)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
    return result;
  }

  getTemplateStatus(statusId: string): Promise<any> {
    return this.http
      .get(`TypeValue/getTarget/${statusId}`)
      .toPromise()
      .then(this.extractArrayData)
      .catch(this.handleError);
  }

  getMatrixById(id): Promise<any> {
    return this.http
      .get(`flow/transitionmatrix/${id}`)
      .toPromise()
      .then(this.extractData)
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

  typicalFlowGetByElementId(idElement: string): Promise<any> {
    return this.http
      .get(`typicalflow/getbyelement/${idElement}`)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  historicalFlowGetByElementId(idElement: string): Promise<any> {
    return this.http
      .get(`flow/historical/${idElement}`)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

}