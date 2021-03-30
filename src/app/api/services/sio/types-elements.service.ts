import { Injectable } from '@angular/core';
import { Http,Response} from '@angular/http';
import { HttpClient } from '@angular/common/http';
import {TypeElementModel} from '../../../model/type-element.model'

@Injectable({
  providedIn: 'root'
})
export class TypesElementsService {
  
  constructor(private http: Http) {
  }

  getTypesElements(substation: string): Promise<any> {
    return this.http
        .get('elements/getTypes')
        .toPromise()
        .then(this.extractData)
        .catch(this.handleError);
  }

  private extractArrayData(res: Response) {
    let body = res.json();
    return body ||  [];
  }

  private extractData(res: Response) {
      let body = res.json()
      .map((model: TypeElementModel) => new TypeElementModel().deserialize(model));
      return body || {};
  }

  private handleError(error: any): Promise<any> {
      return Promise.reject(error.message || error);
  }
}
