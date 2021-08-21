import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { MultiSelectComponent } from '@syncfusion/ej2-angular-dropdowns';
import { GridComponent, PageSettingsModel, SearchSettingsModel, ToolbarItems } from '@syncfusion/ej2-angular-grids';
import { ItemModel } from '@syncfusion/ej2-angular-navigations';
import { ActionService } from 'src/app/api/services/sio/action.service';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { TypeValuesModel } from 'src/app/model/type-values.model';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';
import Utilities from 'src/app/utils/utilities';
import { environment } from 'src/environments/environment';
import { CreateEventMasterComponent } from '../create-event-master/create-event-master.component';
import * as moment from 'moment';

@Component({
  selector: 'events-masters',
  templateUrl: './events-masters.component.html',
  styleUrls: ['./events-masters.component.scss']
})
export class EventsMastersComponent implements OnInit {
  @Input() statusEvent;
  
  /**Filtros de consulta */
  public dateStartFilter: string = moment(moment(new Date()).subtract(3, 'day')).format('MM/DD/YYYY');
  public dateEndFilter: string = moment(moment(new Date()).subtract(3, 'day')).format('MM/DD/YYYY');
  @ViewChild('multiselectOperador', { static: false }) public multiselectOperador: MultiSelectComponent;
  @ViewChild('multiselectClassification', { static: false }) public multiselectClassification: MultiSelectComponent;
  public operadorList: Array<any> = [];
  public classificationList: Array<TypeValuesModel> = []
  public classifications: Array<TypeValuesModel> = []

  public operadorValue = [];
  public classificationValue = [];
  public fields = { text: 'description', value: 'id' };

  /** Grid's configuration */
  @ViewChild('grid', {static: false}) public grid: GridComponent;
  public sortOptions = { columns: [{ field: 'consecutive', direction: 'Ascending' }] };
  public pageSettings: PageSettingsModel;
  public searchSettings: SearchSettingsModel;
  public filter: any;
  public filterSettings: any;
  public selectionSettings: any;
  public toolbarOptions: (ToolbarItems | ItemModel)[];
  public formatoptions: Object;
  public height = {
    gridHeight: 300
  };

  /**Variables globales */
  @ViewChild(CreateEventMasterComponent, { static: false }) public modalCreateOrEditEventsMaster: CreateEventMasterComponent;
  cardFiltersCollapsed: boolean = false;
  utilities = new Utilities();
  eventsMaters: Array<any> = [];
  private sioAlert: any

  constructor(private actionService: ActionService,
    private typeValuesService: TypeValuesService,
    private sioAlertService: SioAlertService,) { 
    this.sioAlert = new sioAlertMessage(sioAlertService);
  }

  ngOnInit() {
    this.setGridConf();
    this.getAgents();
    this.getClassificationList();
    this.searchEventsMasters();
  }

  setToolbarGrid(arg:Array<string>){
    let toolbar:(ToolbarItems | ItemModel)[];
    toolbar = [{ text: 'Generar', tooltipText: 'Generar', prefixIcon: 'sio-icon ico-desplazar1', id: 'btnGenerate', align: 'Right' },
      { text: 'Cargar ENS', tooltipText: 'Cargar ENS', prefixIcon: 'sio-icon ico-actualizar', id: 'btnLoadEns', align: 'Right' },
      { text: 'Exportar Excel', tooltipText: 'Exportar Excel', prefixIcon: 'sio-icon ico-exportar-excel', id: 'btnExcelExport', align: 'Right' },
      { text: 'Añadir Evento Maestro', tooltipText: 'Añadir zona excluida', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewEventsMasters', align: 'Left' },
      { text: 'Validar seleccionados', tooltipText: 'Validar seleccionados', prefixIcon: 'sio-icon ico-enviado', id: 'btnValidateSelected', align: 'Left' },
      { text: 'Editar Evento Maestro', tooltipText: 'Editar Evento Maestro', prefixIcon: 'sio-icon ico-editar', id: 'btnEditEventsMasters', align: 'Left' },
      { text: 'Eliminar Evento Maestro', tooltipText: 'Eliminar Evento Maestro', prefixIcon: 'sio-icon ico-eliminar', id: 'btnDeleteEventsMasters', align: 'Left' },
    ];
    return toolbar.filter(item => arg.some(a => a === item['id']))
  }

  setGridConf() {
    this.filter = { type: 'Excel' };
    this.selectionSettings = { persistSelection: true, type: 'Multiple', checkboxOnly: true };
    this.pageSettings = { pageSizes: true, pageSize: 20 };
    this.searchSettings = { fields: ['consecutive'], operator: 'contains', ignoreCase: true };
    this.filterSettings = { type: 'Menu' };
    let buttons = ['btnNewEventsMasters', 'btnGenerate', 'btnLoadEns', 'btnExcelExport'];
    this.formatoptions = { type: 'dateTime', format: 'dd/MM/y HH:mm' };
    this.toolbarOptions = this.setToolbarGrid(buttons);
  }

  getAgents() {
    this.actionService.getFilterOptions()
      .then((data) => {
        this.operadorList = data.companies.map(companie => {
          if(companie.companyShortName != '') {
            let companieFormat = {
              id: companie.companyId,
              description: companie.companyShortName
            }
            return companieFormat;
          }
        })
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    
  }

  getClassificationList() {
    this.typeValuesService.getbytype(environment.type_values.classificationEvent)
      .then((classificationList) => {
        this.classifications = classificationList.filter(itemClassification => itemClassification.id != environment.excludedClassificationForMaster);
        let classificationListSplit = this.classifications.map(classification => {
          let valueClassification = classification.value.split(" - ");
          let classificationObj ={id: classification.id, description: valueClassification[0]};
          return classificationObj;
        });
        this.classificationList = this.Orderalphabetically(classificationListSplit, 'description');
      })
      .catch(error => this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error)));
  }

  Orderalphabetically(array: Array<any>, parameter) {
    array.sort(function (a, b) {
        if (a[parameter] > b[parameter]) {
            return 1;
        }
        if (a[parameter] > b[parameter]) {
            return -1;
        }
        // a must be equal to b
        return 0;
    });
    return array;
  }

  changeStartDateFilter(event) {
    this.dateStartFilter = moment(event).format('MM/DD/YYYY');
  }

  changeEndDateFilter(event) {
    this.dateEndFilter = moment(event).format('MM/DD/YYYY');
  }

  searchEventsMasters() {
    //implementar servicio para consulta de eventos maestros.
  }

  toolbarClick(args: any): void {
    if (args.item.id.includes('btnNewEventsMasters')) {
      this.modalCreateOrEditEventsMaster.showModal();
    }
  }

  rowSelecting(args: any) {
    setTimeout(() => { this.validateButtonsGrid(); }, 500);
  }

  validateButtonsGrid() {
    if(this.grid.getSelectedRecords().length > 1){
      let buttons = ['btnNewEventsMasters', 'btnEditEventsMasters', 'btnDeleteEventsMasters', 'btnValidateSelected', 'btnGenerate', 'btnLoadEns', 'btnExcelExport']
      this.toolbarOptions = this.setToolbarGrid(buttons);
     }else{
      let buttons = ['btnNewEventsMasters', 'btnGenerate', 'btnLoadEns', 'btnExcelExport']
      this.toolbarOptions = this.setToolbarGrid(buttons);
     }
  }

  clearSearch() {
    this.dateStartFilter = moment(moment(new Date()).subtract(3, 'day')).format('MM/DD/YYYY');
    this.dateEndFilter = moment(moment(new Date()).subtract(3, 'day')).format('MM/DD/YYYY');
    this.operadorValue = [];
    this.classificationValue = [];
  }

  collapseCardFilter(): void {
    this.cardFiltersCollapsed = !this.cardFiltersCollapsed;
  }

}
