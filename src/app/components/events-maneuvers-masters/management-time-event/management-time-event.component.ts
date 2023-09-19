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
import {TitleCasePipe} from '@angular/common';
import {SioAlertModel} from '@shared/model/sio-alert.model';
import {SioAlertService} from '@shared/services/sio-alerts.service';
import {isString} from 'lodash';
import { AuthenticationService } from '@auth/authentication.service';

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
  public titleModal = 'Gestión tiempos';
  public showModalbool = false;
  public widthModal = '40%';
  descriptionText = '';
  public updatefields = false;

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

  public oldDateConsultAgent = null;
  public oldDateRequestAgent = null;
  public oldModificated = null;
  public oldUnconfortableAgent = null;
  public oldReportModificated = null;

  public oldSelectDescription = null;
  public oldTextDescription = null;
  public oldSelectState = null;
  validated: any;

  @ViewChild('modalDialog') public $modalDialog: DialogComponent;
  @ViewChild('description') $comboboxDescription: ComboboxComponent;
  @ViewChild('statusEventCmb') $comboboxStatusEvent: ComboboxComponent;

  @Output() updateGridAction = new EventEmitter<any>();

  constructor(
    private managementTimeAvialabe: ManagementTimeService,
    private loadingScreenService: LoadingScreenService,
    private sioAlertService: SioAlertService,
    private typeValuesControllerService: TypeValuesControllerService,
    private titlecasePipe: TitleCasePipe,
    private auth: AuthenticationService
  ) {
  }

  ngOnInit(): void {
    this.validated = this.auth.objectPermissions();
    this.getDescriptionTypeValues();
  }

  getDescriptionTypeValues() {
    try {
      let respDescrption = this.typeValuesControllerService.typeValuesFilter(environment.type_values.detailManagementTime);
      respDescrption = respDescrption.sort((a, b) => (a.value > b.value) ? 1 : -1);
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

  resetField() {
    this.dateActivity['ConsultaAgente'] = this.oldDateConsultAgent;
    this.dateActivity['SolicitudAgente'] = this.oldDateRequestAgent;
    this.dateActivity['ModificacionEventos'] = this.oldModificated;
    this.dateActivity['InconformidadAgente'] = this.oldUnconfortableAgent;
    this.dateActivity['ReporteModificacion'] = this.oldReportModificated;
    this.defaulDescriptionSelect = this.oldSelectDescription;
    this.defaultStateSelect = this.oldSelectState;
    this.descriptionText = this.oldTextDescription;
    this.$modalDialog.hide();
  }

  onDialogClose() {
    this.dateActivity = [];
    this.showErrorEstatus = false;
    this.showErrorDescription = false;
    this.showErrorTextDescription = false;
    this.selectDescription = null;
    this.$comboboxDescription.value = null;
    this.defaulDescriptionSelect = null;
    this.selectStatus = this.statusEvent[0];
    this.defaultStateSelect = this.statusEvent[0].value;
    this.$comboboxStatusEvent.value = this.defaultStateSelect;
    this.editFields = false;
    this.descriptionText = '';
    this.showModalbool = false;
    this.updatefields = false;
  }

  saveEvent() {
    this.showErrorEstatus = false;
    this.showErrorDescription = false;
    this.showErrorTextDescription = false;
    if (this.selectStatus.id === '' || this.selectStatus === null) {
      this.showErrorEstatus = true;
    }
    if (isString(this.selectDescription)) {
      this.selectDescription = this.descriptionData.find(s => s.id === this.selectDescription);
    }
    if (this.selectDescription === undefined || this.selectDescription.id === undefined || this.selectDescription === null) {
      this.showErrorDescription = true;
    } else if (this.selectDescription.value === 'Otro') {
      if (this.descriptionText === null || this.descriptionText.length > 200) {
        this.showErrorTextDescription = true;
      }
    }
    if (!this.showErrorEstatus && !this.showErrorDescription && !this.showErrorTextDescription) {
      const params = {
        eventId: this.eventMaster.id,
        timeAvailables: this.dateActivity,
        statusTypeId: this.selectStatus.id,
        descriptionTypeId: this.selectDescription.id,
        descriptionText: this.descriptionText
      };
      this.loadingScreenService.startLoading();
      this.managementTimeAvialabe.RegisterManagementTime(params).subscribe(resp => {
        this.showModalSucces();
        this.$modalDialog.hide();
        this.updateGridAction.emit();
        this.loadingScreenService.stopLoading();
      }, error => {
        this.loadingScreenService.stopLoading();
      });

    }
  }

  changeValue(event) {
    this.descriptionText = this.titlecasePipe.transform(event.target.value);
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
      DateValue: this.convertDate(this.dateActivity[positionUpdate]),
      IdMasterEvent: this.eventMaster.id,
      dateProgramming: this.userRoleAvailable,
    };
    this.loadingScreenService.startLoading();

    this.managementTimeAvialabe.PostTimeAvailableByRole(params).subscribe(resp => {
      this.updateColumn[positionUpdate] = true;
      this.updateGridAction.emit();
      this.loadingScreenService.stopLoading();

    });
  }

  convertDate(value : string){
    try {
      const arrDateAndTime = value.split(" ");
      const arrDate = arrDateAndTime[0].split("/");
      return arrDate[2] + "/" + arrDate[1] + "/" + arrDate[0] + " " + arrDateAndTime[1];      
    } catch (error) {
      return null;
    }
  }

  convertMomentDate(value : string){
    try {
      const arrDateAndTime = value.split(" ");
      const arrDate = arrDateAndTime[0].split("/");
      return arrDate[2] + "-" + arrDate[1] + "-" + arrDate[0] + " " + arrDateAndTime[1];      
    } catch (error) {
      return null;
    }
  }

  cleanDateTime(positionUpdate) {
    this.updateColumn[positionUpdate] = false;
    const paramsClean = {
      position: positionUpdate,
      idMasterEvent: this.eventMaster.id,
      dataValue: this.dateActivity[positionUpdate]
    };
    this.loadingScreenService.startLoading();
    this.managementTimeAvialabe.DeleteTimeAvailableByRole(paramsClean).subscribe(resp => {
      this.updateGridAction.emit();
      this.loadingScreenService.stopLoading();

    });
    this.dateActivity[positionUpdate] = null;
    if (positionUpdate !== 'positionUpdate') {
      const dateUser = moment(Date.now()).format('DD/MM/YYYY HH:mm');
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
    this.updateColumn[role] = false;
  }

  onchangeDataUser(event, userRole) {
    if (event !== null) {
      const dateUser = moment(event).format('DD/MM/YYYY HH:mm');
      this.dateActivity[userRole] = dateUser;
      this.getAvailableDatesRoles(dateUser, userRole);
    }
  }

  valueChangeStatus(event) {
    this.showErrorEstatus = false;
    if (event.itemData !== null) {
      if (event.itemData.id !== '') {
        this.selectStatus = event.itemData;
      }
    }
    if (this.selectStatus !== undefined && this.selectStatus !== null) {
      this.defaultStateSelect = this.selectStatus.id;
    }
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
      }
    }
    if (this.selectDescription !== undefined && this.selectDescription !== null) {
      this.defaulDescriptionSelect = this.selectDescription.id;
    }
  }

  showModal(eventMaster) {
    this.eventMaster = eventMaster;

    if (eventMaster.descriptionType && eventMaster.statusTimeType) {
      this.updatefields = true;
    }
    this.descriptionText = eventMaster.descriptiontime;
    if (eventMaster.timeProgrammingConsultAgent === null) {
      this.loadingScreenService.startLoading();

      this.managementTimeAvialabe.GetTimeAvailableByDate(eventMaster.datePublish).subscribe(resp => {
        this.userRoleAvailable = resp;
        resp.forEach(u => {
          this.showErrorColumn[u.role] = false;
        });
        this.loadingScreenService.stopLoading();
      });
    }else{
      const userRoles: any = [
        {
          role: 'ConsultaAgente',
          timeDateAvailable: eventMaster.timeProgrammingConsultAgent
        },
        {
          role: 'SolicitudAgente',
          timeDateAvailable: eventMaster.timeProgrammingRequestAgent
        },
        {
          role: 'ModificacionEventos',
          timeDateAvailable: eventMaster.timeProgrammingModifications
        },
        {
          role: 'InconformidadAgente',
          timeDateAvailable: eventMaster.timeProgrammingUncomfortableAgent
        },
        {
          role: 'ReporteModificacion',
          timeDateAvailable: eventMaster.timeProgrammingReportModification
        },
      ];
      userRoles.forEach(u => {
        this.showErrorColumn[u.role] = false;
      });
      this.userRoleAvailable = userRoles;
    }

    this.defaulDescriptionSelect = this.returnValueField(eventMaster.descriptionType, 'description');
    this.$comboboxDescription.value = this.defaulDescriptionSelect;
    this.selectDescription = this.defaulDescriptionSelect;

    this.defaultStateSelect = this.returnValueField(eventMaster.statusTimeType, 'state');
    this.selectStatus = this.statusEvent[0];
    this.$comboboxStatusEvent.value = this.defaultStateSelect;

    this.dateActivity['ConsultaAgente'] = this.returnDateField(this.eventMaster.timeConsultAgent, 'ConsultaAgente');
    this.dateActivity['SolicitudAgente'] = this.returnDateField(this.eventMaster.timeRequestAgent, 'SolicitudAgente');
    this.dateActivity['ModificacionEventos'] = this.returnDateField(this.eventMaster.timeModifications, 'ModificacionEventos');
    this.dateActivity['InconformidadAgente'] = this.returnDateField(this.eventMaster.timeUncomfortableAgent, 'InconformidadAgente');
    this.dateActivity['ReporteModificacion'] = this.returnDateField(this.eventMaster.timeReportModification, 'ReporteModificacion');

    this.oldDateConsultAgent = this.dateActivity['ConsultaAgente'];
    this.oldDateRequestAgent = this.dateActivity['SolicitudAgente'];
    this.oldModificated = this.dateActivity['ModificacionEventos'];
    this.oldUnconfortableAgent = this.dateActivity['InconformidadAgente'];
    this.oldReportModificated = this.dateActivity['ReporteModificacion'];
    this.oldSelectDescription = this.defaulDescriptionSelect;
    this.oldTextDescription = this.descriptionText;
    this.oldSelectState = this.defaultStateSelect;
    this.$modalDialog.show();
    this.showModalbool = true;
  }

  returnValueField(field, fieldState) {
    if (isNotNullOrUndefined(field)) {
      return field.id;
    }
    return '';
  }

  returnDateField(field, fieldRole) {
    this.updateColumn[fieldRole] = false;
    if (field !== null) {
      //this.getAvailableDatesRoles(moment(field).format('DD/MM/YYYY HH:mm'), fieldRole);
      this.updateColumn[fieldRole] = true;
      return moment(field).format('DD/MM/YYYY HH:mm');
    }
    return null;
  }

  focusDataTime(event, nameField) {
    if (this.dateActivity[nameField] === null && this.showModalbool) {      
      this.dateActivity[nameField] = moment().format('DD/MM/YYYY HH:mm');
      this.getAvailableDatesRoles(moment(moment()).format('DD/MM/YYYY HH:mm'), nameField);
    }
  }

  focusOutDateTime(event, nameField) {
    const indexFind = this.userRoleAvailable.findIndex(u => u.role === nameField);
    if (indexFind > -1) {
      if (!moment(event.target.value, 'DD/MM/YYYY HH:mm').isValid()) {
        this.dateActivity[nameField] = '';
        // this.getAvailableDatesRoles(moment(this.userRoleAvailable[indexFind].timeDateAvailable).format('DD/MM/YYYY HH:mm'), nameField);
      }
    }
  }


  getAvailableDatesRoles(dateUser, userRole) {
    this.loadingScreenService.startLoading();

    this.managementTimeAvialabe.GetAvailableTime(
      moment(dateUser, 'DD/MM/YYYY HH:mm').format('YYYY/MM/DD HH:mm')).subscribe(resp => {
      dateUser = moment(resp).format('DD/MM/YYYY HH:mm');
      this.dateActivity[userRole] = dateUser;
      this.showErrorColumn[userRole] = false;
      this.managementTimeAvialabe.GetTimeAvailableByRole(
        moment(dateUser, 'DD/MM/YYYY HH:mm').format('YYYY/MM/DD HH:mm'), userRole
      ).subscribe(response => {
        this.loadingScreenService.stopLoading();
        response.forEach(r => {
          const exists = this.userRoleAvailable.some(item => item.role === r.role);
          if (exists) {
            this.userRoleAvailable = this.userRoleAvailable.map((item: any) =>
              item.role === r.role ? r : item
            );
          } else {
            this.userRoleAvailable = [...this.userRoleAvailable, r];
          }
        });
      }, error => this.loadingScreenService.stopLoading());
    }, error => this.loadingScreenService.stopLoading());
  }

  showModalSucces() {
    this.$modalDialog.hide();
    const messageText = 'Se ha gestionado los tiempos correctamente.';
    const successMessage = new SioAlertModel(
      {
        type: 'success',
        title: '',
        text: messageText,
        showConfirmButton: false
      }
    );
    this.sioAlertService.alert(successMessage);
  }
}
