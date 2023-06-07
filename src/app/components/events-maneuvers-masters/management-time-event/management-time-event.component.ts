import {Component, OnInit, ViewChild} from '@angular/core';
import {DialogComponent} from '@syncfusion/ej2-angular-popups';
import {ManagementTimeService} from '@services/sio/management-time.service';
import * as moment from 'moment';

const descriptionData = [
  {
    id: Date.now() + 1,
    value: 'Description'
  }, {
    id: Date.now() + 10,
    value: 'Otro'
  }];

const statusEvent = [{id: Date.now() * 10, name: 'Seguimiento'}, {id: Date.now() * 15, name: 'Finalizado'}];

@Component({
  selector: 'app-management-time-event',
  templateUrl: './management-time-event.component.html',
  styleUrls: ['./management-time-event.component.scss']
})
export class ManagementTimeEventComponent implements OnInit {

  public animationModal = {effect: 'None'};
  public boolShowClose = true;
  public position: object = {X: 'center', Y: 'top'};
  public titleModal = 'Gestion tiempos';
  public widthModal = '35%';

  public descriptionData = descriptionData;
  public statusEvent = statusEvent;
  public selectDescription = '';
  public selectStatus = '';
  public showTextArea = false;
  private userRoleAvailable = [];

  @ViewChild('modalDialog') public $modalDialog: DialogComponent;

  constructor(private managementTimeAvialabe: ManagementTimeService) {
  }

  ngOnInit(): void {
  }

  closeModal() {

  }

  onDialogClose() {

  }

  saveEvent() {

  }

  onchangeDataUser(event, userRole) {
    const dateUser = moment(event).format('YYYY-MM-DD');
    this.managementTimeAvialabe.GetTimeAvailableByRole(dateUser, userRole).subscribe(resp => {
      resp.forEach(r => {
        const exists = this.userRoleAvailable.some(item => item.role === r.role);
        if (exists) {
          this.userRoleAvailable = this.userRoleAvailable.map((item: any) =>
            item.role === r.role ? r : item
          );
        } else {
          this.userRoleAvailable = [...this.userRoleAvailable, r];
        }
      });
    });
  }
  valueChangeStatus(event){
    this.selectStatus = event.itemData;
  }
  valueChangeDecription(event) {
    this.showTextArea = false;
    console.info(event.itemData.value === 'Otro');
    if (event.itemData.value === 'Otro') {
      this.showTextArea = true;
    }
    this.selectDescription = event.itemData;
  }

  showModal(eventMaster) {
    this.managementTimeAvialabe.GetTimeAvailableByDate(eventMaster.date).subscribe(resp => {
      this.userRoleAvailable = resp;
    });
    this.$modalDialog.show();
  }
}
