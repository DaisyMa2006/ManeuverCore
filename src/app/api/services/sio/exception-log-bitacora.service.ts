import { Injectable } from '@angular/core';
import { ExceptionLogBitacoraModel } from '../../../model/exception-log-bitacora.model';
import { Http, Response } from '@angular/http';
import { FlowModel } from '../../../model/Flow.model';
import { BehaviorSubject } from 'rxjs';
import { AuthenticationService } from 'src/app/auth/authentication.service';

@Injectable({
  providedIn: 'root'
})

export class ExceptionLogBitacoraService {

  flowSubject = new  BehaviorSubject<FlowModel>(null);
  flowObservable = this.flowSubject.asObservable();
  user :string;

  constructor(private http: Http, private auth: AuthenticationService) { 
    const user = this.auth.user() as any;
    this.user = user.name;
  }

  saveLog(exceptionLogBitacora: ExceptionLogBitacoraModel): Promise<any> {    
    exceptionLogBitacora.usuarioPresentaEvento = this.user;
    return this.http
      .post('ExceptionLog', exceptionLogBitacora )
      .toPromise()
      .then(this.extractDataResponse)
      .catch(this.handleError);
  }

  private handleError(error: any): Promise<any> {
    console.log('error' + error);
    return Promise.reject(error.message || error);
  }

  private extractDataResponse(res: Response) {
    if (res.text() === 'true') {
      return {};
    }
    const body = res.json();
    return body || {};
  }
}


