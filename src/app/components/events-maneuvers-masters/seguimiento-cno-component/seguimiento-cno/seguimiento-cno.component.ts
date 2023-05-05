import {Component, OnInit, ViewChild} from '@angular/core';
import * as moment from 'moment';
import {DateComponent} from '@components/date/date.component';
import {GridComponent, PageSettingsModel, SearchSettingsModel, ToolbarItems} from '@syncfusion/ej2-angular-grids';
import {ItemModel} from '@syncfusion/ej2-angular-navigations';
import {ModalSeguimientoCnoComponent} from '@components/modal-seguimiento-cno/modal-seguimiento-cno.component';
import {FollowUpService} from '@services/sio/follow-up.service';
import {LoadingScreenService} from '@services/sio/loading-screen.service';
import {finalize} from 'rxjs/operators';

@Component({
  selector: 'app-seguimiento-cno',
  templateUrl: './seguimiento-cno.component.html',
  styleUrls: ['./seguimiento-cno.component.scss']
})
export class SeguimientoCnoComponent implements OnInit {

  dataSourceSeguimiento = [];
  public formatoptions: Object;
  filter: any;
  filterSettings: any;
  @ViewChild('gridSecuencial') public gridSecuencial: GridComponent;
  public height = {
    gridHeight: 500
  };

  sortOptions = {columns: [{field: 'date', direction: 'Ascending'}]};
  pageSettings: PageSettingsModel;
  searchSettings: SearchSettingsModel;
  public selectedEvents;
  public selectionSettings: any;
  public toolbarOptions: (ToolbarItems | ItemModel)[];


  @ViewChild('initialDate') public initialDate: DateComponent;
  valueInitialDate = moment(new Date()).date(1).subtract(1, 'months')
    .set({hour: 0, minute: 0}).format('MM/DD/YYYY HH:mm');

  @ViewChild('endDate') public endDate: DateComponent;
  valueEndDate = moment(new Date()).endOf('month').set({hour: 23, minute: 59}).format('MM/DD/YYYY  HH:mm');
  @ViewChild('ModalSeguimientoCno') public $modalSeguimientoCno: ModalSeguimientoCnoComponent;

  constructor(private followUpService: FollowUpService,
              private loadingScreenService: LoadingScreenService) {
  }

  ngOnInit(): void {
    this.setGridConf();
  }

  clearSearch(): void {
    this.valueInitialDate = moment(new Date()).date(1).format('MM/DD/YYYY HH:mm');
    this.initialDate.setValue(new Date(this.valueInitialDate));
    this.valueEndDate = moment(new Date()).endOf('month').set({hour: 23, minute: 59}).format('MM/DD/YYYY  HH:mm');
    this.endDate.setValue(new Date(this.valueEndDate));
  }

  changeData(event, field: string): void {
    if (field === 'initialDate') {
      this.initialDate.setValue(event);
    } else {
      this.endDate.setValue(event);
    }
  }

  onSearchCno(): void {
    const paramsSend = {
      StartDateEvent: this.initialDate.date,
      EndDateEvent: this.endDate.date
    };
    this.loadingScreenService.startLoading();
    this.followUpService.getFollowUpCno(paramsSend).pipe(
      finalize(() => this.loadingScreenService.stopLoading())
    ).subscribe(resp => {
      this.dataSourceSeguimiento = resp;
    });
  }

  rowSelected(event): void {
    this.selectedEvents = this.gridSecuencial.getSelectedRecords();
    if (this.selectedEvents.length === 1) {
      //this.$createEventModal.setAllCombobox(this.selectedEvents[0]);
    }
    this.hideOptionsInGRid();
    //this.validateRowSelection(this.selectedEvents);
  }

  rowSelectedOrDeselected(): void {

  }

  hideOptionsInGRid(): void {
    console.info(this.selectedEvents);
    if (this.selectedEvents.length === 1) {
      this.toolbarOptions = [...[{text: 'Añadir', tooltipText: 'Añadir', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewEvents'},
        {text: 'Clonar', tooltipText: 'Clonar', prefixIcon: 'sio-icon ico-agregar', id: 'btnCloneEvents'},
        {text: 'Editar', tooltipText: 'Editar', prefixIcon: 'sio-icon ico-editar', id: 'btnEditEvents'},
        {text: 'Eliminar', tooltipText: 'Eliminar', prefixIcon: 'sio-icon ico-eliminar', id: 'btnDeleteEvents'}],
        {
          text: 'Exportar Excel',
          tooltipText: 'Exportar Excel',
          prefixIcon: 'sio-icon ico-exportar-excel',
          id: 'btnExcelExportEvents',
          align: 'Right'
        },
        'ColumnChooser'];
      return;
    }
    this.toolbarOptions = [
      {
        text: 'Exportar Excel',
        tooltipText: 'Exportar Excel',
        prefixIcon: 'sio-icon ico-exportar-excel',
        id: 'btnExcelExport',
        align: 'Right'
      },
      {text: 'Añadir', tooltipText: 'Añadir', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewEventsCno', align: 'Left'}
    ];
    return;
  }

  setGridConf() {
    this.filter = {type: 'Excel'};
    this.selectionSettings = {persistSelection: true, type: 'Multiple', checkboxOnly: true};
    this.pageSettings = {pageSizes: true, pageSize: 20};
    this.searchSettings = {fields: ['consecutive'], operator: 'contains', ignoreCase: true};
    this.filterSettings = {type: 'Menu'};
    this.formatoptions = {type: 'dateTime', format: 'dd/MM/y HH:mm'};
    const buttons = ['btnEvent', 'btnExcelExport'];
    this.toolbarOptions = this.setToolbarGrid(buttons);
  }

  setToolbarGrid(arg: Array<string>) {
    let toolbar: (ToolbarItems | ItemModel)[];
    toolbar = [
      {
        text: 'Exportar Excel',
        tooltipText: 'Exportar Excel',
        prefixIcon: 'sio-icon ico-exportar-excel',
        id: 'btnExcelExport',
        align: 'Right'
      },
      {text: 'Añadir', tooltipText: 'Añadir', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewEventsCno', align: 'Left'}
    ];
    return toolbar;

  }

  toolbarClick(args: any): void {
    const {item: {id}} = args;
    if (id === 'btnNewEventsCno') {
      this.$modalSeguimientoCno.showModal();
    }
  }

}
