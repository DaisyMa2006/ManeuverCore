import { Injectable } from "@angular/core";
import { Http, Response } from "@angular/http";
import { FiltersZoneModel } from "src/app/model/filters-zone.model";

@Injectable({
    providedIn: 'root'
})
export class CneZoneService {

    constructor(private http: Http) {
    }

    filterZones(filters: FiltersZoneModel): Promise<any> {
        return this.http
        .post('cneZone/filterZones',filters)
        .toPromise()
        .then(this.extractArrayData)
        // .then(this.extractDataCreate)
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