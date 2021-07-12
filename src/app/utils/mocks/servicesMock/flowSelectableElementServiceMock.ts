import { Injectable } from '@angular/core';
import { Http,Response} from '@angular/http';

@Injectable()

export class FlowSelectableElementServiceMock {

  constructor(private http: Http) { } 

  getElementsForFlowOfDb(id: string): Promise<any>{
    return Promise.resolve("ok");
  }

  createElementsForFlow(Elements: any): Promise<any>{
    return Promise.resolve("ok");
  }
}