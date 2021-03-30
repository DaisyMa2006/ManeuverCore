import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReceleService {

  constructor(private httpClient: HttpClient) { }

  getValuesByDate(date): Observable<any> {
    return this.httpClient.get(`RECELE/GetValuesByDate/${date}`)
  }

  updateRecommendationDetail(recele): Observable<any> {
    return this.httpClient.post('RECELE/UpdateRecommendationDetail',recele)
  }
}
