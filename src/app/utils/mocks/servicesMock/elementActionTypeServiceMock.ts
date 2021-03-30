import { Injectable } from '@angular/core';
import { Http} from '@angular/http';
import { TypeValuesModel } from '../../../model/type-values.model';
import { allDependencies } from '@mocks/masterListMocks';

@Injectable()
export class ElementActionTypeService {

  constructor(private http: Http) {  }

  getElementActionType(): Promise<any> {
    return Promise.resolve([]);
  }
}
