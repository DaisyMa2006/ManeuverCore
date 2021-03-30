import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ConsignacionesModel } from '../../../model/consignaciones.model';

@Injectable()
export class ConsignacionesService {

  constructor(private http: Http, private httpClient: HttpClient) { }

  getConsignment(idConsignment: string): Promise<any> {
    return this.http
      .get(`consignment/${idConsignment}`)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  getConsignmentByGroup(GroupId: any): Promise<any> {
    return this.http
      .get(`ManeuverConsignment/getbygroup/${GroupId}`)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  setOperationalImpact(date: any): Promise<any> {
    return this.http
      .get(`ManeuverConsignment/SetOperationalImpact/${date}`)
      .toPromise()
      .then((res) => {
        return res.json();
      })
      .catch((error) => {
        return Promise.reject(error.message || error);
      });
  }

  getConsignmentformaneuver(data: any): Promise<any> {
    return this.http
      .post('consignment/getformaneuver', data)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  getConsignments(): Promise<any> {
    return this.http
      .get('consignment')
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  consignmentFilters(filter): Promise<any> {
    return this.http
      .post('consignment/consignmentFilters', filter)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  saveConsignment(consignment: ConsignacionesModel): Promise<any> {
    let result = this.http
      .post('Consignment/create', consignment)
      .toPromise()
      .then(this.extractArrayData)
      .catch(this.handleError);
    return result;
  }

  updateFields(data): Promise<any> {
    return this.http
      .post(`consignment/updateFields/${data.Id}`, data)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  private extractArrayData(res: Response) {
    let body = res.json();
    return body || [];
  }

  private extractData(res: Response) {
    if (res.text() === 'true')
      return {};

    let body = res.json()
      .map((model: ConsignacionesModel) => new ConsignacionesModel().deserialize(model));
    return body || {};
  }

  private handleError(error: any): Promise<any> {
    return Promise.reject(error.message || error);
  }

}
