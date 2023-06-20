import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ManagementTimeService {

  constructor(private httpClient: HttpClient) {
  }
  GetAvailableTime(datatime): Observable<any> {
    return this.httpClient.get<any>(`ManagementTime/GetAvailableTime?timeDay=${datatime}`);
  }
  DeleteTimeAvailableByRole(paramsTime): Observable<any[]> {
    return this.httpClient.post<any[]>(`ManagementTime/Delete`, paramsTime);
  }

  GetTimeAvailableByDate(timeEnable): Observable<any[]> {
    return this.httpClient.get<any[]>(`ManagementTime/GetTimeAvailableByDate?timeDay=${timeEnable}`);
  }

  GetTimeAvailableByRole(timeEnable, userRole): Observable<any[]> {
    return this.httpClient.get<any[]>(`ManagementTime/GetTimeAvailableByRole?timeDay=${timeEnable}&userRole=${userRole}`);
  }

  PostTimeAvailableByRole(paramsTime): Observable<any[]> {
    return this.httpClient.post<any[]>(`ManagementTime/Create`, paramsTime);
  }

  RegisterManagementTime(params): Observable<any[]> {
    return this.httpClient.post<any[]>(`ManagementTime/RegisteredManagement`, params);
  }
}
