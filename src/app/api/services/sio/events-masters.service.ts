import { Injectable } from "@angular/core";
import { Http, Response } from "@angular/http";
import { EventsMastersModel } from "src/app/model/event-master.model";
import { FiltersEventsMasters } from "src/app/model/filtersEventsMaster.model";

@Injectable({
    providedIn: 'root'
  })
  export class EventsMastersService {
    constructor(private http: Http) { } 

    getEventsMastersByFilters(filters: FiltersEventsMasters): Promise<any>{
        return this.http
        .post('masterEvent/filterEvents', filters)
        .toPromise()
        .then(this.extractArrayData)
        .catch(this.handleError);
    }

    createEvent(Event: EventsMastersModel): Promise<any>{
        return this.http
        .post('masterEvent/create', Event)
        .toPromise()
        .then(this.extractDataResponse)
        .catch(this.handleError);
    }

    private extractArrayData(res: Response) {
        let body = res.json();
        return body ||  [];
      }
    
    private extractDataResponse(res: Response) {
        if (res.text() === 'true') {
            return {};
        }
        let body = res.json();
        return body || {};
    }

    private handleError(error: any): Promise<any> {
        return Promise.reject(error.message || error);
    }
  }