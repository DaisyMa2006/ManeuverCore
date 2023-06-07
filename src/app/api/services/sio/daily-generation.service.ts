import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

@Injectable({
    providedIn: 'root'
  })
  export class DailyGenerationService {
  
    constructor(private httpClient: HttpClient) {  }

    getThermalGeneratingUnitsByElement(objId: any): Observable<any>{
      return this.httpClient.post(`DailyGeneration/GetThermalGeneratingUnitsByElementMrid`,objId);
    }
  }