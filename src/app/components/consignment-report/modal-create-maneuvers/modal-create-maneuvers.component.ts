import { Component, OnInit, ViewChild } from '@angular/core';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';
import { isNullOrUndefined } from 'util';
declare var require: any
var $ = require('jquery');

@Component({
  selector: 'modal-create-maneuvers',
  templateUrl: './modal-create-maneuvers.component.html',
  styleUrls: ['./modal-create-maneuvers.component.scss']
})
export class ModalCreateManeuversComponent implements OnInit {
  /**Define propiedades en modal */
  @ViewChild('modalManeuvers', { static: false }) public modalManeuvers: DialogComponent;
  public widthModalCopyConsigment = '35%';
  public animationSettingsCopyConsigments = { effect: 'None' };
  public showCloseIconCopyConsigment = true;
  public position: object = { X: 'center', Y: 'top' };
  public isModalCopyConsigment: boolean = true;
  public titleModal = 'Crear Maniobra';
  /**Global */
  startDateEvent: Date;
  valueDescription: any = '';
  descriptionMessageError: string = '';
  dateStartMessageValueError: string = '';

  constructor() { }

  ngOnInit() {
  }

  showModal(dataConsignment){
    this.position = { X: 'center', Y: 'top' };
    this.clearForm();
    this.modalManeuvers.show();
  }
  
  changeStartDateEvent(event) {
    this.startDateEvent = event;
  }

  updateDescription(event) {
    this.valueDescription = event.target.value;
    this.descriptionMessageError = (!isNullOrUndefined(this.valueDescription) && this.valueDescription != '') ? '' : 'El campo Descripción es obligatorio.';
  }

  validateForm(){
    this.descriptionMessageError = (!isNullOrUndefined(this.valueDescription) && this.valueDescription != '') ? '' : 'El campo Descripción es obligatorio.';
    this.dateStartMessageValueError = (!isNullOrUndefined(this.startDateEvent)) ? '' : 'El campo Fecha/Hora es obligatorio.';

    if(this.descriptionMessageError == '' && this.dateStartMessageValueError == ''){
      this.createManeuver();
    }
  }

  createManeuver(){

  }

  clearForm(){
    this.startDateEvent = new Date();
    this.valueDescription = '';
    this.descriptionMessageError = '';
    this.dateStartMessageValueError = '';
  }

  closeModal(){
    this.modalManeuvers.hide();
  }

}
