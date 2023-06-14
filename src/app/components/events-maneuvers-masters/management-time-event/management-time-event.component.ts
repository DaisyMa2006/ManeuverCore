import {Component, OnInit, ViewChild} from '@angular/core';
import {DialogComponent} from '@syncfusion/ej2-angular-popups';
import {ManagementTimeService} from '@services/sio/management-time.service';
import * as moment from 'moment';
import {environment} from '@environments/environment';
import {TypeValuesControllerService} from '../../../db/controller/typevalues.controller.service';
import {MANAGEMENTTIMEROLE} from '../../../const/ConstRoleManagementTime';


@Component({
  selector: 'app-management-time-event',
  templateUrl: './management-time-event.component.html',
  styleUrls: ['./management-time-event.component.scss']
})
export class ManagementTimeEventComponent implements OnInit {

  protected readonly moment = moment;
  protected readonly MANAGEMENTTIMEROLE = MANAGEMENTTIMEROLE;

  public animationModal = {effect: 'None'};
  public boolShowClose = true;
  public position: object = {X: 'center', Y: 'top'};
  public titleModal = 'Gestion tiempos';
  public widthModal = '35%';
  descriptionText = '';

  public eventMaster = null;
  public descriptionData = [];
  public dateActivity = [];
  public statusEvent = [];
  public selectDescription: any;
  public selectStatus: any;
  public showTextArea = false;
  public userRoleAvailable = [];

  public updateColumn = [];
  public showErrorColumn = [];
  public showErrorDescription = false;
  public showErrorTextDescription = false;
  public showErrorEstatus = false;

  @ViewChild('modalDialog') public $modalDialog: DialogComponent;

  constructor(
    private managementTimeAvialabe: ManagementTimeService,
    private typeValuesControllerService: TypeValuesControllerService
  ) {
  }

  ngOnInit(): void {
    this.getDescriptionTypeValues();
  }

  getDescriptionTypeValues() {
    try {
      const respDescrption = this.typeValuesControllerService.typeValuesFilter(environment.type_values.detailManagementTime);
      this.descriptionData = respDescrption.map(type => {
        return {id: type.id, value: type.value};
      });

      const statusValues = this.typeValuesControllerService.typeValuesFilter(environment.type_values.statusManagementTime);
      this.statusEvent = statusValues.map(type => {
        return {id: type.id, value: type.value};
      });
    } catch (error) {
    }
  }

  closeModal() {

  }

  onDialogClose() {
    this.dateActivity = [];
    this.showErrorEstatus = false;
    this.showErrorDescription = false;
    this.showErrorTextDescription = false;
  }

  saveEvent() {
    this.showErrorEstatus = false;
    this.showErrorDescription = false;
    this.showErrorTextDescription = false;
    if (this.selectStatus === undefined) {
      this.showErrorEstatus = true;
    }
    if (this.selectDescription === undefined) {
      this.showErrorDescription = true;
    } else if (this.selectDescription.value === 'Otro') {
      if (this.descriptionText.length === 0 || this.descriptionText.length > 200) {
        this.showErrorTextDescription = true;
      }
    }
    if (!this.showErrorEstatus && !this.showErrorDescription && !this.showErrorTextDescription) {
      let timesSend = [];
      this.userRoleAvailable.forEach(r => {
        if (this.dateActivity[r.role] === undefined || this.dateActivity[r.role] === null) {
          timesSend = [...timesSend, {
            role: r.role,
            dateTime: r.timeDateAvailable
          }];
        }
      });
      const params = {
        eventId: this.eventMaster.id,
        timeAvailables: timesSend,
        statusTypeId: this.selectStatus.id,
        descriptionTypeId: this.selectDescription.id,
        descriptionText: this.descriptionText
      };

      this.managementTimeAvialabe.RegisterManagementTime(params).subscribe(resp => {
        this.$modalDialog.hide();
      });
    }

  }

  uploadDatetime(positionUpdate) {
    this.showErrorColumn[positionUpdate] = false;
    if (this.dateActivity[positionUpdate] === undefined) {
      this.showErrorColumn[positionUpdate] = true;
      return;
    }
    this.showErrorColumn[positionUpdate] = false;
    const params = {
      position: positionUpdate,
      DateValue: this.dateActivity[positionUpdate],
      IdMasterEvent: this.eventMaster.id
    };
    this.managementTimeAvialabe.PostTimeAvailableByRole(params).subscribe(resp => {
      this.updateColumn[positionUpdate] = true;
    });
  }

  cleanDateTime(positionUpdate) {
    this.updateColumn[positionUpdate] = false;
    const params = {
      position: positionUpdate,
      DateValue: this.dateActivity[positionUpdate],
      IdMasterEvent: this.eventMaster.id
    };
    this.dateActivity[positionUpdate] = null;
    if (positionUpdate !== 'positionUpdate') {
      const dateUser = moment(Date.now()).format('YYYY-MM-DD');
      this.managementTimeAvialabe.GetTimeAvailableByRole(dateUser, positionUpdate).subscribe(resp => {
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
    } else {
      this.managementTimeAvialabe.GetTimeAvailableByDate(this.eventMaster.date).subscribe(resp => {
        this.userRoleAvailable = resp;
      });
    }
    this.managementTimeAvialabe.DeleteTimeAvailableByRole(params).subscribe(resp => {
      this.$modalDialog.hide();
    });
  }

  resetUpdate(role) {
    this.updateColumn[role] = false;
  }

  onchangeDataUser(event, userRole) {
    const dateUser = moment(event).format('YYYY-MM-DD');
    this.dateActivity[userRole] = event;
    this.showErrorColumn[userRole] = false;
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

  valueChangeStatus(event) {
    this.showErrorEstatus = false;
    this.selectStatus = event.itemData;
  }

  valueChangeDecription(event) {
    this.showTextArea = false;
    this.showErrorDescription = false;
    if (event.itemData.value === 'Otro') {
      this.showTextArea = true;
    }
    this.selectDescription = event.itemData;
  }

  showModal(eventMaster) {
    this.eventMaster = eventMaster;
    this.managementTimeAvialabe.GetTimeAvailableByDate(eventMaster.date).subscribe(resp => {
      this.userRoleAvailable = resp;
      resp.forEach(u => {
        this.updateColumn[u.role] = false;
        this.showErrorColumn[u.role] = false;
      });
    });
    this.$modalDialog.show();
  }

}
