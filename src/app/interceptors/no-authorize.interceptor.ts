import { EventEmitter, Injectable } from '@angular/core';
import { SioAlertModel } from '@shared/model/sio-alert.model';
import { SioAlertService } from '@shared/services/sio-alerts.service';
import { environment } from '../../environments/environment.dev';

@Injectable()
export class NoAuthorizeInterceptor {

    public onCreateNotification: EventEmitter<any> = new EventEmitter<any>();
    requestNoAuthorize: boolean = false;

    constructor(private sioAlertService: SioAlertService) {
        this.onCreateNotification.subscribe((data) => {
            if (!this.requestNoAuthorize) {
                this.requestNoAuthorize = true;
                const alertModel = new SioAlertModel(
                    {
                        type: "warning",
                        title: "No autorizado",
                        html: "La aplicación no está autorizada para realizar el proceso solicitado.",
                        showCloseButton: false,
                        showCancelButton: false,
                        showConfirmButton: true
                    }
                );
                this.sioAlertService.alert(alertModel)
                    .then(result => {
                        if (result.value) {
                            window.location.href = environment.menu_url;
                        }
                    })
            }
        });
    }
    public urlIsNotAuthorize(url) {
        this.onCreateNotification.emit(url);
    }
}