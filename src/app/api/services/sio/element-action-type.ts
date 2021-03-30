import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { ActionTypeModel } from '../../../model/action-type.model';

@Injectable({
    providedIn: 'root'
})
export class ElementActionTypeService {

    constructor(private http: Http) { }

    getElementActionType(): Promise<any> {
        return this.http
            .get('elementactiontype')
            .toPromise()
            .then(this.extractArrayData)
            .catch(this.handleError);
    }

    getCreateElementActionType(data: any): Promise<any> {
        return this.http
          .post('elementactiontype/create', data)
          .toPromise()
          .then(this.extracDataAny)
          .catch(this.handleError);
    }

    getDeleteElementActionType(id): Promise<any> {
        return this.http
          .post(`elementactiontype/delete/${id}`, id)
          .toPromise()
          .then(this.extracDataAny)
          .catch(this.handleError);
    }

    getUpdateElementActionType(data: any): Promise<any> {
        return this.http
          .post('elementactiontype/update', data)
          .toPromise()
          .then(this.extracDataAny)
          .catch(this.handleError);
    }


    private extractArrayData(res: Response) {
            let body = res.json();
        return body || [];
    }


    private extractData(res: Response) {
        let body = res.json()
            .map((model: ActionTypeModel) => new ActionTypeModel().deserialize(model));
        return body || {};
    }

    private extracDataAny(res: Response) {
        let body = res.json();
        return body;
    }

    private handleError(error: any): Promise<any> {
        return Promise.reject(error.message || error);
    }


}


