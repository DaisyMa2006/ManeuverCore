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
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { isNullOrUndefined } from 'util';
import { EventsMastersService } from 'src/app/api/services/sio/events-masters.service';
import { FiltersEventsMasters } from 'src/app/model/filtersEventsMaster.model';
import { EventsMastersModel } from 'src/app/model/event-master.model';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { SioAlertModel } from '@shared/model/sio-alert.model';

@Component({
  selector: 'events-masters',
  templateUrl: './events-masters.component.html',
  styleUrls: ['./events-masters.component.scss', "../../../../../node_modules/@sio/utility-styleguide/sass/components/_cards.scss"]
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
  public sortOptions = { columns: [{ field: 'date', direction: 'Ascending' }] };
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
  eventsMaters: Array<EventsMastersModel> = [];
  causes: { id:string; value: string; }[];
  validated: any;
  loginAgent: string = '';
  user: any;
  agents: Array<any> = [];
  private sioAlert: any

  constructor(private actionService: ActionService,
    private typeValuesService: TypeValuesService,
    private sioAlertService: SioAlertService,
    private auth: AuthenticationService,
    private eventsMastersService: EventsMastersService,
    private loadingScreenService: LoadingScreenService) { 
    this.sioAlert = new sioAlertMessage(sioAlertService);
  }

  ngOnInit() {
    this.setGridConf();
    this.getAgents();
    this.getClassificationList();
    this.getCauses();
    this.searchEventsMasters();
    this.validated = this.auth.objectPermissions();
    this.user = this.auth.user();
  }

  setToolbarGrid(arg:Array<string>){
    let toolbar:(ToolbarItems | ItemModel)[];
    toolbar = [{ text: 'Generar', tooltipText: 'Generar', prefixIcon: 'sio-icon ico-generar-automatica', id: 'btnGenerate', align: 'Right' },
      { text: 'Cargar ENS', tooltipText: 'Cargar ENS', prefixIcon: 'sio-icon ico-carga-energia-no-suministrada', id: 'btnLoadEns', align: 'Right' },
      { text: 'Exportar Excel', tooltipText: 'Exportar Excel', prefixIcon: 'sio-icon ico-exportar-excel', id: 'btnExcelExport', align: 'Right' },
      { text: 'Añadir', tooltipText: 'Añadir', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewEventsMasters', align: 'Left' },
      { text: 'Editar', tooltipText: 'Editar', prefixIcon: 'sio-icon ico-editar', id: 'btnEditEventsMasters', align: 'Left' },
      { text: 'Eliminar', tooltipText: 'Eliminar', prefixIcon: 'sio-icon ico-eliminar', id: 'btnDeleteEventsMasters', align: 'Left' },
      { text: 'Validar seleccionados', tooltipText: 'Validar seleccionados', prefixIcon: 'sio-icon ico-enviado', id: 'btnValidateSelected', align: 'Left' },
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

  dataBound(event) {
    this.enableOrDisableButtons();
  }

  /* istanbul ignore next */
  enableOrDisableButtons() {
    if (!this.validated.EVM_CREAR_EVENTO_MAESTRO) {
      this.grid.toolbarModule.enableItems(['btnNewEventsMasters'], false); 
    }else {
      this.grid.toolbarModule.enableItems(['btnNewEventsMasters'], true);
    }
  }

  getAgents() {
    this.actionService.getFilterOptions()
      .then((data) => {
        data.companies.forEach(companyItem => {
          if(companyItem.companyShortName != '') {
            this.operadorList.push(companyItem.companyShortName);
            this.agents.push({id: companyItem.companyId, value: companyItem.companyShortName});
          }
        });
        let loginAgent = data.companies.find(itemAgent => itemAgent.companyName == this.user.companies.nombre);
        this.loginAgent = !isNullOrUndefined(loginAgent) ? loginAgent.companyId : '';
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

  getCauses() {
    this.typeValuesService.getbytype(environment.type_values.causesEventMasters)
      .then((causes) => {
        this.causes = causes.map(cause => {
          let causeMap = {id: cause.id, value: cause.value};
          return causeMap;
        });
      })
      .catch(error => this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error)));
  }

  Orderalphabetically(array: Array<any>, parameter) {
    array.sort(function (a, b) {
        if (a[parameter] > b[parameter]) {
            return 1;
        }
        if (a[parameter] < b[parameter]) {
            return -1;
        }
        // a must be equal to b
        return 0;
    });
    return array;
  }

  changeStartDateFilter(event) {
    this.dateStartFilter = moment(event).format('MM/DD/YYYY');
    this.dateEndFilter = this.dateStartFilter > this.dateEndFilter ? this.dateStartFilter :this.dateEndFilter;
  }

  changeEndDateFilter(event) {
    this.dateEndFilter = moment(event).format('MM/DD/YYYY');
  }

  searchEventsMasters() {
    this.loadingScreenService.startLoading();
    let filtersEventsMasters: FiltersEventsMasters = new FiltersEventsMasters();
    filtersEventsMasters.dateFrom = this.dateStartFilter + " 00:00";
    filtersEventsMasters.dateTo = this.dateEndFilter + " 23:59";
    filtersEventsMasters.companyShortNames = !isNullOrUndefined(this.multiselectOperador) ? this.multiselectOperador.value : [];
    filtersEventsMasters.cndClasifications = !isNullOrUndefined(this.multiselectClassification) ? this.multiselectClassification.value : [];
    this.eventsMastersService.getEventsMastersByFilters(filtersEventsMasters)
      .then((dataEventsMasters) => {
        this.loadingScreenService.stopLoading();
        this.eventsMaters = dataEventsMasters;
      })
      .catch((error) => {
        this.loadingScreenService.stopLoading();
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  toolbarClick(args: any): void {
    if (args.item.id.includes('btnNewEventsMasters')) {
      this.modalCreateOrEditEventsMaster.showModal();
    }else if(args.item.id.includes('btnEditEventsMasters')) {
      let dataToEdit = this.grid.getSelectedRecords();
      if(dataToEdit.length == 1) {
        this.modalCreateOrEditEventsMaster.showModal(dataToEdit[0]);
      }else {
        this.sioAlertService.alert(this.questionNotification('info', '', 'Debe seleccionar un evento para editarlo', false));
      }
    }else if(args.item.id.includes('btnDeleteEventsMasters')) {
      this.sioAlertService.alert(this.questionNotification('question', '', '¿Desea eliminar los eventos maestros seleccionados?', true))
        .then(result => {
          if (result.value) {
            this.deleteEvents();
          }
        });
    }else if(args.item.id.includes('btnValidateSelected')) {
      this.validateEvents();
    }
  }

  questionNotification(notification, textTittle, message, confirmation) {
    const alertModel = new SioAlertModel(
      {
        type: notification,
        title: textTittle,
        text: message,
        showConfirmButton: confirmation
      }
    );
    return alertModel;
  }

  rowSelectOrDeselect(args: any) {
    this.validateButtonsGrid();
  }

  validateButtonsGrid() {
    if(this.grid.getSelectedRecords().length == 1){
      let buttons = ['btnNewEventsMasters', 'btnEditEventsMasters', 'btnDeleteEventsMasters', 'btnGenerate', 'btnLoadEns', 'btnExcelExport']
      this.toolbarOptions = this.setToolbarGrid(buttons);
      setTimeout(() => { this.enableOrDisableButtons(); }, 40);
    }else if(this.grid.getSelectedRecords().length > 1){
      let buttons = ['btnNewEventsMasters', 'btnEditEventsMasters', 'btnDeleteEventsMasters', 'btnValidateSelected', 'btnGenerate', 'btnLoadEns', 'btnExcelExport']
      this.toolbarOptions = this.setToolbarGrid(buttons);
      setTimeout(() => { this.enableOrDisableButtons(); }, 40);
    }else{
      let buttons = ['btnNewEventsMasters', 'btnGenerate', 'btnLoadEns', 'btnExcelExport']
      this.toolbarOptions = this.setToolbarGrid(buttons);
      setTimeout(() => { this.enableOrDisableButtons(); }, 40);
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

  createOrEditEvent() {
    this.searchEventsMasters();
  }

  deleteEvents() {
    let eventsSelected = this.grid.getSelectedRecords().filter(itemEvent => itemEvent['statusTypeId'] == environment.statusForEventMaster.created);
    if(eventsSelected.length > 0) {
      this.loadingScreenService.startLoading();
      this.eventsMastersService.deleteEvents(eventsSelected).subscribe(() => {
        this.loadingScreenService.stopLoading();
        this.sioAlertService.alert(this.questionNotification('success', '', 'Los eventos seleccionados en estado Creado fueron eliminados con éxito.', false))
          .then(() => {
            this.grid.clearSelection();
            this.searchEventsMasters();
          });
      },
      (error) => {
        this.loadingScreenService.stopLoading();
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    }else {
      this.sioAlertService.alert(this.questionNotification('info', '', 'No se permite borrar eventos en estado validado.', false));
    }
  }

  validateEvents() {
    let eventsSelected = this.grid.getSelectedRecords().filter(itemEvent => itemEvent['statusTypeId'] == environment.statusForEventMaster.created);
    if(eventsSelected.length > 0) {
      this.loadingScreenService.startLoading();
      this.eventsMastersService.validateEvents(eventsSelected).subscribe(() => {
        this.loadingScreenService.stopLoading();
        this.sioAlertService.alert(this.questionNotification('success', '', 'Los eventos seleccionados en estado Creado fueron validados con éxito.', false))
          .then(() => {
            this.grid.clearSelection();
            this.searchEventsMasters();
          });
      },
      (error) => {
        this.loadingScreenService.stopLoading();
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    }else {
      this.sioAlertService.alert(this.questionNotification('info', '', 'No se encontrarón eventos en estado Creado para validar.', false));
    }
  }
}
