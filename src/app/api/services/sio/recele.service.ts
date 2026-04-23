import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { Guid } from 'guid-typescript';
import { Observable } from 'rxjs';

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

  uploadRecele(file: any, date): Observable<any> {
    return this.httpClient.post(`RECELE/SetImpact/${date}`, file);
  }

  loadFromExcel(jsonData: any, date: string): Observable<any> {
    const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(jsonData))));
    return this.httpClient.post(`RECELE/LoadFromExcel/${date}`, JSON.stringify(encoded), {
      headers: { 'Content-Type': 'application/json' }
    });
  }

  createPiFormulas(): Promise<any> {
    return this.http
      .get(`RECELE/createPiFormulas`)
      .toPromise()
      .then(res => res)
      .catch(this.handleError);
  }

  getListReportsByDate(year: number, week: number): Observable<any> {
    return this.httpClient.get(`RECELE/GetListReportsByDate/${year}/${week}`);
  }

  getListReportsById(id: Guid): Observable<any> {
    return this.httpClient.get(`RECELE/GetListReportsById/${id}`);
  }

  loadReportsById(id: Guid, dayOfWeek: string, date): Observable<any> {
    return this.httpClient.get(`RECELE/LoadReportsById/${id}/${dayOfWeek}/${date}`);
  }

  private extractArrayData(res: Response) {
    const body = res.json();
    return body || [];
  }

  private handleError(error: any): Promise<any> {
    return Promise.reject(error.message || error);
  }
}
