import {Component, EventEmitter, OnInit, Output, ViewChild} from '@angular/core';
import {DialogComponent} from '@syncfusion/ej2-angular-popups';
import {ManagementTimeService} from '@services/sio/management-time.service';
import * as moment from 'moment';
import {environment} from '@environments/environment';
import {TypeValuesControllerService} from '../../../db/controller/typevalues.controller.service';
import {MANAGEMENTTIMEROLE} from '../../../const/ConstRoleManagementTime';
import {ComboboxComponent} from '@components/combobox/combobox.component';
import {isNotNullOrUndefined} from 'codelyzer/util/isNotNullOrUndefined';
import {LoadingScreenService} from '@services/sio/loading-screen.service';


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
  public defaulDescriptionSelect = null;
  public defaultStateSelect = null;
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

  public editFields = false;

  @ViewChild('modalDialog') public $modalDialog: DialogComponent;
  @ViewChild('description') $comboboxDescription: ComboboxComponent;
  @ViewChild('statusEventCmb') $comboboxStatusEvent: ComboboxComponent;

  @Output() updateGridAction = new EventEmitter<any>();

  constructor(
    private managementTimeAvialabe: ManagementTimeService,
    private loadingScreenService: LoadingScreenService,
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

  onDialogClose() {
    this.dateActivity = [];
    this.showErrorEstatus = false;
    this.showErrorDescription = false;
    this.showErrorTextDescription = false;
    this.selectDescription = null;
    this.selectStatus = null;
    this.$comboboxDescription.clean();
    this.$comboboxStatusEvent.clean();
    this.$comboboxDescription.value = null;
    this.$comboboxStatusEvent.value = null;
    this.defaulDescriptionSelect = null;
    this.defaultStateSelect = null;
    this.editFields = false;
    this.defaulDescriptionSelect = null;
    this.descriptionText = '';
    this.defaultStateSelect = null;
  }

  saveEvent() {
    this.showErrorEstatus = false;
    this.showErrorDescription = false;
    this.showErrorTextDescription = false;
    if (this.selectStatus.id === '') {
      this.showErrorEstatus = true;
    }
    if (this.selectDescription === null) {
      this.showErrorDescription = true;
    } else if (this.selectDescription.value === 'Otro') {
      if (this.descriptionText === null || this.descriptionText.length > 200) {
        this.showErrorTextDescription = true;
      }
    }
    if (!this.showErrorEstatus && !this.showErrorDescription && !this.showErrorTextDescription) {
      let timesSend = [];
      this.userRoleAvailable.forEach(r => {
        if (this.dateActivity[r.role] === '') {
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
      this.loadingScreenService.startLoading();
      this.managementTimeAvialabe.RegisterManagementTime(params).subscribe(resp => {
        this.$modalDialog.hide();
        this.updateGridAction.emit();
        this.loadingScreenService.stopLoading();
      });
    }
  }

  uploadDatetime(positionUpdate) {
    this.showErrorColumn[positionUpdate] = false;
    if (this.dateActivity[positionUpdate] === undefined ||
      this.dateActivity[positionUpdate] === null ||
      this.dateActivity[positionUpdate] === '') {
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
    }
  }

  resetUpdate(role) {
    this.dateActivity[role] = undefined;
    this.updateColumn[role] = false;
  }

  onchangeDataUser(event, userRole) {
    let dateUser = moment(event).format('YYYY-MM-DD');
    this.dateActivity[userRole] = event;
    this.managementTimeAvialabe.GetAvailableTime(dateUser).subscribe(resp => {
      dateUser = moment(resp).format('YYYY-MM-DD');
      this.dateActivity[userRole] = resp;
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
    });
  }

  valueChangeStatus(event) {
    this.showErrorEstatus = false;
    if (event.itemData !== null) {
      if (event.itemData.id !== '') {
        this.selectStatus = event.itemData;
      } else {
        this.selectStatus = event;
      }
    }

    this.defaultStateSelect = this.selectStatus.value;
  }

  valueChangeDecription(event) {
    this.showTextArea = false;
    this.showErrorDescription = false;
    if (event.itemData !== null) {
      if (event.itemData.id !== '') {
        if (event.itemData.value === 'Otro') {
          this.showTextArea = true;
        }
        this.selectDescription = event.itemData;
      } else {
        this.selectDescription = event;
      }
    }

    this.defaulDescriptionSelect = this.selectDescription.value;
  }

  showModal(eventMaster) {
    this.eventMaster = eventMaster;
    let showButtons = false;
    if (eventMaster.descriptionType && eventMaster.statusTimeType) {
      showButtons = true;
    }
    this.loadingScreenService.startLoading();
    this.managementTimeAvialabe.GetTimeAvailableByDate(eventMaster.datePublish).subscribe(resp => {
      this.userRoleAvailable = resp;
      resp.forEach(u => {
        this.updateColumn[u.role] = showButtons;
        this.showErrorColumn[u.role] = false;
      });
      this.loadingScreenService.stopLoading();
    });

    this.$comboboxDescription.value = this.returnValueField(eventMaster.descriptionType);
    this.defaulDescriptionSelect = this.returnValueField(eventMaster.descriptionType);
    this.descriptionText = eventMaster.descriptiontime;
    this.$comboboxStatusEvent.value = this.returnValueField(eventMaster.statusTimeType);
    this.defaultStateSelect = this.returnValueField(eventMaster.statusTimeType);
    this.dateActivity['ConsultaAgente'] = this.returnDateField(this.eventMaster.timeConsultAgent);
    this.dateActivity['SolicitudAgente'] = this.returnDateField(this.eventMaster.timeRequestAgent);
    this.dateActivity['ModificacionEventos'] = this.returnDateField(this.eventMaster.timeModifications);
    this.dateActivity['InconformidadAgente'] = this.returnDateField(this.eventMaster.timeUncomfortableAgent);
    this.dateActivity['ReporteModificacion'] = this.returnDateField(this.eventMaster.timeReportModification);

    this.$modalDialog.show();
  }

  returnValueField(field) {
    if (isNotNullOrUndefined(field)) {
      return field.id;
    }
    return '';
  }

  returnDateField(field) {
    if (field) {
      return moment(field).format('YYYY/MM/DD HH:MM');
    }
    return '';
  }
}
