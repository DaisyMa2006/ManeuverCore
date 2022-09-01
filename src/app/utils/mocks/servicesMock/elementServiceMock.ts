import { Injectable } from '@angular/core';
import { Http,Response} from '@angular/http';

@Injectable({
  providedIn: 'root'
})
export class ElementsServiceMock { 

  constructor(private http: Http) {
  }

  getAllElements(): Promise<any> {
    return Promise.resolve('ok');
  }

  getElementById(elementId:any): Promise<any> {
    return Promise.resolve('ok');
  }

  getAllSubstations(): Promise<any> {
    return Promise.resolve('ok');
  }

  getSuplementarySchemes(affectedElementId: string): Promise<any> {
    return Promise.resolve('ok');
  }

  getSubsystems(elementId: string): Promise<any> {
    elementId = (elementId === null || elementId === undefined) ? '' : '/'+elementId;
    return Promise.resolve('ok');
  }

  getAllSubsystems(): Promise<any> {
    return Promise.resolve('ok');
  }

  getCompanies(): Promise<any> { 
    return Promise.resolve('ok');
  }

  getSubstations(): Promise<any> { 
    return Promise.resolve('ok');
  }

  
  private extractArrayData(res: Response) {
    let body = res.json();
    return body ||  [];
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