import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Http, Response } from "@angular/http";
import { MasterEventsEnergyNotSupplied } from "@models/event-master-EnergyNotSupplied.model";
import { Observable } from "rxjs";
import { EventsMastersModel } from "src/app/model/event-master.model";
import { FiltersEventsMasters } from "src/app/model/filtersEventsMaster.model";

@Injectable({
    providedIn: 'root'
  })
  export class EventsMastersService {
    constructor(private http: Http, private httpClient: HttpClient) { } 

    getAllMasterEventsByFilters(filters: FiltersEventsMasters): Promise<any>{
        return this.http
        .post('masterEvent/GetAllMasterEvents', filters)
        .toPromise()
        .then(this.extractArrayData)
        .catch(this.handleError);
    }

    addMasterEvents(enses: Array<MasterEventsEnergyNotSupplied>): Observable<any>{
        return this.httpClient.post('masterEvent/AddMasterEventsEnergyNotsupplied', enses)
    }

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

    updateEvent(Event: EventsMastersModel): Observable<any> {
        return this.httpClient.post('masterEvent/update', Event)
    }

    deleteEvents(EventsToDelete: Array<any>): Observable<any> {
        return this.httpClient.post('masterEvent/delete', EventsToDelete)
    }

    generateAutomaticMasterEvent(eventDate){
        return this.httpClient.post('masterEvent/create-automatic', eventDate)
    }

    validateEvents(EventsToDelete: Array<any>): Observable<any> {
        return this.httpClient.post('masterEvent/validateEvents', EventsToDelete)
    }

    getUnavailabilitiesMasterEvents(){
        return this.httpClient.get('masterEvent/get-events-open');
    }
    finalizeEventsMaster(){
        return this.httpClient.post('masterEvent/finalize-master-events',{});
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

    searchGoalSAEB(filter : any): Observable<any>{
        return this.httpClient.post('masterEvent/search-goal-saeb',filter);
    }
  }