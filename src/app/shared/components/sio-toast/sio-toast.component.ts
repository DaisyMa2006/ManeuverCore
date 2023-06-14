import { Component, ViewChild, EventEmitter } from '@angular/core';
import { SioAlertService } from '../../services/sio-alerts.service';
import { SioNotification } from '../../interface/notification.interface';
/* istanbul ignore file */
@Component({
  selector: 'sio-toast',
  templateUrl: './sio-toast.component.html',
  styleUrls: ['./sio-toast.component.css']
})
export class SioToastComponent {
 
  public message:string = '';
  public type:string = 'e-toast-warning';
  public icon:string = 'ico-notificacion-alerta';
  @ViewChild('elementToast') element;
  
  public onchangeValidateTransitions: EventEmitter<boolean> = new EventEmitter<boolean>();

  public position = { X: 'Right', Y: 'Top' };
  public toastFlag: number;
  public timeoutToastDefault: number = 10000;
  public timeoutToast;

  public toasts = [
  { type: 'warning', cssClass: 'e-toast-warning', icon: 'ico-notificacion-alerta' },
  { type: 'success', cssClass: 'e-toast-success', icon: 'ico-notificacion-valida'},
  { type: 'error', cssClass: 'e-toast-danger', icon: 'sio-icon ico-notificacion-error' },
  { type: 'info', cssClass: 'e-toast-info', icon: 'ico-notificacion-informativo' } ];

  constructor(private readonly sioAlertService: SioAlertService) {
    this.initSubscriptors();
  }

  private initSubscriptors() {
    this.sioAlertService.onCreateNotification.subscribe({
      next: (data: any) => {
        this.findAttrNotifications(data);
      }
    });
  }

  private findAttrNotifications(data:SioNotification){
    const attrNotification = this.toasts.find(p=> p.type == data.Type);
    if (attrNotification != undefined) {
      const timeoutToast = data.Type == 'error' ? 0 : this.timeoutToastDefault;
      const template = this.createToastHtml(data.Message, attrNotification.icon, data.Type);
      this.toastShow(timeoutToast, template, attrNotification.cssClass);
    } 
  }
  private createToastHtml(message, icon, type){
    const textType = type == 'warning' ? 'style="color: #333333!important;"' : '';
    let html = '<span class="d-flex toast-content p-2"><em id="tooltipDatosBasicos" class="align-self-center sio-icon ' + icon + '"style="font-size: 2.5rem"></em>';
    html += '<span class="pl-2 text-toast" '+textType+'>' + message + '</span></span>';
    return html;
  }

  private toastShow(timeOut, template, cssClass) {
    setTimeout(
      () => {
        const objToast = {timeOut: timeOut, template: template, cssClass: cssClass};
        this.element.show(objToast);
      }, 1000);
  }
}
