import { Injectable } from '@angular/core';
import { ExceptionLogBitacoraModel } from 'src/app/model/exception-log-bitacora.model';


@Injectable()
export class BitacoraControllerServiceMock {
    constructor() {}

    saveLog(exceptionLogBitacora: ExceptionLogBitacoraModel){
        return Promise.resolve("ok");
    }   
}