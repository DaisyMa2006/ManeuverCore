import { Injectable } from '@angular/core';
import { Http, Response} from '@angular/http';
import { VoltageControlElementModel } from 'src/app/model/voltage-control-element.model';


@Injectable()
export class VoltageControlElementService {

  constructor(private http: Http) {  }

  getAllVoltageControlElements(): Promise<any> {
    return this.http
    .get('voltageControl/elements')
    .toPromise()
    .then(this.extractDataResponse)
    .catch(this.handleError);
  }

  deleteVoltageControlElement(id): Promise<any> {
    return this.http
      .post(`VoltageControl/delete/${id}`, id)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  async createVoltageControlElement(voltageControl: VoltageControlElementModel) {
   const respuesta = await this.http
     .post('VoltageControl/create', voltageControl)
     .toPromise()
     .then(this.extractDataResponse)
     .catch(this.handleError);
   return respuesta;
 }

  private extractArrayData(res: Response) {
    const body = res.json();
    return body ||  [];
  }

  // tslint:disable-next-line: deprecation
  private extractData(res: Response) {
    const body = res.json()
    .map((model: VoltageControlElementModel) => new VoltageControlElementModel().deserialize(model));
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