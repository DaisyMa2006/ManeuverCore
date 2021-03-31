import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { TypeValuesModel } from '../../../model/type-values.model';

@Injectable()
export class TypeValuesService {

  constructor(private http: Http) {  }

  getbytype(name: any): Promise<any> {
    return this.http
      .get(`typevalue/getbytype/${name}`)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  getDependenciesMatrix(id: any): Promise<any> {
    return this.http
      .get(`typevalue/getDependenciesByGroupId/${id}`)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  getMatrix(): Promise<any> {
    return this.http
      .get('typevalue/getdependencies')
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  getTemplateStatus(statusId: string): Promise<any> {
    return this.http
      .get(`TypeValue/getTarget/${statusId}`)
      .toPromise()
      .then(this.extractArrayData)
      .catch(this.handleError);
  }

  private extractArrayData(res: Response) {
    const body = res.json();
    return body || [];
  }

  private extractData(res: Response) {
    const body = res.json()
      .map((model: TypeValuesModel) => new TypeValuesModel().deserialize(model));
    return body || {};
  }
  
  private handleError(error: any): Promise<any> {
    return Promise.reject(error.message || error);
  }
}
