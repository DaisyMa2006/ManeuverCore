import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import { Http,Response} from '@angular/http';
import { SdlElement } from 'src/app/interfaces/sdlelement';



@Injectable({
  providedIn: 'root'
})
export class FollowUpSdlService {
  constructor(private httpClient: HttpClient) {
  }

getAllSdl() {
  return this.httpClient.get<any[]>('InformationManualSDL/getallelementsSdl');
}

getSdlId(): Promise<string> {
  return this.httpClient
    .get('InformationManualSDL/getidelementsSdl', { responseType: 'text' })
    .toPromise();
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
