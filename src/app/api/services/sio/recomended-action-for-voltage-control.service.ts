
import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { VoltageControlElementModel } from 'src/app/model/voltage-control-element.model';

@Injectable({
  providedIn: 'root'
})

export class RecomendedActionForVoltageControlService {

  constructor(private http: Http) { }

  GetRecommendedActionsbyDate(date: any): Promise<any> {
    return this.http
      .get(`VoltageControl/GetRecommendedActions/${date}`, date)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  private extractArrayData(res: Response) {
    const body = res.json();
    return body || [];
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
