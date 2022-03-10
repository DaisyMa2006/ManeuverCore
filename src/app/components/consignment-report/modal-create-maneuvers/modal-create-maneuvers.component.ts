import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';
import * as moment from 'moment';
import { FlowService } from 'src/app/api/services/sio/flow.service';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { FlowModel } from 'src/app/model/Flow.model';
import utils from 'src/app/utils/utils';
import UtilsSecuences from 'src/app/utils/utilsSecuences';
import { environment } from 'src/environments/environment';
import { isNullOrUndefined } from 'util';
declare var require: any
var $ = require('jquery');
moment.locale('es');

@Component({
  selector: 'modal-create-maneuvers',
  templateUrl: './modal-create-maneuvers.component.html',
  styleUrls: ['./modal-create-maneuvers.component.scss']
})
export class ModalCreateManeuversComponent implements OnInit {
  /**Define propiedades en modal */
  @ViewChild('modalManeuvers') public modalManeuvers: DialogComponent;
  public widthModalCopyConsigment = '35%';
  public animationSettingsCopyConsigments = { effect: 'None' };
  public showCloseIconCopyConsigment = true;
  public position: object = { X: 'center', Y: 'top' };
  public isModalCopyConsigment: boolean = true;
  public titleModal = 'Crear Maniobra';
  /**Global */
  @Input() validated;
  @Input() user;
  @Input() dataGridReport;
  startDateEvent: any;
  valueDescription: any = '';
  descriptionMessageError: string = '';
  dateStartMessageValueError: string = '';
  flow = new FlowModel();
  flowEmit: any;
  dataConsignment: any;
  utils = new utils();
  @Output() newFlowEmit = new EventEmitter();
  utilsSecuences = new UtilsSecuences();
  date: any;

    
    constructor(private loadingScreenService: LoadingScreenService,private flowService: FlowService,private router: Router) { }

  ngOnInit() {
  }

  showModal(dataGrid, dataConsignment, date){
    this.clearForm();
    this.date = date;
    this.dataConsignment = dataConsignment;
    this.startDateEvent = moment(this.utilsSecuences.getLowerDate(this.dataConsignment, this.date, this.dataGridReport), 'MM/DD/YYYY HH:mm').toDate();
    this.valueDescription = dataConsignment.element.name.length > 50 ? dataConsignment.element.name.slice(0,50) :  dataConsignment.element.name;
    this.position = { X: 'center', Y: 'top' };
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
    this.loadingScreenService.startLoading();
    this.flow.consignmentId = this.dataConsignment.id;
    this.flow.startDate = this.utils.convertDate(this.startDateEvent);
    this.flow.description = this.valueDescription;
    this.flow.endDate = moment(this.flow.startDate).add(5, 'm').format('MM/DD/YYYY HH:mm:ss');
    this.flow.flowTypeId = environment.FlowType.operativa;
    this.flow.statusTypeId = this.validated['CREAR_MANIOBRA_APROBADA'] ? environment.requested : environment.created;
    this.flow.userEditing = this.validated['CREAR_MANIOBRA_APROBADA'] ? this.user['name'] : '';
    this.flow.realStartDate = null;
    this.flow.realEndDate = null;
    this.flow.actions = [];
    this.flow.statusAuthorizationId = environment.type_values.statusAuthorizationNeither;

    this.flowService.saveFlow(this.flow, this.validated.USUARIO_CND)
      .then((resp) => {
        this.flowEmit= {
          'consecutive': resp.consecutive,
          'description': resp.flow.description,
          'endDate': resp.flow.endDate,
          'flowId': resp.flow.id,
          'flowStatusId':resp.flow.statusTypeId,
          'flowStatusName': isNullOrUndefined(resp.flow.statusType) ? resp.flow.statusTypeId == environment.approved ? 'Aprobada' : 'Creada' : resp.flow.statusType.description,
          'realEndDate': resp.flow.realEndDate,
          'realStartDate': resp.flow.realStartDate,
          'startDate': resp.flow.startDate,
          'statusType':resp.flow.statusType,
          'consignmentId': resp.flow.consignmentId
        }
        this.newFlowEmit.emit(this.flowEmit);
        this.closeModal();
        const url = '/maniobras/maneuvers/' + this.dataConsignment.id + '/' + resp.id + '/' + this.dataConsignment.flowConsignmentGroup.groupNumber + '/' + this.dataConsignment.actualStatus.id + '/' + this.utils.convertDateMMddAAAATwo(this.date);
        window.open(url); 
        this.loadingScreenService.stopLoading();
      })
      .catch((error) => {
        this.loadingScreenService.stopLoading();
      });
  }

  clearForm(){
    this.startDateEvent = new Date();
    this.descriptionMessageError = '';
    this.dateStartMessageValueError = '';
  }

  closeModal(){
    this.modalManeuvers.hide();
  }

}
