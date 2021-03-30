import { Injectable } from '@angular/core';
import { Http} from '@angular/http';
import { TypeValuesModel } from '../../../model/type-values.model';
import { allDependencies } from '@mocks/masterListMocks';

@Injectable()
export class TypeValuesServiceMock {

  constructor(private http: Http) {  }

  gettypes(name: any): Promise<any> {
    return Promise.resolve("ok");
  }

  getAllTypes(): Promise<any> {
    return Promise.resolve("ok");
  }

  // getTargetByType(TypeId: string)

  getbytype(name: any): Promise<any> {
    let val: Array<any> = []
    return Promise.resolve(val);
  }

  getDependenciesMatrix(id: any): Promise<any> {
    let val: Array<any> = []
    return Promise.resolve(val);
  }

  deleteTypeDependency(id: any): Promise<any> {
    return Promise.resolve("ok");
  }

  async createTypeValue(TypeValuesModel: TypeValuesModel) {
    return Promise.resolve("ok");
 }

  async getDependenciesByGroupId(id: string) {
    return Promise.resolve([]);
 }

 async updateTypeValue(TypeValuesModel: TypeValuesModel, id: any) {
    return Promise.resolve("ok");
}

  getMatrix(): Promise<any> {
    return Promise.resolve("ok");
  }

  getCreateDependency(data: any): Promise<any> {
    return Promise.resolve("ok");
  }

  getDeleteDependency(id): Promise<any> {
    return Promise.resolve("ok");
  }
}
