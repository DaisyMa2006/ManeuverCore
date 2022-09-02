import { Component, OnInit, ViewChild } from '@angular/core';
import { environment } from '@environments/environment';
import { ManeuversService } from '@services/sio/maneuvers.service';
import { SioAlertService } from '@shared/services/sio-alerts.service';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';
import sioAlertMessage from '@utils/template/sioAlertMessage';
import Utilities from 'src/app/utils/utilities';
import * as moment from 'moment';
import { LoadingScreenService } from '@services/sio/loading-screen.service';

@Component({
  selector: 'modal-notification-validated',
  templateUrl: './modal-notification-validated.component.html',
  styleUrls: ['./modal-notification-validated.component.scss']
})
export class ModalNotificationValidatedComponent implements OnInit {
  /**Define propiedades en modal */
  @ViewChild('modalValidated') public modalValidated: DialogComponent;
  public widthModalValidated = '65%';
  public animationSettingsModalValidated = { effect: 'None' };
  public showCloseIconModalValidated = true;
  public position: object = { X: 'center', Y: 'top' };
  public isModalModalValidated: boolean = true;
  public titleModal = '';

  /**Grid */
  public pageSettings: Object;

  /**Variables Globales */
  dataActionError: Array<any> = [];
  messageError: string = '';
  sioAlert: any;
  utilities = new Utilities();
  consignmentPanel = environment.actionOriginPanelIdConsignments;
  eventsPanel = environment.actionOriginPanelIdEvents;

  constructor(private sioAlertService: SioAlertService,
    private maneuversService: ManeuversService,
    private loadingScreenService: LoadingScreenService) { 
    this.sioAlert = new sioAlertMessage(sioAlertService);
  }

  ngOnInit(): void {this.initGridComponent();
  }
  
  initGridComponent() {
    this.dataActionError = [];
    this.pageSettings = {pageSize: 5 };
  }

  showModal(message,actionsError){
    this.dataActionError = [];
    this.loadingScreenService.startLoading();
    this.setDataActionsError(actionsError)
      .then((actionsErrorPromise: Array<any>) => {
        this.loadingScreenService.stopLoading();
        this.dataActionError = actionsErrorPromise;
        this.messageError = message;
        this.modalValidated.show();
      });
  }

  setDataActionsError(actionsError) {
    return new Promise((resolve) => {
      var promises = [];
      actionsError.forEach((action) => {
        if(action.errorDb) {
          switch (action.originPanel) {
            case environment.actionOriginPanelIdConsignments:
              if (!this.utilities.isNullOrUndefined(action.flow)) {
                let filter = { "consecutive": action.flow.consignmentId }
                promises.push(
                  this.maneuversService.get(filter)
                    .then(dataService => {
                      let consignmentGroupNumber = dataService[0].groupNumber == undefined ? '0' : dataService[0].groupNumber
                      let route = "maneuvers/" + dataService[0].consecutive + "/" + action.flow.id + "/" + 
                        consignmentGroupNumber + "/" + dataService[0].actualStatusId + "/" + moment(action.flow.startDate).format("MM-DD-YYYY");
                      action.pageRoute = { "route": route, "name": action.flow.consecutive }
                    })
                    .catch((error) => {
                      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
                    })
                );
              } else {
                action.pageRoute = { "route": null, "name": "Histórico" };
              }
              break;
            case environment.actionOriginPanelIdEvents:
              if (!this.utilities.isNullOrUndefined(action.flow)) {
                action.pageRoute = { "route": "event/" + action.flow.id, "name": action.flow.consecutive };
              } else {
                action.pageRoute = { "route": null, "name": "Histórico" };
              }
              break;
            case environment.actionOriginPanelIdVoltageControl:
              action.pageRoute = { "route": null, "name": "Voltaje" };
              break;
            case environment.actionOriginPanelIdHistorical:
              action.pageRoute = { "route": null, "name": "Histórico" };
              break;
            case environment.actionOriginPanelIdGeneration:
              action.pageRoute = { "route": null, "name": "Generación" };
              break;
          }
        }else {
          action.pageRoute = {"route": null, "name": "Acción #" + action.numberAction}
        }
      });

      Promise.all(promises).then(() => {
        resolve(actionsError);
      });
    });
  }

  closeModal(){
    this.modalValidated.hide();
  }

}
