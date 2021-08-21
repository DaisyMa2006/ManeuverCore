import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';
import { environment } from 'src/environments/environment';
import * as moment from 'moment';
import { GridComponent, PageSettingsModel, ToolbarItems } from '@syncfusion/ej2-angular-grids';
import { ItemModel } from '@syncfusion/ej2-angular-navigations';

@Component({
  selector: 'create-event-master',
  templateUrl: './create-event-master.component.html',
  styleUrls: ['./create-event-master.component.scss']
})
export class CreateEventMasterComponent implements OnInit {
  @Input() agentList;
  @Input() classifications;
  @Input() statusEvent;
  
  /**Define propiedades en modal */
  @ViewChild('modalEventsMaster', { static: false }) public modalEventsMaster: DialogComponent;
  public widthModalEventsMaster = '50%';
  public animationSettingsEventsMaster = { effect: 'None' };
  public showCloseIconEventsMaster = true;
  public position: object = { X: 'center', Y: 'top' };
  public isModalEventsMaster: boolean = true;
  public titleModal = 'Evento Maestro';

  /**viewChilds y Configuración grid de elementos */
  @ViewChild('grid', { static: false }) public grid: GridComponent;
  pageSettings: PageSettingsModel;
  public toolbar: (ToolbarItems | ItemModel)[];

  /**variables globales */
  startDateZone: string;
  endDateZone: string ;
  defaultAgent: string = '';
  statusZonesFilter: { id: string; value: string; }[];
  defaultStatus: string = '';
  // defaultStatus: string = environment.excludedAreaStatusApprobed;
  valueDescription: string = '';
  causeList: { id:string; value: string; }[];
  defaultCause: string = '';
  classificationList: { id:string; value: string; }[];
  defaultClassification: string = '';
  actionsEvent: Array<any> = [];
  startDateMessage: string = '';
  endDateMessage: string = '';
  agentMessage: string = '';
  descriptionMessage: string = '';
  causeMessage: string = '';
  classificationMessage: string = '';
  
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

  dataBound(event) {

  }

  onChangeStartDate(event) {
    this.startDateZone = moment(event).format('YYYY/MM/DD HH:mm');
    this.startDateMessage = '';
  }

  onChangeEndDate(event) {
    this.endDateZone = moment(event).format('YYYY/MM/DD HH:mm');
    this.endDateMessage = '';
  }

  onChangeAgent(event) {

  }

  onChangeStatus(event) {

  }

  onChangeDescription(event) {
    this.valueDescription = event.target.value;
    this.descriptionMessage = '';
  }

  onChangeCause(event) {

  }

  onChangeDNA(event) {

  }

  onChangeCNO(event) {

  }

  onChangeENS(event) {

  }

  clickHandler(args: any): void {
    if(args.item.id == 'btnNewActions') {
      //mostrar modal para agregar acciones
      // this.showModalElements.emit({callModal: 'temporary', elementsSelected: this.elementsSelected});
    }
  }

  createOrEditEventMaster() {
    
  }

  clearForm() {
    this.statusZonesFilter = this.statusEvent.map(itemStatus => {let status = {id: itemStatus.id, value: itemStatus.value}; return status});
  }

  closeModal() {
    this.modalEventsMaster.hide();
  }

}
