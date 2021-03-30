import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { ManiobrasModel } from '../../../model/maniobras.model';

@Injectable()
export class ManeuversService {

  constructor(private http: Http) { }

  getManeuver(): Promise<any> {
    return this.http
      .get('maneuver/index')
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  get(data: any): Promise<any> {
    return this.http
      .post('maneuverconsignment/get', data)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  uploadRecele(file: any, date): Promise<any> {
    return this.http
      .post(`RECELE/SetImpact/${date}`, file)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  consignmentFilters(filter): Promise<any> {
    return this.http
      .post('maneuverconsignment/consignmentFilters', filter)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  getConsigmentsGroup(data): Promise<any> {
    return this.http
      .post(`maneuverconsignment/getOfGroup/${data.Id}/${data.ScheduledStartDate}/${data.ConsignmentGroup}`, data)
      .toPromise()
      .then(this.extractDataResponse)
      .catch(this.handleError);
  }

  updateFields(data: any, date: any): Promise<any> {
    return this.http
      .post(`maneuverconsignment/update/${data.Id}/${date}`, data)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  updateAffectation(data): Promise<any> {
    return this.http
      // .post(`maneuverconsignment/updateaffectation/${data.id}/${date}`, data)
      .post(`maneuverconsignment/updateaffectation/${data.id}`, data)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  updateConsignmentImpact(data: any): Promise<any> {
    return this.http
      .post(`maneuverconsignment/updateImpact`, data)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  updateGroupConsignment(data: any): Promise<any> {
    return this.http
      .post(`maneuverconsignment/updateGroup`, data)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  lockAuthorizationManuallyConsignment(data: any): Promise<any> {
    return this.http
      .post(`maneuverconsignment/LockAuthorizationManually`, data)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  getGroupsConsigment(date: any): Promise<any> {
    return this.http
      .get(`maneuverconsignment/getGroups/${date}`)
      .toPromise()
      .then(this.extractDataResponse)
      .catch(this.handleError);
  }

  getByGroup(id: any): Promise<any> {
    return this.http
      .get(`ManeuverConsignment/getbygroup/${id}`)
      .toPromise()
      .then(this.extractDataResponse)
      .catch(this.handleError);
  }

  setGroups(date: any): Promise<any> {
    return this.http
      .get(`maneuverconsignment/setGroups/${date}`)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  getConsignmentsByDate(data: any): Promise<any> {
    return this.http
      .post(`maneuverconsignment/GetByDate`, data)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  getRadicadosByDate(data: any): Promise<any> {
    return this.http
      .post(`maneuverconsignment/getRadicados?startDate=${data.startDate}&endDate=${data.endDate}`, {})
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

  private extractDataResponse(res: Response) {
    if (res.text() === 'true') {
      return {};
    }
    let body = res.json();
    return body || {};
  }

  private handleError(error: any): Promise<any> {
    return Promise.reject(error.message || error);
  }

}
