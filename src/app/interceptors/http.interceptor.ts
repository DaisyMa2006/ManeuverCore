import { Injectable } from "@angular/core";
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { Observable, throwError } from "rxjs";
import { LoadingScreenService } from "src/app/api/services/sio/loading-screen.service";
import { catchError, finalize } from "rxjs/operators";
import { environment } from 'src/environments/environment';
import { isNullOrUndefined } from 'util';
import { assetUrl } from "src/single-spa/asset-url";
import { AuthenticationService } from "../auth/authentication.service";
import { JwtServices } from "../services/jwt.service";


@Injectable()
export class SioHttpInterceptor implements HttpInterceptor {

  activeRequests: number = 0;

  /**
   * URLs for which the loading screen should not be enabled
   */
  skippUrls = [
    '/RefreshToken'
  ];

  singleSpaUrls = [
    '/i18n'
  ];

  constructor(private loadingScreenService: LoadingScreenService,
    private authenticationService: AuthenticationService,
    private jwtServices: JwtServices) { }

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    let displayLoadingScreen = false;
    const token = this.authenticationService.token();
    
    this.activeRequests++;

    // Caso url environment
    let requestUrl = this.getUrlSkip(request.url);
    // Caso url de archivos single-spa (ej. i18n)
    if (requestUrl.length === 0) requestUrl = this.getUrlSingleSpaSkip(request.url);
    // Caso url autenticación
    if (requestUrl.length === 0) requestUrl = environment.base_host + "api/" + request.url
    
    const httpRequest = request.clone({
      url: requestUrl,
      setHeaders: { Authorization: `Bearer ${token}` }
    });

    displayLoadingScreen = (isNullOrUndefined(httpRequest));

    if (displayLoadingScreen && this.activeRequests === 0) {
      this.loadingScreenService.startLoading();
    }
    
    return next.handle(httpRequest).pipe(
      finalize(() => {
        if (displayLoadingScreen) {
          this.activeRequests--;
          if (this.activeRequests === 0) {
            this.loadingScreenService.stopLoading();
          }
        }
      }),
      catchError(err => {
        if ([401].includes(err.status) && this.jwtServices.userValue) {
          this.authenticationService.logout();
        }
        const error = (err && err.error && err.error.message) || err.statusText;
        return throwError(error);
      })
    );
  };

  private getUrlSkip(requestUrl: string) {
    let newRequestUrl: string = "";
    for (const skippUrl of this.skippUrls) {
      if (new RegExp(skippUrl).test(requestUrl)) {
        newRequestUrl = requestUrl;
        break;
      }
    }
    return newRequestUrl;
  }

  private getUrlSingleSpaSkip(requestUrl: string) {
    let newRequestUrl: string = "";
    for (const singleSpaUrls of this.singleSpaUrls) {
      if (new RegExp(singleSpaUrls).test(requestUrl)) {
        newRequestUrl = assetUrl(requestUrl.replace("/assets", ""));
        break;
      }
    }
    return newRequestUrl;
  }
}