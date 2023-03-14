import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { SettingSAEB } from "@models/setting-saeb.model";

@Injectable({
    providedIn: 'root'
})
export class SettingSAEBService {

    constructor(private httpClient: HttpClient) { }
  
    getByElementId(elementId: string): Observable<any> {
      return this.httpClient.get(`SettingSAEB/GetByElementId/${elementId}`)
    }

    create(settingSaeb: SettingSAEB): Observable<any> {
        return this.httpClient.post('SettingSAEB/Create', settingSaeb);
    }

    update(settingSaeb: SettingSAEB): Observable<any> {
        return this.httpClient.post('SettingSAEB/Update', settingSaeb);
    }
}