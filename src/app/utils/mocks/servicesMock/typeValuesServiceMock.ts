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

  getbytype(name: any): Promise<any> {
    let val: Array<any> = []
    return Promise.resolve(val);
  }

  getDependenciesMatrix(id: any): Promise<any> {
    let val: Array<any> = []
    return Promise.resolve(val);
  }

  getMatrix(): Promise<any> {
    return Promise.resolve("ok");
  }

  getTemplateStatus(statusId: string): Promise<any> {
    const dataStatus = [
      {
        "id": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
        "type": null,
        "typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
        "value": "En Ejecución",
        "description": "En Ejecución",
        "order": 3,
        "disabled": false
      },
      {
        "id": "a7a2b3ab-4921-47c2-8b31-2adab78d960e",
        "type": null,
        "typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
        "value": "Cancelada",
        "description": "Cancelada",
        "order": 5,
        "disabled": false
      },
      {
        "id": "224b989e-3eec-4c2b-9178-548ec15b60dd",
        "type": null,
        "typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
        "value": "Finalizada",
        "description": "Finalizada",
        "order": 6,
        "disabled": false
      }
    ]
    return Promise.resolve(dataStatus);
  }
}
