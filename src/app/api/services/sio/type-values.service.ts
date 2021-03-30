import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { TypeValuesModel } from '../../../model/type-values.model';

@Injectable()
export class TypeValuesService {

  constructor(private http: Http) {  }

  gettypes(name: any): Promise<any> {
    return this.http
      .get(`maneuverconsignment/gettypes/${name}`)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  getAllTypes(): Promise<any> {
    return this.http
      .get('TypeValue/types')
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  // getTargetByType(TypeId: string)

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

  deleteTypeDependency(id: any): Promise<any> {
    return this.http
      .post(`TypeValue/delete/${id}`, id)
      .toPromise()
      .then(this.extractDataResponse)
      .catch(this.handleError);
  }

  async createTypeValue(TypeValuesModel: TypeValuesModel) {
   const respuesta = await this.http
     .post('TypeValue/create', TypeValuesModel)
     .toPromise()
     .then(this.extractDataResponse)
     .catch(this.handleError);
   return respuesta;
 }

 async updateTypeValue(TypeValuesModel: TypeValuesModel, id: any) {
  const respuesta = await this.http
    .post(`TypeValue/update/${id}`, TypeValuesModel)
    .toPromise()
    .then(this.extractDataResponse)
    .catch(this.handleError);
  return respuesta;
}

  getMatrix(): Promise<any> {
    return this.http
      .get('typevalue/getdependencies')
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  getCreateDependency(data: any): Promise<any> {
    return this.http
      .post('typeValue/createTypeDependency', data)
      .toPromise()
      .then(this.extractDataResponse)
      .catch(this.handleError);
  }

  getDeleteDependency(id): Promise<any> {
    return this.http
      .post(`typeValue/deleteTypeDependency/${id}`, id)
      .toPromise()
      .then(this.extractDataResponse)
      .catch(this.handleError);
  }

  private extractData(res: Response) {
    const body = res.json()
      .map((model: TypeValuesModel) => new TypeValuesModel().deserialize(model));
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
