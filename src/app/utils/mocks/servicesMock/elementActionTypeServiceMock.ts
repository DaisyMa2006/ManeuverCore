import { Injectable } from '@angular/core';
import { Http} from '@angular/http';

@Injectable()
export class ElementActionTypeService {

  constructor(private http: Http) {  }

  getElementActionType(): Promise<any> {
    return Promise.resolve([]);
  }
}
