import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ConsignacionesModel } from '../../../model/consignaciones.model';

@Injectable()
export class ConsignacionesService {

  constructor(private http: Http, private httpClient: HttpClient) { }

  setOperationalImpact(date: any): Promise<any> {
    return this.http
      .get(`ManeuverConsignment/SetOperationalImpact/${date}`)
      .toPromise()
      .then((res) => {
        return res.json();
      })
      .catch((error) => {
        return Promise.reject(error.message || error);
      });
  }

}
