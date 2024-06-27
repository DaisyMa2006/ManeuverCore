import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';
import { environment } from 'src/environments/environment';
import Utilities from 'src/app/utils/utilities';
import { TabComponent } from '@syncfusion/ej2-angular-navigations';
import { ActivatedRoute } from '@angular/router';
import { AuthenticationService } from '@auth/authentication.service';
import { TypeValuesControllerService } from 'src/app/db/controller/typevalues.controller.service';

@Component({
  selector: 'events-panel',
  templateUrl: './events-panel.component.html',
  styleUrls: ['./events-panel.component.scss']
})
export class EventsPanelComponent implements OnInit, AfterViewInit {
  statusEventMasters: Array<any> = [];
  statusEventManeuvers: Array<any> = [];
  utilities = new Utilities();
  @ViewChild('actionCause') public tabs: TabComponent;
  isMasterEvent = false;
  private sioAlert: any;

  validated = null;
  enabledButtonsActions = false;

  constructor(private sioAlertService: SioAlertService,
              private authservice: AuthenticationService,
              private typeValuesControllerService: TypeValuesControllerService,
              private route: ActivatedRoute) {
    this.sioAlert = new sioAlertMessage(sioAlertService);
  }

  ngOnInit() {
    this.getStatusEvent();
    this.validated = this.authservice.objectPermissions();
  }

  ngAfterViewInit() {
    const dateMasterEvent = this.route.snapshot.paramMap.get('dateMasterEvent');
    const consecutiveMasterEvent = this.route.snapshot.paramMap.get('consecutiveMasterEvent');
    if (dateMasterEvent && consecutiveMasterEvent) {
      this.tabs.selectedItem = 1;
    }
  }

  getStatusEvent() {
    try{
      let data = this.typeValuesControllerService.typeValuesFilter(environment.type_values.statusEvent);
      data.forEach(itemStatus => {
        if (itemStatus.id === environment.statusForEventMaster.created) {
          this.statusEventMasters.push({id: itemStatus.id, value: itemStatus.value});
          this.statusEventManeuvers.push(itemStatus);
        } else if (itemStatus.id !== environment.statusForEventMaster.validated) {
          this.statusEventManeuvers.push(itemStatus);
        } else {
          this.statusEventMasters.push({id: itemStatus.id, value: itemStatus.value});
        }
      });
    } 
    catch (error) {
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    }
  }

}
