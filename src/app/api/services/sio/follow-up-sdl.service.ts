import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import { Http,Response} from '@angular/http';
import { SdlElement } from 'src/app/interfaces/sdlelement';



@Injectable({
  providedIn: 'root'
})
export class FollowUpSdlService {
  constructor(private httpClient: HttpClient, private http: Http) {
  }

getAllSdl() {
  return this.httpClient.get<any[]>('InformationManualSDL/getallelementsSdl');
}

getSdlId(): Promise<string> {
  return this.httpClient
    .get('InformationManualSDL/getidelementsSdl', { responseType: 'text' })
    .toPromise();
}

  DeleteInformationSDL(id): Promise<any> {
    let result = this.http
      .delete(`InformationManualSDL/DeleteInformationSDL/${id}`, {})
      .toPromise()
      .then(this.extractDataResponse)
      .catch(this.handleError);
    return result;
  }

    private handleError(error: any): Promise<any> {
        return Promise.reject(error.message || error);
    }
  
    private extractDataResponse(res: Response) {
      if (res.text() === 'true') {
        return {};
      }
      let body = res.json();
      return body || {};
    }
    

}
