import { Component, OnInit, Output, ViewChild, EventEmitter } from '@angular/core';
import { ActionsModel } from 'src/app/model/Actions.model';
import Utils from 'src/app/utils/utils';
import { environment } from 'src/environments/environment';
import { DatetimeComponent } from '../../datetime/datetime.component';
declare var require: any;
const $ = require('jquery');

@Component({
  selector: 'modal-edit-times',
  templateUrl: './modal-edit-times.component.html',
  styleUrls: ['./modal-edit-times.component.scss']
})
export class ModalEditTimesComponent implements OnInit {

  @Output() changeTimeAction = new EventEmitter();
  @ViewChild('instructionTimeDateTime', {static: false}) public instructionTimeDateTime: DatetimeComponent;
  @ViewChild('ocurrenceTimeDateTime', {static: false}) public ocurrenceTimeDateTime: DatetimeComponent;
  @ViewChild('confirmationTimeDateTime', {static: false}) public confirmationTimeDateTime: DatetimeComponent;

  public utils: any;
  public action: ActionsModel = new ActionsModel();
  public clonedAction: ActionsModel;

  type: string;
  circleColor: string;
  showAlert = false;
  showAlert1 = false;
  showAlert2 = false;
  showAlert3 = false;
  formatOptions: any;
  disableButtonSave = false;

  // Bandera de cambio
  instructionTflag = false;
  ocurrenceTflag = false;
  confirmationTflag = false;

  // Cuando la fecha cambia y se pasa a epochTime
  instructionTchange = null;
  ocurrenceTchange = null;
  confirmationTchange = null;

  // valor original de la fecha
  instructionT = null;
  ocurrenceT = null;
  confirmationT = null;

  // Valor cuando fecha cambia
  instructionTime = null;
  ocurrenceTime = null;
  confirmationTime = null;

  //Tipos de acciones 
  ce = environment.ce;
  c = environment.c;
  ms = environment.ms;
  verificationAction = environment.verification_action;

  constructor() {
    this.utils = new Utils();
  }

  ngOnInit() {
    this.type = 'alert';
    this.circleColor = 'alert-color-circle';
  }

  ngAfterViewInit() {}

  showModal(action: any) {   
    this.clonedAction =  Object.assign({}, action);
    this.formatOptions = {type: 'date', format: 'HH:mm'};
    this.action = action;
    $('#timeActionModal').modal('show');
  }

  valueChangeInstructionTime(event: any) {
    this.disableButtonSave = true;
    this.instructionTflag = true;
    this.showAlert = false;
    this.instructionTime = this.utils.convertDate(event);
    this.instructionTchange = this.utils.convertStringDateToEpochTime(this.instructionTime);
    this.ocurrenceT = this.action.occurrenceTime === undefined || this.action.occurrenceTime === null ?
      null : this.utils.convertStringDateToEpochTime(this.action.occurrenceTime);

    if (this.ocurrenceTflag === true && this.ocurrenceTchange !== null) {
      // Si entra a ocurrence y modifica la hora entonces compara con la hora modificada
      if (this.instructionTchange <= this.ocurrenceTchange) {
        this.showAlert = false;
        this.showAlert1 = false;
      } else {
        this.showAlert = true;
      }
    } else {
        if(this.ocurrenceT === null || this.ocurrenceT === undefined) {
          this.showAlert = false;
        } else {
          if (this.instructionTchange <= this.ocurrenceT) {
            this.showAlert = false;
            this.showAlert1 = false;
          } else {
            this.showAlert = true;
          }
        }
    }
  }

  valueChangeOcurrenceTime(event: any) {

    this.disableButtonSave = true;
    this.ocurrenceTflag = true;
    this.showAlert1 = false;
    this.showAlert2 = false;
    this.ocurrenceTime = this.utils.convertDate(event);
    this.setDisabledTimeValues();
    this.ocurrenceTchange = this.utils.convertStringDateToEpochTime(this.ocurrenceTime);
    this.instructionT = this.action.instructionTime === undefined || this.action.instructionTime === null ?
      null : this.utils.convertStringDateToEpochTime(this.action.instructionTime);
    this.confirmationT = this.action.confirmationTime === undefined || this.action.confirmationTime === null ?
      null : this.utils.convertStringDateToEpochTime(this.action.confirmationTime);   

    if (this.instructionTflag === true) {
      if (this.instructionTchange === null || this.instructionTchange === undefined) {
        this.showAlert1 = false;
        this.showAlert = false;
      } else {
        if (this.ocurrenceTchange >= this.instructionTchange) {
          this.showAlert1 = false;
          this.showAlert = false;
        } else {
          this.showAlert1 = true;
        }
      }
    } else {
      if (this.instructionT === null || this.instructionT === undefined) {
        this.showAlert1 = false;
        this.showAlert = false;
      } else {
        if (this.ocurrenceTchange >= this.instructionT) {
          this.showAlert1 = false;
          this.showAlert = false;
        } else {
            this.showAlert1 = true;
        }
      }
    }
    if (this.confirmationTflag === true) {
      if (this.confirmationTchange === null || this.confirmationTchange === undefined) {
        this.showAlert2 = false;
        this.showAlert3 = false;
      } else {
          if (this.ocurrenceTchange <= this.confirmationTchange) {
            this.showAlert2 = false;
            this.showAlert3 = false;
          } else {
            this.showAlert2 = true;
          }
      }
    } else {
      if (this.confirmationT === null || this.confirmationT === undefined) {
        this.showAlert2 = false;
        this.showAlert3 = false;
      } else {
          if (this.ocurrenceTchange <= this.confirmationT) {
            this.showAlert2 = false;
            this.showAlert3 = false;
          } else {
            this.showAlert2 = true;
          }
      }
    }
  }

  valueChangeConfirmationTime(event: any) {
    this.disableButtonSave = true;
    this.confirmationTflag = true;
    this.confirmationTime = this.utils.convertDate(event);
    this.confirmationTchange = this.utils.convertStringDateToEpochTime(this.confirmationTime);
    this.ocurrenceT = this.action.occurrenceTime === undefined || this.action.occurrenceTime === null ?
      null : this.utils.convertStringDateToEpochTime(this.action.occurrenceTime);
    if (this.ocurrenceTflag === true && this.ocurrenceTchange !== null) {
      if (this.confirmationTchange >= this.ocurrenceTchange) {
        this.showAlert3 = false;
        this.showAlert2 = false;
      } else {
        this.showAlert3 = true;
      }
    } else {
        if (this.ocurrenceT === null || this.ocurrenceT === undefined) {
          this.showAlert3 = false;
        } else {
          if (this.confirmationTchange >= this.ocurrenceT) {
            this.showAlert3 = false;
            this.showAlert2 = false;
          } else {
            this.showAlert3 = true;
          }
        }
    }
  }

  saveTimeAction() {
    if (this.showAlert === false && this.showAlert1 === false && this.showAlert2 === false && this.showAlert3 === false) {
      this.action.instructionTime = this.instructionTflag === true ? this.instructionTime : this.action.instructionTime;
      this.action.occurrenceTime = this.ocurrenceTflag === true ? this.ocurrenceTime : this.action.occurrenceTime;
      this.action.confirmationTime = this.confirmationTflag === true ? this.confirmationTime : this.action.confirmationTime;

      if (this.compareActionTimeChanges(this.clonedAction)) {
        this.changeTimeAction.emit(this.action);
        $('#timeActionModal').modal('hide');
        this.clearForm();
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
    this.instructionTimeDateTime.ngOnInit();
    this.ocurrenceTimeDateTime.ngOnInit();
    this.confirmationTimeDateTime.ngOnInit();
  }

  clearForm() {
    this.restartOnInitDateTimeComponents();

    this.showAlert
    = this.showAlert1
    = this.showAlert2
    = this.showAlert3
    = this.instructionTflag
    = this.ocurrenceTflag
    = this.confirmationTflag
    = this.disableButtonSave
    = false;

    this.instructionTime
    = this.ocurrenceTime
    = this.confirmationTime
    = this.instructionTchange
    = this.ocurrenceTchange
    = this.confirmationTchange
    = this.instructionT
    = this.ocurrenceT
    = this.confirmationT
    = undefined;

  }

  setDisabledTimeValues(){
    if (this.instructionTimeIsDisable()){
      this.instructionTflag = true;
      this.action.instructionTime = this.ocurrenceTime;
      this.instructionTime = this.ocurrenceTime;
    }

    if(this.confimationTimeIsDisable()){
      this.confirmationTflag = true;
      this.action.confirmationTime = this.ocurrenceTime;
      this.confirmationTime = this.ocurrenceTime;
    }
  }

  instructionTimeIsDisable(){
    return this.action.disabledInstructionTime || this.action.withPriorAuthorization 
        || ((this.action.actionType.typeId == this.ce) || (this.action.actionType.typeId == this.c) 
        || (this.action.actionType.typeId == this.ms && this.action.actionTypeId == this.verificationAction))}

  confimationTimeIsDisable(){
    return ((this.action.actionType.typeId == this.ce) || (this.action.actionType.typeId == this.c) 
    || (this.action.actionType.typeId == this.ms && this.action.actionTypeId == this.verificationAction))
  }

  clearTimeInstruction() {
    this.action.instructionTime = null;
    this.action.instructionTimeChecked = false;
    this.action.occurrenceTime = null;
    this.action.occurrenceTimeChecked = false;
    this.action.confirmationTime = null;
    this.action.confirmationTimeChecked = false;
    this.action.statusTypeId = environment.type_values.statusApprovedAction;
  }

  clearTimeOccurrence() {
    this.action.occurrenceTime = null;
    this.action.occurrenceTimeChecked = false;
    this.action.confirmationTime = null;
    this.action.confirmationTimeChecked = false;
    this.action.statusTypeId = environment.type_values.statusEnEjecucionAction;
    if(this.action.disabledInstructionTime || this.action.withPriorAuthorization || this.action.actionType.typeId == this.ce ||
      this.action.actionType.typeId == this.c || this.action.actionTypeId == this.verificationAction) {
        this.action.instructionTime = null;
        this.action.instructionTimeChecked = false;
        this.action.statusTypeId = environment.type_values.statusApprovedAction;
    }
  }

  clearTimeConfirmation() {
    this.action.confirmationTime = null;
    this.action.confirmationTimeChecked = false;
    this.action.statusTypeId = environment.type_values.statusEnEjecucionAction;
  }
}

