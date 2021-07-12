import { Injectable } from '@angular/core';
import { Http,Response} from '@angular/http';

@Injectable()

export class FlowSelectableElementService {

  constructor(private http: Http) { } 

  getElementsForFlowOfDb(id: string): Promise<any>{
    return this.http
      .get(`flowSelectableElement/${id}`)
      .toPromise()
      .then(this.extractArrayData)
      .catch(this.handleError);
  }

  createElementsForFlow(Elements: any): Promise<any>{
    return this.http
    .post('flowSelectableElement/create', Elements)
    .toPromise()
    .then(this.extractArrayData)
    .catch(this.handleError);
  }


  private extractArrayData(res: Response) {
    let body = res.json();
    return body ||  [];
  }

  private handleError(error: any): Promise<any> {
    return Promise.reject(error.message || error);
  }
}