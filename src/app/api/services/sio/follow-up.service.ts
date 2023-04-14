import {Injectable} from '@angular/core';
import {Http} from '@angular/http';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FollowUpService {
  constructor(private httpClient: HttpClient) {
  }

  getFollowUpCno(followUpRequest): Observable<any> {
    return this.httpClient.post('FollowUpCno/getFollowUpCno', followUpRequest);
  }
}
