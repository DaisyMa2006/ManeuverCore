import { Component, OnInit, ViewChild } from '@angular/core';
import { MultiSelectComponent, CheckBoxSelectionService } from '@syncfusion/ej2-angular-dropdowns';
import { environment } from 'src/environments/environment';
import { isNullOrUndefined } from 'util';
import { DialogEditEventArgs, RowSelectEventArgs, SelectionSettingsModel, ToolbarItems, CommandModel, parentsUntil } from '@syncfusion/ej2-grids';
import { GridComponent, CommandColumnService, PageService, EditService, FilterService } from '@syncfusion/ej2-angular-grids';
import { ActionService } from 'src/app/api/services/sio/action.service';
import Utils from 'src/app/utils/utils';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
import { ClickEventArgs, ItemModel } from '@syncfusion/ej2-angular-navigations';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { ElementActionTypeService } from 'src/app/api/services/sio/element-action-type';
import { TooltipComponent } from '@syncfusion/ej2-angular-popups';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { FormGroup } from '@angular/forms';
import { ActionsModel } from 'src/app/model/Actions.model';
import { DatetimeComponent } from 'src/app/components/datetime/datetime.component';
import { CreateActionHistoricalComponent } from '../../components/create-action-historical/create-action-historical.component';
import { ElementsService } from '../../api/services/sio/elements.service';
import { AditionalFieldControllerService } from 'src/app/db/controller/aditionalfield.controller.service';
import { AdditionalFieldsActionsComponent } from 'src/app/components/additional-fields-actions/additional-fields-actions.component';
import { LocalStorageService } from 'src/app/api/services/local-storage.service';
import { MatrixControllerService } from 'src/app/db/controller/matrix.controller.service';
import CreateUtils from '../../utils/template/create';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { DatePipe } from '@angular/common';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import { Guid } from 'guid-typescript';
import { Subscription } from 'rxjs';
import { ActionsServiceEvent } from 'src/app/events/actions.service.Event';
import { TypeDependency } from 'src/app/model/typeDependency.model';
import { SioAlertModel } from 'src/app/shared/model/sio-alert.model';
import additionalFieldsUtils from 'src/app/utils/template/additionalFieldsUtils';
import { TypeValueModel } from 'src/app/model/TypeValue';
import { AdditionalFieldsConsignmentComponent } from 'src/app/components/additional-fields-consignment/additional-fields-consignment.component';
import { AdditionalFieldsSettledComponent } from 'src/app/components/additional-fields-settled/additional-fields-settled.component';
import * as XLSX from 'xlsx';
import Utilities from 'src/app/utils/utilities';
import { SioNotification } from 'src/app/shared/interface/notification.interface';
declare var require: any;
const $ = require('jquery');

@Component({
  selector: 'maneuvers-actions',
  templateUrl: './maneuvers-actions.component.html',
  styleUrls: ['./maneuvers-actions.component.css'],
  providers: [CheckBoxSelectionService, EditService, PageService, CommandColumnService, FilterService],

})
export class ManeuversActionsComponent implements OnInit {
  //Define propiedades para el componente Multiselect
  @ViewChild('checkbox')
  public checkbox: MultiSelectComponent;
  @ViewChild('checkboxOrigin')
  public checkboxOrigin: MultiSelectComponent;
  @ViewChild('createActionComponent') public createActionComponent: CreateActionHistoricalComponent;
  @ViewChild('checkboxActions')
  public checkboxActions: MultiSelectComponent;
  public checkFields: Object = { text: 'description', value: 'id' };
  public datafield: Object = { text: 'name', value: 'id' };
  public fieldData: Object = { text: 'description', value: 'id' };
  public actionsfield: Object = { text: 'description', value: 'id' };
  public minDate: Date;
  public maxDate: Date;
  //Define propiedades para el componente Grid
  //Define propiedades del tooltip
  @ViewChild('tooltip') public tooltip: TooltipComponent;
  @ViewChild('grid') public grid: GridComponent;
  @ViewChild('grid1') public grid1: GridComponent;
  @ViewChild(AdditionalFieldsConsignmentComponent) $additionalfieldsconsignment: AdditionalFieldsConsignmentComponent;
  @ViewChild(AdditionalFieldsSettledComponent) $additionalfieldsSettled: AdditionalFieldsSettledComponent;
  public actionsData: any;
  suscription: Subscription
  public sortOptions = { columns: [{ field: 'occurrenceTime', direction: 'Ascending' }] };
  public filterSettings: Object;
  public editSettings: Object;
  public orderidrules: Object;
  public customeridrules: Object;
  public freightrules: Object;
  public editparams: Object;
  public pageSettings: Object;
  public formatoptions: Object;
  public buttons: CommandModel[];
  public toolbar: (ToolbarItems | ItemModel)[];
  selectionSettings: SelectionSettingsModel;
  //Variables globales
  utilities = new Utilities();
  utils: any;
  public listElements = new Array<any>();
  public allAdditionalFields = new Array<any>();
  public defaultElements = new Array<any>();
  public system = new Array<any>();
  public systemsInDb = new Array<any>();
  public defaultSystem = new Array<string>();
  public agent = new Array<any>();
  public defaultAgent = new Array<string>();
  public actionsPar = new Array<any>();
  public defaultActions = new Array<any>();
  public selectActions = new Array<any>();
  public origin = new Array<any>();
  public defaultOrigin = new Array<any>();
  public selectOrigin = new Array<string>();
  public statusInActions = new Array<string>();
  public defaultStatus = new Array<string>();
  public dateStart: Date;
  public dateEnd: Date;
  public cardFiltersCollapsed: boolean = false;
  public results: number = 0;
  public selectedActions: any;
  public filtersActions: any;
  //se inicializan si hay cambios en listas por defecto
  public edition: boolean = false;
  public actionTrue: boolean = false;
  public originTrue: boolean = false;
  public editAction: boolean = true;
  public deleteAction: boolean = true;
  public cloneAction: boolean = true;
  public showComboAction: boolean = false;
  createUtils: any;
  allElements: any;
  statusTypeValues: any;
  allActions: any;
  actions: any;
  showCreateAction: boolean = false;
  selectedAction;
  errorMessage: string = null;
  allSubstations: any;
  showLabel: boolean = false;
  showGrid: boolean = false;
  disabledComponent: boolean = false;
  listPreautoriza: { id: boolean; name: string; }[];
  actManeuvers: ActionsModel = new ActionsModel();
  messageError;
  instructionError;
  occurrenceError;
  confirmationError;
  additionalFieldsError;
  agentError
  elementTypeError
  elementError
  actionError
  instructionT;
  occurrenceT;
  confirmationT;
  company;
  companyShortName;
  authorization;
  elementType
  element;
  actionType;
  elementTypeId;
  elementName;
  transitions;
  detailedCausesActived;
  elementsType;
  detailedCauses;
  additionalFieldsUtils;
  detailedCausesByElementType: Array<TypeValueModel> = [];
  isCloned: boolean = false;
  title: string;
  actionMessage: string = null;
  showEditAction: boolean = false;
  unavailableElementByAction: Array<any> = [];
  matrices: Array<any> = [];
  matrixDetailedCausesSystems: Array<any> = [];
  checkvalidateTransitions: boolean = false;
  causesActivedByPanel: Array<TypeDependency> = [];
  matrixActionCause: Array<TypeDependency> = [];
  pageRoute = { "route": '', "name": '' };
  promises = [];
  suplementarySchemes = [];
  panel;
  actionArrayValidation: Array<ActionsModel> = []

  @ViewChild('instructionTime') public instructionTime: DatetimeComponent;
  @ViewChild('occurrenceTime') public occurrenceTime: DatetimeComponent;
  @ViewChild('confirmationTime') public confirmationTime: DatetimeComponent;
  @ViewChild('orderForm') public orderForm: FormGroup;
  @ViewChild('additionalFields') additionalFieldsComponent: AdditionalFieldsActionsComponent;
  public orderData: object;
  constructor(
    private sioAlertService: SioAlertService,
    private actionsSerive: ActionService,
    private actionsServiceEvent: ActionsServiceEvent,
    private elementControllerService: ElementControllerService,
    private elementsService: ElementsService,
    private elementActionTypeService: ElementActionTypeService,
    private loadingScreenService: LoadingScreenService,
    private aditionalFieldControllerService: AditionalFieldControllerService,
    private localStorageService: LocalStorageService,
    private matrixControllerService: MatrixControllerService,
    private maneuverService: ManeuversService,
    private datePipe: DatePipe,
    private typeValuesService: TypeValuesService) {
    this.utils = new Utils();
    this.additionalFieldsUtils = new additionalFieldsUtils();
    this.createUtils = new CreateUtils(elementControllerService);
  }

  ngOnInit() {
    this.getDependencies();
    this.getSystems();
    this.getElementsType();
    this.getDetailedCauses();
    this.loadInitServices();
    this.defaultDates();
    this.getMatrixCausePanel();
    this.getMatrixActionCause();
    this.getMatrixDetailedCausesSystems();
    this.messageError = '';
    this.instructionError = false;
    this.occurrenceError = false;
    this.confirmationError = false;
    this.additionalFieldsError = false;
    this.agentError = false;
    this.elementTypeError = false;
    this.elementError = false;
    this.actionError = false;
  }

  getSystems() {
    this.typeValuesService.getbytype(environment.type_values.system).then(data => {
      this.systemsInDb = data;
    })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  getMatrixDetailedCausesSystems() {
    this.typeValuesService.getDependenciesMatrix(environment.type_values.detailedCausesSystem)
      .then(data => {
        this.matrixDetailedCausesSystems = data
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  getMatrixCausePanel() {
    let idPanel = environment.actionOriginPanelIdHistorical;
    this.typeValuesService.getDependenciesMatrix(environment.type_values.causePanel)
      .then(data => {
        this.causesActivedByPanel = data.filter(item => item.typeTargetId == idPanel).map(itemCause => { return itemCause.typeOriginId });
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  getMatrixActionCause() {
    this.typeValuesService.getDependenciesMatrix(environment.type_values.actionCause)
      .then(data => {
        this.matrixActionCause = data
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  getDependencies() {
    this.typeValuesService.getDependenciesMatrix(environment.type_values.elementDetailedCause)
      .then(data => {
        this.detailedCausesActived = data;
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  getElementsType() {
    this.typeValuesService.getbytype(environment.type_values.elementsType).then(data => {
      this.elementsType = data;
    })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  getDetailedCauses() {
    this.typeValuesService.getbytype(environment.type_values.detailedCauses)
      .then(data => {
        this.detailedCauses = data.filter(item => !item.disabled)
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  setToolbarGrid(arg:Array<string>){ 
    let toolbar:(ToolbarItems | ItemModel)[];
    toolbar = [{ text: 'Validación automática', tooltipText: 'Validación automática', prefixIcon: 'sio-icon ico-cambio-operativo', id: 'btnValidateActions', align: 'Right' },
    { text: 'Nueva acción', tooltipText: 'Nueva acción', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewActions' },
    { text: 'Clonar acción', tooltipText: 'Clonar acción', prefixIcon: 'sio-icon ico-agregar', id: 'btnCloneAction', align: 'Left' },
    { text: 'Exportar excel', tooltipText: 'Exportar excel', prefixIcon: 'sio-icon ico-exportar-excel', id: 'btnExcelExport', align: 'Right' },
    { text: 'Eliminar seleccionados', tooltipText: 'Eliminar seleccionados', prefixIcon: 'sio-icon ico-eliminar', id: 'btnDeleteActions' },
    { text: 'Validar seleccionados', tooltipText: 'Validar seleccionados', prefixIcon: 'sio-icon ico-enviado', id: 'btnValidateActionsSelected' }]

    return toolbar.filter(item => arg.some(a => a === item['id']))
  }

  //se retiro este metodo que esta en additional-fields-actions filterAdditionalFieldsByAction

  loadAdditionalFileds() {
    this.aditionalFieldControllerService.index().
      then((data) => {
        this.allAdditionalFields = data;
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }
  /**
   * Inicializa las propiedades del componente Grid syncfusion
   */
  initComponentGrid(): void {
    let buttons = ['btnValidateActions', 'btnNewActions', 'btnExcelExport' ]
    this.toolbar = this.setToolbarGrid(buttons);
    this.editSettings = { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Normal', allowEditOnDblClick: false };
    this.selectionSettings = { persistSelection: true, type: "Multiple", checkboxOnly: true };
    this.formatoptions = { type: 'dateTime', format: 'd/M/y HH:mm' };
    this.filterSettings = { type: 'CheckBox' };
    this.buttons = [
      { type: 'Edit', buttonOption: { iconCss: 'sio-icon ico-editar' } },
      { type: 'Delete', buttonOption: { iconCss: 'sio-icon ico-eliminar' } },
      { type: 'Save', buttonOption: { iconCss: 'sio-icon ico-guardar' } },
      { type: 'Cancel', buttonOption: { iconCss: 'sio-icon ico-cancelado' } }
    ];
    this.pageSettings = { pageSizes: true, pageSize: 20 };
  }

  loadInitServices() {
    //Obtiene la data para las listas en filtros
    this.actionsSerive.getFilterOptions().subscribe((data => {
      this.statusInActions = this.functionOrderList(data.actionStatuses);//Carga lista de estados de las acciones
      this.origin = this.functionOrderList(data.originPanel.filter(item => item.id != environment.actionOriginPanelIdTypicals));
      // this.origin = this.functionOrderList(data.originPanel);
      this.loadList(data.elementTypes, 'elementTypes');//carga lista de tipos de elementos
      this.loadList(data.systems, 'systems');//carga lista de tipos de systema
      this.loadList(data.companies, 'companies');//carga lista de agentes
      this.loadListActionsPar(data.pairedActionTypes);//carga lista de acciones pares
      this.defaultValues();
      this.defaultValuesList();
      this.setValuesFilterCreateAction();
    }));
    this.elementsService.getAllSubstations()
      .then(data => {
        this.createActionComponent.substation = data;
        this.createActionComponent.substationFiltered = data;
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    //Obtiene los estados en las acciones
    this.typeValuesService.getbytype(environment.type_values.statusAction).then((data) => { this.statusTypeValues = data; })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    //Obtiene los elementos desde localstorage
    this.elementControllerService.index().then((data) => {
      this.allElements = data[0];
      this.createActionComponent.elements = this.allElements;
      this.createActionComponent.elementsFiltered = this.allElements;
    })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    //Obtiene todas las acciones
    this.elementActionTypeService.getElementActionType().then((data) => {
      this.allActions = data;
    })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    //Se crea lista con opcion SI y NO para lista de preautorizada
    this.listPreautoriza = [{ id: true, name: 'Si' },
    { id: false, name: 'No' }];
    //Se consultan matrices de la app
    this.getMatrixByCollectionIndexWithTargets();
  }
  /**
   * Carga la lista de acciones pares
   * @param actions contiene acciones
   */
  loadListActionsPar(actions: any) {
    let actionsPar = new Array<any>();
    actions.forEach(action => {
      if (!isNullOrUndefined(action.typeOriginId) && !isNullOrUndefined(action.typeTargetId)) {
        actionsPar.push({ "id": action.id, "description": action.typeOrigin.description + " - " + action.typeTarget.description, "typeOriginId": action.typeOrigin.id, "typeTargetId": action.typeTarget.id })
      } else {
        actionsPar.push({ "id": action.id, "description": action.typeOrigin.description, "typeOriginId": action.typeOrigin.id, "typeTargetId": undefined })
      }
    });
    this.actionsPar = this.functionOrderList(actionsPar);
  }

  getTransitionsByAction(elementTypeId) {
    let transitions = this.allActions.filter(e => e.elementType == elementTypeId)
      .map(e => e.actionType);
    if (transitions.length > 0) {
      return transitions;
    }
    else
      return undefined;
  }
  /**
   * Configura la data para presentarse como lista
   * @param data contiene data para mapear listas generales
   */
  loadList(data: any, type: string) {
    data.forEach(item => {
      if (type == 'elementTypes') {
        this.listElements.push({ "id": item, "description": item })
      }
      if (type == 'systems') {
        this.system.push({ "id": item, "description": item })
      }
    });
    if (type == 'companies') {
      let agent = Array<any>();
      data.forEach(item => {
        if (!isNullOrUndefined(item.companyName) && !isNullOrUndefined(item.companyShortName) && item.companyName != '' && item.companyShortName != '') {
          agent.push({ "id": item.companyName, "description": item.companyShortName })
        }
      });
      this.agent = this.functionOrderList(agent);
    }
  }
  /**
   * Ordena la lista de acciones pares
   * @param arrayAction contiene acciones pares
   */
  functionOrderList(arrayAction: Array<any>) {
    arrayAction.sort(function (a, b) {
      if (a.description.toLowerCase() > b.description.toLowerCase()) { return 1; }
      if (a.description.toLowerCase() < b.description.toLowerCase()) { return -1; }
      // a must be equal to b
      return 0;
    });
    return arrayAction;
  }
  /**
   *  Se asignan valores por defecto en filtros de busqueda a los campos fecha
   */
  defaultDates(): void {
    let dayOperative = new Date();
    this.dateStart = this.dateEnd = new Date(dayOperative.getFullYear(), dayOperative.getMonth(), dayOperative.getDate() - 1);
    this.minDate = this.maxDate = new Date(this.dateEnd);
  }
  /**
   * Se asignan valores por defecto en filtros de busqueda
   */
  defaultValues(): void {
    this.defaultAgent = [];
    this.defaultElements = [];
    this.defaultSystem = [];
    this.defaultStatus = [environment.type_values.statusEjecutadaAction, environment.type_values.statusValidatedAction, environment.type_values.statusEditAction];
    this.actionsData = this.selectActions = this.selectOrigin = [];
    this.checkboxOrigin.selectAll(true);
    this.checkboxActions.selectAll(true);
    this.showGrid = this.showLabel = false;
  }
  /**
   * Se asignan valores por defecto en filtros de acciones pares y origen
   */
  defaultValuesList(): void {
    this.actionsPar.forEach((itemAction, i) => {
      this.defaultActions[i] = itemAction.id;
    });
    this.origin.forEach((itemOrigin, i) => {
      this.defaultOrigin[i] = itemOrigin.id;
    });
  }
  /**
   * Asigna valores al campo fecha inicial y valor minimo para el componente
   * @param event obtiene evento onChange de la fecha inicial ingresada
   */
  searchByDatestart(event: any) {
    this.dateStart = new Date(event);
    this.minDate = new Date(this.dateStart);
  }
  /**
   * Asigna valores al campo fecha final y valor maximo para el componente
   * @param event obtiene evento onChange de la fecha final ingresada
   */
  searchByDateEnd(event: any) {
    this.dateEnd = new Date(event);
    this.maxDate = new Date(this.dateEnd);
  }
  /**
   * (Inicia sección de onChange en filtros)Asignación de valores a variables de los filtros según seleccion del usuario
   * @param event contiene data de la selección en las lista de filtros
   */
  changeSystem(event: any) {
    this.defaultSystem = event.value;
  }
  changeAgent(event: any) {
    this.defaultAgent = event.value;
  }
  changeElement(event: any) {
    this.defaultElements = event.value;
  }
  changeAction(event: any) {
    this.selectActions = event.value;
    this.actionTrue = true;
  }
  changeOrigin(event: any) {
    this.selectOrigin = event.value;
    this.originTrue = true;
  }
  changeStatus(event: any) {
    this.defaultStatus = event.value;
  }
  //(Finaliza sección de onChange en filtros)

  /**
   * collapsa el card de filtros de busqueda
   */
  collapseCardFilter(): void {
    this.cardFiltersCollapsed = !this.cardFiltersCollapsed;
  }
  /**
   * Realiza alistamiento de data para petición al servicio de acciones
   */
  searchActionsHistory(functionCall?: any): void {
    this.loadAdditionalFileds();
    this.loadingScreenService.startLoading();//habilita loading
    //Alistamiento de data para actionTypeIds
    let filterActions = new Array<any>();
    if (!isNullOrUndefined(this.selectActions)) {
      this.selectActions.forEach(selectAction => {
        this.actionsPar.forEach(filter => {
          if (filter.id == selectAction) {
            filterActions.push(filter.typeOriginId);
            filterActions.push(filter.typeTargetId);
          }
        })
      })
    }
    //se cargan los filtros
    this.filtersActions = {
      "dateFrom": this.utils.convertDate(this.dateStart),
      "dateTo": this.datePipe.transform(this.dateEnd, 'MM/dd/yyyy') + " 23:59",
      "statusIds": this.defaultStatus,
      "systems": this.defaultSystem,
      "elementCompanyNames": this.defaultAgent,
      "elementTypeIds": this.defaultElements,
      "actionTypeIds": filterActions,
      "originPanelIds": this.selectOrigin,
      "limitTo": 10000
    }

    //se hace petición POST al servidor
    this.actionsSerive.getFilterActions(this.filtersActions).subscribe((data => {
      this.initComponentGrid();
      this.actionsData = this.defineFieldsGrid(data);
      this.results = this.actionsData.length;
      this.showGrid = this.showLabel = true;

      let buttons = ['btnValidateActions', 'btnNewActions', 'btnExcelExport' ]
      this.toolbar = this.setToolbarGrid(buttons);

      if (!isNullOrUndefined(this.grid)) {
        this.grid.clearSelection();
        document.getElementById('grid_toolbarItems').style.height = '45px';
      }
      if (!isNullOrUndefined(functionCall) && (functionCall == 'deleteAction' || functionCall == 'deleteActions'))
        this.actionsServiceEvent.loadChangesInGrid(functionCall);
      else
        this.loadingScreenService.stopLoading();//deshabilita loading
    }));

  }
  /**
   * Agrega valores faltantes para campos dinamicos Detalle y template Detalle
   * @param data contiene data de la grid
   */
  defineFieldsGrid(data: any) {
    data.forEach(action => {
      action.instructionTime = !isNullOrUndefined(action.instructionTime) ? new Date(action.instructionTime) : undefined;
      action.occurrenceTime = !isNullOrUndefined(action.occurrenceTime) ? new Date(action.occurrenceTime) : undefined;
      action.confirmationTime = !isNullOrUndefined(action.confirmationTime) ? new Date(action.confirmationTime) : undefined;

      switch (action.actionType.description) {
        case 'Indisponible':
          action.detalleByTypeAction = action.causeOrigin; //causeOrigin contiene la información del campo causa detallada y campo origen en los campos adicionales
          break;
        case 'Cambio de disponibilidad':
          action.detalleByTypeAction = action.causeOrigin;
          break;
        case 'No Operativo':
          action.detalleByTypeAction = !isNullOrUndefined(action.elementCausingId) ? this.allElements.filter(item => item.id == action.elementCausingId)[0].name : null;
          break;
        default:
          action.detalleByTypeAction = !isNullOrUndefined(action.causeOperational) ? action.causeOperational.description : null;
          break;
      }
    });
    return data;
  }
  /**
   * 
   * @param args 
   */
  actionComplete(args: DialogEditEventArgs): void {
    if ((args.requestType === 'beginEdit' || args.requestType === 'add')) {
      const dialog = args.dialog;
      dialog.width = '100%';
      if (args.requestType === 'beginEdit') {

        dialog.header = args.requestType === 'beginEdit' ? 'Editar Acción' : 'Nueva acción';          
      }
    }
  }

  getUnavailableElements(action) {
    this.actionsSerive.getUnavailableActionsByAction(action).subscribe((data => {
      this.unavailableElementByAction = this.additionalFieldsUtils.setUnavailableElementByAction(data, this.unavailableElementByAction)
      if (this.additionalFieldsComponent != null) {
        this.additionalFieldsComponent.equiposCausantes = this.unavailableElementByAction;
        this.additionalFieldsComponent.equipoCausante(this.unavailableElementByAction);
      }
    }));
  }

  /**
   * Limipar campos
   */

  clearFields() {
    this.messageError = '';
    this.instructionError = false;
    this.occurrenceError = false;
    this.confirmationError = false;
    this.additionalFieldsError = false;
    this.agentError = false;
    this.elementTypeError = false;
    this.elementError = false;
    this.actionError = false;
  }

  /**
   * Validación de campos al editar acciones de maniobras
   */
  validateForm() {
    this.clearFields();
    if (isNullOrUndefined(this.instructionT) || this.instructionT == 'aN/aN/NaN aN:aN') {
      this.messageError = 'El campo Tiempo de Instrucción es obligatorio';
      this.instructionError = true;
      return false;
    }
    if (isNullOrUndefined(this.occurrenceT) || this.occurrenceT == 'aN/aN/NaN aN:aN') {
      this.messageError = 'El campo Tiempo de Ocurrencia es obligatorio';
      this.occurrenceError = true;
      return false;
    }
    if (isNullOrUndefined(this.confirmationT) || this.confirmationT == 'aN/aN/NaN aN:aN') {
      this.messageError = 'El campo Tiempo de Confirmación es obligatorio';
      this.confirmationError = true;
      return false;
    }
    if (Date.parse(this.occurrenceT) < Date.parse(this.instructionT)) {
      this.messageError = 'El campo Tiempo de Ocurrencia debe ser mayor al Tiempo de Instrucción';
      this.occurrenceError = true;
      return false;
    }
    if (Date.parse(this.confirmationT) < Date.parse(this.occurrenceT)) {
      this.messageError = 'El campo Tiempo de Confirmación debe ser mayor al Tiempo de Ocurrencia';
      this.confirmationError = true;
      return false;
    }
    if (this.company == undefined) {
      this.messageError = 'El campo agente es obligatorio';
      this.agentError = true;
      return false;
    }
    if (this.elementType == undefined) {
      this.messageError = 'El campo tipo elemento es obligatorio';
      this.elementTypeError = true;
      return false;
    }
    if (this.element == undefined) {
      this.messageError = 'El campo elemento es obligatorio';
      this.elementError = true;
      return false;
    }
    if (this.actionType == undefined) {
      this.messageError = 'El campo acción es obligatorio';
      this.actionError = true;
      return false;
    }

    return true;
  }

  /**
   * Método que invoca el servicio para la actualización de acciones
   */

  EditAction() {
    this.actionsSerive.updateFields(this.actManeuvers, this.actManeuvers.id)
      .then(() => {
        this.actionsServiceEvent.loadActionsUpdated(true);
        const texto = "El registro se actualizó de forma exitosa";
        const alertModel = new SioAlertModel(
          {
            type: "success",
            title: "",
            text: texto
          }
        );
        this.sioAlertService.alert(alertModel).then(result => {

        });
      })
      .catch(err => {
        const mns = "La acción no se pudo actualizar: (" + err.status + ": " + err.statusText + ")";
        this.errorAlert(mns);
      });
  }

  /**
   * Método que invoca el servicio para la clonación de acciones
   */

  async CloneAction() {
    const rpt = await this.actionsSerive.saveActions(this.actManeuvers)
      .then(() => {
        const mns = 'El registro se ha clonado de forma exitosa';
        const alertModel = new SioAlertModel(
          {
            type: "success",
            title: "",
            text: mns
          }
        );
        this.sioAlertService.alert(alertModel).then(result => {

        });
      })
      .catch(err => {
        const mns = "La acción no se pudo clonar: (" + err.status + ": " + err.statusText + ")";
        this.errorAlert(mns)
      });
    return rpt;
  }

  errorAlert(message: string) {
    const alertModel = new SioAlertModel(
      {
        type: "error",
        title: "",
        text: message
      }
    );
    this.sioAlertService.alert(alertModel);
  }

  /**
   * Método que invoca el servicio para la eliminación de acciones
   */

  DeleteAction() {
    return new Promise((resolve, reject) => {
      this.actionsSerive.deleteActions(this.actManeuvers)
        .then((data) => {
          resolve(true);
        })
        .catch((error) => {
          this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
          resolve(error);
        });
    });
  }

  buildActionsArrayToValidate(arg:any){
    if(arg.name == "rowSelected"){
      if(!isNullOrUndefined(arg.data)){
        let found = this.actionArrayValidation.findIndex(item => item.id == arg.data.id)
        if(found == -1){
          this.actionArrayValidation = [...this.actionArrayValidation, arg.data]
        }
      }
    }
    else if(arg.name == "rowDeselected"){
      let position = this.actionArrayValidation.findIndex(item => item.id == arg.data[0].id);
      if(position != -1){
        this.actionArrayValidation.splice( position, 1 );
      }
    }
  }

  /**
   * metodo del grid. Obtiene los registros seleccionados del grid y valida acciones en toolbar
   * @param args:
   */
  rowSelected(args: RowSelectEventArgs) {
    this.buildActionsArrayToValidate(args);
    this.errorMessage = null;
    if (!isNullOrUndefined(args)) { this.selectedAction = args.data; }
    this.selectedActions = this.grid.getSelectedRecords();
    if (this.selectedActions.length > 1) {
      this.errorMessage = null;
      this.showCreateAction = false;
      this.showLabel = false;
      let buttons = ['btnValidateActions', 'btnNewActions', 'btnExcelExport', 'btnValidateActionsSelected', 'btnDeleteActions' ]
      this.toolbar = this.setToolbarGrid(buttons);
    }
    if (this.selectedActions.length == 1) {
      this.showLabel = false;
      let buttons = ['btnValidateActions', 'btnNewActions', 'btnExcelExport', 'btnValidateActionsSelected', 'btnCloneAction' ]
      this.toolbar = this.setToolbarGrid(buttons);
    }

  }
  /**
 * metodo del grid. Deselecciona registros de la grid y valida acciones en toolbar
 * @param args:
 */
  rowDeselected(args: RowSelectEventArgs) {
    this.buildActionsArrayToValidate(args)
    this.showCreateAction = false;
    this.selectedActions = this.grid.getSelectedRecords();
    if (this.selectedActions.length == 1) {
      this.showLabel = false;
      let buttons = ['btnNewActions', 'btnCloneAction', 'btnValidateActions', 'btnExcelExport']
      this.toolbar = this.setToolbarGrid(buttons);
    }
    if (this.selectedActions.length == 0) {
      this.showLabel = true;
      let buttons = ['btnNewActions', 'btnValidateActions', 'btnExcelExport']
      this.toolbar = this.setToolbarGrid(buttons);
    }
  }

  updateActionsValidated(actions:Array<ActionsModel>){
    if(actions.length == 0){
      const alertModel = new SioAlertModel({type: "info", title: "No se validaron las acciones", text: 'Las acciones seleccionadas no cumplen los criterios de validación.'});
      this.sioAlertService.alert(alertModel);
      return;
    }
     this.loadingScreenService.startLoading();
     this.actionsSerive.updateActions(actions)
     .then(() => {
       this.grid.clearSelection();
       this.loadingScreenService.stopLoading();
       this.updateDataGrid(actions, this.actionsData);
       const texto = `Acciones validadas exitosamente: ${actions.length}` ;
       const alertModel = new SioAlertModel({type: "success", title: "Validación exitosa", text: texto});
       this.sioAlertService.alert(alertModel);
    })
    .catch(err => {
       this.loadingScreenService.stopLoading();
       this.userMessages('error', this.utilities.parseMessageServerInMessageUser(err));
    });
  }
  /**
   * 
   * @param args tipos de eventos en grid
   */
  clickHandler(args: ClickEventArgs): void {
    this.createActionComponent.setDefaultOriginValue();
    let actionsToUpdate:Array<ActionsModel> 
    switch(args.item.id){
      case 'btnNewActions':
        this.showCreateAction = true;
        this.isCloned = false;
        this.createActionComponent.setNewActionFromNewActionButton();
        this.title = "Nueva acción";
        break;
      
      case 'btnCloneAction':
        this.showCreateAction = true;
        this.isCloned = true;
        this.createActionComponent.setNewActionFromCloneActionButton();
        this.title = "Clonar acción";
        break;

      case 'btnValidateActions':
        actionsToUpdate = this.additionalFieldsUtils.validateActions(this.actionsData).validActions;
        this.updateActionsValidated(actionsToUpdate)
        break;

      case 'btnDeleteActions':
        this.fuctionDeleteActions();
        break;
      
      case 'btnValidateActionsSelected': 
        actionsToUpdate = this.additionalFieldsUtils.validateActions(this.actionArrayValidation).validActions;
        this.updateActionsValidated(actionsToUpdate)
        this.actionArrayValidation = [];
        break;
      
      case 'btnExcelExport':
        this.exportConsultToExcel();
        break;
    }
  }

  updateDataGrid(actionsToUpdate:Array<ActionsModel>, actionsGrid){
    let position;
    for(let i = 0; i < actionsToUpdate.length; i++){
      position = actionsGrid.findIndex(item => item.id == actionsToUpdate[i].id);
      if(position != -1){
        actionsGrid[position].statusType = environment.validateStatus;
        actionsGrid[position].statusTypeId = environment.validateStatus.id;
      }
    }
    this.grid.dataSource = actionsGrid;
    if(!isNullOrUndefined(this.grid.renderModule)) {this.grid.refresh()}
  }

  /**
   * Se valida lista de acciones a presentar segun el elemento
   * @param rowData contiene data de la fila seleccionada
   */
  getActionsByElement(rowData) {
    if (!isNullOrUndefined(rowData.data.elementTypeId)) {
      this.elementType = rowData.data.elementTypeId
      this.element = rowData.data.elementId;
      this.actions = this.allActions.filter(item => item.elementType == rowData.data.elementTypeId);
      this.setDetailedCausesFromMatrix(this.elementType, this.element)
    }
  }
  /**
   * muestra tooltip segun tipo de elemento in grid
   * @param args obtiene evento mouseover in grid
   */
  mouseover(args) {
    if (args.target.classList.contains('circleStatusInGrid')) {
      this.tooltip.content = args.target.classList[1];
    }
  }


  setInstructionDate(event) {
    this.instructionT = event != null ? this.utils.convertDate(this.utils.convertDateWithHours(event)) : null;
  }
  setOcurrenceDate(event) {
    this.occurrenceT = event != null ? this.utils.convertDate(this.utils.convertDateWithHours(event)) : null;

  }
  setConfirmationDate(event) {
    this.confirmationT = event != null ? this.utils.convertDate(this.utils.convertDateWithHours(event)) : null;
  }

  onChangeAgent(event) {
    this.company = event.itemData.id;
    this.companyShortName = event.itemData.description;
  }

  onChangeAuthorization(args) {
    this.authorization = args.itemData.id;
  }

  onChangeElementType(args) {
    this.elementType = args.itemData.id;
  }

  onChangeElement(args) {
    this.element = args.itemData.id;
    this.elementTypeId = args.itemData.typeId;
    this.elementName = args.itemData.name;
  }

  onChangeAction(args) {
    this.actionType = args.itemData.id;
  }

  ngOnDestroy() {
    if (!isNullOrUndefined(this.suscription)) { this.suscription.unsubscribe() }
  }

  clickedSave(data: any, accion: any) {
    // this.actManeuvers = this.additionalFieldsComponent.action;
    this.checkvalidateTransitions = false;
    this.loadingScreenService.startLoading();
    if (this.validateForm()) {
      if (!this.additionalFieldsComponent.validateEmptyFields()) {
        this.actManeuvers = data;
        if (this.actManeuvers.causeOperationalId == environment.event) { this.actManeuvers.fileDocumentNumber = this.additionalFieldsComponent.action.fileDocumentNumber }
        this.actManeuvers.instructionTime = this.instructionT;
        this.actManeuvers.occurrenceTime = this.occurrenceT;
        this.actManeuvers.confirmationTime = this.confirmationT;
        this.actManeuvers.statusTypeId = environment.type_values.statusEditAction;
        this.validateTransitions(this.actManeuvers)
          .then(() => {
            this.loadingScreenService.stopLoading();
            this.EditAction();
            this.actionsServiceEvent.onLoadActionsUpdated.subscribe({
              next: (res: any) => {
                this.suscription = this.actionsSerive.getFilterActions(this.filtersActions).subscribe((dataActions => {
                  this.actionsData = this.defineFieldsGrid(dataActions);
                  this.results = this.actionsData.length;
                  this.showGrid = this.showLabel = true;
                  this.grid.clearSelection();
                  this.grid.detailRowModule.collapseAll();
                  this.edition = false;
                  this.showEditAction = false;
                  $(".e-row").removeClass('disabled-class');
                  $(".e-gridheader").removeClass('disabled-class');
                  $("#gridData_toolbarItems").removeClass('disabled-class');
                  this.clearFields();
                }));
              }
            })
          })
          .catch(action => {
            this.setErrorValidateTransition(action, 'edit');
            this.checkvalidateTransitions = true;
            this.loadingScreenService.stopLoading();
          })
      }
      else {
        this.messageError = 'La información de detalle se debe completar';
        this.additionalFieldsError = true;
        this.loadingScreenService.stopLoading();
      }
    }

  }

  async clickedClone(data: any, accion: any) {

    let modelSet = new ActionsModel();
    this.actManeuvers = modelSet;
    if (this.validateForm()) {
      if (!this.additionalFieldsComponent.validateEmptyFields()) {

        this.actManeuvers = data;
        this.actManeuvers.elementCompanyName = this.company;
        this.actManeuvers.elementCompanyShortName = this.companyShortName;
        this.actManeuvers.instructionTime = this.instructionT;
        this.actManeuvers.occurrenceTime = this.occurrenceT;
        this.actManeuvers.confirmationTime = this.confirmationT;
        this.actManeuvers.scheduledStartDate = this.instructionT;
        this.actManeuvers.withPriorAuthorization = this.authorization;
        this.actManeuvers.elementTypeId = this.elementType;
        this.actManeuvers.elementId = this.element;
        this.actManeuvers.elementName = this.elementName;
        this.actManeuvers.actionTypeId = this.actionType;
        this.actManeuvers.originPanelId = environment.historicalPanel;
        this.actManeuvers.statusTypeId = environment.statusAction.ejecutada;
        this.actManeuvers.id = Guid.create().toString();
        this.grid.detailRowModule.collapseAll();
        this.searchActionsHistory();
        this.edition = false;
        this.showEditAction = false;
        $(".e-row").removeClass('disabled-class');
        $(".e-gridheader").removeClass('disabled-class');
        $("#gridData_toolbarItems").removeClass('disabled-class');
        if(!isNullOrUndefined(this.grid.renderModule)) {this.grid.refresh()}
        this.clearFields();
      }
      else {
        this.messageError = 'La información de detalle se debe completar';
        this.additionalFieldsError = true;

      }
    }

  }

  clickedDelete(data: any, accion: any) {
    // async clickedDelete(data: any, accion: any) {

    let modelSet = new ActionsModel();
    this.actManeuvers = modelSet;
    this.actManeuvers = data;
    this.loadingScreenService.startLoading();
    this.validateTransitionsWhenDeleteActions([this.actManeuvers])
      .then(() => {
        this.DeleteAction()
          .then(() => {
            this.actionsServiceEvent.onLoadActionsGrid.subscribe({
              next: (res: any) => {
                if (res == "deleteAction") {
                  this.loadingScreenService.stopLoading();
                  this.edition = false;
                  this.showEditAction = false;
                  $(".e-row").removeClass('disabled-class');
                  $(".e-gridheader").removeClass('disabled-class');
                  $("#gridData_toolbarItems").removeClass('disabled-class');
                  if(!isNullOrUndefined(this.grid.renderModule)) {this.grid.refresh()}
                  this.clearFields();
                  const mns = 'El registro se ha eliminado de forma exitosa';
                  const alertModel = new SioAlertModel(
                    {
                      type: "success",
                      title: "",
                      text: mns
                    }
                  );
                  this.sioAlertService.alert(alertModel).then(result => {

                  });
                }
              }
            });
            this.grid.detailRowModule.collapseAll();
            this.searchActionsHistory('deleteAction');
          })
          .catch((err) => {
            const mns = "La acción no se pudo eliminar: (" + err.status + ": " + err.statusText + ")";
            this.errorAlert(mns);
          });
      })
      .catch(action => {
        this.setErrorValidateTransition(action.actionsWithError[0], 'Deleted');
        this.checkvalidateTransitions = true;
      });
  }

  fuctionDeleteActions() {
    this.loadingScreenService.startLoading();
    this.validateTransitionsWhenDeleteActions(this.selectedActions)
      .then((actions: any) => {
        this.deleteActionsWithOutError(actions.actionsWithoutError)
          .then(() => {
            this.loadingScreenService.stopLoading();
            const mns = 'Los registros se han eliminado de forma exitosa';
            const alertModel = new SioAlertModel(
              {
                type: "success",
                title: "",
                text: mns
              }
            );
            this.sioAlertService.alert(alertModel).then(result => {

            });
          });
      })
      .catch(actions => {
        this.deleteActionsWithOutError(actions.actionsWithoutError)
          .then(() => {
            const actionsWithError = actions.actionsWithError.length > 2 ? actions.actionsWithError.slice(0, 2) : actions.actionsWithError;
            this.setErrorWhenDeleteActions(actionsWithError);
          });
      });
  }

  deleteActionsWithOutError(actionsWithoutError) {
    return new Promise((resolve) => {
      if (!isNullOrUndefined(actionsWithoutError) && actionsWithoutError.length > 0) {
        this.actionsServiceEvent.onLoadActionsGrid.subscribe({
          next: (res: any) => {
            if (res == "deleteActions") {
              if(!isNullOrUndefined(this.grid.renderModule)) {this.grid.refresh()}
              this.clearFields();
              resolve(true);
            }
          }
        });

        actionsWithoutError.forEach((action, i) => {
          this.actManeuvers = action.actionToDelete;
          this.DeleteAction()
            .then(() => {
              if (i == actionsWithoutError.length - 1) {
                this.searchActionsHistory('deleteActions');
              }
            })
            .catch((err) => {
              this.loadingScreenService.stopLoading();
              const mns = "La acción no se pudo eliminar: (" + err.status + ": " + err.statusText + ")";
              this.errorAlert(mns);
            });
        });
      } else {
        resolve(true);
      }
    });
  }

  setDetailedCausesFromMatrix(elementTypeId, elementId) {
    this.detailedCausesByElementType = this.additionalFieldsUtils.setDetailedCausesByElement(elementTypeId, this.detailedCauses, this.elementsType, this.detailedCausesActived);
    this.detailedCausesByElementType = this.additionalFieldsUtils.setDetailedCausesBySystem(elementId, this.detailedCausesByElementType, this.allElements, this.systemsInDb, this.matrixDetailedCausesSystems);
  }

  setDetailedCausesEvent() {
    this.additionalFieldsComponent.updateData(this.detailedCausesByElementType)
  }

  clickedCancel(e: any, id: any) {
    this.clearFields();
    $(".e-row").removeClass('disabled-class');
    $(".e-gridheader").removeClass('disabled-class');
    $("#gridData_toolbarItems").removeClass('disabled-class');
    this.grid.detailRowModule.collapseAll();
    this.edition = false;
    this.showEditAction = false;
    if(!isNullOrUndefined(this.grid.renderModule)) {this.grid.refresh()}
  }

  AccionClick(data: any, e, accion: any) {
    this.showComboAction = false;
    this.transitions = this.getTransitionsByAction(data['elementTypeId'])
    this.company = data['elementCompanyName'];
    this.confirmationT = this.utils.convertDate(data['confirmationTime']);
    this.occurrenceT = this.utils.convertDate(data['occurrenceTime']);
    this.instructionT = this.utils.convertDate(data['instructionTime']);
    this.authorization = data['withPriorAuthorization'];
    this.elementType = data['elementTypeId'];
    this.element = data['elementId'];
    this.elementName = data['elementName'];
    this.actionType = data['actionTypeId'];
    this.company = data['elementCompanyName'];
    this.companyShortName = data['elementCompanyShortName'];
    this.getUnavailableElements(data);
    this.showEditAction = true;
    this.messageError = '';
    this.checkvalidateTransitions = false;
    this.pageRoute.name = '';
    this.pageRoute.route = '';
    this.grid.detailRowModule.collapseAll();
    $(".e-row").addClass('disabled-class');
    $(".e-gridheader").addClass('disabled-class');
    $("#gridData_toolbarItems").addClass('disabled-class');
    if (accion == 1) //Editar
    {
      this.showComboAction = false;
      this.editAction = true;
      this.deleteAction = false;
      this.cloneAction = false;
      this.edition = true;
      let tr = parentsUntil(e.target, 'e-row');
      let trIdx = parseInt(tr.getAttribute('aria-rowindex'));
      if (parentsUntil(e.target, 'e-row').children[0].classList.contains('e-detailrowexpand')) {
        this.grid.detailRowModule.collapse(trIdx)
      } else {
        this.grid.detailRowModule.expand(trIdx)
      }

    }
    else if (accion == 3) //Eliminar
    {
      this.showComboAction = false;
      this.editAction = false;
      this.deleteAction = true
      this.cloneAction = false
      this.edition = true;
      let tr = parentsUntil(e.target, 'e-row');
      let trIdx = parseInt(tr.getAttribute('aria-rowindex'));
      if (parentsUntil(e.target, 'e-row').children[0].classList.contains('e-detailrowexpand')) {
        this.grid.detailRowModule.collapse(trIdx)
      } else {
        this.grid.detailRowModule.expand(trIdx)
      }
    }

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

  saveAction() {
    this.createActionComponent.validateBeforeSave();
    if (this.errorMessage == null) {
      this.checkvalidateTransitions = true;
      this.loadingScreenService.startLoading()
      this.validateTransitions(this.createActionComponent.newAction)
        .then(() => {
          this.disabledComponent = true;
          this.createActionComponent.saveAction()
            .then(response => {
              this.searchActionsHistory();
              this.loadingScreenService.stopLoading();
              this.disabledComponent = false;
              if (response) {
                this.createActionComponent.clearForm();
                this.actionMessage = this.isCloned ? 'El registro se ha clonado de forma exitosa' : 'El registro se ha creado de forma exitosa';
                this.showCreateAction = false;
                $('#confirmationSaved').modal('show');
                this.grid.clearSelection();
                this.selectedAction = null;
                this.showLabel = true;
                let buttons = ['btnValidateActions', 'btnExcelExport']
                this.toolbar = this.setToolbarGrid(buttons);
              }
            })
            .catch((error) => {
              this.disabledComponent = false;
              this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
            });
        })
        .catch(action => {
          this.disabledComponent = false;
          this.setErrorValidateTransition(action, 'created');
        })
    }
    else {
      this.disabledComponent = false;
    }
  }

  closePanelCreateAction() {
    this.errorMessage = null;
    this.showCreateAction = false;
    this.createActionComponent.clearForm();
  }

  modalErrorMessage(event) {
    this.errorMessage = event;
    this.checkvalidateTransitions = false;
  }

  setValuesFilterCreateAction() {
    this.createActionComponent.elementType = this.listElements;
    this.createActionComponent.elementTypeFiltered = this.listElements;
    this.createActionComponent.agents = this.agent;
    this.createActionComponent.agentsFiltered = this.agent;
  }

  getMatrixByCollectionIndexWithTargets() {
    const ids: Array<any> = this.localStorageService.getMatrixIds();
    ids.forEach((id, index) => {
      setTimeout(() => {
        this.matrixControllerService.getMatrixByCollectionIndexWithTargets(index)
          .then((data) => {
            this.matrices = [...this.matrices, { id, matrix: data }];
          })
          .catch((error) => {
            this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
          });
      }, 500);
    });
  }

  validateTransitions(action: ActionsModel) {
    return new Promise((resolve, reject) => {
      let dataActionForConsult = { "element": action.elementId, "date": action.occurrenceTime };
      this.actionsSerive.getLastActionsAroundByElement(dataActionForConsult)
        .then((actionsDb) => {
          let validateTransition = this.createUtils.checkTransitionsInHistoryActions(actionsDb, action, this.matrices);
          if (!isNullOrUndefined(validateTransition)) {
            reject(validateTransition);
          } else {
            resolve(true)
          }
        })
        .catch((error) => {
          this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    });
  }

  validateTransitionsWhenDeleteActions(actions: Array<ActionsModel>) {
    return new Promise((resolve, reject) => {
      let dataActionForConsult = actions.map(action => { return { "id": action.id, "elementId": action.elementId, "occurrenceTime": this.utils.convertDate(action.occurrenceTime) } });
      // let dataActionForConsult = { "element": action.elementId, "date": action.occurrenceTime };
      this.actionsSerive.getLastActionsForManyActions(dataActionForConsult)
        .then((actionsDb) => {
          let validateTransition = this.createUtils.checkTransitionsInHistoryPanelWhenDeleteActions(actionsDb, this.matrices, actions);
          if (!isNullOrUndefined(validateTransition.actionsWithError) && validateTransition.actionsWithError.length > 0) {
            reject(validateTransition);
          } else {
            resolve(validateTransition)
          }
        })
        .catch((error) => {
          this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    });
  }

  setErrorValidateTransition(actionError, functionParameter: any) {
    let errorMessage = '';
    this.actionsServiceEvent.onChangeShowTransitionsErrors.subscribe({
      next: (res: any) => {
        this.getPageRoute(actionError);
        if (!isNullOrUndefined(functionParameter) && functionParameter == 'Deleted') {
          errorMessage = "La acción que intenta eliminar presenta un conflicto respecto a la acción " + actionError.actiondB.actionType.value +
            ", registrada el " + this.utils.convertDateddMMyyyy(actionError.actiondB.occurrenceTime) + ".";
        } else {
          errorMessage = "La acción que intenta guardar presenta un conflicto en la matriz de transición No " +
            actionError.matrixNumber + ", respecto a la acción " + actionError.actionError + " " + actionError.actiondB.actionType.value +
            ", registrada el " + this.utils.convertDateddMMyyyy(actionError.actiondB.occurrenceTime) + ".";
        }
        functionParameter == 'created' ? this.createActionComponent.errorMessage = this.errorMessage = errorMessage :
          functionParameter == 'edit' || functionParameter == 'Deleted' ? this.messageError = errorMessage : this.messageError ='';
        this.loadingScreenService.stopLoading();
      }
    });

    if (actionError.actiondB.originPanelId == environment.actionOriginPanelIdConsignments) {
      this.getDataCosngimentByAction([actionError])
        .then((actionsPanelConsigment: Array<any>) => {
          actionError = actionsPanelConsigment[0];
          this.actionsServiceEvent.showTransitionsErrors(true);
        })
        .catch((error) => {
          console.error('error in method getDataCosngimentByAction', error);
        });
    } else {
      this.actionsServiceEvent.showTransitionsErrors(true);
    }
  }

  setErrorWhenDeleteActions(actionsError) {
    let errorMessage = '';
    this.actionsServiceEvent.onChangeTransitionsWhenDeleteActions.subscribe({
      next: (res: any) => {
        actionsError.forEach((actionError, index) => {
          this.getPageRoute(actionError)
          let route = !isNullOrUndefined(this.pageRoute.route) ?
            "(<a style='color: #440099' target='blank' id=" + actionError.actiondB.id + " href=/maniobras" + this.pageRoute.route + ">" + this.pageRoute.name + "</a>)" : "(" + this.pageRoute.name + ")";

          errorMessage = errorMessage + "La acción " + actionError.actionError.actionType.value + " sobre el elemento " +
            actionError.actiondB.elementName + ", presenta un conflicto respecto a la acción " + actionError.actiondB.actionType.value +
            ", registrada el " + this.utils.convertDateddMMyyyy(actionError.actiondB.occurrenceTime) +
            ". " + route;
          if (actionsError.length > 0 && index == 0)
            errorMessage = errorMessage + " <br><br>";
        });
        this.loadingScreenService.stopLoading();
        const alertModel = new SioAlertModel(
          {
            type: "error",
            title: "",
            html: errorMessage
          }
        );
        this.sioAlertService.alert(alertModel);
      }
    });
    const actionsPanelConsigment = actionsError.filter(action => action.actiondB.originPanelId == environment.actionOriginPanelIdConsignments);
    if (!isNullOrUndefined(actionsPanelConsigment) && actionsPanelConsigment.length > 0) {
      this.getDataCosngimentByAction(actionsPanelConsigment)
        .then((actionsPanelConsigmentService: Array<any>) => {
          actionsError.map(action => {
            const actionFind = actionsPanelConsigmentService.find(item => item.id == action.id);
            if (!isNullOrUndefined(actionFind))
              action = actionFind;
            return action;
          })
          this.actionsServiceEvent.showTransitionsErrorsWhenDeleteActions(true);
        })
        .catch((error) => {
          console.error('error in method getDataCosngimentByAction', error);
        });
    } else {
      this.actionsServiceEvent.showTransitionsErrorsWhenDeleteActions(true);
    }
  }

  getDataCosngimentByAction(actionsPanelConsigment) {
    return new Promise((resolve) => {
      actionsPanelConsigment.forEach(actionError => {
        let filter = { "consecutive": actionError.actiondB.flow.consignmentId };
        this.promises.push(
          this.maneuverService.get(filter)
            .then(data => {
              actionError.actionConsigment = data[0];
            })
            .catch((error) => {
              this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
            })
        );
      });
      Promise.all(this.promises).then(() => {
        this.promises = [];
        resolve(actionsPanelConsigment);
      })
    });
  }

  getPageRoute(actionError): any {
    switch (actionError.actiondB.originPanelId) {
      case environment.actionOriginPanelIdConsignments:
        if (!isNullOrUndefined(actionError.actiondB.flow)) {
          let consignmentGroupNumber = actionError.actionConsigment.groupNumber == undefined ? '0' : actionError.actionConsigment.groupNumber;
          let route = "/maneuvers-edit/maneuvers/" + actionError.actionConsigment.consecutive + "/" + actionError.actiondB.flowId + "/" +
            consignmentGroupNumber + "/" + actionError.actionConsigment.actualStatusId + "/" +
            this.datePipe.transform(actionError.actiondB.flow.startDate, "MM-dd-yyyy");
          this.pageRoute = { "route": route, "name": actionError.actiondB.flow.consecutive };
        } else {
          this.pageRoute = { "route": null, "name": "Histórico" };
        }
        break;
      case environment.actionOriginPanelIdEvents:
        if (!isNullOrUndefined(actionError.actiondB.flow)) {
          this.pageRoute = { "route": "/maneuvers-edit/event/" + actionError.actiondB.flowId, "name": actionError.actiondB.flow.consecutive };
        } else {
          this.pageRoute = { "route": null, "name": "Histórico" };
        }
        break;
      case environment.actionOriginPanelIdVoltageControl:
        this.pageRoute = { "route": null, "name": "Voltaje" };
        break;
      case environment.actionOriginPanelIdHistorical:
        this.pageRoute = { "route": null, "name": "Histórico" };
        break;
    }
  }

  openModalAdditionalFieldsConsignmentEvent(actionObject) {
    this.panel = actionObject.panel;
    this.$additionalfieldsconsignment.show(actionObject.action, undefined);
  }

  openModalAdditionalFieldsSettledEvent(actionObject) {
    this.panel = actionObject.panel;
    this.$additionalfieldsSettled.show(actionObject.action);
  }

  addConsignmentAdditionalFieldsEvent(event) {
    if (!isNullOrUndefined(this.panel)) {
      this.createActionComponent.additionalFieldsComponent.addConsignmentAdditionalFieldsEvent(event);
    } else {
      this.additionalFieldsComponent.addConsignmentAdditionalFieldsEvent(event);
    }
  }

  addSettledNumberOfAdditionalFieldsEvent(event) {
    if (!isNullOrUndefined(this.panel)) {
      this.createActionComponent.additionalFieldsComponent.setNewSettledNumber(event);
    } else {
      this.additionalFieldsComponent.setNewSettledNumber(event);
    }
  }

  exportConsultToExcel() {
    // this.loadingScreenService.startLoading();
    let dataExportSort = this.functionOrderActionByLessDate(this.actionsData);
    this.getDataToExcelExport(dataExportSort)
      .then((dataExportObject: any) => {
        // this.loadingScreenService.stopLoading();
        const wb = XLSX.utils.book_new();
        const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(dataExportObject.dataToExport);
        ws["!cols"] = dataExportObject.colsLength;
        XLSX.utils.book_append_sheet(wb, ws, 'Acciones');
        XLSX.writeFile(wb, 'Acciones.xlsx');
      })
      .catch((error) => {
        console.error('error in method getDataToExcelExport', error);
      });
  }

  getDataToExcelExport(dataExportSort) {
    return new Promise((resolve) => {
      let dataToExport: Array<any> = [];
      let colsLength: Array<any> = [];
      dataExportSort.forEach((actionHistory, index) => {
        dataToExport.push({
          "Id": actionHistory.id,
          "Tipo de acción": environment.type_values.matrixTypeActions.find(item => item.id == actionHistory.actionType.typeId).name,
          "Acción": actionHistory.actionType.value,
          "Tipo de elemento": actionHistory.elementTypeId,
          "Elemento": actionHistory.elementName,
          "Tiempo de instrucción": !isNullOrUndefined(actionHistory.instructionTime) ? this.utils.convertDateddMMyyyy(actionHistory.instructionTime) : null,
          "Tiempo de ocurrencia": !isNullOrUndefined(actionHistory.occurrenceTime) ? this.utils.convertDateddMMyyyy(actionHistory.occurrenceTime) : null,
          "Tiempo de confirmación": !isNullOrUndefined(actionHistory.confirmationTime) ? this.utils.convertDateddMMyyyy(actionHistory.confirmationTime) : null,
          "Agente": actionHistory.elementCompanyName,
          "Detalle": !isNullOrUndefined(actionHistory.detalleByTypeAction) ? actionHistory.detalleByTypeAction : null,
          "Pre-autorizada": actionHistory.withPriorAuthorization ? 'Si' : 'No',
          "Causa": !isNullOrUndefined(actionHistory.causeOperational) ? actionHistory.causeOperational.value : null,
          "Causa detallada": actionHistory.causeOperationalId == environment.event ? actionHistory.causeOrigin : null,
          "Consignación": !isNullOrUndefined(actionHistory.consignmentId) ? actionHistory.consignmentId : null,
          "Origen": !isNullOrUndefined(actionHistory.causeOperationalId) && actionHistory.causeOperationalId == environment.maneuver ? actionHistory.causeOrigin : null,
          "Disponibilidad[%]": !isNullOrUndefined(actionHistory.newAvailability) ? actionHistory.newAvailability : null,
          "Equipo causante": !isNullOrUndefined(actionHistory.elementCausingId) ? this.allElements.find(element => element.id == actionHistory.elementCausingId).name : null,
          "Esp": !isNullOrUndefined(actionHistory.espName) ? actionHistory.espName : null,
          "Valor MW": actionHistory.actionType.id == environment.type_values.spa ||
            actionHistory.actionType.id == environment.type_values.bpa ? actionHistory.additionalFieldsValue : null,
          "Valor MVAR": actionHistory.actionType.id == environment.type_values.sr ||
            actionHistory.actionType.id == environment.type_values.br ? actionHistory.additionalFieldsValue : null,
          "Valor kV": actionHistory.actionType.id == environment.type_values.sspv ||
            actionHistory.actionType.id == environment.type_values.bspv ? actionHistory.additionalFieldsValue : null,
          "Valor TAP": actionHistory.actionType.id == environment.type_values.st ||
            actionHistory.actionType.id == environment.type_values.bt ? actionHistory.additionalFieldsValue : null,
        });
        let keysData = Object.keys(dataToExport[0]);
        keysData.forEach((name, i) => {
          if (index > 0 && !isNullOrUndefined(dataToExport[index][name])) {
            colsLength[i].width = colsLength[i].width < dataToExport[index][name].length ? dataToExport[index][name].length + 2 : colsLength[i].width;
          } else if (index == 0) {
            if (!isNullOrUndefined(dataToExport[index][name])) {
              colsLength.push({ width: dataToExport[index][name].length > name.length ? dataToExport[index][name].length : name.length });
            } else {
              colsLength.push({ width: name.length + 2 });
            }
          }
        });
      });
      resolve({ "dataToExport": dataToExport, "colsLength": colsLength });
    });

  }

  functionOrderActionByLessDate(actionsData) {
    let utils = this.utils;
    let actionsFilterWithOccurrenceTime = actionsData.filter(item => !isNullOrUndefined(item.occurrenceTime));
    let actionsFilterWithOutOccurrenceTime = actionsData.filter(item => isNullOrUndefined(item.occurrenceTime));
    actionsFilterWithOccurrenceTime.sort(function (a, b) {
      a = utils.convertDateToNumberWithHour(a.occurrenceTime);
      b = utils.convertDateToNumberWithHour(b.occurrenceTime);
      return a - b;
    });
    if (!isNullOrUndefined(actionsFilterWithOutOccurrenceTime) && actionsFilterWithOutOccurrenceTime.length > 0) {
      actionsFilterWithOutOccurrenceTime.forEach(action => {
        actionsFilterWithOccurrenceTime.push(action);
      });
    }
    return actionsFilterWithOccurrenceTime;
  }

  userMessages(type, message) {
    let notifications: SioNotification = new SioNotification();
    notifications.Message = message;
    notifications.Type = type;
    this.sioAlertService.notifications(notifications);
  }
}
