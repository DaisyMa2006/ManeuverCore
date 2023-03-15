import { Component, OnInit, ViewChild } from '@angular/core';
import { FilterSettingsModel, GridComponent, PageSettingsModel, SelectionService, SelectionSettingsModel } from '@syncfusion/ej2-angular-grids';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';

@Component({
  selector: 'modal-files-recele',
  templateUrl: './modal-files-recele.component.html',
  providers: [SelectionService],
  styleUrls: ['./modal-files-recele.component.scss']
})
export class ModalFilesReceleComponent implements OnInit {
  //Modal TS
  @ViewChild('receleModal') public $receleModal: DialogComponent;
  public widthModalCopyConsigment = '35%';
  public animationSettingsCopyConsigments = { effect: 'None' };
  public showCloseIconCopyConsigment = true;
  public position: object = { X: 'center', Y: 'top' };
  public isModalCopyConsigment: boolean = true;
  public titleModal = 'Carga de Recele';
  //Configuración Grid
  @ViewChild('gridFiles') public $gridFiles: GridComponent;
  dataFilesRecele: any = [];
  public pageSettings: PageSettingsModel;
  public selectionOptions: SelectionSettingsModel;
  public filterSettings: FilterSettingsModel;
  public sortOptions: Object;
  public fileSelected: any;
  constructor() { }

  ngOnInit(): void {
    this.configGridForDefault();
  }

  showModal() {
    this.$receleModal.show();
  }

  closeModal() {
    this.$receleModal.hide();
  }

  configGridForDefault() {
    this.sortOptions = { columns: [{ field: 'dateSave', direction: 'Descending' }] };
    let pageItems = ['Todos', 5, 10, 12, 20, 50, 100]
    this.pageSettings = {pageSizes: pageItems, pageSize: 5 };
    this.filterSettings = { type: 'Excel' };
    this.dataFilesRecele = [
      {"id":1,"dateSave":"2022-08-15T08:00:00", "publicatonName": "RECELE 1"},
      {"id":3,"dateSave":"2023-08-15T08:00:00", "publicatonName": "RECELE 3"},
      {"id":7,"dateSave":"2021-08-15T08:00:00", "publicatonName": "RECELE 7"},
      {"id":4,"dateSave":"2020-08-15T08:00:00", "publicatonName": "RECELE 4"},
      {"id":2,"dateSave":"2019-08-15T08:00:00", "publicatonName": "RECELE 2"},
      {"id":6,"dateSave":"2015-08-15T08:00:00", "publicatonName": "RECELE 6"},
      {"id":5,"dateSave":"2013-08-15T08:00:00", "publicatonName": "RECELE 5"}
    ]
  }

  rowSelecting() {
    if(this.$gridFiles.getSelectedRecords().length){  
      this.$gridFiles.clearSelection();  
    }  
  }
  /* istanbul ignore next */
  headerCellInfo(args) { 
    args.node.getElementsByClassName("e-checkbox-wrapper")[0] && args.node.getElementsByClassName("e-checkbox-wrapper")[0].remove(); 
  } 
}
