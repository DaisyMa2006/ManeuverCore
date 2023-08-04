import { Component, OnInit, Output, ViewChild, EventEmitter, Input } from '@angular/core';
import { ActionService } from 'src/app/api/services/sio/action.service';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { ActionsModel } from 'src/app/model/Actions.model';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';
import Utils from 'src/app/utils/utils';
import { environment } from 'src/environments/environment';
import { DatetimeComponent } from '../../datetime/datetime.component';
import Utilities from 'src/app/utils/utilities';
import { SioAlertModel } from '@shared/model/sio-alert.model';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';
import * as moment from 'moment';
moment.locale('es');
@Component({
  selector: 'modal-edit-times',
  templateUrl: './modal-edit-times.component.html',
  styleUrls: ['./modal-edit-times.component.scss']
})
export class ModalEditTimesComponent implements OnInit {

  @Input() validated: any;
  @Output() changeTimeAction = new EventEmitter();
  @Output() showActionInMasterEvent = new EventEmitter<string>();
  @ViewChild('instructionTimeDateTime') public instructionTimeDateTime: DatetimeComponent;
  @ViewChild('ocurrenceTimeDateTime') public ocurrenceTimeDateTime: DatetimeComponent;
  @ViewChild('confirmationTimeDateTime') public confirmationTimeDateTime: DatetimeComponent;

  public utils: any;
  public action: ActionsModel = new ActionsModel();
  public clonedAction: ActionsModel;

  @ViewChild('modalOptions')
  public modalOptions: DialogComponent;
  public widthModalCopyConsigment = '720px';
  public animationSettingsCopyConsigments = { effect: 'None' };
  public showCloseIconCopyConsigment = true;
  public position: object = { X: 'center', Y: 'top' };
  public isModalCopyConsigment: boolean = true;
  public titleModalCopyConsigment = '';

  type: string;
  circleColor: string;
  showAlert = false;
  showAlert1 = false;
  showAlert2 = false;
  showAlert3 = false;
  withInstructionTime = true;
  whithConfirmationTime = true;
  withOccurrencesTime = true;
  startDateToValidate;
  messageErrorSystemDateOccurrencia: string;
  messageErrorSystemDateConfirmacion: string;
  messageErrorSystemDateInstruccion: string;
  formatOptions: any;
  disableButtonSave = false;
  statusValidatedAction = environment.type_values.statusValidatedAction;
  sioAlert: any;
  utilities = new Utilities();

  // Valor cuando fecha cambia
  instructionTime = null;
  ocurrenceTime = null;
  confirmationTime = null;

  //Tipos de acciones 
  ce = environment.ce;
  c = environment.c;
  ms = environment.ms;
  verificationAction = environment.verification_action;
  selectedActions: any[];
  indisponible: string = environment.indisponible;
  disponible: string = environment.type_values.disponible;

  causeEventIsSelected = false;
  selectedElementIsGenerator = false;

  constructor(private actionService: ActionService,
    private loadingScreenService: LoadingScreenService,
    private sioAlertService: SioAlertService) {
    this.utils = new Utils();
    this.sioAlert = new sioAlertMessage(sioAlertService);
  }

  ngOnInit() {
    this.type = 'alert';
    this.circleColor = 'alert-color-circle';
  }

  valueChangeInstructionTime(event: any) {
    var newValueComponent = null; 
    if (!this.utilities.isNullOrUndefined(event)) {
      newValueComponent = event; 
      this.instructionTime = moment(newValueComponent).format('DD/MM/YYYY HH:mm');
      if (newValueComponent != null) {
        this.showAlert = false;
        if (!this.utilities.isNullOrUndefined(this.ocurrenceTime)) {
          var ocurrenceTimeConverted = moment(this.ocurrenceTime, 'DD/MM/YYYY HH:mm').toDate();
          if(ocurrenceTimeConverted >= newValueComponent) {
            this.showAlert1 = false;
          } else {
            this.showAlert1 = true;
          }
        }
        this.disableButtonSave = !this.showAlert && !this.showAlert1 && !this.showAlert2 && !this.showAlert3;
      }
    } else if (this.action.statusTypeId != environment.type_values.statusValidatedAction) {
      this.clearTimeInstruction();
    } else {
      this.restartOnInitDateTimeComponents();
    }
    this.disableButtonSave = this.disableButtonSave && !this.errorTime(newValueComponent, 'instrucción');
  }

  valueChangeOcurrenceTime(event: any) {
    var newValueComponent = null; 
    if (!this.utilities.isNullOrUndefined(event)) {
      newValueComponent = event;
      this.ocurrenceTime = moment(newValueComponent).format('DD/MM/YYYY HH:mm');
      var instructionTimeConverted = moment(this.instructionTime, 'DD/MM/YYYY HH:mm').toDate();
      var confirmationTimeConverted = moment(this.confirmationTime, 'DD/MM/YYYY HH:mm').toDate();
      this.showAlert1 = false;
      this.showAlert2 = false;      
      this.setDisabledTimeValues();

      if (this.withInstructionTime) {
        if(newValueComponent >= instructionTimeConverted) {
          this.showAlert = false;
        } else {
          this.showAlert1 = true;
        }
      } else {
        this.showAlert = false;
      }
      if (this.whithConfirmationTime && !this.utilities.isNullOrUndefined(this.confirmationTime)) {
        if (newValueComponent <= confirmationTimeConverted) {
          this.showAlert3 = false;
        } else {
          this.showAlert2 = true;
        }
      } else {
        this.showAlert3 = false;
      }
      
      this.disableButtonSave = !this.showAlert && !this.showAlert1 && !this.showAlert2 && !this.showAlert3;

    } else if (this.action.statusTypeId != environment.type_values.statusValidatedAction) {
      this.clearTimeOccurrence();
    } else {
      this.restartOnInitDateTimeComponents();
    }

    this.disableButtonSave = this.disableButtonSave && !this.errorTime(newValueComponent, 'ocurrencia');
  }

  valueChangeConfirmationTime(event: any) {
    var newValueComponent = null; 
    if (!this.utilities.isNullOrUndefined(event)) {
      newValueComponent = event;
      this.confirmationTime = moment(newValueComponent).format('DD/MM/YYYY HH:mm');

      this.ocurrenceTime = this.utilities.isNullOrUndefined(this.ocurrenceTime) ? this.confirmationTime : this.ocurrenceTime;
      this.instructionTime = this.utilities.isNullOrUndefined(this.instructionTime) ? this.confirmationTime : this.instructionTime;

      this.showAlert3 = false;
      if (this.withOccurrencesTime) {
        var instructionTimeConverted = moment(this.instructionTime, 'DD/MM/YYYY HH:mm').toDate();
        var ocurrenceTimeConverted =  moment(this.ocurrenceTime, 'DD/MM/YYYY HH:mm').toDate();    
        if (newValueComponent >= ocurrenceTimeConverted) {
          this.showAlert2 = false;
        } else {
          this.showAlert3 = true;
        }
        this.showAlert = ocurrenceTimeConverted < instructionTimeConverted;
      }
      this.disableButtonSave = !this.showAlert && !this.showAlert1 && !this.showAlert2 && !this.showAlert3;
    } else if (this.action.statusTypeId != environment.type_values.statusValidatedAction) {
      this.clearTimeConfirmation();
    } else {
      this.restartOnInitDateTimeComponents();
    }

    this.disableButtonSave = this.disableButtonSave && !this.errorTime(newValueComponent, 'confirmación');
  }

  saveTimeAction() {
    if (!this.errorTime(this.instructionTime, 'instrucción') && !this.errorTime(this.ocurrenceTime, 'ocurrencia') && !this.errorTime(this.confirmationTime, 'confirmación')) {
      this.action.instructionTime = this.instructionTime;
      this.action.instructionTimeChecked = !this.utilities.isNullOrUndefined(this.action.instructionTime);
      this.action.occurrenceTime = this.ocurrenceTime;
      this.action.occurrenceTimeChecked = !this.utilities.isNullOrUndefined(this.action.occurrenceTime);
      this.action.confirmationTime = this.confirmationTime;
      this.action.confirmationTimeChecked = !this.utilities.isNullOrUndefined(this.action.confirmationTime);
      
        if (this.compareActionTimeChanges(this.clonedAction)) {
        this.loadingScreenService.startLoading();
        this.selectedActions.push(JSON.parse(JSON.stringify(this.action)));
        this.selectedActions.forEach((actionSave, i) => {
          actionSave.instructionTime = !this.utilities.isNullOrUndefined(this.action.instructionTime) ? moment(this.action.instructionTime, 'DD/MM/YYYY HH:mm').format('MM/DD/YYYY HH:mm') : null;
          actionSave.instructionTimeChecked = this.action.instructionTimeChecked;
          actionSave.occurrenceTime = !this.utilities.isNullOrUndefined(this.action.occurrenceTime) ? moment(this.action.occurrenceTime, 'DD/MM/YYYY HH:mm').format('MM/DD/YYYY HH:mm') : null;
          actionSave.occurrenceTimeChecked = this.action.occurrenceTimeChecked;
          actionSave.confirmationTime = !this.utilities.isNullOrUndefined(this.action.confirmationTime) ? moment(this.action.confirmationTime, 'DD/MM/YYYY HH:mm').format('MM/DD/YYYY HH:mm') : null;
          actionSave.confirmationTimeChecked = this.action.confirmationTimeChecked;
          actionSave.statusTypeId = this.action.statusTypeId;
          this.actionService.updateFields(actionSave, actionSave.id, this.validated.USUARIO_CND)
            .then((resp) => {
              if (i == this.selectedActions.length - 1) {
                this.loadingScreenService.stopLoading();
                this.hideModal();
              }
              if(resp['messageActionInMasterEvent'] != null && resp['messageActionInMasterEvent'] != ""){
                this.showActionInMasterEvent.emit(resp['messageActionInMasterEvent']);
              }
            })
            .catch((error) => {
              let showMessage = true;
              try {
                const response = error.json();
                if (response?.message) {

                  this.errorAlert(response?.message);
                  showMessage = false;
                }
              } catch (e) {

              }

              if (showMessage)
                this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));

              this.loadingScreenService.stopLoading();
            });
        });
      }
    }
  }

  compareActionTimeChanges(originalAction: any) {
    const instructionTimehasChanged = (this.utils.convertDate(originalAction.instructionTime) !== this.utils.convertDate(this.action.instructionTime))
    const ocurrenceTimehasChanged = (this.utils.convertDate(originalAction.occurrenceTime) !== this.utils.convertDate(this.action.occurrenceTime))
    const confirmationTimehasChanged = (this.utils.convertDate(originalAction.confirmationTime) !== this.utils.convertDate(this.action.confirmationTime));

    return (instructionTimehasChanged || ocurrenceTimehasChanged || confirmationTimehasChanged);
  }

  restartOnInitDateTimeComponents() {
    if (!this.instructionTimeIsDisable()) { this.instructionTimeDateTime.ngOnInit(); }
    this.ocurrenceTimeDateTime.ngOnInit();
    if (!this.confirmationTimeIsDisable()) { this.confirmationTimeDateTime.ngOnInit(); }
  }

  clearForm() {
    this.restartOnInitDateTimeComponents();

    this.showAlert
      = this.showAlert1
      = this.showAlert2
      = this.showAlert3
      = this.disableButtonSave
      = false;

    this.instructionTime
      = this.ocurrenceTime
      = this.confirmationTime
      = undefined;
  }

  setDisabledTimeValues() {
    if (this.instructionTimeIsDisable()) {
      this.instructionTime = this.ocurrenceTime;
    } else {
      this.instructionTime = this.utilities.isNullOrUndefined(this.instructionTime) ? this.ocurrenceTime : this.instructionTime;
    }

    if (this.confirmationTimeIsDisable()) {
      this.confirmationTime = this.ocurrenceTime;
    }
  }

  instructionTimeIsDisable() {
    return this.action.disabledInstructionTime || this.action.withPriorAuthorization
      || ((this.action.actionType.typeId == this.ce) || (this.action.actionType.typeId == this.c)
        || (this.action.actionType.typeId == this.ms && this.action.actionTypeId == this.verificationAction))
  }

  confirmationTimeIsDisable() {
    return ((this.action.actionType.typeId == this.ce) || (this.action.actionType.typeId == this.c)
      || (this.action.actionType.typeId == this.ms && this.action.actionTypeId == this.verificationAction)) && !(this.causeEventIsSelected && !this.selectedElementIsGenerator && (this.action.actionTypeId == this.indisponible || this.action.actionTypeId == this.disponible))
  }

  clearTimeInstruction() {
    this.showAlert = false;
    this.showAlert1 = false;
    this.showAlert2 = false;
    this.showAlert3 = false;
    this.disableButtonSave = true;
    this.instructionTime = null;
    this.ocurrenceTime = null;
    this.confirmationTime = null;
    this.restartOnInitDateTimeComponents();
  }

  clearTimeOccurrence() {
    this.showAlert = false;
    this.showAlert1 = false;
    this.showAlert2 = false;
    this.showAlert3 = false;
    this.disableButtonSave = true;
    this.ocurrenceTime = null;
    this.confirmationTime = null;
    if (this.instructionTimeIsDisable()) {
      this.instructionTime = null;
    }
    this.restartOnInitDateTimeComponents();
  }

  clearTimeConfirmation() {
    this.showAlert2 = false;
    this.showAlert3 = false;
    this.disableButtonSave = true;
    this.confirmationTime = null;
    this.restartOnInitDateTimeComponents();
  }

  errorAlert(message: string) {
    const alertModel = new SioAlertModel(
      {
        type: "error",
        title: "",
        text: message
      }
    );
    this.sioAlertService.alert(alertModel);
  }

  errorTime(date, tiempo) {
    let error = false;
    let error2 = false;

    if (date != null && !this.validated.USUARIO_CND) {
      error = new Date(date) > new Date();

      const start = new Date(this.startDateToValidate);
      const dateStart = new Date(start.getFullYear(), start.getMonth(), start.getDate());
      error2 = new Date(date) < new Date(dateStart);

      switch (tiempo) {
        case 'confirmación':
          this.messageErrorSystemDateConfirmacion = '';

          if (date) {
            if (error)
              this.messageErrorSystemDateConfirmacion = `La hora de ${tiempo} debe ser menor o igual a la hora del sistema.`

            if (error2)
              this.messageErrorSystemDateConfirmacion = `Se debe mantener el día del registro original (${start.toLocaleDateString()}).`;
          }
          break;
        case 'instrucción':
          this.messageErrorSystemDateInstruccion = '';

          if (date) {
            if (error)
              this.messageErrorSystemDateInstruccion = `La hora de ${tiempo} debe ser menor o igual a la hora del sistema.`

            if (error2)
              this.messageErrorSystemDateInstruccion = `Se debe mantener el día del registro original (${start.toLocaleDateString()}).`;
          }
          break;
        case 'ocurrencia':
          this.messageErrorSystemDateOccurrencia = '';

          if (date) {
            if (error)
              this.messageErrorSystemDateOccurrencia = `La hora de ${tiempo} debe ser menor o igual a la hora del sistema.`

            if (error2)
              this.messageErrorSystemDateOccurrencia = `Se debe mantener el día del registro original (${start.toLocaleDateString()}).`;
          }
          break;
      }
    }
    return error || error2;
  }

  public showModal(action: any, selectedActions: Array<any>) {
    this.titleModalCopyConsigment = '';
    this.startDateToValidate = action.scheduledStartDate;
    this.clonedAction = Object.assign({}, action);
    this.formatOptions = { type: 'date', format: 'HH:mm' };
    this.action = {...action};
    this.selectedActions = selectedActions;
    this.selectedElementIsGenerator = this.utilities.getIsGeneretorElement(this.action.elementType);
    this.causeEventIsSelected = this.action.causeOperationalId == environment.eventCause;
    this.restartOnInitDateTimeComponents(); 
    
    setTimeout(() => {
      this.instructionTime = !this.utilities.isNullOrUndefined(this.action.instructionTime) ? moment(this.action.instructionTime).format('DD/MM/YYYY HH:mm') : null;
      this.ocurrenceTime = !this.utilities.isNullOrUndefined(this.action.occurrenceTime) ?  moment(this.action.occurrenceTime).format('DD/MM/YYYY HH:mm') : null;
      this.confirmationTime = !this.utilities.isNullOrUndefined(this.action.confirmationTime) ?  moment(this.action.confirmationTime).format('DD/MM/YYYY HH:mm') : null;
      this.whithConfirmationTime = this.action.whithConfirmationTime;
      this.withInstructionTime = this.action.withInstructionTime;
      this.withOccurrencesTime = this.action.withOccurrencesTime;
      if(this.instructionTimeDateTime != undefined) this.instructionTimeDateTime.setValue(moment(this.instructionTime).toDate());
      if(this.ocurrenceTimeDateTime != undefined) this.ocurrenceTimeDateTime.setValue(moment(this.ocurrenceTime).toDate());
      if(this.confirmationTimeDateTime != undefined) this.confirmationTimeDateTime.setValue(moment(this.confirmationTime).toDate());

    }, 200);
    this.modalOptions.show();
  }

  public hideModal() {
    this.modalOptions.hide();
  }

  /**
   * Evento que se lanza al cerrar modal de la x o al ejecutar el metodo hide del modal
   */
  public closeModal(){
    this.clearForm();
  }
}

