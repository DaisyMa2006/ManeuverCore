import {Component, OnInit, Inject, ViewChild} from '@angular/core';
import {FormGroup, FormControl, FormBuilder, Validators} from '@angular/forms';
import {DatePicker} from '@syncfusion/ej2-angular-calendars';
import * as moment from 'moment';
import {DateComponent} from '@components/date/date.component';
import {PageSettingsModel, SearchSettingsModel, ToolbarItems} from '@syncfusion/ej2-angular-grids';
import {ItemModel} from '@syncfusion/ej2-angular-navigations';

@Component({
  selector: 'app-seguimiento-cno',
  templateUrl: './seguimiento-cno.component.html',
  styleUrls: ['./seguimiento-cno.component.scss']
})
export class SeguimientoCnoComponent implements OnInit {

  dataSourceSeguimiento = [];
  filter: any;
  sortOptions = {columns: [{field: 'date', direction: 'Ascending'}]};
  pageSettings: PageSettingsModel;
  searchSettings: SearchSettingsModel;
  filterSettings: any;
  public selectionSettings: any;
  public toolbarOptions: (ToolbarItems | ItemModel)[];
  public height = {
    gridHeight: 500
  };
  public formatoptions: Object;

  @ViewChild('initialDate') public initialDate: DateComponent;
  valueInitialDate = moment(new Date()).date(1).format('MM/DD/YYYY HH:mm');
  @ViewChild('endDate') public endDate: DateComponent;
  valueEndDate = moment(new Date()).endOf('month').set({hour: 23, minute: 59}).format('MM/DD/YYYY  HH:mm');

  constructor() {
  }

  ngOnInit(): void {
    this.setGridConf();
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
      {text: 'Añadir', tooltipText: 'Añadir', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewEventsMasters', align: 'Left'},
    ];
    return toolbar;

  }

  toolbarClick(args: any): void {
    switch (args.item.id) {
    }
  }

  clearSearch(): void {
    this.valueInitialDate = moment(new Date()).date(1).format('MM/DD/YYYY HH:mm');
    this.initialDate.setValue(new Date(this.valueInitialDate));
    this.valueEndDate = moment(new Date()).endOf('month').set({hour: 23, minute: 59}).format('MM/DD/YYYY  HH:mm');
    this.endDate.setValue(new Date(this.valueEndDate));
  }

  changeData(event, field: string): void {
    if (field === 'initialDate') {
      this.valueInitialDate = moment(event).format('MM/DD/YYYY HH:mm');
      this.initialDate.setValue(event);
    } else {
      this.valueEndDate = moment(event).format('MM/DD/YYYY HH:mm');
      this.endDate.setValue(event);
    }
  }

  onSearchCno(): void {
    const paramsSend = {
      initialDate: this.initialDate,
      finishDate: this.endDate
    };
    console.info(paramsSend)
  }
}
