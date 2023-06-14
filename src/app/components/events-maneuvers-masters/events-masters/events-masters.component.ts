import {
  EventsMastersSAEBNoSurpassesGoalComponent
} from './../events-masters-saeb-no-surpasses-goal/events-masters-saeb-no-surpasses-goal.component';
import {AfterContentChecked, ChangeDetectorRef, Component, Input, OnInit, ViewChild} from '@angular/core';
import {MultiSelectComponent} from '@syncfusion/ej2-angular-dropdowns';
import {GridComponent, PageSettingsModel, SearchSettingsModel, ToolbarItems} from '@syncfusion/ej2-angular-grids';
import {ItemModel} from '@syncfusion/ej2-angular-navigations';
import {ActionService} from 'src/app/api/services/sio/action.service';
import {TypeValuesService} from 'src/app/api/services/sio/type-values.service';
import {TypeValuesModel} from 'src/app/model/type-values.model';
import {SioAlertService} from 'src/app/shared/services/sio-alerts.service';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';
import Utilities from 'src/app/utils/utilities';
import {environment} from 'src/environments/environment';
import {CreateEventMasterComponent} from '../create-event-master/create-event-master.component';
import * as moment from 'moment';
import {AuthenticationService} from 'src/app/auth/authentication.service';
import {EventsMastersService} from 'src/app/api/services/sio/events-masters.service';
import {FiltersEventsMasters} from 'src/app/model/filtersEventsMaster.model';
import {EventsMastersModel} from 'src/app/model/event-master.model';
import {LoadingScreenService} from 'src/app/api/services/sio/loading-screen.service';
import {SioAlertModel} from '@shared/model/sio-alert.model';
import * as XLSX from 'xlsx';
import Utils from '@utils/utils';
import {TypeValuesControllerService} from 'src/app/db/controller/typevalues.controller.service';
import {EventsMastersValidityComponent} from '../events-masters-validity/events-masters-validity.component';
import {ModalBulkUploadEnsComponent} from '@components/modal-bulk-upload-ens/modal-bulk-upload-ens.component';
import {MarketService} from '@services/sio/market.service';
import {ErrorEnsFileModel} from '@models/error-ens-file.model';
import {MasterEventsEnergyNotSupplied} from '@models/event-master-EnergyNotSupplied.model';
import {isNullOrUndefined} from '@syncfusion/ej2-base';
import {Guid} from 'guid-typescript';
import {ModalValidateEnsesComponent} from '@components/modal-validate-enses/modal-validate-enses.component';
import {DateComponent} from '@components/date/date.component';
import {ActivatedRoute} from '@angular/router';
import {ManagementTimeEventComponent} from '@components/events-maneuvers-masters/management-time-event/management-time-event.component';

@Component({
  selector: 'events-masters',
  templateUrl: './events-masters.component.html',
  styleUrls: ['./events-masters.component.scss', '../../../../../node_modules/@sio/utility-styleguide/sass/components/_cards.scss']
})
export class EventsMastersComponent implements OnInit, AfterContentChecked {
  @Input() statusEvent;

  /**Filtros de consulta */
  public dateStartFilter: string = moment(moment(new Date()).subtract(3, 'day')).format('MM/DD/YYYY');
  public dateEndFilter: string = moment(moment(new Date()).subtract(3, 'day')).format('MM/DD/YYYY');
  @ViewChild('startDateFilter') public startDateFilter: DateComponent;
  @ViewChild('finishDate') public finishDate: DateComponent;
  @ViewChild('multiselectOperador', {static: false}) public multiselectOperador: MultiSelectComponent;
  @ViewChild('multiselectClassification', {static: false}) public multiselectClassification: MultiSelectComponent;
  @ViewChild('modalBulkUploadEns') public modalBulkUploadEns: ModalBulkUploadEnsComponent;
  @ViewChild('modalValidateEns') public modalValidateEns: ModalValidateEnsesComponent;

  public operadorList: Array<any> = [];
  public classificationList: Array<TypeValuesModel> = [];
  public classifications: Array<TypeValuesModel> = [];

  public operadorValue = [];
  public classificationValue = [];
  public fields = {text: 'description', value: 'id'};

  /** Grid's configuration */
  @ViewChild('grid', {static: false}) public grid: GridComponent;
  public sortOptions = {columns: [{field: 'date', direction: 'Ascending'}]};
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
  @ViewChild(CreateEventMasterComponent, {static: false}) public modalCreateOrEditEventsMaster: CreateEventMasterComponent;
  cardFiltersCollapsed: boolean = false;
  utilities = new Utilities();
  eventsMaters: Array<EventsMastersModel> = [];
  eventsMatersFile: Array<EventsMastersModel> = [];
  causes: { id: string; value: string; }[];
  validated: any;
  loginAgent: string = '';
  user: any;
  agents: Array<any> = [];
  utils: any;
  private sioAlert: any;
  marketList: Array<any> = [];
  typeList: Array<any> = [];
  errorInFile: Array<ErrorEnsFileModel> = [];
  ensesToCreate: Array<MasterEventsEnergyNotSupplied> = [];
  ensesInFile: Array<any> = [];
  filtersEventsMasters: FiltersEventsMasters = new FiltersEventsMasters();

  @ViewChild(EventsMastersValidityComponent, {static: false}) public eventMastersValidity: EventsMastersValidityComponent;
  @ViewChild(EventsMastersSAEBNoSurpassesGoalComponent, {static: false}) public eventMastersSAEBNoSurpasses: EventsMastersSAEBNoSurpassesGoalComponent;

  @ViewChild(ManagementTimeEventComponent) public $managementTimeEvent: ManagementTimeEventComponent;
  dateMasterEvent: any;
  consecutiveMasterEvent: any;

  constructor(private actionService: ActionService,
              private typeValuesService: TypeValuesService,
              private sioAlertService: SioAlertService,
              private auth: AuthenticationService,
              private eventsMastersService: EventsMastersService,
              private loadingScreenService: LoadingScreenService,
              private typeValuesControllerService: TypeValuesControllerService,
              private marketService: MarketService,
              private route: ActivatedRoute, private changeDedectionRef: ChangeDetectorRef) {
    this.sioAlert = new sioAlertMessage(sioAlertService);
    this.utils = new Utils;
  }

  ngOnInit() {
    this.user = this.auth.user();
    this.validated = this.auth.objectPermissions();
    this.setGridConf();
    this.getAgents();
    this.getClassificationList();
    this.getCauses();
    const dateMasterEvent = this.route.snapshot.paramMap.get('dateMasterEvent');
    const consecutiveMasterEvent = this.route.snapshot.paramMap.get('consecutiveMasterEvent');
    this.dateMasterEvent = this.route.snapshot.paramMap.get('dateMasterEvent');
    this.consecutiveMasterEvent = this.route.snapshot.paramMap.get('consecutiveMasterEvent');
    if (dateMasterEvent && consecutiveMasterEvent) {
      this.dateStartFilter = moment(moment(new Date(dateMasterEvent))).format('MM/DD/YYYY');
      this.dateEndFilter = moment(moment(new Date(dateMasterEvent))).format('MM/DD/YYYY');
    }
    this.searchEventsMasters();
    this.getMarketList();
    this.getTypeEnsList();
  }

  onchangeCheck(eventMaster) {
    const indexEventMaster = this.eventsMaters.findIndex(item => item.id == eventMaster.id);
    const checkValue = !this.eventsMaters[indexEventMaster]['selected'];
    this.eventsMaters[indexEventMaster]['selected'] = checkValue;
    eventMaster = this.eventsMaters[indexEventMaster];
    let masterEventsselected = this.grid.getSelectedRecords();
    if (checkValue) {
      masterEventsselected = masterEventsselected.concat([indexEventMaster]);
    } else {
      masterEventsselected = masterEventsselected.filter(x => x['id'] != eventMaster.id);
    }
    let selecteds = masterEventsselected.map(x => {
      if (typeof x !== 'number') {
        return this.eventsMaters.findIndex(item => item.id == x['id']);
      }
      return parseInt(x + '');
    });
    selecteds = JSON.parse(JSON.stringify(selecteds));
    setTimeout(() => {
      this.grid.selectRows(selecteds);
    }, 500);
    this.eventsMaters = JSON.parse(JSON.stringify(this.eventsMaters));
  }

  ngAfterContentChecked(): void {
    this.changeDedectionRef.detectChanges();
  }

  findMasterEventByConsecutive(consecutive: string) {
    return this.eventsMaters.filter(x => x.consecutive == consecutive);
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
    ];
    if (['SIO_OP_Administrador_XM', 'SIO_OP_Analista_XM'].some(a => a === this.user.rolSelected)) {
      toolbar.push({text: 'Añadir', tooltipText: 'Añadir', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewEventsMasters', align: 'Left'},
        {text: 'Editar', tooltipText: 'Editar', prefixIcon: 'sio-icon ico-editar', id: 'btnEditEventsMasters', align: 'Left'},
        {text: 'Eliminar', tooltipText: 'Eliminar', prefixIcon: 'sio-icon ico-eliminar', id: 'btnDeleteEventsMasters', align: 'Left'},
        {
          text: 'Validar seleccionados', tooltipText: 'Validar seleccionados', prefixIcon: 'sio-icon ico-enviado',
          id: 'btnValidateSelected', align: 'Left'
        },
        {text: 'Generar', tooltipText: 'Generar', prefixIcon: 'sio-icon ico-generar-automatica', id: 'btnGenerate', align: 'Right'}
      );
      if (['SIO_OP_Administrador_XM'].some(a => a === this.user.rolSelected)) {
        toolbar.push({
          text: 'Eventos SAEB', tooltipText: 'Evento SAEB', prefixIcon: 'sio-icon ico-generar-automatica'
          , id: 'btnSAEBEvent', align: 'Right'
        });
      }
      toolbar.push({
        text: 'Vigencias',
        tooltipText: 'Vigencias',
        prefixIcon: 'sio-icon ico-pendientes-01',
        id: 'btnValidity',
        align: 'Right'
      });
      toolbar.push({
        text: 'Cargar ENS',
        tooltipText: 'Cargar ENS',
        prefixIcon: 'sio-icon ico-carga-energia-no-suministrada',
        id: 'btnLoadEns',
        align: 'Right'
      });
    } else {
      toolbar.push({
        text: 'Visualizar',
        tooltipText: 'Visualizar',
        prefixIcon: 'sio-icon ico-editar',
        id: 'btnEditEventsMasters',
        align: 'Left'
      });
    }
    return toolbar.filter(item => arg.some(a => a === item['id']));
  }

  setGridConf() {
    this.filter = {type: 'Excel'};
    this.selectionSettings = {persistSelection: true, type: 'Multiple', checkboxOnly: true};
    this.pageSettings = {pageSizes: true, pageSize: 20};
    this.searchSettings = {fields: ['consecutive'], operator: 'contains', ignoreCase: true};
    this.filterSettings = {type: 'Menu'};
    let buttons = ['btnNewEventsMasters', 'btnGenerate', 'btnSAEBEvent', 'btnValidity', 'btnLoadEns', 'btnExcelExport'];
    this.formatoptions = {type: 'dateTime', format: 'dd/MM/y HH:mm'};
    this.toolbarOptions = this.setToolbarGrid(buttons);
  }

  dataBound(event) {
    this.enableOrDisableButtons();
  }

  /* istanbul ignore next */
  enableOrDisableButtons() {
    if (!this.validated.EVM_CREAR_EVENTO_MAESTRO) {
      this.grid.toolbarModule.enableItems(['btnNewEventsMasters'], false);
    } else {
      this.grid.toolbarModule.enableItems(['btnNewEventsMasters'], true);
    }
  }

  openbulkUploadEnsModal() {
    this.modalBulkUploadEns.showModal();
  }

  getAgents() {
    this.actionService.getFilterOptions()
      .then((data) => {
        data.companies.forEach(companyItem => {
          if (companyItem.companyShortName != '') {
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
        let valueClassification = classification.value.split(' - ');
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
    array.sort(function(a, b) {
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
    filtersEventsMasters.dateFrom = this.dateStartFilter + ' 00:00';
    filtersEventsMasters.dateTo = this.dateEndFilter + ' 23:59';
    filtersEventsMasters.companyShortNames = !this.utilities.isNullOrUndefined(this.multiselectOperador) ? this.multiselectOperador.value : [];
    filtersEventsMasters.cndClasifications = !this.utilities.isNullOrUndefined(this.multiselectClassification) ? this.multiselectClassification.value : [];
    this.eventsMastersService.getEventsMastersByFilters(filtersEventsMasters)
      .then((dataEventsMasters) => {
        this.loadingScreenService.stopLoading();
        this.eventsMaters = this.setEnsAndSortByDate(dataEventsMasters);
        setTimeout(() => {
          this.grid.clearSelection();
          this.validateButtonsGrid();
        }, 500);
        if (this.dateMasterEvent && this.consecutiveMasterEvent) {
          this.onchangeCheck(this.eventsMaters[this.eventsMaters.findIndex(item => item.consecutive == this.consecutiveMasterEvent)]);
          this.validateButtonsGrid();
        }
      })
      .catch((error) => {
        this.loadingScreenService.stopLoading();
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });

    this.filtersEventsMasters = filtersEventsMasters;
  }

  loadAllEvents() {
    this.loadingScreenService.startLoading();
    this.eventsMastersService.getAllMasterEventsByFilters(this.filtersEventsMasters)
      .then((dataEventsMasters) => {
        this.eventsMatersFile = this.setEnsAndSortByDate(dataEventsMasters);
        this.loadingScreenService.stopLoading();
      })
      .catch((error) => {
        this.loadingScreenService.stopLoading();
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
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
    array.sort(function(a, b) {
      a = utils.convertDateToNumberWithHour(a.date);
      b = utils.convertDateToNumberWithHour(b.date);
      return a - b;
    });
    return array;
  }

  toolbarClick(args: any): void {
    switch (args.item.id) {
      case 'btnNewEventsMasters':
        this.modalCreateOrEditEventsMaster.showModal();
        break;
      case 'btnEditEventsMasters':
        let dataToEdit = this.grid.getSelectedRecords();
        if (dataToEdit.length == 1) {
          this.modalCreateOrEditEventsMaster.showModal(dataToEdit[0]);
        } else {
          const textEdit = this.validated.EVM_CREAR_EVENTO_MAESTRO ? 'editarlo' : 'visualizarlo';
          this.sioAlertService.alert(this.questionNotification('info', '', 'Debe seleccionar un evento para ' + textEdit, false));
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
      case 'btnLoadEns':
        if (this.eventsMatersFile.length == 0) {
          this.loadAllEvents();
        }
        this.openbulkUploadEnsModal();
        break;
      case 'btnSAEBEvent':
        this.eventMastersSAEBNoSurpasses.showModalMasterEventSAEB();
        console.log('Funciona boton');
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
    if (this.grid.getSelectedRecords().length > 0) {
      let buttons = ['btnNewEventsMasters', 'btnEditEventsMasters', 'btnDeleteEventsMasters', 'btnValidateSelected', 'btnGenerate', 'btnSAEBEvent', 'btnValidity', 'btnLoadEns', 'btnExcelExport'];
      this.toolbarOptions = this.setToolbarGrid(buttons);
      setTimeout(() => {
        this.enableOrDisableButtons();
      }, 40);
    } else {
      let buttons = ['btnNewEventsMasters', 'btnGenerate', 'btnSAEBEvent', 'btnValidity', 'btnLoadEns', 'btnExcelExport'];
      this.toolbarOptions = this.setToolbarGrid(buttons);
      setTimeout(() => {
        this.enableOrDisableButtons();
      }, 40);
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
    this.eventsMastersService.generateAutomaticMasterEvent({
      'StartDate': moment(new Date(this.dateStartFilter)).format('YYYY-MM-DD 00:00:00'),
      'EndDate': moment(new Date(this.dateEndFilter)).format('YYYY-MM-DD 23:59:59')
    }).subscribe((data) => {
        this.loadingScreenService.stopLoading();
        let dataAlert: any = {
          type: data['created'] ? 'success' : 'info',
          message: data['created'] ? 'Eventos maestros creados con éxito.' : 'Todos los eventos Maestros se encuentran creados para la fecha.'
        };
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
    if (eventsSelected.length > 0) {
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
    } else {
      this.sioAlertService.alert(this.questionNotification('info', '', 'No se permite borrar eventos en estado validado.', false));
    }
  }

  makeAlertResultValidateEvents(arraysResultForValidate, messageDefault: string) {
    let messageMasterEventRejected = '';
    if (arraysResultForValidate['masterEventsRejected'].length > 0) {
      messageMasterEventRejected = this.makeMessageMasterEventsRejected(arraysResultForValidate);
    }
    return {
      type: arraysResultForValidate['masterEventsRejected'].length == 0 ? 'success' : 'info',
      message: arraysResultForValidate['masterEventsRejected'].length == 0 ? messageDefault : messageMasterEventRejected
    };
  }

  validateEvents() {
    let eventsSelected = this.grid.getSelectedRecords().filter(itemEvent => itemEvent['statusTypeId'] == environment.statusForEventMaster.created);
    let arraysResultForValidate = this.getMasterEventsNoApplyValidate(eventsSelected);
    eventsSelected = arraysResultForValidate['masterEventsToValidate'];
    if (eventsSelected.length > 0) {
      this.loadingScreenService.startLoading();
      this.eventsMastersService.validateEvents(eventsSelected).subscribe(() => {
          this.loadingScreenService.stopLoading();
          const dataAlert = this.makeAlertResultValidateEvents(arraysResultForValidate, 'Los eventos seleccionados en estado Creado fueron validados con éxito.');
          this.sioAlertService.alert(this.questionNotification(dataAlert['type'], '', dataAlert['message'], false))
            .then(() => {
              this.grid.clearSelection();
              this.searchEventsMasters();
            });
        },
        (error) => {
          this.loadingScreenService.stopLoading();
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    } else {
      const dataAlert = this.makeAlertResultValidateEvents(arraysResultForValidate, 'No se encontraron eventos en estado Creado para validar.');
      this.sioAlertService.alert(this.questionNotification('info', '', dataAlert.message, false));
    }
  }

  makeMessageMasterEventsRejected(arraysResultForValidate) {
    const eventsForValidate = arraysResultForValidate['masterEventsToValidate'];
    const eventsRejected = arraysResultForValidate['masterEventsRejected'];
    const masterEventsRejected = eventsRejected.map(x => x['consecutive']);
    let message: string = 'Se validaron con éxito ';
    if (eventsRejected.length > 0) {
      const concatMessage: string = this.concatList(masterEventsRejected);
      message = message + eventsForValidate.length + ' de ' + (eventsForValidate.length + eventsRejected.length) +
        ', los eventos ' + concatMessage + ' no se validaron porque no tienen acciones asociadas';
    }
    return message;
  }

  concatList(list: string[]) {
    let message: string = '';
    for (let i = 0; i < list.length; i++) {
      if (i == 0) {
        message = message + list[i];
      } else {
        message = message + ((i == list.length - 1) ? ' y ' : ', ') + list[i];
      }
    }
    return message;
  }

  getMasterEventsNoApplyValidate(masterEvents: any[]) {
    const masterEventsRejected = masterEvents.filter(x => x['masterEventsActions'].length > 0 && (x['masterEventAditionalInfo']['hasENS'] !== undefined && x['masterEventAditionalInfo']['hasENS']));
    const masterEventsToValidate = masterEvents.filter(x => !masterEventsRejected.includes(x));
    return {
      masterEventsToValidate: masterEventsToValidate,
      masterEventsRejected: masterEventsRejected
    };
  }

  /* istanbul ignore next */
  exportQueryToExcel() {
    this.getDataToExcelExport(this.eventsMaters)
      .then((dataExportObject: any) => {
        const wb = XLSX.utils.book_new();
        const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(dataExportObject.dataToExport);

        ws['!cols'] = dataExportObject.colsLength;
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
        'Consecutivo': {width: 0},
        'Fecha inicio / hora': {width: 0},
        'Fecha fin / hora': {width: 0},
        'Estado': {width: 0},
        'Clasificación': {width: 0},
        'Agente': {width: 0},
        'Descripción': {width: 0},
        'Valor ENS': {width: 0},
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
        colsLength.push({wch: colsWidth[key].width + 2});
      });

      resolve({'dataToExport': dataToExport, 'colsLength': colsLength});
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

  getMarketList() {
    this.marketService.getAllMarketList()
      .then((data) => {
        this.marketList = data;
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  getTypeEnsList() {
    try {
      this.typeList = this.typeValuesControllerService.typeValuesFilter(environment.type_values.ensTypes);
    } catch (error) {
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    }
  }

  ensFileEvent(ensInFile: Array<any>) {
    this.ensesInFile = ensInFile;
    var promises = [];
    this.loadingScreenService.startLoading();
    this.errorInFile = [];
    this.ensesToCreate = [];
    let columnsComplete = this.contColumnsInFile(ensInFile);
    if (columnsComplete != '') {
      this.loadingScreenService.stopLoading();
      this.MessageErrorOrSuccessAlert('El archivo contiene una o mas filas incompletas en las filas ' + columnsComplete + '.', 'error', '', 'text');
    } else {
      for (let i = 1; i < ensInFile.length; i++) {
        let error = new ErrorEnsFileModel();
        this.errorInFile.push(error);
        let ensToCreate = new MasterEventsEnergyNotSupplied();
        ensToCreate.id = Guid.create().toString();
        this.ensesToCreate.push(ensToCreate);
        for (let j = 0; j < ensInFile[i].length; j++) {
          promises.push(
            this[environment.methodsForLoadFile[j]](ensInFile[i][j], i - 1)
              .then((objectError) => {
                this.errorInFile[objectError.position][objectError.parameter] = objectError.message;
              })
          );
        }
      }

      Promise.all(promises).then(() => {
        if (!this.utilities.isNullOrUndefined(this.errorInFile.find(itemError => Object.values(itemError).some(itemValue => itemValue != '0K')))) {
          this.loadingScreenService.stopLoading();
          this.modalBulkUploadEns.closeModal();
          this.validateEnsesInFile(this.ensesToCreate);
        }
      });
    }
  }

  validateEnsesInFile(enses) {
    return new Promise(resolve => {
      let promises = [];
      let ensesCreate = new Array<MasterEventsEnergyNotSupplied>();
      for (let ens of enses) {
        var removeIncompleteEnses = ((!isNullOrUndefined(ens.id) && ens.id != '')
          && (!isNullOrUndefined(ens.eventId) && ens.eventId != '')
          && (!isNullOrUndefined(ens.ensTypeId) && ens.ensTypeId != '')
          && (!isNullOrUndefined(ens.ensValue) && ens.ensValue != '')
          && (!isNullOrUndefined(ens.pensValue) && ens.pensValue != '')
          && (!isNullOrUndefined(ens.marketId) && ens.marketId != '')
          && (!isNullOrUndefined(ens.marketInitials) && ens.marketInitials != '')
          && (!isNullOrUndefined(ens.marketName) && ens.marketName != '')
          && (!isNullOrUndefined(ens.period) && ens.period != '')
          && (!isNullOrUndefined(ens.publicationDate) && ens.publicationDate != ''));

        if (removeIncompleteEnses) {
          ensesCreate.push(ens);
        }
      }

      Promise.all(promises).then(() => {
        if (ensesCreate.length != 0) {
          this.eventsMastersService.addMasterEvents(ensesCreate).subscribe(data => {
              this.loadingScreenService.stopLoading();
              return new Promise(() => {
                if (this.ensesInFile.length - 1 == data.length) {
                  this.MessageErrorOrSuccessAlert('El archivo fue cargado exitosamente.', 'success', '', 'text');
                } else {
                  this.modalValidateEns.showModal(this.errorInFile, data.length);
                }
                resolve(data);
              });
            },
            (error) => {
              this.loadingScreenService.stopLoading();
            }
          );
          resolve(ensesCreate);
        } else {
          this.modalValidateEns.showModal(this.errorInFile, 0);
        }
      });
    });
  }

  contColumnsInFile(ens) {
    let contColumns = [];
    ens.forEach((itemGeneration, i) => {
      if (itemGeneration.length != 6) {
        contColumns.push(i + 1);
      }
    });
    let filesIncomplete = '';
    if (contColumns.length > 0) {
      contColumns.forEach((item, i) => {
        if (i == (contColumns.length - 1) && filesIncomplete != '') {
          filesIncomplete = filesIncomplete + ' y ' + (item);
        } else if (filesIncomplete != '') {
          filesIncomplete = filesIncomplete + ', ' + (item);
        } else {
          filesIncomplete = filesIncomplete + (item);
        }
      });
    }
    return filesIncomplete;
  }

  MessageErrorOrSuccessAlert(message: string, typeAlert: string, titleAlert: string, ModeMessageAlert: string) {
    const alertModel = new SioAlertModel(
      {
        type: typeAlert,
        title: titleAlert,
        text: ModeMessageAlert == 'text' ? message : undefined,
        html: ModeMessageAlert == 'html' ? message : undefined
      }
    );
    this.sioAlertService.alert(alertModel);
  }

  validateEvent(consecutiveEvent, position) {
    return new Promise((resolve) => {
      let posibleErrors = environment.errorsInFileByField.find(itemError => itemError.method == 'validateEvent').errors;
      let eventItem = this.eventsMatersFile.find(itemList => itemList.consecutive == consecutiveEvent);
      let errorInFile = posibleErrors[0];

      if (!isNullOrUndefined(eventItem)) {
        if (eventItem.statusTypeId.toLowerCase() != environment.StatusTypeIdValidated.toLocaleLowerCase()) {
          errorInFile = posibleErrors[3];
        } else {
          let duplicateEvent = this.ensesToCreate.find(item => item.eventId == eventItem.id);
          let typeEnsAffected = this.typeList.find(x => x.value == 'Afectado');
          let typeEnsCause = this.typeList.find(x => x.value == 'Causante');
          if (isNullOrUndefined(duplicateEvent) && eventItem.masterEventsEnergyNotSupplied.length == 0) {
            this.ensesToCreate[position].ensTypeId = typeEnsCause.id;
          } else {
            this.ensesToCreate[position].ensTypeId = typeEnsAffected.id;
          }
          this.ensesToCreate[position].eventId = eventItem.id;
        }
      } else {
        errorInFile = consecutiveEvent == '' ? posibleErrors[2] : posibleErrors[1];
      }

      resolve({position: position, parameter: 'Event', message: errorInFile});
    });
  }

  validateMc(market, position) {
    return new Promise((resolve) => {
      let posibleErrors = environment.errorsInFileByField.find(itemError => itemError.method == 'validateMc').errors;
      let marketItem = this.marketList.find(itemList => itemList.compania == market);
      let errorInFile = posibleErrors[0];

      if (!isNullOrUndefined(marketItem)) {
        this.ensesToCreate[position].marketId = marketItem.objID1;
        this.ensesToCreate[position].marketName = marketItem.compania;
        this.ensesToCreate[position].marketInitials = marketItem.sigla;
      } else {
        errorInFile = market == '' ? posibleErrors[2] : posibleErrors[1];
      }

      resolve({position: position, parameter: 'MC', message: errorInFile});
    });
  }

  validatePeriod(period, position) {
    return new Promise((resolve) => {
      let posibleErrors = environment.errorsInFileByField.find(itemError => itemError.method == 'validatePeriod').errors;
      let errorInFile = posibleErrors[0];

      var regex = /(\d+)/g;
      var p = String(period).match(regex);

      if (!isNullOrUndefined(p) && (Number(p) <= 24 && Number(p) > 0)) {
        this.ensesToCreate[position].period = Number(p).toString();
      } else {
        errorInFile = period == '' ? posibleErrors[2] : posibleErrors[1];
      }

      resolve({position: position, parameter: 'Period', message: errorInFile});
    });
  }

  validatePens(pens, position) {
    return new Promise((resolve) => {
      let posibleErrors = environment.errorsInFileByField.find(itemError => itemError.method == 'validatePens').errors;
      let errorInFile = posibleErrors[0];

      let ep = new RegExp('^[0-9]+|(,|.)[0-9]+$');
      if (ep.test(pens)) {
        this.ensesToCreate[position].pensValue = Number(pens.toString().replace(',', '.'));
      } else {
        errorInFile = pens == '' ? posibleErrors[2] : posibleErrors[1];
      }

      resolve({position: position, parameter: 'PENS', message: errorInFile});
    });
  }

  validateEns(ens, position) {
    return new Promise((resolve) => {
      let posibleErrors = environment.errorsInFileByField.find(itemError => itemError.method == 'validateEns').errors;
      let errorInFile = posibleErrors[0];

      let ep = new RegExp('^[0-9]+|(,|.)[0-9]+$');
      if (ep.test(ens)) {
        this.ensesToCreate[position].ensValue = Number(ens.toString().replace(',', '.'));
      } else {
        errorInFile = ens == '' ? posibleErrors[2] : posibleErrors[1];
      }

      resolve({position: position, parameter: 'ENS', message: errorInFile});
    });
  }

  validateDate(date, position) {
    return new Promise((resolve) => {
      let posibleErrors = environment.errorsInFileByField.find(itemError => itemError.method == 'validateDate').errors;
      let errorInFile = posibleErrors[0];

      let ep = /^(0[1-9]|[1-2]\d|3[01])(\/)(0[1-9]|1[012])\2(\d{4})$/;
      var dateValue = String(date).split(' ');
      let epHour = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/;

      if (!isNullOrUndefined(dateValue) && dateValue.length == 2) {
        if (ep.test(dateValue[0]) && epHour.test(dateValue[1])) {
          let dateToCreate = dateValue[0].split('/');
          this.ensesToCreate[position].publicationDate = dateToCreate[2] + '-' + dateToCreate[1] + '-' + dateToCreate[0] + ' ' + dateValue[1];
        } else {
          errorInFile = date == '' ? posibleErrors[2] : posibleErrors[1];
        }
      } else {
        errorInFile = posibleErrors[1];
      }

      resolve({position: position, parameter: 'Publication date', message: errorInFile});
    });
  }

  showModalAfterValidate() {
    this.modalBulkUploadEns.showModal();
  }

  showModalManagementTime(data) {
    this.$managementTimeEvent.showModal(data);
  }

  showButtonIsSeguimiento(data) {
    const today = moment();
    const tomorrow = moment().add(1, 'day');
    switch (true) {
      case moment(data.timeConsultAgent).isBefore(tomorrow, 'day'):
        return true;
        break;
      case moment(data.timeModifications).isBefore(tomorrow, 'day'):
        return true;
        break;
      case moment(data.timeReportModification).isBefore(tomorrow, 'day'):
        return true;
        break;
      case moment(data.timeRequestAgent).isBefore(tomorrow, 'day'):
        return true;
        break;
      case moment(data.timeUncomfortableAgent).isBefore(tomorrow, 'day'):
        return true;
        break;
      default:
        // Handle the default case here
        break;
    }
    return false;
  }

  getDataIsSeguimiento(data) {
    let responseData = '';
    const today = moment();
    const tomorrow = moment().add(1, 'day');

    switch (true) {
      case moment(data.timeConsultAgent).isBefore(tomorrow, 'day'):
        responseData = data.timeConsultAgent;
        break;
      case moment(data.timeModifications).isBefore(tomorrow, 'day'):
        responseData = data.timeModifications;
        break;
      case moment(data.timeReportModification).isBefore(tomorrow, 'day'):
        responseData = data.timeReportModification;
        break;
      case moment(data.timeRequestAgent).isBefore(tomorrow, 'day'):
        responseData = data.timeRequestAgent;
        break;
      case moment(data.timeUncomfortableAgent).isBefore(tomorrow, 'day'):
        responseData = data.timeUncomfortableAgent;
        break;
      default:
        // Handle the default case here
        break;
    }
    return responseData;
  }

  protected readonly moment = moment;
}
