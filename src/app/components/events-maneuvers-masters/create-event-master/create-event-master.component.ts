import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';
import { environment } from 'src/environments/environment';
import * as moment from 'moment';
import { GridComponent, PageSettingsModel, ToolbarItems } from '@syncfusion/ej2-angular-grids';
import { ItemModel } from '@syncfusion/ej2-angular-navigations';
import { isNullOrUndefined } from 'util';
import { DatetimeComponent } from '../../datetime/datetime.component';

@Component({
  selector: 'create-event-master',
  templateUrl: './create-event-master.component.html',
  styleUrls: ['./create-event-master.component.scss']
})
export class CreateEventMasterComponent implements OnInit {
  @Input() agentList;
  @Input() classifications;
  @Input() statusEvent;
  @Input() causeList;
  @Input() validated;
  @Input() loginAgent;
  
  /**Define propiedades en modal */
  @ViewChild('modalEventsMaster', { static: false }) public modalEventsMaster: DialogComponent;
  public widthModalEventsMaster = '50%';
  public animationSettingsEventsMaster = { effect: 'None' };
  public showCloseIconEventsMaster = true;
  public position: object = { X: 'center', Y: 'top' };
  public isModalEventsMaster: boolean = true;
  public titleModal = 'Evento Maestro';

  /**viewChilds y Configuración grid de elementos */
  @ViewChild('endDateCreateZone', { static: false }) public endDateCreateZone: DatetimeComponent;
  @ViewChild('grid', { static: false }) public grid: GridComponent;
  pageSettings: PageSettingsModel;
  public toolbar: (ToolbarItems | ItemModel)[];

  /**variables globales */
  startDateEvent: string;
  endDateEvent: string ;
  defaultAgent: string = '';
  defaultStatus: string = '';
  valueDescription: string = '';
  defaultCause: string = '';
  classificationList: { id:string; value: string; }[];
  defaultClassification: string = '';
  checkDNA:boolean = false;
  checkENS:boolean = true;
  checkCNO:boolean = false;
  actionsEvent: Array<any> = [];
  startDateMessage: string = '';
  endDateMessage: string = '';
  agentMessage: string = '';
  descriptionMessage: string = '';
  causeMessage: string = '';
  classificationMessage: string = '';
  checksMessage: string = '';
  
  constructor() { }

  ngOnInit() {
    this.pageSettings = { pageSizes: false, pageSize: 5 }
    this.toolbar = [{ text: '', tooltipText: 'Añadir acciones', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewActions' }];
  }

  showModal() {
    this.clearForm();
    this.modalEventsMaster.width = '800px';
    this.modalEventsMaster.show();
  }

  dataBound() {
    if (!this.validated.EVM_CREAR_EVENTO_MAESTRO) { 
      this.grid.toolbarModule.enableItems(['btnNewActions'], false); 
    }else {
      this.grid.toolbarModule.enableItems(['btnNewActions'], true);
    }
  }

  onChangeStartDate(event) {
    if(!isNullOrUndefined(event)) {
      this.startDateEvent = moment(event).format('MM/DD/YYYY HH:mm');
      this.endDateEvent = this.startDateEvent > this.endDateEvent ? this.startDateEvent : this.endDateEvent;
      this.startDateMessage = '';
    }else {
      this.startDateEvent = undefined;
    }
  }

  onChangeEndDate(event) {
    if(!isNullOrUndefined(event)) {
      let endDate = moment(event).format('MM/DD/YYYY HH:mm');
      this.endDateMessage = '';
      if(this.startDateEvent > endDate) {
        this.endDateCreateZone.dateValue = new Date(this.startDateEvent);
        this.endDateEvent = this.startDateEvent
      }else {
        this.endDateEvent =  endDate;
      }
    }else {
      this.endDateEvent = undefined;
    }
  }

  onChangeAgent(event) {
    if(!isNullOrUndefined(event.itemData)) {
      this.defaultAgent = event.itemData.id;
    }
  }

  onChangeStatus(event) {
    this.defaultStatus = event.itemData.id;
  }

  onChangeDescription(event) {
    this.valueDescription = event.target.value;
    this.descriptionMessage = '';
  }

  onChangeCause(event) {
    if(!isNullOrUndefined(event.itemData)) {
      this.defaultCause = event.itemData.id;
      switch (event.itemData.id) {
        case environment.causeTypeElementMaster.eventInStn:
          this.setClassificationList(environment.classificationsForSTNEvent);
          break;
        case environment.causeTypeElementMaster.eventInStr:
          this.setClassificationList(environment.classificationsForSTREvent);
          break;
        default:
          if(event.itemData.id == environment.causeTypeElementMaster.eventInSdl || event.itemData.id == environment.causeTypeElementMaster.others) {
            this.setClassificationList(environment.classificationsForSDLAndOthers);
          }
          break;
      }
    }
  }

  setClassificationList(classificationsIds:Array<any>) {
    this.classificationList = classificationsIds.map(classificationItem => {
      let classificationFind = this.classifications.find(itemClassification => itemClassification.id == classificationItem);
      let classification = {id: classificationFind.id, value: classificationFind.value};
      return classification;
    });
  }

  onChangeClassification(event) {
    if(!isNullOrUndefined(event.itemData)) {
      this.defaultClassification = event.itemData.id;
      this.checkCNO = !isNullOrUndefined(environment.classificationsForActiveCheckCNO.find(itemClassification => itemClassification == event.itemData.id));
      this.checkENS = !this.checkCNO;
    }
  }

  onChangeDNA(event) {
    this.checkDNA = event.checked;
  }

  onChangeENS(event) {
    this.checkENS = event.checked;
    this.checkCNO = this.checkENS ? !this.checkENS : this.checkCNO;
  }

  onChangeCNO(event) {
    this.checkCNO = event.checked;
    this.checkENS = !this.checkCNO;
  }

  clickHandler(args: any): void {
    if(args.item.id == 'btnNewActions') {
      //mostrar modal para agregar acciones
      // this.showModalElements.emit({callModal: 'temporary', elementsSelected: this.elementsSelected});
    }
  }

  validateForm() {
    this.startDateMessage = (isNullOrUndefined(this.startDateEvent)) ? 'La Fecha/Hora inicio es obligatoria.' : '';
    this.endDateMessage = (isNullOrUndefined(this.endDateEvent)) ? 'La Fecha/Hora fin es obligatoria.' : this.endDateMessage != '' ? this.endDateMessage : '';
    this.agentMessage = (isNullOrUndefined(this.defaultAgent) || this.defaultAgent == '') ? 'El campo Agente es obligatorio.' : '';
    this.descriptionMessage = (isNullOrUndefined(this.valueDescription) || this.valueDescription == '') ? 'El campo Descripción es obligatorio.' : '';
    this.causeMessage = (isNullOrUndefined(this.defaultCause) || this.defaultCause == '') ? 'El campo Causa es obligatorio.' : '';
    this.classificationMessage = (isNullOrUndefined(this.defaultClassification) || this.defaultClassification == '') ? 'El campo Clasificación es obligatorio.' : '';
    this.checksMessage = !this.checkDNA && !this.checkENS && !this.checkCNO ? 'Debe seleccionar alguna de las opciones anteriores.' : '';
    
    if (this.startDateMessage != '' || this.endDateMessage != '' || this.agentMessage != '' || this.descriptionMessage != '' ||
        this.causeMessage != '' || this.classificationMessage != '' || this.checksMessage != '') {
      return false;
    } else {
      return true;
    }
  }

  createOrEditEventMaster() {
    if(this.validateForm()) {
      console.log("implementar metodo para mapear data y consumir servicio de guardado");
    }
  }

  clearForm() {
    this.startDateEvent = moment(moment(new Date()).subtract(3, 'day')).format('MM/DD/YYYY HH:mm');
    this.endDateEvent = moment(moment(new Date()).subtract(3, 'day')).format('MM/DD/YYYY HH:mm');
    this.defaultAgent = this.loginAgent;
    this.defaultStatus = environment.statusForEventMaster.created;
    this.valueDescription = '';
    this.defaultCause = '';
    this.classificationList = [];
    this.defaultClassification = '';
    this.checkDNA = false;
    this.checkENS = true;
    this.checkCNO = false;
    this.startDateMessage = '';
    this.endDateMessage = '';
    this.agentMessage = '';
    this.descriptionMessage = '';
    this.causeMessage = '';
    this.classificationMessage = '';
    this.checksMessage = '';
  }

  closeModal() {
    this.modalEventsMaster.hide();
  }

}
