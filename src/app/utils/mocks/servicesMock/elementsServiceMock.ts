import { Injectable } from '@angular/core';
import { Http} from '@angular/http';

@Injectable()
export class elementsServiceMock {

  constructor(private http: Http) {  }

  getcompanies(name: any): Promise<any> {
    return Promise.resolve([]);
  }
}
