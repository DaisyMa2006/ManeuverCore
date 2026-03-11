import {Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {FilterEventArgs, GridComponent, SelectionSettingsModel} from '@syncfusion/ej2-angular-grids';

import {DialogComponent, TooltipComponent} from '@syncfusion/ej2-angular-popups';
import convertString from '@utils/utilities';
import { FollowUpSdlService } from '../../api/services/sio/follow-up-sdl.service';

@Component({
  selector: 'app-modal-elements-sdl',
  templateUrl: './modal-elements-sdl.component.html',
  styleUrls: ['./modal-elements-sdl.component.scss']
})
export class ModalElementsSdlComponent implements OnInit {

  public widthModalElements = '80%';
  public animationSettingElements = {effect: 'None'};
  public showCloseIconElements = true;
  public position: object = {X: 'center', Y: 'top'};
  public isModalElements = true;
  public titleModal = 'Agregar elementos manualmente';
  utilities = new convertString();

  @Input() callPage;
  @Input() agentList;
  @Output() addingElements = new EventEmitter();


  @ViewChild('tooltip') public tooltip: TooltipComponent;
  @ViewChild('modalElementsSdl', {static: false}) public modalElements: DialogComponent;
  @ViewChild('gridElements') public grid: GridComponent;

  pageSettings;
  filterSettings;
  filterData;
  selectionSettings: SelectionSettingsModel;
  elementAsociated;
  allElementsInDB: Array<any>;
  elementsSelected: Array<any> = [];
  descriptionMessage: string = '';
  valueElementManual: string = '';
  agentMessage: string = '';
  elementMessage: string = '';
  agentId: string = null;
  agentShortName: string  = ''; 
  isInsertDisabled: boolean = true;
  elementSdlId: string = null;
  lastSdlId: string = null


    constructor( private followUpSdlService: FollowUpSdlService){
      
    }
  

  ngOnInit(): void {
    this.filterSettings = {mode: 'Immediate', immediateModeDelay: 500};
    this.selectionSettings = {persistSelection: true, type: 'Multiple', checkboxOnly: true};
    this.agentId = this.agentList;
    this.followUpSdlService.getAllSdl().subscribe(data => {
      this.allElementsInDB = data;
    });

  }
  clearGrid() {
    this.grid.pageSettings.currentPage = 1;
    this.grid.clearSelection();
    this.grid.clearFiltering();
  }
  showModal(elementsSelected, elements) {
    this.allElementsInDB = [...elements];
    this.elementAsociated = elementsSelected;
    this.modalElements.width = '900px';
    this.modalElements.show();
  }

    showModalSdl() {
    //this.allElementsInDB = [...elements];
   // this.elementAsociated = elementsSelected;
    this.modalElements.width = '900px';
    this.modalElements.show();
  }

closeModal() {

  this.clearGrid();

  this.valueElementManual = '';
  this.agentId = '';
  this.agentShortName = '';
  this.elementsSelected = [];

  this.agentMessage = '';
  this.elementMessage = '';

  this.modalElements.hide();
}

  actionComplete(args: FilterEventArgs): void {
    if (args.requestType === 'filtering' || args.requestType === 'paging') {
      this.filterData = this.grid.currentViewData;
    }

  }

  onChangeElementSdl(event) {
    this.valueElementManual = event.target.value;
    this.descriptionMessage = '';
    this.validateData();
  }

onChangeAgent(event) {

  if (!this.utilities.isNullOrUndefined(event.itemData)) {
    this.agentId = event.itemData.id;
    this.agentShortName = event.itemData.value;
    this.agentMessage = '';
  } else {
    this.agentId = '';
  }
  this.validateData();
}


validateData(){

  this.agentMessage = '';
  this.elementMessage = '';

  const hasSelected = this.elementsSelected && this.elementsSelected.length > 0;
  const hasManual = this.valueElementManual && this.valueElementManual.trim() !== '';
const hasAgent = this.agentId !== null && this.agentId !== undefined && this.agentId !== '' && (!Array.isArray(this.agentId) || this.agentId.length > 0);      
  


  // No puede usar lista y manual al mismo tiempo
  if (hasSelected && hasManual) {
    this.elementMessage = 'Debe seleccionar un elemento de la lista o ingresarlo manualmente, pero no ambos.';
    return;
  }

  // Si es manual, debe tener agente
  if (hasManual && !hasAgent) {
    this.agentMessage = 'Debe seleccionar un agente para el elemento ingresado manualmente.';
    return;
  }

  // Si no hay lista ni manual
  if (!hasSelected && !hasManual) {
    this.elementMessage = 'Debe seleccionar un elemento de la lista o ingresarlo manualmente.';
    return;
  }

  // Caso válido
  this.isInsertDisabled = false;


}

async addElement() {
let elementsToInsert: Array<any> = [];

    if (this.elementsSelected && this.elementsSelected.length > 0) {
      this.elementsSelected.forEach(element => {
        const indexElement = this.elementAsociated.findIndex(itemElement => itemElement.elementId === element.id);
        if (indexElement === -1) {
          elementsToInsert.push(element);
        }
      });
    }  

    if (this.valueElementManual != '' && this.agentId != '') {

          const newElement = ({
            id: await this.generateIdSdl(),
            elementName: this.valueElementManual,
            system: 'SDL',
            typeId: 'SDL',
            companyId: this.agentId,
            companyName: this.agentShortName,
            elementCompanyShortName: this.agentShortName
          });

        elementsToInsert.push(newElement);
    } 

    this.closeModal();
    this.addingElements.emit(elementsToInsert);  
}

async generateIdSdl(): Promise<string> {

  const lastBdId = await this.followUpSdlService.getSdlId();

  if (!lastBdId && this.lastSdlId === null) {
    this.lastSdlId = 'Sdl0000';
    return this.lastSdlId;
  }

  const lastappSdl = this.lastSdlId ? parseInt(this.lastSdlId.replace('Sdl',''), 10) : 0;
  const numberPart = lastBdId ? parseInt(lastBdId.replace('Sdl',''), 10) : 0;
  let nextNumber: number;

  if (numberPart > lastappSdl) {
    nextNumber = numberPart + 1;
  } else {
    nextNumber = lastappSdl + 1;
  }

  const newId = `Sdl${nextNumber.toString().padStart(4,'0')}`;
  this.lastSdlId = newId;
  return newId;
}

deleteObject(){

}

updateObject(){
  
}

  begin(args: any): void {
    if (args.requestType === 'filtering' && !this.utilities.isNullOrUndefined(args.currentFilteringColumn)) {
      args.columns.forEach(col => {
        col.operator = col.field !== 'typeId' ? 'contains' : 'startswith';
      });
    }
  }

  headerCellInfoDesact(args: any) {
    if (!this.callPage) {
      // tslint:disable-next-line:no-unused-expression
      args.node.getElementsByClassName('e-checkbox-wrapper')[0] && args.node.getElementsByClassName('e-checkbox-wrapper')[0].remove();
    }


  }

  mouseover(args) {
    if (args.target.classList.contains('icono-in-grid')) {
      let tooltipString = args.target.innerHTML.split('-');
      tooltipString = tooltipString[6].split('"');
      this.tooltip.content = tooltipString[0];
    }
  }

  rowSelectedOrDeselected() {
    this.elementsSelected = this.grid.getSelectedRecords();
    this.validateData();
  }



}
