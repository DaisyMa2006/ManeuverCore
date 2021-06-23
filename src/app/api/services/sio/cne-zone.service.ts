import { Injectable } from "@angular/core";
import { Http, Response } from "@angular/http";

@Injectable({
    providedIn: 'root'
})
export class CneZoneService {

    constructor(private http: Http) {
    }

    getCneZoneByElementAndDate(elementId, date): Promise<any> {
        return this.http
        .get(`cneZone/getCneZoneByElementAndDate/${elementId}/${date}`)
        .toPromise()
        .then(this.extractDataResponse)
        .catch(this.handleError);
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