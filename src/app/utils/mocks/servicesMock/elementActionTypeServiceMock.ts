import { Injectable } from '@angular/core';
import { Http } from '@angular/http';

@Injectable({
  providedIn: 'root'
})
export class ElementActionTypeServiceMock {

  constructor(private http: Http) { }

  getElementActionType(): Promise<any> {
    return Promise.resolve([]);
  }

  private extractArrayData(res: Response) {
    let body = res.json();
    return body || [];
  }

  private handleError(error: any): Promise<any> {
    return Promise.reject(error.message || error);
  }
}