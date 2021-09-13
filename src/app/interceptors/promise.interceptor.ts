import { Injectable } from '@angular/core';
import { Http, XHRBackend, RequestOptions, Request, RequestOptionsArgs, Response, Headers } from '@angular/http';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import { environment } from 'src/environments/environment';
import { AuthenticationService } from '../auth/authentication.service';
import { throwError } from 'rxjs';

@Injectable()
export class SioPromiseInterceptor extends Http {

    constructor(backend: XHRBackend,
        defaultOptions: RequestOptions,
        private authenticationService: AuthenticationService) {
        super(backend, defaultOptions);
    }

    request(options: RequestOptionsArgs): Observable<Response> {
        if (this.authenticationService != undefined) {
            const token = this.authenticationService.token();
            options.url = environment.base_host + "api/" + options.url;
            options.headers.append('Authorization', `Bearer ${token}`);
        };
        return super.request(options.url, options)
            .catch((error: Response) => {
                console.debug('The authentication session expires or the user is not authorised. Force refresh of the current page.');
                if (error.status === 401) {
                    this.authenticationService.logout();
                }
                return throwError(error)
            });
    }
}