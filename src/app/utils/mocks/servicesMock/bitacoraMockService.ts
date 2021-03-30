import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import _ from 'lodash'
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { ExceptionLogBitacoraModel } from 'src/app/model/exception-log-bitacora.model';


@Injectable()
export class BitacoraControllerServiceMock {
    constructor(private http: Http, private httpClient: HttpClient) {}

    saveLog(exceptionLogBitacora: ExceptionLogBitacoraModel){
        return Promise.resolve("ok");
    }   
}