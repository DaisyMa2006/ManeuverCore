import { Component, OnInit, ViewChild, Input, EventEmitter, Output } from '@angular/core';
import { GridComponent, FilterEventArgs, SelectionSettingsModel } from '@syncfusion/ej2-angular-grids';
import Utilities from 'src/app/utils/utilities';

//Models
import { ElementModel } from '../../model/element.model'

//Services
import { DialogComponent, TooltipComponent } from '@syncfusion/ej2-angular-popups';

@Component({
  selector: 'elements',
  templateUrl: './elements.component.html',
  styleUrls: ['./elements.component.css']
})
export class ElementsComponent implements OnInit {
  /**Define propiedades en modal */
  @ViewChild('modalElementos') public modalElementos: DialogComponent;
  public widthModal = '80%';
  public animationSettings = { effect: 'None' };
  public showCloseIcon = true;
  public position: object = { X: 'center', Y: 'top' };
  public isModal: boolean = true;
  public titleModal = 'Elementos';

  /**Variables Globales */
  pageSettings;
  filterSettings;
  filterData;
  selectionSettings: SelectionSettingsModel;
  elementsSelected: any[] = [];
  utilities = new Utilities();

  @Input() allElementsInDB: Array<ElementModel>;
  @Input() elementAsociated;
  @Input() callPage;
  @Output() addingElements = new EventEmitter();
  @ViewChild("tooltip") public tooltip: TooltipComponent;
  @ViewChild('gridElements') public grid: GridComponent;

  constructor() { 
    // This is intentional
  }

  ngOnInit() { 
    this.pageSettings = { pageCount: 10 };
    this.filterSettings = { mode: 'Immediate', immediateModeDelay: 500 };
    this.selectionSettings = { persistSelection: true, type: 'Multiple', checkboxOnly: true };
  }

  showModalElementos() {
    this.clearFields();    
    this.modalElementos.show();
  }

  actionComplete(args: FilterEventArgs): void {
    if (args.requestType === 'filtering' || args.requestType === 'paging') {
      this.filterData = this.grid.currentViewData;
    }
  }

  /* istanbul ignore next */
  headerCellInfoDesact(args) {
    if (this.callPage !==   null && this.callPage !== undefined && !this.callPage) {
      args.node.getElementsByClassName("e-checkbox-wrapper")[0] && args.node.getElementsByClassName("e-checkbox-wrapper")[0].remove();
    }
  }

  clearFields() {
    this.grid.pageSettings.currentPage = 1;
    this.grid.clearSelection();
    this.grid.clearFiltering();
    this.elementsSelected = [];
  }

  rowSelectedOrDeselected() {
    this.elementsSelected = this.grid.getSelectedRecords();
  }

  setModelElement(element) {
    return {
      elementId: element.id,
      elementType: element.typeId,
      value: element.name,
      description: element.name,
      company: element.companyShortName,
      companyName: element.companyName,
      companyId: element.companyId,
      system: element.system,
      esquemaCalidad: element.esquemaCalidad,
      id: element.id,
      disabled: 'false'
    };
  }

  addElement() {
    let elementsToInsert = [];
    if(this.elementAsociated.length > 0) {
      elementsToInsert = [...this.elementAsociated];
      this.elementsSelected.forEach(element => {
        if(this.utilities.isNullOrUndefined(elementsToInsert.find(itemElement => itemElement.id == element.id))) {
          elementsToInsert.push(this.setModelElement(element));
        }
      });
    }else {
      elementsToInsert = this.elementsSelected.map(itemElement => {return this.setModelElement(itemElement)});
    }
    this.closeModal();
    this.addingElements.emit(elementsToInsert);
  }

  closeModal() {
    this.modalElementos.hide();
  }

  /**
   * muestra tooltip segun tipo de elemento in grid
   * @param args obtiene evento mouseover in grid
   */

  /* istanbul ignore next */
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
    if (args.requestType == "filtering" && !this.utilities.isNullOrUndefined(args.currentFilteringColumn)) {
      args.columns.forEach(col => { col.operator = col.field != 'typeId' ? 'contains' : 'startswith'; });// set the “contains” operator for the columns
    }
  }
}