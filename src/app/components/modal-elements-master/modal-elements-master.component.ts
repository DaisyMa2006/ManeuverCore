import {Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {FilterEventArgs, GridComponent, SelectionSettingsModel} from '@syncfusion/ej2-angular-grids';

import {DialogComponent, TooltipComponent} from '@syncfusion/ej2-angular-popups';
import convertString from '@utils/utilities';

@Component({
  selector: 'app-modal-elements-master',
  templateUrl: './modal-elements-master.component.html',
  styleUrls: ['./modal-elements-master.component.scss']
})
export class ModalElementsMasterComponent implements OnInit {

  public widthModalElements = '50%';
  public animationSettingElements = {effect: 'None'};
  public showCloseIconElements = true;
  public position: object = {X: 'center', Y: 'top'};
  public isModalElements = true;
  public titleModal = 'Agregar elementos';
  utilities = new convertString();

  @Input() callPage;
  @Output() addingElements = new EventEmitter();

  @ViewChild('tooltip') public tooltip: TooltipComponent;
  @ViewChild('modalElementsMaster', {static: false}) public modalElements: DialogComponent;
  @ViewChild('gridElements') public grid: GridComponent;

  pageSettings;
  filterSettings;
  filterData;
  selectionSettings: SelectionSettingsModel;
  elementAsociated;
  allElementsInDB: Array<any>;
  elementsSelected: Array<any> = [];


  ngOnInit(): void {
    //this.clearGrid();
    this.filterSettings = {mode: 'Immediate', immediateModeDelay: 500};
    this.selectionSettings = {persistSelection: true, type: 'Multiple', checkboxOnly: true};
  }
  clearGrid() {
    this.grid.pageSettings.currentPage = 1;
    this.grid.clearSelection();
    this.grid.clearFiltering();
  }
  showModal(elementsSelected, elements) {
    this.allElementsInDB = elements;
    this.elementAsociated = elementsSelected;
    this.modalElements.width = '900px';
    this.modalElements.show();
  }

  closeModal() {
    this.clearGrid();
    this.modalElements.hide();
  }

  actionComplete(args: FilterEventArgs): void {
    if (args.requestType === 'filtering' || args.requestType === 'paging') {
      this.filterData = this.grid.currentViewData;
    }
  }

  addElement() {
    let elementsToInsert: Array<any> = [];
    if (this.elementAsociated.length > 0) {
      this.elementsSelected.forEach(element => {
        const indexElement = this.elementAsociated.findIndex(itemElement => itemElement.elementId === element.id);
        if (indexElement === -1) {
          elementsToInsert.push(element);
        }
      });
    } else {
      elementsToInsert = this.elementsSelected;
    }
    this.closeModal();
    this.addingElements.emit(elementsToInsert);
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
  }



}
