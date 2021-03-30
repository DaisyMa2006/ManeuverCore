import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { TypicalsActionsModel } from 'src/app/model/TypicalActions.model';

@Injectable({
  providedIn: 'root'
})
export class TypicalActionsService {

  constructor(private http: Http) { }

  saveActions(actionsTypicals: TypicalsActionsModel): Promise<any> {
    return this.http
      .post('typicalflow/createtypicalaction', actionsTypicals)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  updateActions(actionsTypicals: TypicalsActionsModel, id: string): Promise<any> {
    return this.http
      //.post(`action/updateaction/${id}`, actions)
      .post(`action/updatefields/${id}`, actionsTypicals)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  getLastAcionsTransitionsByElements(elements): Promise<any> {
    return this.http
      .post('action/getlastactionstatus', elements)
      .toPromise()
      .then(this.extractData)
      .catch(this.handleError);
  }

  private extractArrayData(res: Response) {
    let body = res.json();
    return body || [];
  }

  private extractData(res: Response) {
    let body = res.json()
      .map((model: TypicalsActionsModel) => new TypicalsActionsModel().deserialize(model));
    return body || {};
  }

  extracDataAny(res: Response) {
    let body = res.json();
    return body;
  }

  private handleError(error: any): Promise<any> {
    return Promise.reject(error.message || error);
  }

}
