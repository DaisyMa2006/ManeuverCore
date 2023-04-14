import {Component, OnInit, ViewChild} from '@angular/core';
import {DialogComponent} from '@syncfusion/ej2-angular-popups';
import {GridComponent, PageSettingsModel, GridModel, SearchSettingsModel, ToolbarItems} from '@syncfusion/ej2-angular-grids';
import {ItemModel} from '@syncfusion/ej2-angular-navigations';

@Component({
  selector: 'app-modal-seguimiento-cno',
  templateUrl: './modal-seguimiento-cno.component.html',
  styleUrls: ['./modal-seguimiento-cno.component.scss']
})
export class ModalSeguimientoCnoComponent implements OnInit {

  datePublic = new Date();

  @ViewChild('modalDialog') public $modalDialog: DialogComponent;
  public childGrid: GridModel;
  public widthModal = '35%';
  public animationModal = {effect: 'None'};
  public boolShowClose = true;
  public position: object = {X: 'center', Y: 'top'};
  public titleModal = 'Añadir activo causante';
  public filterSettings: any;
  public selectionSettings: any;
  DataEventMaster = [];
  public toolbarEventMaster: (ToolbarItems | ItemModel)[];
  public toolbarIdentifiedAssets: (ToolbarItems | ItemModel)[];
  public sortOptions = {columns: [{field: 'startDate', direction: 'Ascending'}]};
  public pageSettings: PageSettingsModel;
  public searchSettings: SearchSettingsModel;
  public filter: any;
  public DataIdentifiedAssets = [];


  stateList = [];
  detail = {
    actionObjectId: '',
    elementId: ''
  };

  constructor() {
  }

  ngOnInit(): void {
    this.setGridConf();
  }


  public setGridConf() {
    this.filter = {type: 'Excel'};
    this.selectionSettings = {persistSelection: true, type: 'Multiple', checkboxOnly: true};
    this.pageSettings = {pageSize: 3};
    this.searchSettings = {fields: ['consecutive'], operator: 'contains', ignoreCase: true};
    this.filterSettings = {type: 'Menu'};
    this.toolbarEventMaster = [
      {text: 'Añadir Evento Maestro', tooltipText: 'Añadir Elemento', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewElement'}
    ];
    this.toolbarIdentifiedAssets = [
      {text: 'Añadir Activos identificados', tooltipText: 'Añadir', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewAffectation'}
    ];
  }

  showModal() {
    this.$modalDialog.show();
  }

  closeModal(): void {

  }

  toolbarEventsClick(args: any): void {
    if (args.item.id.includes('btnNewElement')) {
    }
  }

  onChangeDate(event, field: string = 'datePublic'): void {

  }

  removeEventMaster(event) {

  }

  saveEventMaster() {

  }
}
