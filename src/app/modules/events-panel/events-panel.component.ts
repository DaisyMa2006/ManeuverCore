import { Component, OnInit } from '@angular/core';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';
import { environment } from 'src/environments/environment';
import Utilities from 'src/app/utils/utilities';

@Component({
  selector: 'events-panel',
  templateUrl: './events-panel.component.html',
  styleUrls: ['./events-panel.component.scss']
})
export class EventsPanelComponent implements OnInit {
  statusEvent;
  utilities = new Utilities();
  private sioAlert: any
  constructor(private typeValuesService: TypeValuesService,
    private sioAlertService: SioAlertService,) { 
    this.sioAlert = new sioAlertMessage(sioAlertService);
  }

  ngOnInit() {
    this.getStatusEvent();
  }

  getStatusEvent() {
    this.typeValuesService.getbytype(environment.type_values.statusEvent).
      then((data) => {
        this.statusEvent = data;
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

}
