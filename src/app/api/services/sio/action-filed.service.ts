import { Injectable } from '@angular/core';
import { Http,Response} from '@angular/http';
import {ActionsModel} from '../../../model/Actions.model';

@Injectable({
  providedIn: 'root'
})
export class ActionFieldService {

  constructor(private http: Http) { }

  getActionFields(): Promise<any> { 
    return this.http
    .get('actionfield')
    .toPromise()
    .then(this.extractData)
    .catch(this.handleError);
  }

  getLastAcionsTransitionsByElements(elements): Promise<any> { 
    return this.http
    .post('action/getlastactionstatus',elements)
    .toPromise()
    .then(this.extracDataAny)
    .catch(this.handleError);
  }
  

  private extractData(res: Response) {
    let body = res.json()
    .map((model: ActionsModel) => new ActionsModel().deserialize(model));
    return body || {};
  }

  extracDataAny(res:Response){
    let body=res.json();
    return body;
  }

  private handleError(error: any): Promise<any> {
      return Promise.reject(error.message || error);
  }
  
}