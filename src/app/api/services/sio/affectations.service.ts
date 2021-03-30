import { Injectable } from '@angular/core';
import { Http,Response} from '@angular/http';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AffectationModel } from '../../../model/Affectations.model'
import { environment } from '../../../../environments/environment';


@Injectable()
export class AffecttionsService {

  constructor(private http:Http) {  }
 

  updateFields(data): Promise<any> {
    return this.http
        .post(`affectation/updateFields/${data.id}`,data)
        .toPromise()
        .then(this.extractData)
        .catch(this.handleError);
  }


  private extractData(res: Response) {

    if (res.text()==="true")
      return {};

    let body = res.json()
    .map((model: AffectationModel) => new AffectationModel().deserialize(model));
    return body || {};
  }

  private handleError(error: any): Promise<any> {
      return Promise.reject(error.message || error);
  }



}
