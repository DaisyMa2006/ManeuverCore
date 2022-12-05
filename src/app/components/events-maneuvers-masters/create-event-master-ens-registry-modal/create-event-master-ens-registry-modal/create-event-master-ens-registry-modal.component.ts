import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { MasterEventsEnergyNotSupplied } from '@models/event-master-EnergyNotSupplied.model';
import { MarketModel } from '@models/market.model';
import { TypeValuesModel } from '@models/type-values.model';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';
import { Guid } from 'guid-typescript';
import * as moment from 'moment';
import Utilities from 'src/app/utils/utilities';

@Component({
  selector: 'create-event-master-ens-registry-modal',
  templateUrl: './create-event-master-ens-registry-modal.component.html',
  styleUrls: ['./create-event-master-ens-registry-modal.component.scss']
})
export class CreateEventMasterEnsRegistryModalComponent implements OnInit {

  /**Define propiedades en modal */
  @ViewChild('modalENSEventsMaster', { static: false }) public modalENSEventsMaster: DialogComponent;
  public widthModalENSEventsMaster = '50%';
  public animationSettingsENSEventsMaster = { effect: 'None' };
  public showCloseIconENSEventsMaster = true;
  public position: object = { X: 'center', Y: 'center' }; 
  public titleModal = 'Energía No Suministrada';

  flagIsCreatingENS : boolean = true;
  marketList: Array<MarketModel> = [];
  typeList: Array<any> = [];
  periodList: Array<any> = [];

  /** Form Values */
  masterEnsToEditing: MasterEventsEnergyNotSupplied = new MasterEventsEnergyNotSupplied();  
  marketSelectedId: string = '';
  marketSelectedCompania: string = '';
  marketSelectedSigla: string = '';
  typeSelectedId: string = '';
  typeSelectedValue: TypeValuesModel;
  periodSelectedId: string = '';
  ensValue: number;
  pensValue: number;
  marketMessage = '';
  typeMessage = '';
  ensMessage = '';
  pensMessage = '';
  periodMessage = '';
  utilities = new Utilities();

  @Output() addOrEditENSRegistry = new EventEmitter();
  publicationDate: string;


  constructor() { 
    // This is intentional
  }

  ngOnInit(): void {
    // This is intentional
  }

  showModal(marketList, typeList, periodList ) {
    this.clearForm();  
    this.marketList = marketList;
    this.typeList = typeList;
    this.periodList = periodList;

    if(!this.flagIsCreatingENS) {
      this.loadEnsRegistryToEdit();
    }        
    this.modalENSEventsMaster.show();
  }

  closeModal() {
    this.clearForm();
    this.modalENSEventsMaster.hide();
  }

  changeMarket(event) {    
    if(event.isInteracted){ 
      this.marketSelectedId = event.itemData.objID1;
      this.marketSelectedCompania = event.itemData.compania;
      this.marketSelectedSigla = event.itemData.sigla;
      this.marketMessage = '';
    }
  }

  changeType(event) {    
    if(event.isInteracted){ 
      this.typeSelectedId = event.itemData.id;
      this.typeMessage = '';
      let type = new TypeValuesModel();
      type.id = event.itemData.id;
      type.value = event.itemData.value;
      type.description = event.itemData.description;
      this.typeSelectedValue = type;
    }
  }

  changePeriod(event) {    
    if(event.isInteracted){ 
      this.periodSelectedId = event.itemData.value;
      this.periodMessage = '';
    }
  }

  changeENSnValue(event){
    if(event.isInteracted){ 
      this.ensValue = event.value;
      this.ensMessage = '';
    }
  }

  changePENSValue(event){
    if(event.isInteracted){ 
      this.pensValue = event.value;
      this.pensMessage = '';
    }
  }

  createOrEditENSRegistry(){
    if(this.validateForm()) {     
      let dataToSend = this.createEnsObject();
      this.addOrEditENSRegistry.emit(dataToSend);
      this.closeModal();      
    }
  }

  validateForm() {
    this.marketMessage = (this.utilities.isNullOrUndefined(this.marketSelectedId) || this.marketSelectedId == '') ? 'El campo Mercado es obligatorio.' : '';
    this.typeMessage = (this.utilities.isNullOrUndefined(this.typeSelectedId) || this.typeSelectedId == '') ? 'El campo Tipo es obligatorio.': '';
    this.ensMessage = (this.utilities.isNullOrUndefined(this.ensValue)) ? 'El campo ENS es obligatorio.' : '';
    this.pensMessage = (this.utilities.isNullOrUndefined(this.pensValue)) ? 'El campo PENS es obligatorio.' : '';
    this.periodMessage = (this.utilities.isNullOrUndefined(this.periodSelectedId)|| this.periodSelectedId == '') ? 'El campo Periodo es obligatorio.' : '';
    
    if (this.marketMessage != '' || this.typeMessage != '' || this.ensMessage != '' || this.pensMessage != '' || this.periodMessage != '') {
      return false;
    } else {
      return true;
    }
  }

  clearForm(){
    this.marketList = [];
    this.typeList = [];
    this.periodList = [];
    this.marketSelectedId = '';
    this.typeSelectedId = '';
    this.periodSelectedId = '';
    this.ensValue= undefined;
    this.pensValue= undefined;
    this.marketMessage = '';
    this.typeMessage = '';
    this.ensMessage = '';
    this.pensMessage = '';
    this.periodMessage = '';
  }

  createEnsObject(){
    let masterEventsEnergyNotSupplied: MasterEventsEnergyNotSupplied = new MasterEventsEnergyNotSupplied();
    masterEventsEnergyNotSupplied.id = this.flagIsCreatingENS ? Guid.create().toString() : this.masterEnsToEditing.id;
    masterEventsEnergyNotSupplied.marketId = this.marketSelectedId;
    masterEventsEnergyNotSupplied.marketInitials = this.marketSelectedSigla;
    masterEventsEnergyNotSupplied.marketName = this.marketSelectedCompania;
    masterEventsEnergyNotSupplied.ensTypeId = this.typeSelectedId;
    masterEventsEnergyNotSupplied.ensType = this.typeSelectedValue;
    masterEventsEnergyNotSupplied.ensValue = this.ensValue;
    masterEventsEnergyNotSupplied.pensValue = this.pensValue;
    masterEventsEnergyNotSupplied.period = this.periodSelectedId; 
    masterEventsEnergyNotSupplied.publicationDate = this.utilities.isNullOrUndefined(this.publicationDate) ? moment().format("MM/DD/YYYY HH:mm") : this.publicationDate; 
    return masterEventsEnergyNotSupplied;
  }

  loadEnsRegistryToEdit(){
    this.marketSelectedId = this.masterEnsToEditing.marketId;
    this.marketSelectedSigla = this.masterEnsToEditing.marketInitials;
    this.marketSelectedCompania = this.masterEnsToEditing.marketName;
    this.typeSelectedId = this.masterEnsToEditing.ensTypeId;
    this.typeSelectedValue = this.masterEnsToEditing.ensType;
    this.ensValue = this.masterEnsToEditing.ensValue;
    this.pensValue = this.masterEnsToEditing.pensValue;
    this.periodSelectedId = this.masterEnsToEditing.period;
    this.publicationDate = this.masterEnsToEditing.publicationDate;
  }
}
