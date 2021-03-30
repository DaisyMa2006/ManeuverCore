import { Injectable } from '@angular/core';
import { Http} from '@angular/http';


@Injectable()
export class VoltageServiceMock {

  constructor(private http: Http) {  }

  actions():Promise<any>{
    return Promise.resolve("ok");
  }

  elements(): Promise<any> {
    return Promise.resolve("ok");
  }

  delete(id): Promise<any> {
    return Promise.resolve("ok");
  }

  create(data) {
    return Promise.resolve("ok");
 }

 createAction(data) {
    return Promise.resolve("ok");
}

updateAction(data) {
    return Promise.resolve("ok");
}

deleteAction(id) {
    return Promise.resolve("ok");
}
}
