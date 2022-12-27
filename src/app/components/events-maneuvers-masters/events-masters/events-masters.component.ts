import { Component, Input, OnInit, ViewChild, AfterViewInit, ChangeDetectorRef, AfterContentChecked } from '@angular/core';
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
import { EventsMastersService } from 'src/app/api/services/sio/events-masters.service';
import { FiltersEventsMasters } from 'src/app/model/filtersEventsMaster.model';
import { EventsMastersModel } from 'src/app/model/event-master.model';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { SioAlertModel } from '@shared/model/sio-alert.model';
import * as XLSX from 'xlsx';
import Utils from '@utils/utils';
import { TypeValuesControllerService } from 'src/app/db/controller/typevalues.controller.service';
import { EventsMastersValidityComponent } from '../events-masters-validity/events-masters-validity.component';
import { DateComponent } from '@components/date/date.component';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'events-masters',
  templateUrl: './events-masters.component.html',
  styleUrls: ['./events-masters.component.scss', "../../../../../node_modules/@sio/utility-styleguide/sass/components/_cards.scss"]
})
export class EventsMastersComponent implements OnInit, AfterContentChecked {
  @Input() statusEvent;
  
  /**Filtros de consulta */
  public dateStartFilter: string = moment(moment(new Date()).subtract(3, 'day')).format('MM/DD/YYYY');
  public dateEndFilter: string = moment(moment(new Date()).subtract(3, 'day')).format('MM/DD/YYYY');
  @ViewChild('startDateFilter') public startDateFilter: DateComponent;
  @ViewChild('finishDate') public finishDate: DateComponent;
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
  utils: any;
  private sioAlert: any;
  @ViewChild(EventsMastersValidityComponent, { static: false }) public eventMastersValidity: EventsMastersValidityComponent;
  dateMasterEvent: any;
  consecutiveMasterEvent: any;
  constructor(private actionService: ActionService,
    private typeValuesService: TypeValuesService,
    private sioAlertService: SioAlertService,
    private auth: AuthenticationService,
    private eventsMastersService: EventsMastersService,
    private loadingScreenService: LoadingScreenService,
    private typeValuesControllerService: TypeValuesControllerService,
    private route: ActivatedRoute, private changeDedectionRef: ChangeDetectorRef) { 
    this.sioAlert = new sioAlertMessage(sioAlertService);
    this.utils = new Utils;
  }

  ngOnInit() {
    this.setGridConf();
    this.getAgents();
    this.getClassificationList();
    this.getCauses();
    const dateMasterEvent = this.route.snapshot.paramMap.get('dateMasterEvent');
    const consecutiveMasterEvent = this.route.snapshot.paramMap.get('consecutiveMasterEvent');
    this.dateMasterEvent = this.route.snapshot.paramMap.get('dateMasterEvent');
    this.consecutiveMasterEvent = this.route.snapshot.paramMap.get('consecutiveMasterEvent');
    if(dateMasterEvent && consecutiveMasterEvent){
      this.dateStartFilter = moment(moment(new Date(dateMasterEvent))).format('MM/DD/YYYY');
      this.dateEndFilter = moment(moment(new Date(dateMasterEvent))).format('MM/DD/YYYY');
    }
    this.searchEventsMasters();
    const masterEvent = this.findMasterEventByConsecutive(consecutiveMasterEvent);
    
    if(masterEvent.length > 0){
      this.onchangeCheck(masterEvent);
    }
    this.validated = this.auth.objectPermissions();
    this.user = this.auth.user();
  }

  onchangeCheck(eventMaster){
    const indexEventMaster = this.eventsMaters.findIndex(item => item.id == eventMaster.id);
    const checkValue = !this.eventsMaters[indexEventMaster]['selected'];
    this.eventsMaters[indexEventMaster]['selected'] = checkValue;
    eventMaster = this.eventsMaters[indexEventMaster];
    let masterEventsselected = this.grid.getSelectedRecords();
    console.log("Check",checkValue)
    if(checkValue){
      masterEventsselected = masterEventsselected.concat([indexEventMaster]); 
    }else{
      masterEventsselected = masterEventsselected.filter(x=> x['id'] != eventMaster.id);
    }
    let selecteds = masterEventsselected.map(x=> {
      if(typeof x !== "number"){
        return this.eventsMaters.findIndex(item => item.id == x['id']);
      }
      return parseInt(x+"")
    })
    selecteds = JSON.parse(JSON.stringify(selecteds));
    this.grid.selectRows(selecteds);
    this.eventsMaters = JSON.parse(JSON.stringify(this.eventsMaters));
  }

  ngAfterContentChecked(): void {
    this.changeDedectionRef.detectChanges();
  }
  findMasterEventByConsecutive(consecutive:string){
    return this.eventsMaters.filter(x=>x.consecutive == consecutive);
  }

  setToolbarGrid(arg:Array<string>){
    let toolbar:(ToolbarItems | ItemModel)[];
    toolbar = [{ text: 'Generar', tooltipText: 'Generar', prefixIcon: 'sio-icon ico-generar-automatica', id: 'btnGenerate', align: 'Right' },
      { text: 'Vigencias', tooltipText: 'Vigencias', prefixIcon: 'sio-icon ico-pendientes-01', id: 'btnValidity', align: 'Right' },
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
    let buttons = ['btnNewEventsMasters', 'btnGenerate', 'btnValidity', 'btnLoadEns', 'btnExcelExport'];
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
        this.loginAgent = !this.utilities.isNullOrUndefined(loginAgent) ? loginAgent.companyId : '';
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    
  }

  getClassificationList() {
    try {
      let classificationList = this.typeValuesControllerService.typeValuesFilter(environment.type_values.classificationEvent);
      this.classifications = classificationList.filter(itemClassification => itemClassification.id != environment.excludedClassificationForMaster);
        let classificationListSplit = this.classifications.map(classification => {
          let valueClassification = classification.value.split(" - ");
          return {id: classification.id, description: valueClassification[0]};
        });
        this.classificationList = this.Orderalphabetically(classificationListSplit, 'description');
    } catch (error) {
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    }
  }

  getCauses() {
    try {
      let causes = this.typeValuesControllerService.typeValuesFilter(environment.type_values.causesEventMasters);
      this.causes = causes.map(cause => {
        return {id: cause.id, value: cause.value};
      });
    } catch (error) {
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    }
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
    this.dateEndFilter = this.dateStartFilter > this.dateEndFilter ? this.dateStartFilter : this.dateEndFilter;
  }

  changeEndDateFilter(event) {
    this.dateEndFilter = moment(event).format('MM/DD/YYYY');
  }

  searchEventsMasters() {
    this.loadingScreenService.startLoading();
    let filtersEventsMasters: FiltersEventsMasters = new FiltersEventsMasters();
    filtersEventsMasters.dateFrom = this.dateStartFilter + " 00:00";
    filtersEventsMasters.dateTo = this.dateEndFilter + " 23:59";
    filtersEventsMasters.companyShortNames = !this.utilities.isNullOrUndefined(this.multiselectOperador) ? this.multiselectOperador.value : [];
    filtersEventsMasters.cndClasifications = !this.utilities.isNullOrUndefined(this.multiselectClassification) ? this.multiselectClassification.value : [];
    this.eventsMastersService.getEventsMastersByFilters(filtersEventsMasters)
      .then((dataEventsMasters) => {
        this.loadingScreenService.stopLoading();
        this.eventsMaters = this.setEnsAndSortByDate(dataEventsMasters);
        if(this.dateMasterEvent && this.consecutiveMasterEvent){
          this.onchangeCheck(this.eventsMaters[this.eventsMaters.findIndex(item => item.consecutive == this.consecutiveMasterEvent)]);
          this.validateButtonsGrid();
        }
      })
      .catch((error) => {
        this.loadingScreenService.stopLoading();
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    setTimeout(() => {
      this.grid.clearSelection();
      this.validateButtonsGrid();
    }, 500);
  }

  setEnsAndSortByDate(dataEventsMasters: any): EventsMastersModel[] {
    let dataSort = this.orderEventsByLessDate(dataEventsMasters);
    dataSort.forEach(item => {
      let ensTotal = 0;
      item.masterEventsEnergyNotSupplied.forEach(masterEventsEnergy => {
        ensTotal = Math.round((ensTotal + masterEventsEnergy.ensValue) * 100) / 100;
      });
      item.ensValue = ensTotal;
    });

    return dataSort;
  }

  orderEventsByLessDate(array) {
    let utils = this.utils;
    array.sort(function (a, b) {
      a = utils.convertDateToNumberWithHour(a.date);
      b = utils.convertDateToNumberWithHour(b.date);
      return a - b;
    });
    return array;
  }

  toolbarClick(args: any): void {
    switch(args.item.id) {
      case 'btnNewEventsMasters':
        this.modalCreateOrEditEventsMaster.showModal();
        break;
      case 'btnEditEventsMasters':
        let dataToEdit = this.grid.getSelectedRecords();
        if(dataToEdit.length == 1) {
          this.modalCreateOrEditEventsMaster.showModal(dataToEdit[0]);
        }else {
          this.sioAlertService.alert(this.questionNotification('info', '', 'Debe seleccionar un evento para editarlo', false));
        }
        break;
      case 'btnDeleteEventsMasters':
        this.sioAlertService.alert(this.questionNotification('question', '', '¿Desea eliminar los eventos maestros seleccionados?', true))
        .then(result => {
          if (result.value) {
            this.deleteEvents();
          }
        });
        break;
      case 'btnValidateSelected':
        this.validateEvents();
        break;
      case 'btnExcelExport':
        this.exportQueryToExcel();
        break;
      case 'btnGenerate':
        this.generateAutomaticMasterEvent();
        break;
      case 'btnValidity':
        this.eventMastersValidity.showModal();
        break;
    }
  }

  questionNotification(notification, textTittle, message, confirmation) {
    return new SioAlertModel(
      {
        type: notification,
        title: textTittle,
        text: message,
        showConfirmButton: confirmation
      }
    );
  }

  rowSelectOrDeselect(args: any) {
    this.validateButtonsGrid();
  }

  validateButtonsGrid() {
    if(this.grid.getSelectedRecords().length > 0){
      let buttons = ['btnNewEventsMasters', 'btnEditEventsMasters', 'btnDeleteEventsMasters', 'btnValidateSelected', 'btnGenerate','btnValidity', 'btnLoadEns', 'btnExcelExport']
      this.toolbarOptions = this.setToolbarGrid(buttons);
      setTimeout(() => { this.enableOrDisableButtons(); }, 40);
    }else{
      let buttons = ['btnNewEventsMasters', 'btnGenerate','btnValidity', 'btnLoadEns', 'btnExcelExport']
      this.toolbarOptions = this.setToolbarGrid(buttons);
      setTimeout(() => { this.enableOrDisableButtons(); }, 40);
    }
  }

  clearSearch() {
    this.dateStartFilter = moment(moment(new Date()).subtract(3, 'day')).format('MM/DD/YYYY');
    this.dateEndFilter = moment(moment(new Date()).subtract(3, 'day')).format('MM/DD/YYYY');
    this.startDateFilter.setValue(new Date(this.dateStartFilter));
    this.finishDate.setValue(new Date(this.dateEndFilter));
    this.operadorValue = [];
    this.classificationValue = [];
  }

  collapseCardFilter(): void {
    this.cardFiltersCollapsed = !this.cardFiltersCollapsed;
  }

  createOrEditEvent() {
    this.grid.clearSelection();
    this.searchEventsMasters();
  }

  generateAutomaticMasterEvent() {
    this.loadingScreenService.startLoading();
    this.eventsMastersService.generateAutomaticMasterEvent({'StartDate':moment(new Date(this.dateStartFilter)).format('YYYY-MM-DD 00:00:00'), 'EndDate':moment(new Date(this.dateEndFilter)).format('YYYY-MM-DD 23:59:59')}).subscribe((data) => {
      this.loadingScreenService.stopLoading();
      let dataAlert : any = {
        type : data['created'] ? 'success' : 'info',
        message : data['created'] ? 'Eventos maestros creados con éxito.' : 'Todos los eventos Maestros se encuentran creados para la fecha.'
      } 
      this.sioAlertService.alert(this.questionNotification(dataAlert.type, '', dataAlert.message, false))
        .then(() => {
          this.grid.clearSelection();
          this.searchEventsMasters();
        });
    },
    (error) => {
      this.loadingScreenService.stopLoading();
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    });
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
    let arraysResultForValidate = this.getMasterEventsNoApplyValidate(eventsSelected);
    eventsSelected = arraysResultForValidate['masterEventsToValidate'];
    if(eventsSelected.length > 0) {
      this.loadingScreenService.startLoading();
      this.eventsMastersService.validateEvents(eventsSelected).subscribe(() => {
        this.loadingScreenService.stopLoading();
        let messageMasterEventRejected = "";
        if(arraysResultForValidate['masterEventsRejected'].length > 0){
          messageMasterEventRejected = this.makeMessageMasterEventsRejected(arraysResultForValidate)
        }
        let dataAlert : any = {
          type : arraysResultForValidate['masterEventsRejected'].length == 0 ? 'success' : 'info',
          message : arraysResultForValidate['masterEventsRejected'].length == 0 ? 'Los eventos seleccionados en estado Creado fueron validados con éxito.' : messageMasterEventRejected
        }
        this.sioAlertService.alert(this.questionNotification(dataAlert.type, '', dataAlert.message, false))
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
      let messageMasterEventRejected = "";
      if(arraysResultForValidate['masterEventsRejected'].length > 0){
        messageMasterEventRejected = this.makeMessageMasterEventsRejected(arraysResultForValidate)
      }
      let dataAlert : any = {
        type : arraysResultForValidate['masterEventsRejected'].length == 0 ? 'success' : 'info',
        message : arraysResultForValidate['masterEventsRejected'].length == 0 ? 'No se encontraron eventos en estado Creado para validar.' : messageMasterEventRejected
      }
      this.sioAlertService.alert(this.questionNotification('info', '', dataAlert.message, false));
    }
  }

  makeMessageMasterEventsRejected(arraysResultForValidate){
    const eventsForValidate = arraysResultForValidate['masterEventsToValidate'];
    const eventsRejected = arraysResultForValidate['masterEventsRejected'];
    const masterEventsRejected = eventsRejected.map(x=> x['consecutive']);
    let message:string = "Se validaron con éxito ";
    if(eventsRejected.length > 0){
      const concatMessage : string = this.concatList(masterEventsRejected);
      message = message + eventsForValidate.length + " de " + (eventsForValidate.length + eventsRejected.length) +
      ", los eventos " + concatMessage + " no se validaron porque no tienen acciones asociadas";
    }
    return message
  }

  concatList(list : string[]){
    let message : string = "";
    for(let i=0; i<list.length; i++){
      if(i==0){
        message = message + list[i];
      }else{
        message = message + ((i == list.length -1) ? " y " : ", ") + list[i];
      }
    }
    return message;
  }

  getMasterEventsNoApplyValidate(masterEvents:any[]){
    const masterEventsRejected = masterEvents.filter(x=> x['masterEventsActions'].length == 0 && x['hasENS']);
    const masterEventsToValidate = masterEvents.filter(x => !masterEventsRejected.includes(x));
    const arraysResult = {
      masterEventsToValidate : masterEventsToValidate,
      masterEventsRejected : masterEventsRejected
    };
    return arraysResult;
  }

  /* istanbul ignore next */
  exportQueryToExcel() {
    this.getDataToExcelExport(this.eventsMaters)
      .then((dataExportObject: any) => {
        const wb = XLSX.utils.book_new();
        const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(dataExportObject.dataToExport);

        ws["!cols"] = dataExportObject.colsLength;
        XLSX.utils.book_append_sheet(wb, ws, 'Eventos Maestros');
        XLSX.writeFile(wb, 'Eventos Maestros.xlsx');
      })
      .catch((error) => {
        console.error('error in method getDataToExcelExport', error);
      });
  }

  getDataToExcelExport(dataExportSort) {
    return new Promise((resolve) => {
      let dataToExport: Array<any> = [];
      let colsLength: Array<any> = [];
      let colsWidth = {
        'Consecutivo': { width: 0 },
        'Fecha inicio / hora': { width: 0 },
        'Fecha fin / hora': { width: 0 },
        'Estado': { width: 0 },
        'Clasificación': { width: 0 },
        'Agente': { width: 0 },
        'Descripción': { width: 0 },
        'Valor ENS': { width: 0 },
      };

      dataExportSort.forEach((eventMaster: any) => {
        dataToExport.push({
          'Consecutivo': this.setColumnWidth(colsWidth, 'Consecutivo', eventMaster.consecutive),
          'Fecha inicio / hora': this.setColumnWidth(colsWidth, 'Fecha inicio / hora', moment(eventMaster.date).format('DD/MM/YYYY HH:mm')),
          'Fecha fin / hora': this.setColumnWidth(colsWidth, 'Fecha fin / hora', moment(eventMaster.masterEventAditionalInfo.endDate).format('DD/MM/YYYY HH:mm')),
          'Estado': this.setColumnWidth(colsWidth, 'Estado', eventMaster.statusType.value),
          'Clasificación': this.setColumnWidth(colsWidth, 'Clasificación', eventMaster.cndClassification.value),
          'Agente': this.setColumnWidth(colsWidth, 'Agente', eventMaster.masterEventAditionalInfo.companyShortName),
          'Descripción': this.setColumnWidth(colsWidth, 'Descripción', eventMaster.description),
          'Valor ENS': this.setColumnWidth(colsWidth, 'Valor ENS', eventMaster.ensValue),
        });
      });

      Object.keys(colsWidth).forEach(key => {
        colsLength.push({ wch: colsWidth[key].width + 2 });
      })

      resolve({ "dataToExport": dataToExport, "colsLength": colsLength });
    });

  }

  setColumnWidth(columns: any, columnId: string, valueToValidate: any) {

    columns = this.utilities.isNullOrUndefined(columns) ? {} : columns;

    if (columns[columnId].width <= 0) {
      columns[columnId].width = columnId.length;
    }

    if (!this.utilities.isNullOrUndefined(valueToValidate)) {
      if (valueToValidate.toString()?.length > columns[columnId].width) {
        columns[columnId].width = valueToValidate.toString().length;
      }
    }

    return valueToValidate;
  }
}
