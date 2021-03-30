import { Injectable } from '@angular/core';
import { Http, Response} from '@angular/http';
import { VoltageModel } from '../../../model/voltage.model';
import { ActionsModel } from '../../../model/Actions.model';


@Injectable()
export class VoltageService {

  constructor(private http: Http) {  }

  actions():Promise<any>{
    return this.http
    .get('voltagecontrol/actions')
    .toPromise()
    .then(this.extractDataActions)
    .catch(this.handleError)
  }

  elements(): Promise<any> {
    return this.http
    .get('voltagecontrol/elements')
    .toPromise()
    .then(this.extractData)
    .catch(this.handleError);
  }

  delete(id): Promise<any> {
    return this.http
      .post(`voltagecontrol/delete/${id}`, id)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  create(data) {
   return this.http
     .post('VoltageControl/create', data)
     .toPromise()
     .then(this.extractDataResponse)
     .catch(this.handleError);
 }

 createAction(data) {
  return this.http
    .post('VoltageControl/createAction', data)
    .toPromise()
    .then(this.extractDataResponse)
    .catch(this.handleError);
}

updateAction(data) {
  return this.http
    .post(`voltagecontrol/updateaction/${data.id}`, data)
    .toPromise()
    .then(this.extractDataResponse)
    .catch(this.handleError);
}

deleteAction(id) {
  return this.http
    .post(`voltagecontrol/deleteaction/${id}`,id)
    .toPromise()
    .then(this.extractDataResponse)
    .catch(this.handleError);
}

  private extractArrayData(res: Response) {
    const body = res.json();
    return body ||  [];
  }

  private extractData(res: Response) {
    const body = res.json()
    .map((model: VoltageModel) => new VoltageModel().deserialize(model));
    return body || {};
  }

  private extractDataActions(res: Response) {
    const body = res.json()
    .map((model: ActionsModel) => new ActionsModel().deserialize(model));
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
