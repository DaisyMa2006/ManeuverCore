import { Injectable } from '@angular/core';
import { Http,Response} from '@angular/http';
import { HttpClient } from '@angular/common/http';
import {ElementModel} from '../../../model/element.model';

@Injectable({
  providedIn: 'root'
})
export class ElementsService { 

  constructor(private http: Http) {
  }

  getElements(companyId:any): Promise<any> {
    companyId = (companyId === null || companyId === undefined) ? '' : '/'+companyId;
    return this.http
    .get(`elements${companyId}`)
    .toPromise()
    .then(this.extractData)
    .catch(this.handleError);
  }

  getAllElements(): Promise<any> {
    return this.http
    .get('elements')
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

  getTypesElements(companyId:any): Promise<any> {
    companyId = (companyId === null || companyId === undefined) ? '' : '/'+companyId;
    return this.http
        .get(`elements/gettypes${companyId}`)
        .toPromise()
        .then(this.extractArrayData)
        .catch(this.handleError);
  }

  getSubstations(companyId:any): Promise<any> {
    companyId = (companyId === null || companyId === undefined) ? '' : '/'+companyId;
    return this.http
        .get(`elements/getsubstations${companyId}`)
        .toPromise()
        .then(this.extractArrayData)
        .catch(this.handleError);
  }

  getAllSubstations(): Promise<any> {
    return this.http
        .get('elements/getsubstations')
        .toPromise()
        .then(this.extractArrayData)
        .catch(this.handleError);
  }

  getCompanies(): Promise<any> { 
    return this.http
    .get('elements/getcompanies')
    .toPromise()
    .then(this.extractData)
    .catch(this.handleError);
  }

  getSubsystems(elementId: string): Promise<any> {
    elementId = (elementId === null || elementId === undefined) ? '' : '/'+elementId;
    return this.http
    .get(`elements/getsubsystems${elementId}`)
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

  
  private extractArrayData(res: Response) {
    let body = res.json();
    return body ||  [];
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