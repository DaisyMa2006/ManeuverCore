import { Injectable } from '@angular/core';
import { Http, XHRBackend, RequestOptions, Request, RequestOptionsArgs, Response, Headers } from '@angular/http';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import { environment } from 'src/environments/environment';
import { AuthenticationService } from '../auth/authentication.service';
import { throwError } from 'rxjs';
import { NoAuthorizeInterceptor } from './no-authorize.interceptor';

/**
  * URLs for which the loading screen should not be enabled
  */
var skippUrls = [
    '/RefreshToken',
    '/NotificationHub'
];

@Injectable()
export class SioPromiseInterceptor extends Http {

    constructor(backend: XHRBackend,
        defaultOptions: RequestOptions,
        private authenticationService: AuthenticationService,
        private noAuthorizeInterceptor: NoAuthorizeInterceptor ) {
        super(backend, defaultOptions);
    }

    request(options): Observable<Response> {
        if (this.authenticationService != undefined) {
            const token = this.authenticationService.token();
            const urlRequest = this.getUrlSkip(options.url);
            options.url = urlRequest.length == 0 ? environment.base_host + "api/" + options.url : urlRequest;
            options.headers.append('Content-Type', 'application/json; charset=utf-8');
            options.headers.append('Authorization', `Bearer ${token}`);
            options.body = options._body;
        };
        return super.request(options.url, options)
            .catch((error: Response) => {
                console.debug('Catch promise', error);
                if (error.status === 401) {
                    console.debug('The authentication session expires or the user is not authorised. Force refresh of the current page.');
                    this.noAuthorizeInterceptor.urlIsNotAuthorize(options.url);
                }
                return throwError(error)
            });
    }

    private getUrlSkip(requestUrl: string) {
        let newRequestUrl: string = "";
        for (const skippUrl of skippUrls) {
            if (new RegExp(skippUrl).test(requestUrl)) {
                newRequestUrl = requestUrl;
                break;
            }
        }
        return newRequestUrl;
    }
}