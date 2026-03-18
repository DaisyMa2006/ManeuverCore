import {Component, OnInit, ViewChild, ViewContainerRef, Inject, ElementRef, Input, NgZone, QueryList, ViewChildren} from '@angular/core';
import {
  PageService, PageSettingsModel, SearchSettingsModel, GridComponent, RowSelectEventArgs,
  SelectionSettingsModel, EditService, ToolbarItems,
  ToolbarService, SaveEventArgs, SelectionService
} from '@syncfusion/ej2-angular-grids';
import {ElementModel} from '../../../model/element.model';
import utils from '../../../utils/utils';
import {environment} from '../../../../environments/environment';
import {TypeValuesModel} from '../../../model/type-values.model';
import {EventsService} from '../../../api/services/sio/events.service';
import {DialogComponent} from '@syncfusion/ej2-angular-popups';
import {EmitType} from '@syncfusion/ej2-base';
import {DatePipe} from '@angular/common';
//Services
import {SignalRService} from 'src/app/events/signalr.service';
import {ElementControllerService} from '../../../db/controller/element.controller.service';
import {EventsModel} from 'src/app/model/events.model';
//Events
import Utilities from 'src/app/utils/utilities';
import {FlowModel} from 'src/app/model/Flow.model';
import {FlowService} from '../../../api/services/sio/flow.service';
import {Router} from '@angular/router';
import {AuthenticationService} from 'src/app/auth/authentication.service';
import {ModalFlowsComponent} from 'src/app/components/modal-flows/modal-flows.component';
import UtilsSecuences from '../../../utils/utilsSecuences';
import {SioAlertService} from 'src/app/shared/services/sio-alerts.service';
import {SioAlertModel} from 'src/app/shared/model/sio-alert.model';
import {ClickEventArgs, ItemModel} from '@syncfusion/ej2-angular-navigations';
import {CreateEventModalComponent} from 'src/app/components/events-maneuvers-masters/create-event-modal/create-event-modal.component';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';
import {LoadingScreenService} from 'src/app/api/services/sio/loading-screen.service';
import {ManeuversService} from 'src/app/api/services/sio/maneuvers.service';
import * as moment from 'moment';
import {DropdownlistComponent} from '@components/dropdownlist/dropdownlist.component';
import {Guid} from 'guid-typescript';
import {ActionsTemporaryModel} from '@models/ActionsTemporary.model';
import {ActionsTemporaryService} from '@services/sio/actionTemporary.service';
import {DatetimeKendoComponent} from '@shared/components/datetimeKendo/datetime.component';
import {ManeuverInputModeComponent} from '../maneuver-input-mode/maneuver-input-mode.component';
import {CreateManeuverAutomaticComponent} from '../create-maneuver-automatic/create-maneuver-automatic.component';
import {TypeValuesControllerService} from 'src/app/db/controller/typevalues.controller.service';
import * as XLSX from 'xlsx';
import { ElementsService } from '@services/sio/elements.service';

declare var require: any;
const $ = require('jquery');

@Component({
  selector: 'events-maneuvers',
  templateUrl: './events-maneuvers.component.html',
  styleUrls: ['./events-maneuvers.component.css', '../../../../../node_modules/@sio/utility-styleguide/sass/components/_cards.scss'],
  providers: [ToolbarService, EditService, PageService, SelectionService],
})
export class EventsManeuversComponent implements OnInit {
  @Input() statusEvent;
  validateButtonsActions = true;
  enableButtonsTemporal = true;
  utils = new utils();

  /**
   * Define formulario de acciones en eventos
   */
  @ViewChildren('listElements') public $listElements: QueryList<DropdownlistComponent>;
  @ViewChild('listActionsOne') public $listActionsOne: DropdownlistComponent;
  @ViewChild('listActionsTwo') public $listActionsTwo: DropdownlistComponent;
  /**
   * Elementos del modal de eventos
   */
  public modeEdition = false;
  public toolbar: (ToolbarItems | ItemModel)[];
  public editSettings: Object;
  public selectedEvents;
  public editparams: Object;
  elementsEvents = [];
  tittleConsecutive: any;
  /**
   * Formulario de registro de eventos
   */
  @ViewChild('modalFlow') public modalFlow: ModalFlowsComponent;
  utilsSecuences = new UtilsSecuences();
  utilities = new Utilities();
  eventManeuvers: any;
  startDate = this.utils.convertDate(this.utils.getDateWithoutHours()).slice(0, 10);
  elementId: string;
  element: ElementModel;
  flow = new FlowModel();
  description: string;
  statusTypeId: string;
  statusType: TypeValuesModel;
  eventTypeId: string;
  eventType: TypeValuesModel;
  causeTypeId: string;
  causeType: TypeValuesModel;
  consecutive: string;
  detailedCauses: Array<any> = [];
  classificationList: Array<TypeValuesModel> = [];
  statusCauseValue: string;
  elementsNow: string;
  elements: Array<any> = [];
  elementSelected: Array<any> = [];
  causeTypes: string;
  eventTypes: string;
  eventDescription: string;
  user: any;

  notification: boolean = false;
  eventsNotDelete: string = '';
  messageDelete: string = '';
  validateDelete: any = null;

  public dateNow = this.utils.convertDateWithHours(new Date());
  /**
   * Viewchilds de componentes fecha
   */
  @ViewChild('instruction') public $instruction: DatetimeKendoComponent;
  @ViewChild('occurence') public $occurence: DatetimeKendoComponent;
  @ViewChild('confirmation') public $confirmation: DatetimeKendoComponent;
  @ViewChild('instructionTwo') public $instructionTwo: DatetimeKendoComponent;
  @ViewChild('occurenceTwo') public $occurenceTwo: DatetimeKendoComponent;
  @ViewChild('confirmationTwo') public $confirmationTwo: DatetimeKendoComponent;
  /**
   * Carga datos grid
   */
  @ViewChild('grid') public grid: GridComponent;
  pageSettings: PageSettingsModel;
  searchSettings: SearchSettingsModel;
  toolbarOptions: ToolbarItems[];
  selectionSettings: SelectionSettingsModel;
  public sortOptions = {columns: [{field: 'date', direction: 'Descending'}]};
  filter;
  eventsData: Array<any> = [];
  dateCause;
  /*---------------*/
  id: number;
  title = 'Maniobras';
  isDirty = false;
  statusValue;
  typeValue;
  messageError;
  stateEventError;
  cardFiltersCollapsed: boolean = false;
  stateDateError;
  stateCauseError;
  data: Array<any> = [];
  date = this.utils.convertDate(this.utils.getDateWithoutHours()).slice(0, 10);
  filterSettings;
  model: EventsModel;
  stateNow;
  dateFilter: any = null;
  eventCategories: Array<any> = [];
  deleteFlag: boolean = false;
  public dataMessage = {
    'message': '',
    'class': '',
    'visibility': false
  };
  eventsFilter: EventsModel = new EventsModel();
  search: any = {
    'text': '',
    'backwardStartRed': '',
    'backwardEndRed': '',
    'backwardStartYellow': '',
    'backwardEndYellow': ''
  };
  descriptionFlow: string = '';
  descriptionFlowAditional: string = '';
  public dateStart: Date;
  public dateEnd: Date;
  public minDateFilter: Date;
  public maxDateFilter: Date;
  // Lista de evento
  @ViewChild('listEvents') $listEvents: DropdownlistComponent;

  // Activa modal de notificación de error
  public aceptBtnClick: EmitType<object> = () => {
    this.modalNotification.hide();
  };
  @ViewChild(EventsManeuversComponent, {static: true} as any) maneu: ElementRef;
  //Propiedades del modal de notificación
  @ViewChild('createEvent') $createEventModal: CreateEventModalComponent;
  public modalNotification: DialogComponent;
  public isModal: boolean = true;
  public showCloseIcon = true;
  public animationSettings = {effect: 'None'};
  public tittleNotification = 'Notificación';
  public heightModal = '30%';
  public widthModal = '30%';
  public messageNotification: string;
  public aceptButtons = [{click: this.aceptBtnClick.bind(this), buttonModel: {content: 'Aceptar', isPrimary: true}}];
  validated: any;
  height = {
    eventos: 350
  };
  message: string;
  private sioAlert: any;
  searchElements: any;
  actionsEvents: { id: string; typeId: string; value: string; description: string; }[];
  edition: boolean = false;
  changeErrorTime: boolean = false;
  saveActionsDefault: boolean = true;

  /**VieChilds para creación de secuencias de maniobra */
  @ViewChild('maneuverModeInput') maneuverModeInput: ManeuverInputModeComponent;
  @ViewChild('maneuverAutomatic') maneuverAutomatic: CreateManeuverAutomaticComponent;
  searchEventByElements: any;
  listEventsClone: any;
  elementEventClone: any = null;
  event: any;
  countActons: number;
  actionsInEventClone: any[] = [];

  constructor(private signalRService: SignalRService,
              private elementsService: ElementsService,
              private maneuversService: ManeuversService,
              private actionsTemporaryService: ActionsTemporaryService,
              private elementControllerService: ElementControllerService,
              private typeValuesControllerService: TypeValuesControllerService,
              private eventManerversControllerService: EventsService,
              private auth: AuthenticationService,
              private datePipe: DatePipe,
              private flowService: FlowService,
              private router: Router,
              private sioAlertService: SioAlertService,
              private loadingScreenService: LoadingScreenService,
              private ngZone: NgZone,
              @Inject(ViewContainerRef) private viewContainerRef?: ViewContainerRef) {
    this.sioAlert = new sioAlertMessage(sioAlertService);

  }

  ngOnInit() {
    localStorage.removeItem('dateElementsVig');
    this.validated = this.auth.objectPermissions();
    this.getAllElements();
    this.loadEventCategories();
    this.loadDetailedCauses();
    this.loadClassificationEvent();
    this.validateButtonsActions = this.validated.HABILITAR_BOTONES_TABLA_EVENTOS_MANIOBRAS;
    this.enableButtonsTemporal = this.validated.HABILITAR_BOTONES_TEMPORALES_EVENTOS;
    this.editSettings = {
      allowEditing: true,
      allowAdding: true,
      allowDeleting: true,
      mode: 'Dialog',
      showDeleteConfirmDialog: true,
      allowEditOnDblClick: false
    };
    this.toolbar = [
      this.validateButtonsActions && {text: 'Añadir', tooltipText: 'Añadir', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewEvents'},
      {
        text: 'Exportar Excel',
        tooltipText: 'Exportar Excel',
        prefixIcon: 'sio-icon ico-exportar-excel',
        id: 'btnExcelExportEvents',
        align: 'Right'
      },
      'ColumnChooser'];

    try {
      this.causeType = this.typeValuesControllerService.typeValuesFilter(environment.type_values.causeType);
    } catch (error) {
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      this.loadingScreenService.stopLoading();
    }

    try {
      this.eventType = this.typeValuesControllerService.typeValuesFilter(environment.type_values.eventType);
    } catch (error) {
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      this.loadingScreenService.stopLoading();
    }

    this.maneuversService.gettypes(environment.type_values.stateNow)
      .then((data) => {
        this.stateNow = data;
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        this.loadingScreenService.stopLoading();
      });
    this.loadEventsForDefault();
    this.filter = {type: 'Excel'};
    this.selectionSettings = {persistSelection: true, type: 'Multiple', checkboxOnly: true};
    this.pageSettings = {pageSizes: true, pageSize: 10};
    this.searchSettings = {fields: ['consecutive'], operator: 'contains', ignoreCase: true};
    this.toolbarOptions = ['ExcelExport'];
    this.filterSettings = {type: 'Excel'};
    this.editparams = {params: {popupHeight: '300px'}};
    this.defaultDates();
  }

  loadEventsForDefault() {
    this.eventManerversControllerService.getLastEvents('')
      .then((data) => {
        this.elementObject(data);
        data = this.utilsSecuences.listSecuences(data);
        this.extractRequireAnalysis(data);
        this.TempFilter();
        this.eventsData = [...this.loadObjectActionsTemporary(data)];
        this.maneuverSecuence(this.eventsData);
        this.loadingScreenService.stopLoading();
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        this.loadingScreenService.stopLoading();
      });
  }

  loadEnableDeafult() {
    let actionsTypicals = JSON.parse(JSON.stringify(environment.type_values.actionsTypical));
    this.actionsEvents = actionsTypicals.filter(action => action.id != 'a60d8e88-feda-4bee-b7a3-a7e212ec40ad' && action.id != '322bd6a7-ac69-46e2-8fdd-720a187af3c6' && action.id != '76f5245a-adee-41f6-8b00-48025705bb5e' && action.id != '0d30900e-b6aa-4e9a-a242-2643ac29ca5e');
    this.actionsEvents.unshift(environment.type_values.actionShot);
  }

  loadEventCategories() {
    this.eventCategories = environment.eventCategories.map(item => item.description.slice(13));
  }

  loadClassificationEvent() {
    try {
      this.classificationList = this.typeValuesControllerService.typeValuesFilter(environment.type_values.classificationEvent);
    } catch (error) {
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    }

  }

  loadDetailedCauses() {
    environment.eventCategories.forEach(item => {
      let dataCache = this.typeValuesControllerService.typeValuesFilter(item.description);
      this.detailedCauses.push({description: item.description.slice(13), data: dataCache});
    });
  }

  /**
   * carga inicial para la grid de eventos
   */
  listEventInit() {
    console.log('cargando eventos');
    this.eventManerversControllerService.getLastEvents('').then((data) => {
      this.getEventsByDate(data);
      this.utilsSecuences.refreshScreen();
    })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  /**
   * Se crea objeto Element para realtime
   * @param data
   */
  elementObject(data: any) {
    data.forEach(event => {
      event.elementObject = {
        'id': event.elementId,
        'name': event.elementName,
        'subareaName': event.elementSubareaName,
        'agent': !this.utilities.isNullOrUndefined(event.element) ? event.element.companyShortName : null,
      };
      event.infoAditional = {
        'description': event.description,
      };
    });
  }

  extractRequireAnalysis(events: any) {
    events.forEach(event => {
      this.detailedCauses.forEach(cause => {
        if (cause.data.some(data => data.id === event.causeTypeId)) {
          event.category = cause.description;
        }
      });
      if (event.cndClassificationId == null) {
        event.classification = '';
        return;
      }
      event.cndClassification = this.classificationList.find(c => c.id === event.cndClassificationId);
      event.classification = environment.eventClasificationCND.some(c => c.id === event.cndClassificationId) ? 'Si' : 'No';
    });
  }

  /* istanbul ignore next */
  ngAfterViewInit() {
    this.signalRService.broadCastListener('AddEvent', this.addEditEventModeListener, this);
    this.signalRService.broadCastListener('EditEvent_', this.addEditEventModeListener, this);
    this.signalRService.broadCastListener('DeleteEvent', this.deleteEventModeListener, this);
    this.signalRService.broadCastListener('actionsTemporary', this.updateActionsTemporaryModeListener, this);
    this.signalRService.broadCastListener('newActionsTemporary', this.newActionsTemporaryModeListener, this);
    this.signalRService.broadCastListener('deleteActionsTemporary', this.deleteActionsTemporaryModeListener, this);
    this.disable();
    $('#modalFlows').draggable({handle: '.modal-header'}); // Acciona drag a modal
    this.user = this.auth.user();// obtiene la información de loggin del usuario
    this.loadEnableDeafult();
  }

  ngOnDestroy(): void {
    this.sioAlertService.closeAlert();
  }

  collapseCardFilter(): void {
    this.cardFiltersCollapsed = !this.cardFiltersCollapsed;
  }
  /**
   * deshabilita opciones crud en la grid de eventos
   */
  disable() {
    const arg = (this.hasPermission(environment.permissions.EVENT_EDITAR_EVENTO) ||
      this.hasPermission(environment.permissions.EVENT_EDITAR_EVENTO_AGENTE) &&
      this.hasPermission(environment.permissions.EVENT_CREAR_EVENTO) && this.hasPermission(environment.permissions.EVENT_BORRAR_EVENTO) ||
      this.hasPermission(environment.permissions.EVENT_BORRAR_EVENTO_AGENTE));
    if (!arg) {
      this.grid.editSettings.allowAdding = false;
      this.grid.editSettings.allowEditing = false;
      this.grid.editSettings.allowDeleting = false;
    }
  }

  /**
   * trigger event real time in delete
   * @param id
   */
  deleteEventModeListener(id: string) {
    if (this.utilities.isNullOrUndefined(this.dateFilter)) {
      this.eventsData = this.eventsData.filter(item => item.id != id);
      this.maneuverSecuence(this.eventsData);
    }
    this.utilsSecuences.refreshScreen();
  }

  /**
   * trigger event real time in new actionsTemporary
   * @param actionsTemporary
   */
  newActionsTemporaryModeListener(actionsTemporary) {
    const indexEvent = this.eventsData.findIndex(action => action.id === actionsTemporary[0].eventId);
    if (indexEvent !== -1) {
      const indexAction = this.eventsData[indexEvent].actionsTemporary
        .findIndex(action => action[0].actionObjectId === actionsTemporary[0].actionObjectId);
      if (indexAction === -1) {
        actionsTemporary.forEach(action => {
          action.isNew = false;
          action.modeEdition = false;
        });
        this.eventsData[indexEvent].actionsTemporary.push(actionsTemporary);
      } else {
        this.eventsData[indexEvent].actionsTemporary[indexAction].forEach(action => {
          action.isNew = false;
          action.modeEdition = false;
        });
      }
    }
    this.utilsSecuences.refreshScreen();
  }

  /**
   * trigger event real time in update actionsTemporary
   * @param actionsTemporary
   */
  updateActionsTemporaryModeListener(actionsTemporary) {
    const indexEvent = this.eventsData.findIndex(action => action.id === actionsTemporary[0].eventId);
    if (indexEvent !== -1) {
      const indexActions = this.eventsData[indexEvent].actionsTemporary
        .findIndex(action => action[0].actionObjectId === actionsTemporary[0].actionObjectId);
      if (indexActions !== -1 && actionsTemporary.length === 2) {
        actionsTemporary[0].modeEdition = actionsTemporary[1].modeEdition = !this.saveActionsDefault;
        this.eventsData[indexEvent].actionsTemporary[indexActions] = [...actionsTemporary];
      } else if (indexActions !== -1 && actionsTemporary.length === 1) {
        actionsTemporary[0].modeEdition = !this.saveActionsDefault;
        const indexAction = this.eventsData[indexEvent].actionsTemporary[indexActions]
          .findIndex(action => action.id === actionsTemporary[0].id);
        this.eventsData[indexEvent].actionsTemporary[indexActions][indexAction] = {...actionsTemporary[0]};
      }
    }
    this.utilsSecuences.refreshScreen();
  }

  /**
   * trigger event real time in delete actionsTemporary
   * @param actionsTemporary
   */
  deleteActionsTemporaryModeListener(actionsId) {
    this.eventsData.forEach(event => {
      const indexAction = event.actionsTemporary.findIndex(action => action[0].id === actionsId[0]);
      if (indexAction !== -1) {
        event.actionsTemporary.splice(indexAction, 1);
        if (event.actionsTemporary.length === 0) {
          this.addNewActionsInEventSelected(event);
        }
      }
    });
    this.utilsSecuences.refreshScreen();
  }

  /**
   * trigger event real time in update and add
   * @param eventDomain
   */
  addEditEventModeListener(eventDomain) {
    if (this.utilities.isNullOrUndefined(this.dateFilter)) {
      this.listEventInit();
    }
  }

  /**
   * Carga de todos lo elementos en indexDB
   */
  getAllElements() {
    this.elementControllerService.index()
      .then((data) => {
        data[0].forEach((element) => {
          if (element.substations == null) {
            element.substations = '';
          }
        });
        this.elements = [];
        this.elementsEvents = data[0];
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  onChangeDateNow(dateEvent) {
    if (dateEvent !== null) {
      this.stateDateError = false;
      this.dateNow = this.utils.convertDateWithHours(dateEvent);
    } else {
      this.dateNow = null;
    }

  }

  /**
   *
   * @param args tipos de eventos personalizados en grid
   */
  clickHandler(args: ClickEventArgs): void {
    switch (args.item.id) {
      case 'btnNewEvents':
        window.open('eventos/evento-no-programado/' + 'false/' + Guid.create().toString());
        break;
      case 'btnCloneEvents':
        this.cloneEventWithActions();
        break;
      case 'btnExcelExportEvents':
        this.exportQueryToExcelEvents();
        break;
      case 'btnEditEvents':
        this.$createEventModal.titleModal = 'Editar reporte';
        const rowsSelected = this.grid.getSelectedRecords().length;
        if (rowsSelected === 1) {
          this.$createEventModal.showModal('modalNewEvents', false, this.selectedEvents[0]);
        } else {
          this.messageSio();
        }
        break;
      case 'btnDeleteEvents':
        const alertquestion = new SioAlertModel(
          {
            type: 'question',
            title: '',
            text: '¿Seguro que quieres eliminar el registro?',
            showConfirmButton: true
          }
        );
        this.sioAlertService.alert(alertquestion).then(result => {
          if (result.value) {
            this.requestTypeDelete(args);
          }
        });
        break;
    }
  }

  /* istanbul ignore next */
  exportQueryToExcelEvents() {
    this.getDataToExcelExportEvents(this.eventsData)
      .then((dataExportEventObject: any) => {
        const wb = XLSX.utils.book_new();
        const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(dataExportEventObject.dataToExport);

        ws['!cols'] = dataExportEventObject.colsLength;
        XLSX.utils.book_append_sheet(wb, ws, 'Eventos');
        XLSX.writeFile(wb, 'Eventos.xlsx');
      })
      .catch((error) => {
        console.error('error in method getDataToExcelExportEvents', error);
      });
  }

  getDataToExcelExportEvents(dataEventExportSort) {
    return new Promise((resolve) => {
      let dataEventToExport: Array<any> = [];
      let colLength: Array<any> = [];
      let colWidth = {
        'Fecha/hora': {width: 0},
        'Elemento': {width: 0},
        'Agente': {width: 0},
        'Zona CNE': {width: 0},
        'Descripción': {width: 0},
        'DNA': {width: 0},
        'Frecuencia': {width: 0},
        'Tensión': {width: 0},
        'Tipo de evento': {width: 0},
        'Estado': {width: 0},
        'Análisis por acuerdo': {width: 0},
        'Clasificación CND': {width: 0},
        'Categoría': {width: 0},
        'Causa': {width: 0},
        'Area': {width: 0},
        'Consecutivo': {width: 0}
      };

      dataEventExportSort.forEach((event: any) => {
        dataEventToExport.push({
          'Fecha/hora': this.setColumnWidthForHeaders(colWidth, 'Fecha/hora', moment(event.date).format('DD/MM/YYYY HH:mm')),
          'Elemento': this.setColumnWidthForHeaders(colWidth, 'Elemento', event.elementObject.name),
          'Agente': this.setColumnWidthForHeaders(colWidth, 'Agente', event.elementObject.agent),
          'Zona CNE': this.setColumnWidthForHeaders(colWidth, 'Zona CNE', this.definedZonaCNE(event)),
          'Descripción': this.setColumnWidthForHeaders(colWidth, 'Descripción', event.infoAditional.description),
          'DNA': this.setColumnWidthForHeaders(colWidth, 'DNA', event.withDNA),
          'Frecuencia': this.setColumnWidthForHeaders(colWidth, 'Frecuencia', event.withFrecuencyEvents),
          'Tensión': this.setColumnWidthForHeaders(colWidth, 'Tensión', event.withVoltageEvents),
          'Tipo de evento': this.setColumnWidthForHeaders(colWidth, 'Tipo de evento', event.eventType.value),
          'Estado': this.setColumnWidthForHeaders(colWidth, 'Estado', event.statusType.value),
          'Análisis por acuerdo': this.setColumnWidthForHeaders(colWidth, 'Análisis por acuerdo', event.classification),
          'Clasificación CND': this.setColumnWidthForHeaders(colWidth, 'Clasificación CND',
            this.utilities.isNullOrUndefined(event.cndClassification) ? null : event.cndClassification.value),
          'Categoría': this.setColumnWidthForHeaders(colWidth, 'Categoría', event.category),
          'Causa': this.setColumnWidthForHeaders(colWidth, 'Causa', this.utilities.isNullOrUndefined(event.causeType) ? null : event.causeType.value),
          'Area': this.setColumnWidthForHeaders(colWidth, 'Area', event.elementObject.subareaName),
          'Consecutivo': this.setColumnWidthForHeaders(colWidth, 'Consecutivo', event.consecutive)
        });
      });
      Object.keys(colWidth).forEach(key => {
        colLength.push({wch: colWidth[key].width + 2});
      });
      resolve({'dataToExport': dataEventToExport, 'colsLength': colLength});
    });
  }

  setColumnWidthForHeaders(column: any, columnsId: string, valueEventToValidate: any) {
    column = this.utilities.isNullOrUndefined(column) ? {} : column;
    if (column[columnsId].width <= 0) {
      column[columnsId].width = columnsId.length;
    }
    if (!this.utilities.isNullOrUndefined(valueEventToValidate)) {
      if (valueEventToValidate.toString().length > column[columnsId].width) {
        column[columnsId].width = valueEventToValidate.toString().length;
      }
    }
    return valueEventToValidate;
  }

  definedZonaCNE(event) {
    if (this.utilities.isNullOrUndefined(event.elementObject.id) || this.utilities.isNullOrUndefined(event.cano)) {
      return null;
    }
    return event.cano ? 'Si' : 'No';
  }

  /**
   * Clonación de evento y acciones temporales
   * @param elementEventClone
   */
  cloneEventWithActions() {
    this.elementEventClone = this.selectedEvents[0];
    if (!this.utilities.isNullOrUndefined(this.elementEventClone)) {
      this.event = {...this.elementEventClone};
      this.event.id = Guid.create().toString();
      this.event.consecutive = null;
      this.event.date = moment().format('MM/DD/YYYY HH:mm');
      this.event.statusType = null;
      this.event.statusTypeId = '47c1e6db-6432-4f07-a415-933094b8fb25';
      this.event.isNew = true;
      this.actionsInEventClone = [...this.event.actionsTemporary];
      this.event.eventType = null;
      this.event.flowIds = [];
      this.event.flows = [];
      this.event.actionsTemporary = [];
      this.loadingScreenService.startLoading();
      this.eventManerversControllerService.createEvent(this.event).then((data) => {
        setTimeout(() => {
          if (this.actionsInEventClone.length > 0) {
            this.countActons = 0;
            this.event.actionsTemporary = [...this.setActionsForDefault(this.actionsInEventClone)];
            this.clickedSave(this.event.actionsTemporary[this.countActons], true);
            this.clearFilters();
          } else {
            this.openWindowActionsInEdit(this.event, false);
            this.loadingScreenService.stopLoading();
          }
        }, 500);
      })
        .catch(errorEvent => {
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(errorEvent));
          this.loadingScreenService.stopLoading();
        });
    }
  }

  /**
   * Creación de data por defecto
   * @param actionsTemporary
   * @returns
   */
  setActionsForDefault(actionsTemporary: any) {
    let actionsReturn = [];
    actionsTemporary.forEach(actionTemporary => {
      const guidId = Guid.create().toString();
      actionsReturn.push([this.setMActionsTemporaryForDefault(this.event, guidId, actionTemporary[0], 1),
        this.setMActionsTemporaryForDefault(this.event, guidId, actionTemporary[1], 2)]);
    });
    return actionsReturn;
  }

  /**
   * Set de modelo ActionsTemporaryModel en acciones clonadas
   * @param data
   * @param guidId
   * @param actionClone
   * @param index
   * @returns
   */
  setMActionsTemporaryForDefault(data, guidId, actionClone, index) {
    let action = new ActionsTemporaryModel();
    action.id = Guid.create().toString();
    action.eventId = data.id;
    action.actionObjectId = guidId;
    action.elementId = actionClone.elementId;
    action.elementName = actionClone.elementName;
    action.elementTypeId = actionClone.elementTypeId;
    action.elementCompanyId = actionClone.elementCompanyId;
    action.qualityScheme = actionClone.qualityScheme;
    action.validatedTypeElement = this.defineTypeElement(actionClone.elementTypeId);
    action.elementCompanyShortName = actionClone.elementCompanyShortName;
    action.actionTypeId = actionClone.actionTypeId;
    action.description = actionClone.description;
    action.dna = actionClone.dna;
    action.order = index;
    action.isNew = true;
    action.userEditing = this.user.name;
    return action;
  }

  /**
   * Define si un elemento es tipo bahia
   * @param elementTypeId
   * @returns
   */
  defineTypeElement(elementTypeId: any) {
    let returnIsBahia = false;
    if (!this.utilities.isNullOrUndefined(elementTypeId)) {
      returnIsBahia = elementTypeId.toUpperCase().includes('BAHIA');
    } else {
      returnIsBahia = true;
    }

    return returnIsBahia;
  }

  /**
   * Redirecciona a nueva ventana evento no programado
   * @param data
   */
  openWindowActionsInEdit(data, action) {
    window.open('eventos/evento-no-programado/' + action + '/' + data.id);
  }

  messageSio() {
    const texto = 'Debe seleccionar un evento para editarlo';
    const alertModel = new SioAlertModel(
      {
        type: 'info',
        text: texto
      }
    );
    this.sioAlertService.alert(alertModel).then()
      .catch(err => {
        const alertModelMessage = new SioAlertModel(
          {
            type: 'error',
            title: '',
            text: 'se produjo un error'
          }
        );
        this.sioAlertService.alert(alertModelMessage);
      });
  }

  /**
   * Acciones de eventos dentro de la grid
   * @param args
   */
  async actionBegin(args: SaveEventArgs) {
    if (args.requestType === 'refresh') {
      this.grid.clearSelection();
    }
    if (args.requestType === 'delete') {
      this.requestTypeDelete(args);

    }
  }

  requestTypeDelete(args: any) {
    this.deleteFlag = true;
    this.selectedEvents = this.grid.getSelectedRecords();
    this.selectedEvents.forEach(event => {
      this.validateDelete = event.flows.filter(item => item.flowStatusId == environment.inaction || item.flowStatusId == environment.finished || item.flowStatusId == environment.validated || item.flowStatusId == environment.approved);
      if (this.validateDelete.length == 0) {
        this.eventManerversControllerService.deleteEvent(event.id).then(resp => {
          this.grid.clearSelection();
        })
          .catch((error) => {
            this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
          });
      } else {
        this.eventsNotDelete = ' ' + event.consecutive + ',' + this.eventsNotDelete;
        this.messageDelete = 'No es posible eliminar los eventos debido a que poseen secuencias de maniobras en los estados (Aprobada,En Ejecución, Finalizada, Validada):' + this.eventsNotDelete;
        this.notification = true;
        args.cancel = true;
      }
    });
    if (this.notification) {
      const Notificationalert = new SioAlertModel(
        {
          type: 'error',
          title: 'Notificación por eliminación de eventos',
          text: this.messageDelete,
          showCloseButton: false,
          showCancelButton: false,
          showConfirmButton: true
        }
      );
      var lastChar = this.messageDelete.substr(this.messageDelete.length - 1);
      this.messageDelete = lastChar === ',' ? this.messageDelete.slice(0, -1) : this.messageDelete;
      this.sioAlertService.alert(Notificationalert).then();
    }
  }

  /* istanbul ignore next */
  filterConsignments(searchConsecutive) {
    this.grid.search(searchConsecutive);
  }

  /**
   * metodo del grid. obtiene los registros seleccionados del grid
   * @param args:
   */
  rowSelected(args: RowSelectEventArgs) {
    this.selectedEvents = JSON.parse(JSON.stringify(this.grid.getSelectedRecords()));
    if (this.selectedEvents.length === 1) {
      this.$createEventModal.setAllCombobox(this.selectedEvents[0]);
    }
    this.hideOptionsInGrid();
    this.validateRowSelection(this.selectedEvents);
  }

  hideOptionsInGrid() {
    if (!this.validateButtonsActions) {
      if (this.selectedEvents.length === 1) {
        this.toolbar = [...[],
          {text: 'Visualizar', tooltipText: 'Editar', prefixIcon: 'sio-icon ico-editar', id: 'btnEditEvents'},
          {
            text: 'Exportar Excel',
            tooltipText: 'Exportar Excel',
            prefixIcon: 'sio-icon ico-exportar-excel',
            id: 'btnExcelExportEvents',
            align: 'Right'
          },
          'ColumnChooser'];
      }else{
        this.toolbar = [...[],
          {
            text: 'Exportar Excel',
            tooltipText: 'Exportar Excel',
            prefixIcon: 'sio-icon ico-exportar-excel',
            id: 'btnExcelExportEvents',
            align: 'Right'
          },
          'ColumnChooser'];
      }

    }else{
      if (this.selectedEvents.length === 1) {
        this.toolbar = [...[{text: 'Añadir', tooltipText: 'Añadir', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewEvents'},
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
      if (this.selectedEvents.length === 0) {
        this.toolbar = [...[{text: 'Añadir', tooltipText: 'Añadir', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewEvents'}],
          {
            text: 'Exportar Excel',
            tooltipText: 'Exportar Excel',
            prefixIcon: 'sio-icon ico-exportar-excel',
            id: 'btnExcelExportEvents',
            align: 'Right'
          }, 'ColumnChooser'];
        return;
      }

      this.toolbar = [...[{text: 'Añadir', tooltipText: 'Añadir', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewEvents'},
        {text: 'Eliminar', tooltipText: 'Eliminar', prefixIcon: 'sio-icon ico-eliminar', id: 'btnDeleteEvents'},
      ],
        {
          text: 'Exportar Excel',
          tooltipText: 'Exportar Excel',
          prefixIcon: 'sio-icon ico-exportar-excel',
          id: 'btnExcelExportEvents',
          align: 'Right'
        },
        'ColumnChooser'];
    }
  }

  /**
   * metodo del grid. obtiene los registros seleccionados del grid
   * @param args:
   */
  rowDeselected(args: RowSelectEventArgs) {
    this.selectedEvents = this.grid.getSelectedRecords();
    if (this.selectedEvents.length === 1) {
      this.$createEventModal.setAllCombobox(this.selectedEvents[0]);
    }
    this.hideOptionsInGrid();
    this.validateRowSelection(this.selectedEvents);
  }

  /**
   * valida permisos y cantidad eventos seleccionados
   * @param rowSelects contiene los eventos seleccionados
   */
  validateRowSelection(rowSelects) {
    if (rowSelects.length > 1) {
      this.grid.editSettings.allowEditing = false;
      this.validateDeleteSelection(rowSelects);
    } else {
      if (rowSelects.length !== 0) {
        const conditional = (this.hasPermission(environment.permissions.EVENT_EDITAR_EVENTO) ||
          (this.hasPermission(environment.permissions.EVENT_EDITAR_EVENTO_AGENTE) &&
            ((rowSelects[0].statusTypeId === environment.statusEventInCreated) ||
              (rowSelects[0].statusTypeId === environment.statusEventInAction))));
        if (conditional) {
          this.grid.editSettings.allowEditing = true;
        } else {
          this.grid.editSettings.allowEditing = false;
        }
        this.validateDeleteSelection(rowSelects);
      } else {
        if ((this.hasPermission(environment.permissions.EVENT_EDITAR_EVENTO) ||
          this.hasPermission(environment.permissions.EVENT_EDITAR_EVENTO_AGENTE)) &&
          (this.hasPermission(environment.permissions.EVENT_BORRAR_EVENTO) ||
            this.hasPermission(environment.permissions.EVENT_BORRAR_EVENTO_AGENTE))) {
          this.grid.editSettings.allowEditing = true;
          this.grid.editSettings.allowDeleting = true;
        }
      }
    }
  }

  /**
   * valida permisos y controla opcion eliminar segun selección
   * @param rowSelects contiene los eventos seleccionados
   */
  validateDeleteSelection(rowSelects) {
    rowSelects.forEach(event => {
      this.grid.editSettings.allowDeleting = (this.hasPermission(environment.permissions.EVENT_BORRAR_EVENTO) ||
        (this.hasPermission(environment.permissions.EVENT_BORRAR_EVENTO_AGENTE) &&
          (event.statusTypeId === environment.statusEventInCreated))) ? true : false;
    });
  }

  getEventsByDate(data) {
    this.elementObject(data);
    data = this.utilsSecuences.listSecuences(data);
    this.extractRequireAnalysis(data);
    this.maneuverSecuence(data);
    this.eventsData = this.loadObjectActionsTemporary(data);
  }

  onModalClosed(event) {
    if (event) {
      this.grid.clearSelection();
    }
  }

  changeStartDateManeuver(event) {
    this.dateStart = event;
    this.minDateFilter = event;
    this.setLocalStorageDateVig();
  }

  changeEndDateManeuver(event) {
    const selectedDate = moment(event);
    if (selectedDate.hour() == 0 && selectedDate.minutes() === 0) {
      this.dateEnd = moment(moment(event).format('MM/DD/YYYY 23:59')).toDate();
    } else {
      this.dateEnd = event;
    }
    this.setLocalStorageDateVig();
    this.maxDateFilter = event;
  }

  loadElementsVig(){
    this.loadingScreenService.startLoading();
    this.elementsService.getAllElementsByRangeCurrent(moment(this.dateStart).format('YYYY-MM-DD'), moment(this.dateEnd).format('YYYY-MM-DD')).then((elements: any[]) => {
      elements.forEach((element) => {
        if (element.substations == null) {
          element.substations = '';
        }
      });
      this.elementsEvents = [...elements];
      this.loadingScreenService.stopLoading();
    });
  }

  setLocalStorageDateVig(){
    if (!this.utilities.isNullOrUndefined(this.dateStart) && !this.utilities.isNullOrUndefined(this.dateEnd)) {
      this.loadElementsVig();
      localStorage.removeItem('dateElementsVig');
      localStorage.setItem('dateElementsVig',JSON.stringify({dateStart: moment(this.dateStart).format('YYYY-MM-DD'), dateEnd: moment(this.dateEnd).format('YYYY-MM-DD')}));
    }
  }

  validateMethodGet() {
    if (!this.utilities.isNullOrUndefined(this.dateStart) && !this.utilities.isNullOrUndefined(this.dateEnd)) {
      this.getEventsFilterForDateRange();
    }
    if ((this.utilities.isNullOrUndefined(this.dateStart) || this.utilities.isNullOrUndefined(this.dateEnd)) && !this.utilities.isNullOrUndefined(this.searchEventByElements)) {
      this.searchEventsByElement(this.searchEventByElements);
    }
  }

  //filtra por fecha
  getEventsFilterForDateRange() {
    this.loadingScreenService.startLoading();
    this.eventManerversControllerService.getEventsByDateRange(this.datePipe.transform(this.dateStart, 'yyyy-MM-dd HH:mm'), this.datePipe.transform(this.dateEnd, 'yyyy-MM-dd HH:mm'))
      .then((data) => {
        if (!this.utilities.isNullOrUndefined(this.searchEventByElements)) {
          data = [...this.filterEventsForElementField(data)];
        }
        this.elementObject(data);
        data = this.utilsSecuences.listSecuences(data);
        this.maneuverSecuence(data);
        this.eventsData = [...this.loadObjectActionsTemporary(data)];
        this.loadingScreenService.stopLoading();
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        this.loadingScreenService.stopLoading();
      });
  }

  filterEventsForElementField(data: any) {
    const arraySearchStrings = this.searchEventByElements.split('%');
    arraySearchStrings.forEach(stringSearch => {
      data = [...data.filter(ev => (!this.utilities.isNullOrUndefined(ev.elementName) && ev.elementName.toUpperCase().includes(stringSearch)))];
    });
    return data;
  }

  /* istanbul ignore next */
  exportExcel() {
    this.grid.excelExport();
  }

  openTooltip(description) {
    this.descriptionFlow = '';
    this.descriptionFlowAditional = '';

    if (!this.utilities.isNullOrUndefined(description)) {
      this.descriptionFlow = description.length > 40 ? description.slice(0, 40) : description;
      this.descriptionFlowAditional = description.length > 40 ? description.slice(40, description.length) : '';
    }
  }

  //se guarda la maniobra en la tabla flow
  saveManeuver(data) {
    this.flow.consignmentId = data.consecutive;
    this.flow.startDate = this.datePipe.transform(data.date, 'MM/dd/yyyy HH:mm');
    this.flow.endDate = moment(this.flow.startDate).add(5, 'm').format('MM/DD/YYYY HH:mm:ss');
    this.flow.eventId = data.id;
    this.flow.flowTypeId = environment.FlowType.programada;
    this.flow.statusTypeId = this.validated['CREAR_MANIOBRA_APROBADA'] ? environment.approved : environment.created;
    this.flow.userEditing = this.validated['CREAR_MANIOBRA_APROBADA'] ? this.user['name'] : '';
    this.flow.realStartDate = null;
    this.flow.realEndDate = null;
    this.flow.actions = [];
    if (!this.utilities.isNullOrUndefined(data.elementName)) {
      if (data.elementName.length > 50) {
        this.flow.description = data.elementName.slice(0, 50);
      } else {
        this.flow.description = data.elementName;
      }
    } else {
      this.flow.description = '';
    }

    this.flow.statusAuthorizationId = environment.type_values.statusAuthorizationNeither;
    this.flowService.saveFlow(this.flow, this.validated.USUARIO_CND)
      .then((flow) => {
        this.maneuverModeInput.closeModal();
        this.setStatusEvent(flow.flow.eventId);
        this.ngZone.run(() => {
          window.open('/maniobras/event/' + flow.id);
        });
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  setStatusEvent(eventId){
    this.eventManerversControllerService.setStatusEvent(Guid.parse(eventId)).subscribe(() =>{
      // This is intentional
    },
    errorSetStatusEvent => {
      this.sioAlert.userMessages('error', errorSetStatusEvent);
    });
  }

  //Guarda los filtros seleccionados por el usuario    
  TempFilter() {
    var tmp = localStorage.getItem('TempFilter');
    if (tmp != null) {
      if (tmp.length > 19) {
        localStorage.removeItem('TempFilter');
      }
    }

    if (localStorage.getItem('TempFilter') != null) {
      this.dateFilter = localStorage.getItem('TempFilter');
      this.eventManerversControllerService.getEventsByDate(this.dateFilter)
        .then((data) => {
          this.maneuverSecuence(data);
          this.elementObject(data);
          data = this.utilsSecuences.listSecuences(data);
          this.eventsData = [...this.loadObjectActionsTemporary(data)];
        })
        .catch((error) => {
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    } else {
      if (this.dateFilter != null) {
        localStorage.setItem('TempFilter', this.dateFilter);
      }
    }

  }

  get permissions() {
    return environment.permissions;
  }

  hasPermission(permission): boolean {
    return this.auth.hasUserPermissions(permission);
  }

  hasRole(role): boolean {
    return this.auth.hasUserRoles(role);
  }

  //Fin de roles,permisos

  maneuverSecuence(data: any) {
    const datePipe = this.datePipe;
    const min = environment.timeManeuverSecuence * 60 * 1000;
    const timeServer = datePipe.transform(new Date(), 'yyyy-MM-dd HH:mm:ss');
    const timeDay = timeServer.substring(11, 19);
    let dateCurrent = this.utils.convertDate(this.utils.getDateWithoutHours()).slice(0, 10);
    const dateConsult = datePipe.transform((dateCurrent + ' ' + timeDay).toString(), 'yyyy-MM-dd HH:mm:ss');
    data.forEach(flowmaneuver => {
      if (flowmaneuver.flows !== undefined && flowmaneuver.flows.length !== 0) {
        flowmaneuver.flows.forEach(secuenceManeuver => {
          const dateProgIni = datePipe.transform(new Date(secuenceManeuver.startDate).getTime() - (min), 'yyyy-MM-dd HH:mm:ss');
          if (secuenceManeuver.flowStatusName === environment.aprobadaStatusConsingment && (dateConsult >= dateProgIni)) {
            secuenceManeuver['classColor'] = 'maneuver-late';
          } else {
            secuenceManeuver['classColor'] = this.setClassButtonFlow(secuenceManeuver.flowStatusName);
          }
        });
      }
    });

  }

  setClassButtonFlow(status: string) {
    let classButtonFlow: string;
    const statusSearched = environment.statusClassFlow.find(item => item.status === status);
    if (!this.utilities.isNullOrUndefined(statusSearched)) {
      classButtonFlow = statusSearched.className;
    } else {
      classButtonFlow = 'maneuver-create';
    }
    return classButtonFlow;
  }

  //Invocación a modal de flujos de maniobra
  modalFlows(flows, data, consecutive) {
    this.tittleConsecutive = consecutive;
    this.modalFlow.panel = 'event';
    this.modalFlow.date = this.date;
    this.modalFlow.data = data;
    this.modalFlow.flows = flows;
  }

  loadObjectActionsTemporary(data) {
    data.forEach(event => {
      if (event.actionsTemporary.length != 0) {
        let actionsDetailsByEvent = [...event.actionsTemporary];
        event.actionsTemporary = [];
        actionsDetailsByEvent.forEach(action => {
          let dataForPush = actionsDetailsByEvent.filter(a => a.actionObjectId == action.actionObjectId);
          if (!this.utilities.isNullOrUndefined(dataForPush)) {
            if (event.actionsTemporary.length == 0) {
              event.actionsTemporary.push(dataForPush);
            } else {
              let index = event.actionsTemporary.findIndex(ap => ap[0].actionObjectId == dataForPush[0].actionObjectId);
              if (index == -1) {
                event.actionsTemporary.push(dataForPush);
              }
            }
          }
        });
      }
    });
    return data;
  }

  loadDataActionSelect(event) {
    if (event.data.actionsTemporary.length == 0) {
      this.addNewActionsInEventSelected(event.data);
    }
  }

  addNewActionsInEventSelected(data) {
    let guidId = Guid.create().toString();
    data.actionsTemporary.push([this.setModelActionsTemporary(data, guidId, 0), this.setModelActionsTemporary(data, guidId, 1)]);
  }

  setModelActionsTemporary(data, guidId, index) {
    let action = new ActionsTemporaryModel();
    action.id = Guid.create().toString();
    action.eventId = data.id;
    action.actionObjectId = guidId;
    action.actionTypeId = index == 0 ? environment.type_values.actionShot.id : environment.type_values.actionsTypical[9].id;
    action.order = index == 0 ? 1 : 2;
    action.isNew = true;
    action.modeEdition = true;
    return action;
  }

  onLoad(): void {
    this.grid.element.addEventListener('click', this.collapseAll.bind(this), true);
  }

  collapseAll(args): void {
    let tgt = args.target;
    if (tgt.classList.contains('e-dtdiagonalright') || tgt.classList.contains('e-detailrowcollapse')) {
      this.edition = false;
      this.grid.detailRowModule.collapseAll();
    }
  }

  clickedAdd(data) {
    this.addNewActionsInEventSelected(data);
  }

  clickedEdit(arrayActions: Array<ActionsTemporaryModel>) {
    if (!arrayActions[0].isNew) {
      this.loadingScreenService.startLoading();
      this.actionsTemporaryService.getActionById(arrayActions[0].id).subscribe(action => {
          this.loadingScreenService.stopLoading();
          if (!this.utilities.isNullOrUndefined(action.userEditing)) {
            if (action.userEditing == this.user.name) {
              arrayActions[0].modeEdition = arrayActions[1].modeEdition = true;
            } else {
              const alertModel = new SioAlertModel(
                {
                  type: 'question',
                  text: 'Acción editada por ' + action.userEditing + ' ¿Desea editarla de todas formas?',
                  showConfirmButton: true
                });
              this.sioAlertService.alert(alertModel).then(result => {
                if (result.value) {
                  this.editionOfUser(arrayActions, this.user.name, true);
                }
              });
            }
          } else {
            this.editionOfUser(arrayActions, this.user.name, true);
          }
        },
        getActionError => {
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(getActionError));
          setTimeout(() => {
            this.loadingScreenService.stopLoading();
          }, 1000);
        });
    } else {
      arrayActions[0].modeEdition = arrayActions[1].modeEdition = true;
    }

  }

  clickedDelete(dataActions, data) {
    const alertModel = new SioAlertModel(
      {
        type: 'question',
        text: '¿Seguro que quieres eliminar el registro?',
        showConfirmButton: true
      });
    this.sioAlertService.alert(alertModel).then(result => {
      if (result.value) {
        this.loadingScreenService.startLoading();
        this.actionsTemporaryService.deleteActionTemporary([dataActions[0].id, dataActions[1].id]).subscribe(deleteResp => {
          if (deleteResp) {
            this.sioAlert.userMessages('success', 'Las acciones fueron eliminadas con exito.');
          } else {
            this.sioAlert.userMessages('error', 'Las acciones no se eliminaron.');
          }
          setTimeout(() => {
            this.loadingScreenService.stopLoading();
          }, 1000);
        }, deteleteError => {
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(deteleteError));
          setTimeout(() => {
            this.loadingScreenService.stopLoading();
          }, 1000);
        });
      }
    });
  }

  clickedSave(actionsData, newEvent) {
    this.saveActionsDefault = true;
    this.changeErrorTime = false;
    if (actionsData[0].isNew) {
      this.saveActionsService(actionsData, newEvent);
    } else {
      this.editActionsService(actionsData, actionsData);
    }
  }

  editionOfUser(arrayActions, user, edition: boolean) {
    this.loadingScreenService.startLoading();
    arrayActions[0].userEditing = arrayActions[1].userEditing = user;
    this.actionsTemporaryService.editUserInActionTemporary(arrayActions).subscribe(() => {
        arrayActions[0].modeEdition = arrayActions[1].modeEdition = edition;
        this.loadingScreenService.stopLoading();
      },
      editionUserError => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(editionUserError));
        this.loadingScreenService.stopLoading();
      });
  }

  saveActionsService(actionsData, newEvent) {
    this.loadingScreenService.startLoading();
    if (this.validateFormBeforeSave(actionsData)) {
      this.setCheckTimeClickedSave(actionsData);
      this.actionsTemporaryService.createActionTemporary(actionsData).subscribe(resp => {
          if (resp) {
            this.saveActionSuccess(newEvent);
          }
        },
        error => {
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
          this.loadingScreenService.stopLoading();
        });
    } else {
      this.loadingScreenService.stopLoading();
    }
  }

  //Refactor by code smell
  saveActionSuccess(newEvent) {
    if (newEvent) {
      this.countActons++;
      if (this.countActons == this.actionsInEventClone.length) {
        this.loadingScreenService.stopLoading();
        this.openWindowActionsInEdit(this.event, true);
      } else {
        if (this.countActons < this.actionsInEventClone.length) {
          this.clickedSave(this.event.actionsTemporary[this.countActons], true);
        }
      }
    } else {
      this.loadingScreenService.stopLoading();
      this.sioAlert.userMessages('success', 'La acción fue guardada con exito.');
    }
  }

  editActionsService(actionsData, actionsArray) {
    this.loadingScreenService.startLoading();
    if (this.validateFormBeforeSave(actionsData)) {
      this.actionsTemporaryService.getActionById(actionsData[0].id).subscribe(action => {
          action.userEditing = this.utilities.isNullOrUndefined(action.userEditing) ? this.user.name : action.userEditing;
          if (action.userEditing == this.user.name) {
            this.setCheckTimeClickedSave(actionsData);
            if (this.saveActionsDefault) {
              actionsData[0].userEditing = actionsData[1].userEditing = null;
            }
            this.actionsTemporaryService.editActionTemporary(actionsData).subscribe(resp => {
                if (resp) {
                  setTimeout(() => {
                    this.loadingScreenService.stopLoading();
                  }, 1000);
                  this.sioAlert.userMessages('success', 'La acción fue editada con exito.');
                  if (this.saveActionsDefault) {
                    actionsData[0].modeEdition = actionsData[1].modeEdition = false;
                    this.saveActionsDefault = false;
                  }
                }
              },
              error => {
                this.loadingScreenService.stopLoading();
                this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
              });
          } else {
            this.generateMessageSioNotification('info', '', 'No es posible guardar. La acción esta siendo editada por el usuario ' + action.userEditing, true, true, false);
            actionsArray.forEach(actionItem => {
              actionItem.modeEdition = false;
            });
            this.loadingScreenService.stopLoading();
          }
        },
        getActionError => {
          this.loadingScreenService.stopLoading();
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(getActionError));
        });
    } else {
      this.loadingScreenService.stopLoading();
    }
  }

  validateFormBeforeSave(actionsData) {
    actionsData.forEach(action => {
      if (action.withPriorAuthorization) {
        action.instructionTime = action.occurrenceTime;
      }
      //Valida tiempos llenos para asignaci+ón de valores a nulos
      this.validateTimeNotNulls(action);
      //Validación de tiempos
      this.validateTimesOfaction(action);
    });
    return !(this.changeErrorTime);
  }

  validateTimeNotNulls(action) {
    if (action.actionTypeId != '6adc442e-27ac-4ea0-9d50-c254a01c507f' && action.actionTypeId != 'c706edba-da80-4e40-ba77-977e47143e4a') {
      if (this.utilities.isNullOrUndefined(action.instructionTime) && this.utilities.isNullOrUndefined(action.occurrenceTime) && !this.utilities.isNullOrUndefined(action.confirmationTime)) {
        action.instructionTime = action.occurrenceTime = action.confirmationTime;
      }
      if (this.utilities.isNullOrUndefined(action.instructionTime) && !this.utilities.isNullOrUndefined(action.occurrenceTime)) {
        action.instructionTime = action.occurrenceTime;
      }
      if (this.utilities.isNullOrUndefined(action.occurrenceTime) && !this.utilities.isNullOrUndefined(action.confirmationTime)) {
        action.occurrenceTime = action.confirmationTime;
      }
    } else {
      action.instructionTime = action.confirmationTime = action.occurrenceTime;
    }
  }

  validateTimesOfaction(action) {
    if (!this.utilities.isNullOrUndefined(action.instructionTime) && !this.utilities.isNullOrUndefined(action.occurrenceTime) && !this.utilities.isNullOrUndefined(action.confirmationTime)) {
      if (moment(action.instructionTime).toDate() > moment(action.occurrenceTime).toDate() || moment(action.instructionTime).toDate() > moment(action.confirmationTime).toDate()) {
        this.generateMessageSioNotification('error', '', 'La hora de instrucción de la acción debe ser menor o igual a la hora de ocurrencia y ser menor o igual a la hora de confirmación.', true, true, false);
        this.changeErrorTime = true;
        return;
      }
      if (moment(action.occurrenceTime).toDate() < moment(action.instructionTime).toDate() || moment(action.occurrenceTime).toDate() > moment(action.confirmationTime).toDate()) {
        this.generateMessageSioNotification('error', '', 'La hora de ocurrencia de la acción debe ser mayor o igual a la hora de instrucción y menor o igual a la hora de confirmación.', true, true, false);
        this.changeErrorTime = true;
        return;
      }
      if (moment(action.confirmationTime).toDate() > moment(moment().format('MM/DD/YYYY HH:mm')).toDate()) {
        this.generateMessageSioNotification('error', '', 'La hora de confirmación de la acción debe ser menor o igual a la hora del sistema.', true, true, false);
        this.changeErrorTime = true;
        return;
      }
    } else {
      if (!this.utilities.isNullOrUndefined(action.instructionTime) && !this.utilities.isNullOrUndefined(action.occurrenceTime)) {
        if (moment(action.instructionTime).toDate() > moment(action.occurrenceTime).toDate()) {
          this.generateMessageSioNotification('error', '', 'La hora de instrucción de la acción debe ser menor o igual a la hora de ocurrencia.', true, true, false);
          this.changeErrorTime = true;
          return;
        }
        if (moment(action.occurrenceTime).toDate() < moment(action.instructionTime).toDate()) {
          this.generateMessageSioNotification('error', '', 'La hora de ocurrencia de la acción debe ser mayor a la hora de instrucción.', true, true, false);
          this.changeErrorTime = true;
          return;
        }
      }
    }
  }

  setCheckTimeClickedSave(actionsData) {
    actionsData.forEach((action) => {
      action.instructionTimeChecked = !this.utilities.isNullOrUndefined(action.instructionTime);
      action.occurrenceTimeChecked = !this.utilities.isNullOrUndefined(action.occurrenceTime);
      action.confirmationTimeChecked = !this.utilities.isNullOrUndefined(action.confirmationTime);
    });
  }

  clickedCancel(arrayActions: Array<ActionsTemporaryModel>) {
    const eventId = arrayActions[0].eventId;
    arrayActions[0].modeEdition = arrayActions[1].modeEdition = false;
    if (!arrayActions[0].isNew) {
      this.editionOfUser(arrayActions, null, false);
      this.actionsTemporaryService.GetActionObjectId(arrayActions[0].actionObjectId).subscribe(actions => {
          let indexEvent = this.eventsData.findIndex(action => action.id == actions[0].eventId);
          if (indexEvent != -1) {
            let indexActions = this.eventsData[indexEvent].actionsTemporary.findIndex(action => action[0].actionObjectId == actions[0].actionObjectId);
            this.eventsData[indexEvent].actionsTemporary[indexActions] = [...actions];
          }
        },
        errorActions => {
          this.utilities.parseMessageServerInMessageUser(errorActions);
        });
    } else {
      //Crea nuevo modelo de acciones para restaurar al modo inicial
      const id = Guid.create().toString();
      let actionsTemporaryForDefault = [this.setModelActionsTemporary({'id': eventId}, id, 0), this.setModelActionsTemporary({'id': eventId}, id, 1)];
      actionsTemporaryForDefault[0].modeEdition = actionsTemporaryForDefault[1].modeEdition = false;
      //Busqueda de posiciones de evento y acciones
      let indexEvent = this.eventsData.findIndex(action => action.id == arrayActions[0].eventId);
      if (indexEvent != -1) {
        let indexActions = this.eventsData[indexEvent].actionsTemporary.findIndex(action => action[0].actionObjectId == arrayActions[0].actionObjectId);
        this.eventsData[indexEvent].actionsTemporary[indexActions] = [...actionsTemporaryForDefault];
      }
    }
  }

  //Sección de cambios en formulario
  onChangeSelectElement(event, arrayActions: Array<ActionsTemporaryModel>) {
    if (!event.isInteracted) {
      return;
    }
    arrayActions[0].elementId = arrayActions[1].elementId = event.itemData.id;
    arrayActions[0].elementName = arrayActions[1].elementName = event.itemData.name;
    arrayActions[0].elementTypeId = arrayActions[1].elementTypeId = event.itemData.typeId;
    arrayActions[0].elementCompanyId = arrayActions[1].elementCompanyId = event.itemData.companyId;
    arrayActions[0].elementCompanyShortName = arrayActions[1].elementCompanyShortName = event.itemData.companyShortName;
    arrayActions[0].qualityScheme = arrayActions[1].qualityScheme = event.itemData.esquemaCalidad;
    arrayActions[0].errorElement = arrayActions[1].errorElement = (this.utilities.isNullOrUndefined(arrayActions[0].elementId) && this.utilities.isNullOrUndefined(arrayActions[1].elementId));
  }

  onChangeAvailable(event, arrayActions: Array<ActionsTemporaryModel>) {
    arrayActions[0].available = arrayActions[1].available = moment(event).format('MM/DD/YYYY HH:mm');
  }

  onChangeSelectAction(event, data: ActionsTemporaryModel, order) {
    if (!event.isInteracted) {
      return;
    }
    data.actionTypeId = event.value;
    if (this.utilities.isNullOrUndefined(data.actionTypeId)) {
      data.instructionTime = data.occurrenceTime = data.confirmationTime = null;
      data.instructionTimeChecked = data.occurrenceTimeChecked = data.confirmationTimeChecked = false;
      if (order == 1) {
        this.$instruction.dateValue = this.$occurence.dateValue = this.$confirmation.dateValue = null;
      }
      if (order == 2) {
        this.$instructionTwo.dateValue = this.$occurenceTwo.dateValue = this.$confirmationTwo.dateValue = null;
      }
    }
  }

  onChangePriorAuthorization(event, data) {
    data.withPriorAuthorization = event.checked;
  }

  onChangeInstructionTime(event, data: ActionsTemporaryModel) {
    data.instructionTime = this.utilities.isNullOrUndefined(event) ? event : moment(event).format('MM/DD/YYYY HH:mm');
  }

  onChangeOcurrenceTime(event, data: ActionsTemporaryModel) {
    data.occurrenceTime = this.utilities.isNullOrUndefined(event) ? event : moment(event).format('MM/DD/YYYY HH:mm');
  }

  onChangeConfirmationTime(event, data: ActionsTemporaryModel) {
    data.confirmationTime = this.utilities.isNullOrUndefined(event) ? event : moment(event).format('MM/DD/YYYY HH:mm');
  }

  instructionTimeChecked(actionsArray, data: ActionsTemporaryModel, clickedInstruction: boolean) {
    this.changeErrorTime = this.saveActionsDefault = false;
    data.instructionTime = data.instructionTime == undefined ? this.utils.convertDate(new Date()) : data.instructionTime;
    data.instructionTime = this.utils.convertDateFormatServer(data.instructionTime);
    if (!this.utilities.isNullOrUndefined(data.instructionTime)) {
      if (Date.parse(data.instructionTime) > Date.parse(this.utils.convertDate(new Date()))) {
        this.generateMessageSioNotification('error', '', 'La hora de instrucción de esta acción debe ser menor o igual a la hora del sistema.', true, true, false);
      } else {
        if (clickedInstruction && !data.isNew) {
          this.editActionsService([data], actionsArray);
        }
      }
    }
  }

  ocurrenceTimeChecked(actionsArray, data: ActionsTemporaryModel, clickedOcurrence: boolean) {
    this.changeErrorTime = this.saveActionsDefault = false;
    data.occurrenceTime = data.occurrenceTime == undefined ? this.utils.convertDate(new Date()) : this.utils.convertDateFormatServer(data.occurrenceTime);
    data.occurrenceTime = this.utils.convertDateFormatServer(data.occurrenceTime);
    data.instructionTime = this.utilities.isNullOrUndefined(data.instructionTime) ? data.occurrenceTime : this.utils.convertDateFormatServer(data.instructionTime);
    if (Date.parse(data.occurrenceTime) >= Date.parse(data.instructionTime)) {
      if (Date.parse(data.occurrenceTime) <= Date.parse(this.utils.convertDate(new Date()))) {
        if (clickedOcurrence && !data.isNew) {
          this.editActionsService([data], actionsArray);
        }
      } else {
        this.generateMessageSioNotification('error', '', 'La hora de ocurrencia de esta acción debe ser menor o igual a la hora del sistema.', true, true, false);
      }
    } else {
      this.generateMessageSioNotification('error', '', 'La hora de ocurrencia de esta acción debe ser mayor a la hora de instrucción.', true, true, false);
    }
  }

  confirmationTimeChecked(actionsArray, data: ActionsTemporaryModel, clickedConfirmation: boolean) {
    this.changeErrorTime = this.saveActionsDefault = false;
    data.confirmationTime = data.confirmationTime == undefined ? this.utils.convertDate(new Date()) : this.utils.convertDateFormatServer(data.confirmationTime);
    data.confirmationTime = data.confirmationTime == null ? this.utils.convertDateFormatServer(data.confirmationTime) : data.confirmationTime;
    data.instructionTime = this.utilities.isNullOrUndefined(data.instructionTime) ? data.confirmationTime : data.instructionTime;
    data.occurrenceTime = this.utilities.isNullOrUndefined(data.occurrenceTime) ? data.confirmationTime : data.occurrenceTime;
    if (Date.parse(data.confirmationTime) >= Date.parse(data.occurrenceTime) && Date.parse(data.confirmationTime) >= Date.parse(data.instructionTime)) {
      if (Date.parse(data.confirmationTime) <= Date.parse(this.utils.convertDate(new Date()))) {
        if (clickedConfirmation && !data.isNew) {
          this.editActionsService([data], actionsArray);
        }
      } else {
        this.generateMessageSioNotification('error', '', 'La hora de confirmación de esta acción debe ser menor o igual a la hora del sistema.', true, true, false);
      }
    } else {
      this.generateMessageSioNotification('error', '', 'La hora de confirmación de esta acción debe ser mayor o igual a la de ocurrencia o de instruccíon.', true, true, false);
    }
  }

  onChangeValueDNA(event, arrayActions: Array<ActionsTemporaryModel>) {
    arrayActions[0].dna = arrayActions[1].dna = Number.parseFloat(event.value).toFixed(2);
  }

  onChangeDescription(event, arrayActions: Array<ActionsTemporaryModel>) {
    arrayActions[0].description = arrayActions[1].description = event.value;
  }

  /**
   * Set variable de campo de busqueda elemento
   * @param event
   * @returns
   */
  inputChange(event) {
    if (this.utilities.isNullOrUndefined(event.value) || event.value == '') {
      this.searchElements = event.value;
      return;
    }
    this.searchElements = event.value.toUpperCase();
  }

  /**
   * Filtra elementos segun string en acciones
   * @param data
   * @param id
   * @returns
   */
  searchContentElement(data, id) {
    this.loadingScreenService.startLoading();
    let idActionNextListElement = null;
    if (data.length > 1) {
      const indexNextListElement = data.findIndex(at => at[0].actionObjectId == id);
      if ((indexNextListElement + 1) < data.length) {
        idActionNextListElement = this.utilities.isNullOrUndefined(data[indexNextListElement + 1][0].elementId) ? data[indexNextListElement + 1][0].actionObjectId : null;
      }
    }
    if (this.utilities.isNullOrUndefined(this.searchElements) || this.searchElements == '') {
      this.$listElements.forEach((e) => {
        if (e.id == id || e.id == idActionNextListElement) {
          e.data = [...this.elementsEvents];
        }
      });
      setTimeout(() => {
        this.loadingScreenService.stopLoading();
      }, 2000);
      return;
    }
    const arraySearchStrings = this.searchElements.split('%');
    let elementsFilter = [...this.elementsEvents];
    arraySearchStrings.forEach(stringSearch => {
      elementsFilter = elementsFilter.filter(ef => ef.name.includes(stringSearch));
    });
    this.$listElements.forEach((e) => {
      if (e.id == id || e.id == idActionNextListElement) {
        e.data = elementsFilter;
      }
    });
    this.searchElements = null;
    setTimeout(() => {
      this.loadingScreenService.stopLoading();
    }, 2000);
  }

  /**
   * Set general en modelo de notificaciones
   * @param typeNotification
   * @param titleNotification
   * @param message
   * @param closeButton
   * @param cancelButton
   * @param confirmButton
   */
  generateMessageSioNotification(typeNotification: string, titleNotification: string, message: string, closeButton: boolean, cancelButton: boolean, confirmButton: boolean) {
    const Notificationalert = new SioAlertModel(
      {
        type: typeNotification,
        title: titleNotification,
        text: message,
        showCloseButton: closeButton,
        showCancelButton: cancelButton,
        showConfirmButton: confirmButton
      }
    );
    this.sioAlertService.alert(Notificationalert).then();
  }

  defaultDates(): void {
    let dayOperative = new Date();
    this.minDateFilter = new Date(dayOperative.getFullYear() - 1, dayOperative.getMonth(), dayOperative.getDate());
    this.maxDateFilter = new Date(dayOperative.getFullYear() + 1, dayOperative.getMonth(), dayOperative.getDate());
  }

  maneuverInputMode(dataEvent) {
    this.maneuverModeInput.showModal(dataEvent);
  }

  entryMode(entryMode) {
    if (entryMode.mode) {
      this.maneuverModeInput.closeModal();
      this.maneuverAutomatic.user = this.user;
      this.maneuverAutomatic.showModal(entryMode.dataEvent);
    } else {
      this.saveManeuver(entryMode.dataEvent);
    }
  }

  /**
   * Obtiene parametro ed busqueda para filtrar eventos por elemento
   * @param event string
   * @returns string
   */
  inputChangeElementEvent(event) {
    if (this.utilities.isNullOrUndefined(event.value) || event.value == '') {
      this.searchEventByElements = undefined;
      return;
    }
    this.searchEventByElements = event.value.toUpperCase();
  }

  /**
   * Busqueda en DB de eventos con realación al elemento
   */
  searchEventsByElement(searchEventByElements) {
    this.loadingScreenService.startLoading();
    let filters = {
      element: searchEventByElements,
      numberResults: 30
    };
    this.eventManerversControllerService.getEventsByFilters(filters).subscribe(data => {
        this.elementObject(data);
        this.eventsData = [...this.loadObjectActionsTemporary(data)];
        this.maneuverSecuence(this.eventsData);
        this.loadingScreenService.stopLoading();
      },
      errorListEvent => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(errorListEvent));
        this.loadingScreenService.stopLoading();
      });
  }

  onChangeTrafficLight(arrayActions: Array<ActionsTemporaryModel>) {
    if (this.utilities.isNullOrUndefined(arrayActions[0].operative)) {
      arrayActions[0].operative = arrayActions[1].operative = moment().format('MM/DD/YYYY HH:mm');
      arrayActions[0].operativeTimeChecked = arrayActions[1].operativeTimeChecked = true;
    } else {
      arrayActions[0].operative = arrayActions[1].operative = null;
      arrayActions[0].operativeTimeChecked = arrayActions[1].operativeTimeChecked = false;
    }
    if (!arrayActions[0].isNew) {
      this.editActionsService(arrayActions, arrayActions);
    }
  }

  /**
   * redirecciona a flujos de maniobras en nueva pestaña
   * @param flow
   */
  redirectLinkManeuvers(flow) {
    let url = '/maniobras/event/' + flow.flowId;
    window.open(url, '_blank');
  }

  clearFilters() {
    this.loadingScreenService.startLoading();
    this.dateStart = null;
    this.dateEnd = null;
    this.searchEventByElements = null;
    this.loadEventsForDefault();
  }

}
