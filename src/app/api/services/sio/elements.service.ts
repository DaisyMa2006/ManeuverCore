import { Injectable } from '@angular/core';
import { Http,Response} from '@angular/http';
import { HttpClient } from '@angular/common/http';
import {ElementModel} from '../../../model/element.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ElementsService { 

  constructor(private http: Http, private httpClient: HttpClient) {
  }

  getAllElements(): Promise<any> {
    return this.http
    .get('elements')
    .toPromise()
    .then(this.extractDataResponse)
    .catch(this.handleError);
  }

  getAllElementsByRangeCurrent(dateStartVig : string, dateEndVig: string): Promise<any> {
    return this.http
    .get(`elements?dateStartVig=${dateStartVig}&dateEndVig=${dateEndVig}`)
    .toPromise()
    .then(this.extractDataResponse)
    .catch(this.handleError);
  }

  SaveSioElements(elements:Array<any>): Promise<any>{
    return this.http
    .post('elements/SaveSioElements',elements)
    .toPromise()
    .then(this.extractDataResponse)
    .catch(this.handleError);
  }

  getElementById(elementId:any): Promise<any> {
    return this.http
    .get(`elements/${elementId}`)
    .toPromise()
    .then(this.extractDataResponse)
    .catch(this.handleError);
  }

  getCompanies(): Promise<any> { 
    return this.http
    .get('elements/getcompanies')
    .toPromise()
    .then(this.extractData)
    .catch(this.handleError);
  }

  getSubstations(): Observable<any> { 
    return this.httpClient.get('elements/getsubstations');
  }

  getSubsystems(elementId: string): Promise<any> {
    elementId = (elementId === null || elementId === undefined) ? '' : '/'+elementId;
    return this.http
    .get(`elements/getsubsystems${elementId}`)
    .toPromise()
    .then(this.extractDataResponse)
    .catch(this.handleError);
  }

  getAllSubsystems(): Promise<any> {
    return this.http
    .get(`elements/getallsubsystems`)
    .toPromise()
    .then(this.extractDataResponse)
    .catch(this.handleError);
  }

  getSuplementarySchemes(affectedElementId: string): Promise<any> {
    return this.http
    .get(`elements/getSuplementarySchemes?affectedElementId=${affectedElementId}`)
    .toPromise()
    .then(this.extractDataResponse)
    .catch(this.handleError);
  }

  private extractData(res: Response) {
    let body = res.json()
    .map((model: ElementModel) => new ElementModel().deserialize(model));
    return body || {};
  }

  private handleError(error: any): Promise<any> {
      return Promise.reject(error.message || error);
  }

  private extractDataResponse(res: Response) {
    if (res.text() === 'true') {
      return {};
    }
    let body = res.json();
    return body || {};
  }

}