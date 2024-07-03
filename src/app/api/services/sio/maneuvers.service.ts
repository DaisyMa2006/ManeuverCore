import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { Observable, timer } from 'rxjs';
import { ManiobrasModel } from '../../../model/maniobras.model';
import { catchError, delayWhen, retryWhen } from 'rxjs/operators';

@Injectable()
export class ManeuversService {

  constructor(private http: Http, private httpClient: HttpClient) { }

  get(data: any): Promise<any> {
    return this.http
      .post('maneuverconsignment/get', data)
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

  updateFields(data: any, date: any, userId: string, userName: string): Promise<any> {
    return this.http
      .post(`maneuverconsignment/update/${data.Id}/${date}/${userId}/${userName}`, data)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  updateConsignmentsAutomatic(data: any, date: any, userId: string, userName: string): Observable<any> {
    return this.httpClient.post(`maneuverconsignment/updateConsignmentsAndAffectations/${date}/${userId}/${userName}`, data)
      .pipe(
        retryWhen(errors => errors.pipe(
          // Use delay or exponential backoff
          delayWhen((val, index) => timer(index * 1000))
        )),
        catchError(this.handleError)
      );
  }

  updateAffectation(data): Promise<any> {
    return this.http
      .post(`maneuverconsignment/updateaffectation/${data.id}`, data)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  updateConsignmentImpact(data: any): Promise<any> {
    return this.http
      .post(`maneuverconsignment/updateImpact`, data)
      .toPromise()
      .then(this.extractDataResponse)
      .catch(this.handleError);
  }

  updateFlags(data: any): Observable<any> {
    return this.httpClient.post('maneuverconsignment/updateflags',data)
  }

  updateGroupConsignment(data: any): Promise<any> {
    return this.http
      .post(`maneuverconsignment/updateGroup`, data)
      .toPromise()
      .then(this.extractDataResponse)
      .catch(this.handleError);
  }

  getGroupsConsigment(date: any): Promise<any> {
    return this.http
      .get(`maneuverconsignment/getGroups/${date}`)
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

  gettypes(name: any): Promise<any> {
    return this.http
      .get(`maneuverconsignment/gettypes/${name}`)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  setOperationalImpact(date: any): Promise<any> {
    return this.http
      .get(`maneuverConsignment/SetOperationalImpact/${date}`)
      .toPromise()
      .then((res) => {
        return res.json();
      })
      .catch((error) => {
        return Promise.reject(error.message || error);
      });
  }

  getOpenAffectations(date: any): Promise<any> {
    return this.http
    .get(`maneuverconsignment/getOpenAffectations?date=${date}`)
    .toPromise()
    .then(this.extractData)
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
