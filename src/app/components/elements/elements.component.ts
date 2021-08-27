import { Component, OnInit, ViewChild, Input, EventEmitter, Output, ElementRef } from '@angular/core';
import { GridComponent, RowSelectEventArgs, FilterEventArgs, SelectionSettingsModel } from '@syncfusion/ej2-angular-grids';
import Utilities from 'src/app/utils/utilities';
import { SioNotification } from 'src/app/shared/interface/notification.interface';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';

//Models
import { ElementModel } from '../../model/element.model'

//Services
import { ElementControllerService } from '../../db/controller/element.controller.service';
import { DialogComponent, TooltipComponent } from '@syncfusion/ej2-angular-popups';
import { isNullOrUndefined } from 'util';

declare var require: any
var $ = require('jquery');
@Component({
  selector: 'elements',
  templateUrl: './elements.component.html',
  styleUrls: ['./elements.component.css']
})
export class ElementsComponent implements OnInit {
  /**Define propiedades en modal */
  @ViewChild('modalElementos') public modalElementos: DialogComponent;

  public widthModal = '50%';
  public animationSettings = { effect: 'None' };
  public showCloseIcon = true;
  public position: object = { X: 'center', Y: 'top' };
  public isModal: boolean = true;
  public titleModal = 'Elementos';

  utilities = new Utilities();
  selectedTypeElement;
  selectedElement;
  selectedSubstation;
  rowIndexes: number[] = [];
  indexesOfElements;
  pageSettings;
  toolbar;
  filterSettings;
  filterData;
  verificationCheck = true;
  selectionSettings: SelectionSettingsModel;
  @Input() allElementsInDB: Array<ElementModel>;
  @Input() dragElements;
  @Input() elementAsociated;
  @Input() callPage;
  @Output() addingElements = new EventEmitter();
  @Output() a = new EventEmitter();
  @Output() messageElements = new EventEmitter();
  @ViewChild("tooltip") public tooltip: TooltipComponent;
  @ViewChild('gridElements') public grid: GridComponent;
  @ViewChild("elementscreate") private $sortableElements: ElementRef

  constructor(
    private sioAlertService: SioAlertService,
    private elementControllerService: ElementControllerService
  ) { }

  ngOnInit() { 
    this.pageSettings = { pageCount: 10 };
    this.filterSettings = { mode: 'Immediate', immediateModeDelay: 500 };
    //$("#elementsModal").draggable({ handle: ".modal-header" }); //Acciona drag a modal
    this.selectionSettings = { persistSelection: true, type: 'Multiple', checkboxOnly: true };
  }

  actionComplete(args: FilterEventArgs): void {
    if (args.requestType === 'filtering' || args.requestType === 'paging') {
      this.filterData = this.grid.currentViewData;
    }
  }

  headerCellInfoDesact(args) {
    if (this.callPage !==   null && this.callPage !== undefined && this.callPage == false) {
      args.node.getElementsByClassName("e-checkbox-wrapper")[0] && args.node.getElementsByClassName("e-checkbox-wrapper")[0].remove();
    }
  }

  closeModal() {    
    this.grid.pageSettings.currentPage = 1;
    this.grid.clearSelection();
    this.grid.clearFiltering();
    this.modalElementos.hide();
  }

  getElement(element: ElementModel): void {
    if (element.typeId != null && element.id != null && element.substations != null) {
      this.selectedTypeElement = element.typeId;
      this.selectedElement = element.id;
      this.selectedSubstation = element.substations;
      this.elementControllerService.getElementById(element.id)
        .then((data) => {
          this.allElementsInDB = data;
          if(!isNullOrUndefined(this.grid.renderModule)) {this.grid.refresh()}
        })
        .catch((error) => {
          this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    }
  }

  rowDeselected(event) {
    let position = this.rowIndexes.findIndex(item => item == event.rowIndex[0]);
    this.rowIndexes.splice(position, 1);
  }

  rowSelecting(args: RowSelectEventArgs) {
    this.indexesOfElements = args;
    if (this.callPage !== null && this.callPage !== undefined && this.callPage == false) {
      this.rowIndexes = [];
      if (this.grid.getSelectedRecords().length) {
        this.grid.clearSelection();
      }
      if (!isNullOrUndefined(args.data))
        this.rowIndexes.push(this.allElementsInDB.findIndex(item => item.id == args.data['id']));
    } else {
      if (this.indexesOfElements.rowIndexes !== null && this.indexesOfElements.rowIndexes !== undefined && this.indexesOfElements.rowIndexes.length > 1) {
        this.verificationCheck = false;
        this.filterData = this.filterData == undefined ? this.allElementsInDB.slice(0, 12) : this.filterData;
      } else if (!isNullOrUndefined(args.data)) {
        this.rowIndexes = this.verificationCheck == false ?  [] :  this.rowIndexes;
        // this.verificationCheck == false ? this.rowIndexes = [] : this.rowIndexes = this.rowIndexes;
        this.verificationCheck = true;
        var elementDB = this.allElementsInDB.findIndex(item => item.id == args.data['id'])
        if (elementDB != -1) this.rowIndexes.push(elementDB);
      }
    }
  }

  changeAditionalElements(event) {
    this.addingElements.emit(event);
  }

  messageElementsMethod(event) {
    this.messageElements.emit(event);
  }


  addElement() { 
    let realPosition = 0;
    if (this.rowIndexes.length !== 0) {
      for (const position of this.rowIndexes) {
        realPosition = position;
        const index = this.elementAsociated.findIndex((item: { elementId: string; }) => item.elementId
          === this.allElementsInDB[realPosition].id);
        if (index === -1) {
          const element = {
            elementId: this.allElementsInDB[realPosition].id,
            elementType: this.allElementsInDB[realPosition].typeId,
            value: this.allElementsInDB[realPosition].name,
            description: this.allElementsInDB[realPosition].name,
            company: this.allElementsInDB[realPosition].companyShortName,
            companyName: this.allElementsInDB[realPosition].companyName,
            companyId: this.allElementsInDB[realPosition].companyId,
            system: this.allElementsInDB[realPosition].system,
            id: this.allElementsInDB[realPosition].id,
            disabled: 'false'
          };
          this.elementAsociated.push(element);
        }
      }
    }
    // los datos del combobox de elementos del draggable no actualizaba al añadir un elemento nuevo, con esta linea se actualiza
    this.rowIndexes = [];
    this.elementAsociated = JSON.parse(JSON.stringify(this.elementAsociated));
    this.grid.pageSettings.currentPage = 1;
    this.changeAditionalElements(this.elementAsociated);
    this.closeModal();
  }

  /**
   * muestra tooltip segun tipo de elemento in grid
   * @param args obtiene evento mouseover in grid
   */
  mouseover(args) {
    if (args.target.classList.contains('icono-in-grid')) {
      let tooltipString = args.target.innerHTML.split('-');
      tooltipString = tooltipString[6].split('"');
      this.tooltip.content = tooltipString[0];
    }
  }
  /**
   * Agrega tipo de filtrado a compontente grid por columna
   * @param args captura eventos en grids
   */
  begin(args: any): void {
    if (args.requestType == "filtering" && !isNullOrUndefined(args.currentFilteringColumn)) {
      args.columns.forEach(col => { col.operator = col.field != 'typeId' ? 'contains' : 'startswith'; });// set the “contains” operator for the columns
    }
  }

  userMessages(type, message) {
    let notifications: SioNotification = new SioNotification();
    notifications.Message = message;
    notifications.Type = type;
    this.sioAlertService.notifications(notifications);
  }


  showModalElementos() {
    this.modalElementos.width = '710px';
    this.modalElementos.show();
  }
}