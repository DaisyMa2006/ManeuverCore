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


    private extractArrayData(res: Response) {
            let body = res.json();
        return body || [];
    }

    private handleError(error: any): Promise<any> {
        return Promise.reject(error.message || error);
    }
}


