import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ManagementTimeService {

  constructor(private httpClient: HttpClient) {
  }

  GetTimeAvailableByDate(timeEnable): Observable<any[]> {
    return this.httpClient.get<any[]>(`ManagementTime/GetTimeAvailableByDate?timeDay=${timeEnable}`);
  }

  GetTimeAvailableByRole(timeEnable, userRole): Observable<any[]> {
    return this.httpClient.get<any[]>(`ManagementTime/GetTimeAvailableByRole?timeDay=${timeEnable}&userRole=${userRole}`);
  }
}
