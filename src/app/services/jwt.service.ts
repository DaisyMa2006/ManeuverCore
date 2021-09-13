import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { UserModel } from '../model/user.model';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import * as moment from 'moment';
import * as jwt_decode from "jwt-decode";
import { AuthenticationService } from '../auth/authentication.service';
import { LoadingScreenService } from '../api/services/sio/loading-screen.service';

let headers = new HttpHeaders();
headers = headers.set('api-version', '1');

@Injectable()
export class JwtServices {
    private userSubject: BehaviorSubject<UserModel>;
    public userObservable: Observable<UserModel>;
    public userLogged: UserModel;

    constructor(
        private httpClient: HttpClient,
        private authenticationService: AuthenticationService
    ) {
        this.userSubject = new BehaviorSubject<UserModel>(null);
        this.userObservable = this.userSubject.asObservable();
        this.userSubject.next(this.authenticationService.user());
        this.userLogged = this.authenticationService.user();
    }

    refreshToken() {
        var token = this.authenticationService.token();
        return this.httpClient.post<any>(`${environment.base_url_security_auth}Autenticacion/RefreshToken`,
            { "accessToken": token, "refreshToken": token},
            { headers: headers }
        ).pipe(
            map((data) => {
                this.userSubject.next(data);
                const token_decode = this.getDecodedAccessToken(data.token);
                const user = this.userResponse(token_decode, data.token);

                localStorage.setItem("user", btoa(JSON.stringify(user)));
                localStorage.setItem("token", data.token);

                this.userLogged = user;
                this.startRefreshTokenTimer();
                return user;
            }),
            catchError((err) => {
                if ([400, "Bad Request"].includes(err)) {
                    setTimeout(() => {
                        this.authenticationService.logout();
                        window.location.href = "/";
                    }, 2000);
                }
                const error = (err && err.error && err.error.message) || err.statusText;
                console.error(err);
                return throwError(error);
            })
        );
    }

    private getDecodedAccessToken(token: string): any {
        return jwt_decode(token);
    }

    private userResponse(token_decode, token) {
        const user = JSON.parse(atob(localStorage.getItem('user')));
        user.roles = token_decode.Roles;
        user.aud = token_decode.aud;
        user.token_expired = token_decode.exp;
        user.iss = token_decode.iss;
        user.nbf = token_decode.nbf;
        user.unique_name = token_decode.unique_name;
        user.token = token;
        return user;
    }

    // helper methods
    public get userValue(): UserModel {
        return this.userSubject.value;
    }

    public startRefreshTokenTimer() {
        // DOC: Se restan 10 segundos del tiempo de expiración
        const expires = moment(new Date(this.userLogged.token_expired * 1000)).add(-10, "s").toDate();
        const dateNow = Date.now();
        const timeout = expires.getTime() - dateNow;

        console.debug("-----------------------------------------------------");
        console.debug("--- Inicia token ---- ", new Date(this.userLogged.nbf * 1000));
        console.debug("--- Finaliza token ---- ", expires);
        console.debug("--- Fecha actual ---", new Date(dateNow));
        console.debug("--- Finaliza timeout en seg ---- ", (timeout / 1000));
        // TODO: Validar inactividad de usuario para cierre de sesión
        if (timeout <= 0) {
            this.refreshToken().subscribe( data => {
                console.debug("--- refreshToken by expiring ---", data.token)
            });
        }
        else {
            setTimeout(() => {
                this.refreshToken().subscribe(data => {
                    console.debug("--- new Token ---", data.token)
                });
            }, timeout);
        }
    }
}
