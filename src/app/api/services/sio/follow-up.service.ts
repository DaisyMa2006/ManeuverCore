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

  getFollowUpCno(followUpRequest): Observable<any[]> {
    return this.httpClient.post<any[]>('FollowUpCno/getFollowUpCno', followUpRequest);
  }

  createFollowUpCno(followUpRequest): Observable<any[]> {
    return this.httpClient.post<any[]>('FollowUpCno/createFollowUpCno', followUpRequest);
  }
  putFollowyCno(idParent: string, followUpRequest): Observable<any>{
    return this.httpClient.put<any[]>(`FollowUpCno/UpdateFollowUp/${idParent}`, followUpRequest);
  }
  deleteFolloUpCno(ids: any[]): Observable<any[]> {
    return this.httpClient.delete<any[]>('FollowUpCno/DeleteFollowUpCno', {
      params: {
        idsDelete: ids
      }
    });
  }
  getEventByParentId(idParent: string): Observable<any[]> {
    return this.httpClient.get<any[]>(`FollowUpCno/GetFollowUpByParentId/${idParent}`);
  }
}
