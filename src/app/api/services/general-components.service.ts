import { Injectable } from "@angular/core";
import { SioAlertService } from "@shared/services/sio-alerts.service";
import { LoadingScreenService } from "./sio/loading-screen.service";

@Injectable({
    providedIn: 'root'
})
export class GeneralComponentsService {

    constructor(private sioAlertService: SioAlertService, private loadingScreenService: LoadingScreenService
        ) {
    }
    getSioAlertService(){
        return this.sioAlertService;
    }
    getLoadingScreenService(){
        return this.loadingScreenService;
    }
}
