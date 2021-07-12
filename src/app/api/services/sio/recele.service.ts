import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { Observable } from 'rxjs';
import { ManiobrasModel } from 'src/app/model/maniobras.model';

@Injectable({
  providedIn: 'root'
})
export class ReceleService {

  constructor(private http: Http, private httpClient: HttpClient) { }

  getFlowsReceleDashboard(data: any): Promise<any> {
    return this.http
      .post(`RECELE/GetReceleForDashboard`, data)
      .toPromise()
      .then(this.extractArrayData)
      .catch(this.handleError);
  }

  getRecommendationsByConsignmentByDate(consignments: any, date: any, period: any): Promise<any> {
    return this.http
      .post(`RECELE/GetRecommendationsByConsignmentByDate/${date}/${period}`, consignments)
      .toPromise()
      .then(this.extractArrayData)
      .catch(this.handleError);
  }

  uploadRecele(file: any, date): Promise<any> {
    return this.http
      .post(`RECELE/SetImpact/${date}`, file)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  createPiFormulas(): Promise<any> {
    return this.http
      .get(`RECELE/createPiFormulas`)
      .toPromise()
      .then(res => res)
      .catch(this.handleError);
  }

  private extractData(res: Response) {
    if (res.text() === 'true') {
      return {};
    }

    const body = res.json()
      .map((model: ManiobrasModel) => new ManiobrasModel().deserialize(model));
    return body || {};
  }

  private extractArrayData(res: Response) {
    const body = res.json();
    return body || [];
  }

  private handleError(error: any): Promise<any> {
    return Promise.reject(error.message || error);
  }
}
