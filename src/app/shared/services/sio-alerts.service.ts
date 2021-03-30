import { Injectable, EventEmitter } from '@angular/core';
import Swal from 'sweetalert2';
import { SioNotification } from '../interface/notification.interface';
import { SioAlertModel } from '../model/sio-alert.model';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { ExceptionLogBitacoraModel } from 'src/app/model/exception-log-bitacora.model';

@Injectable({
  providedIn: 'root'
})
export class SioAlertService {
  public onCreateNotification: EventEmitter<any> = new EventEmitter<any>();
  swalInstance = null;
  ex : ExceptionLogBitacoraModel;

  constructor(private exceptionLogBitacoraService : ExceptionLogBitacoraService){}

  alert(alertConfig: SioAlertModel) {
    const allowOutsideClick = false;
    this.swalInstance = Swal.fire({
      title: alertConfig.title,
      text: alertConfig.text,
      type: alertConfig.type,
      html: alertConfig.html,
      showCloseButton: alertConfig.showCloseButton,
      showCancelButton: alertConfig.showCancelButton,
      showConfirmButton: alertConfig.showConfirmButton,
      confirmButtonText: alertConfig.confirmButtonText,
      cancelButtonText: alertConfig.cancelButtonText,
      allowOutsideClick
    });
    return this.swalInstance;
  }

  closeAlert() {
    if (this.swalInstance != undefined && this.swalInstance != null) this.swalInstance.close();
  }

  notifications(notification: SioNotification) {
    this.onCreateNotification.emit(notification);
    this.saveLog(notification);
  }

  saveLog(notification: SioNotification)
  {
    this.ex  = new ExceptionLogBitacoraModel(); 
    this.ex.idFuenteErrorLista = 0;
    this.ex.funcionMetodoProcedimiento = 'Frontend Consignment';
    this.ex.codigoError = '0';
    this.ex.mensajeError = notification.Message;
    this.ex.idAplicacionMicroservicio = '3';
    this.ex.tipo = notification.Type;

    this.exceptionLogBitacoraService.saveLog(this.ex);
  }
}
