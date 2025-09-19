import { Component, OnInit, ViewChild, AfterViewInit, ViewContainerRef, Inject, ElementRef } from '@angular/core';
import {
  DetailRowService, PageService, FilterService, SortService, GroupService, GridModel,
  PageSettingsModel, SearchSettingsModel, GridComponent, ToolbarItems, QueryCellInfoEventArgs
} from '@syncfusion/ej2-angular-grids';
import { enableRipple, EmitType } from '@syncfusion/ej2-base';
import { Button } from '@syncfusion/ej2-buttons';
import { ClickEventArgs } from '@syncfusion/ej2-angular-navigations';
import { FormBuilder, FormGroup } from '@angular/forms';
import { TooltipComponent, Tooltip, DialogComponent } from '@syncfusion/ej2-angular-popups';
import { ManeuversService } from '../../api/services/sio/maneuvers.service';
import { FlowService } from '../../api/services/sio/flow.service';
import utils from '../../utils/utils';
import { environment } from '../../../environments/environment';
import { AffectationModel } from '../../model/Affectations.model';
import { DateTimeServiceEvent } from '../../events/datetime.service.Event';
import { LoadingScreenService } from '../../api/services/sio/loading-screen.service';
import { ActivatedRoute } from '@angular/router';
import { ConsignmentFilterModel } from 'src/app/model/ConsignmentFilter.model';
import { ConsignacionesModel } from 'src/app/model/consignaciones.model';
import { OperativeImpactLevelModel } from 'src/app/model/operativeImpactLevel.model';
import { MultiSelectComponent, ComboBoxComponent } from '@syncfusion/ej2-angular-dropdowns';
import * as XLSX from 'xlsx';
import { DatePipe } from '@angular/common';
import { SignalRService } from 'src/app/events/signalr.service';
import { AuthenticationService } from './../../auth/authentication.service';
import { ConsignmentReportComponent } from 'src/app/components/consignment-report/consignment-report.component';
import { FlowModel } from 'src/app/model/Flow.model';
import { SignalrRecelePI } from 'src/app/events/signalrRecelePI.service';
import { ModalFlowsComponent } from 'src/app/components/modal-flows/modal-flows.component';
import UtilsSecuences from '../../utils/utilsSecuences';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import Utilities from 'src/app/utils/utilities';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';
import { ReceleService } from 'src/app/api/services/sio/recele.service';
import { ConsignmentGroupComponent } from 'src/app/components/consignment-group/consignment-group.component';
import * as moment from 'moment';
import { SioAlertModel } from 'src/app/shared/model/sio-alert.model';
import { OpenAffectationsComponent } from 'src/app/components/modal-open-affectations/modal-open-affectations.component';

import 'bootstrap';
import { AffectationsViewComponent } from '@components/affectations-view/affectations-view.component';
import { SuspensionModalComponent } from '@components/suspension-modal/suspension-modal.component';
import { DatetimeComponent } from '@components/datetime/datetime.component';
import { InitConsignmentImpactComponent } from '@components/init-consignment-impact/init-consignment-impact.component';
import { ModalFilesReceleComponent } from '@components/modal-files-recele/modal-files-recele.component';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
declare var require: any;
const $ = require('jquery');
enableRipple(true);

@Component({
  selector: 'maniobras',
  templateUrl: './maneuvers.component.html',
  styleUrls: ['./maneuvers.component.css', "../../../../node_modules/@sio/utility-styleguide/sass/components/_cards.scss"],
  providers: [DetailRowService, PageService, SortService, GroupService, FilterService]
})

export class ManeuversComponent implements OnInit, AfterViewInit {
  //Define propiedades en modales
  @ViewChild('startRealDateElementModal') public startRealDateElementModal: DialogComponent;
  @ViewChild('endRealDateElementModal') public endRealDateElementModal: DialogComponent;
  @ViewChild('startRealDateModal') public startRealDateModal: DialogComponent;
  @ViewChild('endRealDateModal') public endRealDateModal: DialogComponent;
  @ViewChild('actualStatusModal') public actualStatusModal: DialogComponent;
  @ViewChild('suspensionModal') public $suspensionModal: SuspensionModalComponent;
  @ViewChild('initConsignmentImpact') public $initConsignmentImpact: InitConsignmentImpactComponent;
  @ViewChild('receleModal') public $receleModal: ModalFilesReceleComponent;
  public heinghModalConsigment = '30%';
  public widthModalConsigment = '32%';
  public widthModalAffConsigment = '40%';
  public animationSettingsCopyConsigments = { effect: 'None' };
  public showCloseIconCopyConsigment = true;
  public position: object = { X: 'center', Y: 'top' };
  public isModalConsigment: boolean = true;
  public titleModal = 'Cambio de horario';
  // Propiedades del modal de notificación
  // Activa modal de notificación de error
  public aceptBtnClick: EmitType<object> = () => {
    this.modalNotification.hide();
  }
  @ViewChild('modalNotification') public modalNotification: DialogComponent;
  @ViewChild('modalFlow') public modalFlow: ModalFlowsComponent;
  @ViewChild('file') file: ElementRef;
  @ViewChild('grid') public grid: GridComponent;
  @ViewChild('childtemplateStartDate', { static: true }) public childtemplateStartDate: any;
  @ViewChild('childtemplateEndDate', { static: true }) public childtemplateEndDate: any;
  @ViewChild('childtemplateFlag', { static: true }) public childtemplateFlag: any;
  @ViewChild('childtemplateFlagEnd', { static: true }) public childtemplateFlagEnd: any;
  @ViewChild('childtemplateTypeElement', { static: true }) public childtemplateTypeElement: any;
  @ViewChild('childtemplateElement', { static: true }) public childtemplateElement: any;
  @ViewChild('tooltip') public tooltip: TooltipComponent;
  @ViewChild(ManeuversComponent, { static: true } as any) maneu: ElementRef;
  @ViewChild('multiselect') public multiselect: MultiSelectComponent;
  @ViewChild('selectGroup') public $selectGroup: ConsignmentGroupComponent;
  @ViewChild('consignmentReport') consignmentReport: ConsignmentReportComponent;
  @ViewChild('showAffectations') showAffectations: AffectationsViewComponent;
  @ViewChild('calendarAffectation') calendarAffectation: DatetimeComponent; 
  public showCloseIcon = true;
  public animationSettings = { effect: 'None' };
  public tittleNotification = 'Notificación';
  public heightModal = '25%';
  public widthModal = '30%';
  public messageNotification: string;
  public aceptButtons = [{ click: this.aceptBtnClick.bind(this), buttonModel: { content: 'Aceptar', isPrimary: true } }];
  public sortOptions = { columns: [{ field: 'scheduledStartDate', direction: 'Ascending' }] };
  public toolbar: string[];
  id: number;
  title = 'Maniobras';
  isDirty = false;
  utils = new utils();
  utilsSecuences = new UtilsSecuences();
  childGrid: GridModel;
  pageSettings: PageSettingsModel;
  searchSettings: SearchSettingsModel;
  toolbarOptions: ToolbarItems[];
  selectionSettings: any;
  filter: any;
  public isModal: boolean = true;
  realEndDateConsignmentIsOk: boolean;
  rolIsOk: boolean;
  realStartDateConsignmentIsOk: boolean;
  realStartDateElementIsOk: boolean;
  realEndDateElementIsOk: boolean;
  realEndDateConsignmentStatus: boolean;
  public cardFiltersCollapsed: boolean = false;
  levelImpactValue: string;
  ConsignmentDate: string;
  results = 0;
  chevron = false;
  states: Array<any> = [];
  enableEditFilterConsignment = false;
  public fields = { text: 'description', value: 'id' };
  companiesValue: any;
  statusValue: any;
  colorValue: any;
  typeValue: any;
  rol: any;
  dateActual: Date;// = Date.now();
  dateResult: any;
  realTimeResult;
  dateString: string;
  finishDateBefore: any;
  SecuenceStates: Array<any> = [];

  public datesEndAffectation: Array<string> = new Array<string>();
  public datesStartAffectation: Array<string> = new Array<string>();
  data: Array<any> = [];
  flows: any;
  detail: Array<any> = [];
  statusCauses: any;
  dateCause: any;
  dataGrid: Array<any> = [];
  search: any = {
    'text': '',
    'backwardStartRed': '',
    'backwardEndRed': '',
    'backwardStartYellow': '',
    'backwardEndYellow': ''
  }
  date = this.utils.convertDate(this.utils.getDateWithoutHours()).slice(0, 10);
  dateRealTime;
  filterSettings: any;
  model: ConsignacionesModel;
  updateConsignaciones = new Array<ConsignacionesModel>();
  consigmentsFilter: ConsignmentFilterModel = new ConsignmentFilterModel();
  filterByConsigments: ConsignmentFilterModel = new ConsignmentFilterModel();
  affectations: AffectationModel;
  consignmentImpact: OperativeImpactLevelModel;
  levelImpact: any;
  stateNow: any;
  actualDateTime: any;
  endDate: any;
  public dataMessage = {
    "message": '',
    "class": '',
    "visibility": false
  };

  realStartDateConsignmentValue: string;
  realEndDateConsignmentValue: any;
  realStartDateElementValue: any;
  realEndDateElementValue: any;
  realStartDate: any;
  restartGrid = true;
  statusCauseValue: string;
  statusToShow: any;
  statusStartDateConsignment: string;
  statusEndDateConsignment: string;
  statusStartDateElement: string;
  statusEndDateElement: string;
  formModalCauseStatus: FormGroup;
  realEndDateConsignment = true;
  messageChangeDateError: string = "";

  filteringType: Object[] = [
    { Id: 'Menu', type: 'Menu' },
    { Id: 'CheckBox', type: 'Checkbox' },
    { Id: 'Excel', type: 'Excel' }
  ];
  filterCheckbox: any;
  showAlert = false;
  showAlert1 = false;
  showAlert2 = false;
  showAlert3 = false;
  showAlert4 = false;
  showAlertdelete = false;
  showAlertdelete1 = false;
  showAlertdelete2 = false;
  dateStartAffTrue = false;
  disabledButtonSaveModalDates: boolean = false;
  statusChange = false;
  changeStatus = false;
  changeStatusCause = false;
  addButton = new Button({ content: 'Agregar' });
  saveDateButton = new Button({ content: 'Guardar' });
  cancelDateButton = new Button({ content: 'Cancelar' });
  activeCombo: boolean = false;
  changeData: boolean = true;
  cleanDate: boolean = false;
  isReplicate: boolean = false;
  flagColor;
  dataGridReport: Array<any> = [];
  flow = new FlowModel();
  public customAttri: object;
  public comboGroup: ComboBoxComponent;
  public defaultMultiselect = [];
  public box = 'Box';
  dateUndefined: string = '12/31/1969 19:00';
  user: object;
  agentDate: any;
  content: any;
  boleanTooltip: boolean;
  showGrid: any;
  validated: any;
  recommendationsRecelePi: Array<any> = [];
  onSelectFlows: Array<any> = [];
  tittleConsecutive: any;
  consignmentConsecutive: Array<any>;
  lockValidate: any;
  utilities = new Utilities();
  sioAlert
  dateChangeValue: Date = new Date();
  messageError: boolean = false;
  updateDateService: any;
  saveAuthorization: boolean;
  dateRealConsult: string;
  affectationsUpdate = [];
  updatedDataAffectations = [];
  @ViewChild(OpenAffectationsComponent, { static: false }) public modalOpenAffectationsComponent: OpenAffectationsComponent;
  consigmentIdAddedList: Array<string> = [];
  counterAddedList: number = 0;
  enableRowPreAuthorization: boolean = true;
  isOneAffectation: boolean;
  showAffectationsView: boolean = false;
  tooltipShowView: string = "Vista: Afectaciones día";
  agentSuspension: boolean;
  userConst: any;
  sendRequestForChangeStatus : boolean;
  allElements: any;

  constructor(
    private formBuider: FormBuilder,
    private maneuversService: ManeuversService,
    private flowService: FlowService,
    private receleService: ReceleService,
    private elementControllerService: ElementControllerService,
    private dateTimeServiceEvent: DateTimeServiceEvent,
    private loadingScreenService: LoadingScreenService,
    private route: ActivatedRoute,
    private datePipe: DatePipe,
    private signalRService: SignalRService,
    private datepipe: DatePipe,
    private auth: AuthenticationService,
    private signalrRecelePI: SignalrRecelePI,
    private readonly sioAlertService: SioAlertService,
    @Inject(ViewContainerRef,
    ) private viewContainerRef?: ViewContainerRef
  ) {
    this.model = new ConsignacionesModel();
    this.affectations = new AffectationModel();
    this.consignmentImpact = new OperativeImpactLevelModel();
    this.sioAlert = new sioAlertMessage(sioAlertService);
  }

  /* istanbul ignore next */
  ngAfterViewInit() {
    this.childtemplateStartDate.elementRef.nativeElement._viewContainerRef = this.viewContainerRef;
    this.childtemplateEndDate.elementRef.nativeElement._viewContainerRef = this.viewContainerRef;
    this.childtemplateFlag.elementRef.nativeElement._viewContainerRef = this.viewContainerRef;
    this.childtemplateFlagEnd.elementRef.nativeElement._viewContainerRef = this.viewContainerRef;
    this.childtemplateTypeElement.elementRef.nativeElement._viewContainerRef = this.viewContainerRef;
    this.childtemplateElement.elementRef.nativeElement._viewContainerRef = this.viewContainerRef;
    this.childtemplateStartDate.elementRef.nativeElement.propName = 'template';
    this.childtemplateEndDate.elementRef.nativeElement.propName = 'template';
    this.childtemplateFlag.elementRef.nativeElement.propName = 'template';
    this.childtemplateFlagEnd.elementRef.nativeElement.propName = 'template';
    this.childtemplateTypeElement.elementRef.nativeElement.propName = 'template';
    this.childtemplateElement.elementRef.nativeElement.propName = 'template';

    // Tiempo real para obtener la fecha real de la actualización
    this.signalRService.broadCastListener('PanelExecutionDate_' + this.dateRealTime, this.dateModeListener, this);
    // Tiempo real de las consignaciones
    this.signalRService.broadCastListener('PanelExecutionEditConsignment', this.editConsigmentListener, this);
    // Tiempo real de las afectaciones
    this.signalRService.broadCastListener('PanelEditAffectation', this.editAffectationListener, this);
    // Tiempo real para consignaciones dependiendo de la fecha seleccionada
    this.signalRService.broadCastListener('PanelExecutionEditGroupConsignment_' + this.dateRealTime, this.editConsigmentModeListener, this);
    // Tiempo real para cambios de estados de las maniobras y eliminación
    this.signalRService.broadCastListener('ConsignmentFlowUpdated', this.editedFromFlow, this);
    //Tiempo real para ingreso de archivo recele
    this.signalRService.broadCastListener('SetReceleImpact_' + this.dateRealTime, this.editReceleListener, this);
    //Tiempo real para proxima ejecución
    this.signalRService.broadCastListener('UpdatedConsigment', this.editConsigmentByFlowListener, this);

    this.signalRService.broadCastListener("ServerTime", this.callManeuverSecuence, this);

    this.signalrRecelePI.broadCastListener("piComparedRecommendations", this.recomendationsPiModeListener, this);
    // para actualizar estados de maniobras producto de un cambio en las acciones (registro de tiempo)
    this.signalRService.broadCastListener("DashboardFlow", this.editManeuverModeListener, this);

    if (this.route.snapshot.queryParams['updateSuccess']) {
      let message = 'Plantilla actualizada con éxito';
      let typeMessage = 'success';
      this.sioAlert.userMessages(typeMessage, message);
    }
    this.user = this.auth.user();//obtiene la información de loggin del usuario
    const dataUser: any = JSON.parse(localStorage.getItem('userInfo'));
    this.userConst = {'userId': dataUser.unique_name, 'userName': dataUser.name};
    if (localStorage.getItem('TempTextCons') != null) {
      this.search.text = localStorage.getItem('TempTextCons');
      this.grid.search(localStorage.getItem('TempTextCons'));
    }
  }

  ngOnInit() {
    this.loadTypes();
    this.loadElements();
    this.customAttri = { 'class': 'customcss' };
    this.dateRealTime = this.datepipe.transform(this.date, 'yyyyMMdd');
    this.toolbar = ['ColumnChooser'];
    this.formModalCauseStatus = this.formBuider.group({
      observation: [''],
    });

    this.addButton.appendTo('#addButton');
    this.filterCheckbox = { type: 'CheckBox' };
    this.addChildGrid();
    this.model.ScheduledStartDate = this.utils.getDateWithoutHours();
    if (!this.consigmentsFilter.ScheduledStartDate) {
      this.consigmentsFilter.ScheduledStartDate = this.utils.getDateWithoutHours();
      this.consigmentsFilter.ActualStatusIds = [environment.enEjecucionStatusConsingment, environment.aprobadaStatusConsingment];
    }

    this.filter = { type: 'Excel' };
    this.selectionSettings = { persistSelection: true, type: 'Multiple', checkboxOnly: true };
    let pageItems = ['Todos', 5, 10, 12, 20, 50, 100]
    this.pageSettings = { pageSizes: pageItems, pageSize: 100 };
    this.searchSettings = { fields: ['consecutive'], operator: 'contains', ignoreCase: true };
    this.toolbarOptions = ['ExcelExport'];
    this.filterSettings = {
      type: 'Excel', columns: [
        { field: 'consignmentImpact.hasOperativeImpact', matchCase: false, operator: 'equal', predicate: '', value: "Si" }]
    };
    this.dragModal();
    this.validated = this.auth.objectPermissions();
    this.showGrid = this.auth.hasUserPermissions(environment.permissions.VER_GRID);// Valida si debe o no mostrar la grid y consulta de inicio
    let consigmentId = this.route.snapshot.paramMap.get('consigmentId');
    if (this.showGrid) {
      if (consigmentId == null) {
        this.searchConsignments();
      }
      else {
        this.search.text = consigmentId;
        this.searchByConsecutive();
      }
    }
  }
  // Carga de todos los elementos en cache
  loadElements() {
    this.elementControllerService.index().then((data) => {
      this.allElements = data[0];
    })
    .catch((error) => {
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    });
  }

  loadTypes() {
    this.maneuversService.gettypes(environment.type_values.stateNow)
      .then((stateNowData) => {
        const index = stateNowData.findIndex(e => e.id == '4302c4bd-34d5-4880-b8cd-36fb2c28efbe');
        stateNowData[index].value = 'AnalisisCND';
        this.stateNow = this.states = [...stateNowData];
        this.maneuversService.gettypes(environment.type_values.StatusCauses)
          .then((statusCausesData) => {
            this.statusCauses = statusCausesData;
            this.maneuversService.gettypes(environment.type_values.DateCausesAffectation)
              .then((dateCausesAffectation) => {
                this.dateCause = dateCausesAffectation;
                this.maneuversService.gettypes(environment.type_values.levelImpact)
                  .then((levelImpactData) => {
                    this.levelImpact = levelImpactData;
                  })
                  .catch((error) => {
                    this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
                  });
              })
              .catch((error) => {
                this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
              });
          })
          .catch((error) => {
            this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
          });
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  action = '';
  actionBegin(args) {
    if (args.requestType == "sorting") {
      this.action = args.direction != undefined ? args.direction : this.action;
    }
  }

  actionBeginChild(args) {
    if (args.requestType == "sorting") {
      this.action = args.direction != undefined ? args.direction : this.action;
    }
  }

  //Valida roles, permisos y obtiene los permisos logeados
  /* istanbul ignore next */
  get permissions() {
    return environment.permissions
  }
  hasPermission(permission): boolean {
    return this.auth.hasUserPermissions(permission);
  }
  /* istanbul ignore next */
  hasRole(role): boolean {
    return this.auth.hasUserRoles(role);
  }
  //Fin de roles,permisos
  dragModal() {
    $('#startRealDateElementModal').draggable({ handle: '.modal-header' }); // Acciona drag a modal
    //$('#startRealDateModal').draggable({ handle: '.modal-header' }); // Acciona drag a modal
    $('#endRealDateModal').draggable({ handle: '.modal-header' }); // Acciona drag a modal
    $('#endRealDateElementModal').draggable({ handle: '.modal-header' }); // Acciona drag a modal
    $('#levelImpactModal').draggable({ handle: '.modal-header' }); // Acciona drag a modal
    $('#levelImpactOperativeModal').draggable({ handle: '.modal-header' }); // Acciona drag a modal
    $('#selectGrupo').draggable({ handle: '.modal-header' }); // Acciona drag a modal
    $('#actualStatusModal').draggable({ handle: '.modal-header' }); // Acciona drag a modal
    $('#modalFlows').draggable({ handle: '.modal-header' }); // Acciona drag a modal
  }
  // Grid de afectaciones
  addChildGrid() {
    this.childGrid = {
      dataSource: this.detail,
      queryString: 'id',
      load() {
        this.registeredTemplate = {};   // set registertemplate value as empty in load event
      },
      columns: [
        { field: 'shorName', headerText: 'Agente', width: 80 },
        { field: 'urlTypeElement', headerText: 'Tipo elemento', width: 80, textAlign: 'Center', template: this.childtemplateTypeElement },
        { field: 'name', headerText: 'Elemento', width: 140, textAlign: 'Left', template: this.childtemplateElement },
        { field: 'substation', headerText: 'Subárea', width: 100 },
        { field: 'flagStartColor', headerText: '', width: 40, textAlign: 'Right', template: this.childtemplateFlag },
        { field: 'scheduledStartDate', headerText: 'Fecha Inicio', textAlign: 'Left', width: 90, template: this.childtemplateStartDate },
        { field: 'flagEndColor', headerText: '', width: 40, textAlign: 'Right', template: this.childtemplateFlagEnd },
        { field: 'scheduledEndDate', headerText: 'Fecha Fin', textAlign: 'Left', width: 90, template: this.childtemplateEndDate },
        { field: 'additionalInformation', headerText: 'Afectación', textAlign: 'Left', width: 150 },
        { field: 'additionalDetail', headerText: 'Detalles', textAlign: 'Center', width: 200 }
      ],
      allowSorting: true,
      sortSettings: { columns: [{ field: 'scheduledStartDate', direction: 'Ascending' }, { field: 'scheduledEndDate', direction: 'Ascending' }] },
      queryCellInfo: this.headerCellInfo,
    };
  }
  /**
   * Busqueda por cada caracter ingresado en filtro por codigo
   * @param searchConsecutive
   */
  filterConsignments(searchConsecutive: any) {
    if (!this.utilities.isNullOrUndefined(this.grid)) {
      this.grid.search(searchConsecutive);
    }
    localStorage.setItem('TempTextCons', searchConsecutive);
  }
  /**
   * Limpia filtro por codigo
   * @param event
   */
  cleanFilter() {
    if (!this.utilities.isNullOrUndefined(this.grid)) { this.grid.search('c'); }
    this.search.text = '';
    localStorage.removeItem('TempTextCons');
  }

  /**
* Obtiene la fecha del realtime accionado
* @param sDate
*/
  dateModeListener(sDate) {
    this.realTimeResult = sDate;
  }

  editAffectationListener(editAffectationListener) {
    this.utilsSecuences.editAffectationListener(this.data, editAffectationListener);
    this.showAffectations.affectationsView(this.data);
    this.utilsSecuences.refreshScreen();
  }

  /**
   * trigger event real time in update
   * @param consignmentSend
   */
  editConsigmentModeListener(consignmentSend) {
    this.utilsSecuences.editConsigmentModeListener(this.data, this.realTimeResult, this.dateRealTime, consignmentSend);
    this.showAffectations.affectationsView(this.data);
    this.data = [...this.data];
    this.utilsSecuences.refreshScreen();
  }

  /**
   * Se actualiza data desde los flujos de maniobra
   * @param consignmentSend 
   */
  editedFromFlow(consignmentSend) {
    this.utilsSecuences.editedFromFlow(this.data, consignmentSend);
    this.showAffectations.affectationsView(this.data);
    this.editConsigmentByFlowListener(consignmentSend[0].id);
    this.data = [...this.data];
    this.utilsSecuences.refreshScreen();
  }
  /**
   * trigger event real time in update
   * @param consignmentSend
   */
  editConsigmentListener(consignmentSend) {
    this.utilsSecuences.editConsigmentListener(this.data, consignmentSend);
    this.showAffectations.affectationsView(this.data);
    this.utilsSecuences.refreshScreen();
  }

  editReceleListener(consignments) {
    this.utilsSecuences.updateDataWhenLoadRecele(consignments, this.data, this.realTimeResult, this.dateRealTime);
    this.showAffectations.affectationsView(this.data);
    this.utilsSecuences.refreshScreen();
  }

  editConsigmentByFlowListener(consignmentId) {
    let indexConsiment = this.data.findIndex(itemConsigment => itemConsigment.id == consignmentId);
    if (indexConsiment != -1) {

      let filterConsigment: ConsignmentFilterModel = new ConsignmentFilterModel();
      filterConsigment.Consecutive = consignmentId;
      filterConsigment.ActualStatusIds = [];
      filterConsigment.ScheduledStartDate = this.date;
      this.maneuversService.get(filterConsigment)
        .then((resposeData) => {

          let responseIndex = resposeData.findIndex(itemConsigment => itemConsigment.id == consignmentId);
          this.data[indexConsiment].nextManueverTime = resposeData[responseIndex].nextManueverTime;
          this.data[indexConsiment].redColorNextManueverTime = resposeData[responseIndex].redColorNextManueverTime;
          if (this.data[indexConsiment].flowConsignmentGroup.groupNumber > 0) {
            this.data.forEach(itemConsignment => {
              if (itemConsignment.flowConsignmentGroup.groupNumber == this.data[indexConsiment].flowConsignmentGroup.groupNumber) {
                itemConsignment.nextManueverTime = resposeData[responseIndex].nextManueverTime;
                itemConsignment.redColorNextManueverTime = resposeData[responseIndex].redColorNextManueverTime;
              }
            });
          }
          this.data = [...this.data];
          this.utilsSecuences.refreshScreen();
        })
        .catch((error) => {
          this.loadingScreenService.stopLoading();
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    }
  }

  editManeuverModeListener(flowEdited) {
    let consigmenteindex = this.data.findIndex(itemConsigment => itemConsigment.id == flowEdited.flow.consignmentId);
    if (consigmenteindex != -1) {
      let flowIndex = this.data[consigmenteindex].flows.findIndex(flowItem => flowItem.consecutive == flowEdited.flow.consecutive);
      let consignmentGroup = this.data.filter(dc => (!this.utilities.isNullOrUndefined(dc.flowConsignmentGroup.flowGroupConsecutive) && !this.utilities.isNullOrUndefined(flowEdited.flow.consignmentGroup) && (dc.flowConsignmentGroup.flowGroupConsecutive == flowEdited.flow.consignmentGroup.flowGroupConsecutive)));
      if (consignmentGroup.length > 0) {
        consignmentGroup.forEach(consignment => {
          const indexInData = this.data.findIndex(itemConsigment => itemConsigment.id == consignment.id);
          const indexflowData = this.data[indexInData].flows.findIndex(flowItem => flowItem.consecutive == flowEdited.flow.consecutive);
          if (indexInData != -1 && flowEdited.flow.statusTypeId != this.data[indexInData].flows[indexflowData].flowStatusId) {
            this.updateConsigmentFromFlow(indexInData, indexflowData, flowEdited);
          }
        });
      } else {
        if (flowIndex != -1 && flowEdited.flow.statusTypeId != this.data[consigmenteindex].flows[flowIndex].flowStatusId) {
          this.updateConsigmentFromFlow(consigmenteindex, flowIndex, flowEdited);
        }
      }

    }
    this.utilsSecuences.refreshScreen();
  }

  updateConsigmentFromFlow(consigmenteindex, flowIndex, flowEdited) {
    this.data[consigmenteindex].flows[flowIndex].flowStatusName = flowEdited.flow.statusType.description;
    this.data[consigmenteindex].flows[flowIndex].flowStatusId = flowEdited.flow.statusTypeId;
    this.data[consigmenteindex].flows[flowIndex].statusType = flowEdited.flow.statusType;
    this.utilsSecuences.maneuverSecuence(this.data);
  }

  callManeuverSecuence(timeSecuence: any) {
    const seconds = new Date(timeSecuence).getSeconds();
    const minutes = new Date(timeSecuence).getMinutes();
    if (seconds === 0) {
      this.utilsSecuences.maneuverSecuence(this.data);
    }
    if (minutes === 0 && seconds === 0) {
      this.getReceleConsignmet();
    }
  }

  getReceleConsignmet() {
    let consignamentConsecutive: Array<any>;
    if (!this.utilities.isNullOrUndefined(this.data)) {
      consignamentConsecutive = this.data.map(item => item.consecutive);
      const today = this.datePipe.transform(new Date(), 'yyyy-MM-dd');
      let period = new Date().getHours() + 1;
      this.receleService.getRecommendationsByConsignmentByDate(consignamentConsecutive, today, period)
        .then((consignmentData) => {
          this.consignmentConsecutive = consignmentData;
        })
        .catch((error) => {
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    }
  }

  recomendationsPiModeListener(recommendations) {
    this.utilsSecuences.recomendationsPiModeListener(this.data, recommendations);
    this.utilsSecuences.refreshScreen();
  }
  /**
   * Busqueda de condignaciones por codigo o consecutivo
   */
  searchByConsecutive() {
    let searchString = this.search.text;
    if (searchString.length > 5) {
      if (searchString.search('C') != -1 || searchString.search('c') != -1) {
        this.searchConsignment(searchString);
      } else {
        if (searchString.length == 6) {
          searchString = 'C0' + searchString;
          this.searchConsignment(searchString);
        }
        if (this.search.text.length == 7) {
          searchString = 'C' + searchString;
          this.searchConsignment(searchString);
        }
      }
    }
  }
  searchConsignment(searchString) {
    this.filterByConsigments.Consecutive = searchString;
    this.filterByConsigments.ActualStatusIds = [];
    this.filterByConsigments.ScheduledStartDate = this.date;
    localStorage.removeItem('TempFilter');
    localStorage.setItem('TempFilter', JSON.stringify(this.filterByConsigments));
    this.searchByConsignment();
    if (!this.utilities.isNullOrUndefined(this.grid)) { this.grid.clearFiltering(); }
  }

  toolbarClick(args: ClickEventArgs): void {
    if (args.item.id.includes('excelexport')) {
      this.grid.excelExport();
    }
  }

  // Set de valores asignados en los filtros de consignaciones
  searchByFilters() {
    this.consigmentsFilter.ScheduledStartDate = this.consigmentsFilter.ScheduledStartDate !== null ?
      this.consigmentsFilter.ScheduledStartDate : this.model.ScheduledStartDate;
    this.consigmentsFilter.ActualStatusIds = this.consigmentsFilter.ActualStatusIds !== null
      ? this.consigmentsFilter.ActualStatusIds : [];
    this.searchConsignments();
  }

  async openconsignmentReportModal(data) {
    localStorage.removeItem('dataFilters');
    let objectTest = {
      panel: 'maneuvers',
      consignmentId: data.consecutive,
      dateConsult: this.consigmentsFilter.ScheduledStartDate
    }
    localStorage.setItem('dataFilters', JSON.stringify(objectTest));
    window.open("/maniobras/detalle-consignaciones");
  }

  openCalendarStartRealDate(data: any) {
    this.loadingScreenService.startLoading();
    this.clearForm();
    this.affectationsUpdate = this.datesStartAffectation = this.datesEndAffectation = [];
    this.affectationsUpdate = data.affectations;
    this.disabledButtonSaveModalDates = false;
    const index = this.data.findIndex(item => item.consecutive == data.consecutive);
    //modal date real init consignament
    this.data[index].affectations.forEach(dateAffectation => this.datesStartAffectation.push(dateAffectation.realStartDate));
    this.realStartDateConsignmentValue = this.utilities.isNullOrUndefined(this.data[index].realStartDate) ? this.data[index].scheduledStartDate : this.data[index].realStartDate;
    this.cleanDate = !(this.utilities.isNullOrUndefined(this.data[index].realStartDate));
    this.flagColor = this.data[index].flagStartColor;
    this.dateTimeServiceEvent.minDateChange(this.data[index].scheduledStartDate);
    this.statusStartDateConsignment = this.utilities.isNullOrUndefined(data.causeRealStartDateChangeId) ? environment.defaultCauseConsingment : this.data[index].causeRealStartDateChangeId;
    //data consignament
    this.model.removeRealStartDate = false;
    this.model.Id = this.data[index].id;
    this.model.Consecutive = this.data[index].consecutive;
    this.model.ScheduledStartDate = this.data[index].scheduledStartDate;
    this.model.ScheduledEndDate = this.data[index].scheduledEndDate;
    this.model.RealStartDate = this.realStartDateConsignmentValue;
    this.model.RealEndDate = this.data[index].realEndDate;
    this.model.Affectations = this.data[index].affectations;
    this.model.ActualStatusId = this.data[index].actualStatusId;
    this.model.CauseStatusChangeId = this.data[index].causeStatusChangeId;
    this.model.StatusChangeDate = this.data[index].statusChangeDate;
    this.model.StatusChangeObservation = this.data[index].statusChangeObservation;

    setTimeout(() => {
      this.loadingScreenService.stopLoading();
    }, 1000);
    this.startRealDateModal.show();
  }

  openCalendarStartRealDateElement(data: any) {
    this.affectationsUpdate = [];
    this.loadingScreenService.startLoading();
    this.clearForm();
    const index = this.data.findIndex(item => item.consecutive == data.id);
    this.affectationsUpdate = this.data[index].affectations;
    const indexAfect = this.data[index].affectations.findIndex(item => item.id == data.idAffectation);
    this.disabledButtonSaveModalDates = false;
    //data consignament
    this.model.Id = this.data[index].Id;
    this.model.ScheduledStartDate = this.data[index].scheduledStartDate;
    this.model.ScheduledEndDate = this.data[index].scheduledEndDate;
    this.model.RealStartDate = this.data[index].realStartDate;
    //load modal date real init element
    this.realStartDateElementValue = this.getRealStartDateElementValue(index, indexAfect);

    this.dateTimeServiceEvent.minDateChange(this.data[index].affectations[indexAfect].scheduledStartDate);
    this.cleanDate = !(this.utilities.isNullOrUndefined(this.data[index].affectations[indexAfect].realStartDate));
    this.flagColor = this.data[index].affectations[indexAfect].flagStartColor;
    this.statusStartDateElement = this.data[index].affectations[indexAfect].causeRealStartDateChangeId == '00000000-0000-0000-0000-000000000000' ? environment.defaultCauseConsingment : this.data[index].affectations[indexAfect].causeRealStartDateChangeId;
    //update affectations
    this.affectations.id = this.data[index].affectations[indexAfect].id;
    this.affectations.consignmentId = this.data[index].affectations[indexAfect].consignmentId;
    this.affectations.ScheduledStartDate = this.data[index].affectations[indexAfect].scheduledStartDate;
    this.affectations.ScheduledEndDate = this.data[index].affectations[indexAfect].scheduledEndDate;
    this.affectations.RealEndDate = this.data[index].affectations[indexAfect].realEndDate;
    this.affectations.RealStartDate = this.realStartDateElementValue;
    this.affectations.CauseRealStartDateChangeId = this.data[index].affectations[indexAfect].causeRealStartDateChangeId == '00000000-0000-0000-0000-000000000000' ? environment.defaultCauseAffectationId : this.data[index].affectations[indexAfect].causeRealStartDateChangeId;
    this.affectations.CauseRealEndDateChangeId = this.data[index].affectations[indexAfect].causeRealEndDateChangeId == '00000000-0000-0000-0000-000000000000' ? environment.defaultCauseAffectationId : this.data[index].affectations[indexAfect].causeRealEndDateChangeId;
    setTimeout(() => {
      this.loadingScreenService.stopLoading();
    }, 1000);
    this.startRealDateElementModal.show();
  }

  getRealStartDateElementValue(index, indexAfect) {
    if (!this.utilities.isNullOrUndefined(this.data[index].affectations[indexAfect].realStartDate)) {
      return this.data[index].affectations[indexAfect].realStartDate;
    }
    return !this.utilities.isNullOrUndefined(this.data[index].affectations[indexAfect].realStartDate) ? this.data[index].affectations[indexAfect].realStartDate : this.data[index].affectations[indexAfect].scheduledStartDate;
  }

  openCalendarEndRealDate(data: any) {
    this.loadingScreenService.startLoading();
    this.clearForm();
    this.affectationsUpdate = this.datesStartAffectation = this.datesEndAffectation = [];
    this.affectationsUpdate = data.affectations;
    const index = this.data.findIndex(item => item.consecutive == data.consecutive);
    this.disabledButtonSaveModalDates = false;
    //load modal date real end
    if (this.data[index].affectations.length > 0) {
      this.realEndDateConsignmentValue = this.getRealEndDateConsignmentValue(index);
    } else {
      this.realEndDateConsignmentValue = this.utilities.isNullOrUndefined(this.data[index].realEndDate) ? this.data[index].scheduledEndDate : this.data[index].realEndDate;
    }

    this.data[index].affectations.forEach(dateAffectation => this.datesEndAffectation.push(dateAffectation.realEndDate));
    this.data[index].affectations.forEach(dateAffectation => this.datesStartAffectation.push(dateAffectation.realStartDate));
    this.dateTimeServiceEvent.minDateChange(this.data[index].realStartDate);
    this.statusEndDateConsignment = this.data[index].causeRealEndDateChangeId;
    this.cleanDate = !(this.utilities.isNullOrUndefined(this.data[index].realEndDate));
    this.flagColor = this.data[index].flagEndColor;
    this.statusEndDateConsignment = this.utilities.isNullOrUndefined(this.data[index].causeRealEndDateChangeId) ? environment.defaultCauseConsingment : this.data[index].causeRealEndDateChangeId;
    //update consignament
    this.model.Id = this.data[index].id;
    this.model.Consecutive = this.data[index].consecutive;
    this.model.ScheduledStartDate = this.data[index].scheduledStartDate;
    this.model.ScheduledEndDate = this.data[index].scheduledEndDate;
    this.model.RealStartDate = this.data[index].realStartDate;
    this.model.RealEndDate = this.realEndDateConsignmentValue;
    this.model.ActualStatusId = this.data[index].actualStatusId;
    this.model.CauseStatusChangeId = this.data[index].causeStatusChangeId;
    this.model.StatusChangeDate = this.data[index].statusChangeDate;
    this.model.StatusChangeObservation = this.data[index].statusChangeObservation;
    setTimeout(() => {
      this.loadingScreenService.stopLoading();
    }, 1000);
    this.endRealDateModal.show();
  }

  getRealEndDateConsignmentValue(index) {
    if (!this.utilities.isNullOrUndefined(this.data[index].realEndDate)) {
      return this.data[index].realEndDate;
    }
    return !this.utilities.isNullOrUndefined(this.data[index].affectations[this.data[index].affectations.length - 1].realEndDate) ? this.data[index].affectations[this.data[index].affectations.length - 1].realEndDate : this.data[index].scheduledEndDate;
  }

  openCalendarEndRealDateElement(data: any) {
    this.loadingScreenService.startLoading();
    this.clearForm();
    const index = this.data.findIndex(item => item.consecutive == data.id);
    const indexAfect = this.data[index].affectations.findIndex(item => item.id == data.idAffectation);
    const element = this.data.filter(consignment => consignment.id === this.data[index].affectations[indexAfect].consignmentId)[0].affectations;
    const RealStartDate = element.filter(elementItem => elementItem.id === this.data[index].affectations[indexAfect].id)[0].realStartDate;
    this.affectationsUpdate = this.data[index].affectations;
    this.disabledButtonSaveModalDates = false;
    //load modal
    this.realEndDateElementIsOk = !(this.utilities.isNullOrUndefined(RealStartDate));
    this.realEndDateElementValue = this.utilities.isNullOrUndefined(this.data[index].affectations[indexAfect].realEndDate) ? this.data[index].affectations[indexAfect].scheduledEndDate : this.data[index].affectations[indexAfect].realEndDate;
    this.dateTimeServiceEvent.minDateChange(this.data[index].affectations[indexAfect].realStartDate);
    this.cleanDate = !(this.utilities.isNullOrUndefined(this.data[index].affectations[indexAfect].realEndDate));
    this.flagColor = this.data[index].affectations[indexAfect].flagEndColor;
    this.statusEndDateElement = this.utilities.isNullOrUndefined(this.data[index].affectations[indexAfect].causeRealEndDateChangeId) ? environment.defaultCauseConsingment : this.data[index].affectations[indexAfect].causeRealEndDateChangeId;
    //data consignament
    this.model.Id = this.data[index].Id;
    this.model.ScheduledStartDate = this.data[index].scheduledStartDate;
    this.model.RealStartDate = this.data[index].realStartDate;
    this.model.RealEndDate = this.data[index].realEndDate;
    //update affectations
    this.affectations.id = this.data[index].affectations[indexAfect].id;
    this.affectations.consignmentId = this.data[index].affectations[indexAfect].consignmentId;
    this.affectations.RealEndDate = this.realEndDateElementValue;
    this.affectations.RealStartDate = this.data[index].affectations[indexAfect].realStartDate;
    this.affectations.ScheduledEndDate = this.data[index].affectations[indexAfect].scheduledEndDate;
    this.affectations.CauseRealEndDateChangeId = this.data[index].affectations[indexAfect].causeRealEndDateChangeId == '00000000-0000-0000-0000-000000000000' ? environment.defaultCauseAffectationId : this.data[index].affectations[indexAfect].causeRealEndDateChangeId;
    this.affectations.CauseRealStartDateChangeId = this.data[index].affectations[indexAfect].causeRealStartDateChangeId == '00000000-0000-0000-0000-000000000000' ? environment.defaultCauseAffectationId : this.data[index].affectations[indexAfect].causeRealStartDateChangeId;
    setTimeout(() => {
      this.loadingScreenService.stopLoading();
    }, 1000);
    this.endRealDateElementModal.show();
  }

  changeRealEndDateManeuver(event: any) {
    this.model.StatusChangeDate = event.value;
  }

  changeStartDateCause(event: any) {
    if (event.itemData != undefined && event.itemData != null) this.model.CauseRealStartDateChangeId = event.itemData.id;
    else this.model.CauseRealStartDateChangeId = "";
  }

  changeEndDateCause(event: any) {
    if (event.itemData != undefined && event.itemData != null) this.model.CauseRealEndDateChangeId = event.itemData.id;
    else this.model.CauseRealEndDateChangeId = "";
  }

  openAsociationGroup(consignmentSelected) {
    this.$selectGroup.showModal(consignmentSelected, 'consignmentPanel');
  }

  changeDate(event) {
    this.model.UpdateDate = this.utils.convertDateFormatServer(event);
    this.messageError = false;
  }

  timeValid(dateField, updateDate) {
    if (dateField > updateDate) {
      this.model.UpdateDate = this.utils.convertDateFormatServer(dateField);
      this.messageError = false;
    } else {
      this.messageError = true;
    }
    return this.messageError;
  }

  openActualStatus(data: any) {
    this.loadingScreenService.startLoading();
    this.clearForm();
    this.model.ActualStatusId = data.actualStatus.Id;
    this.model.CauseRealStartDateChangeId = data.causeStatusChangeId;
    this.model.ActualStatus = data.actualStatus;
    const ConsignmentSelected = this.data.filter((item) => item.id === data.id)[0];
    this.formModalCauseStatus.controls['observation'].setValue(ConsignmentSelected.statusChangeObservation);
    this.model.Id = data.id;
    this.model.Consecutive = data.consecutive;
    this.statusToShow = [ConsignmentSelected.actualStatus.id];
    this.model.NewStatusId = ConsignmentSelected.actualStatus.id;
    this.model.StatusChangeDate = data.statusChangeDate;
    this.updateDateService = this.model.UpdateDate = data.updateDate;
    this.model.UpdateRealDate = data.updateRealDate;
    this.statusCauseValue = this.utilities.isNullOrUndefined(ConsignmentSelected.causeStatusChangeId) || ConsignmentSelected.causeStatusChangeId == '00000000-0000-0000-0000-000000000000' ? environment.defaultstatusCauseConsignment : ConsignmentSelected.causeStatusChangeId;
    this.model.CauseStatusChangeId = this.statusCauseValue;
    this.dateChangeValue = new Date();
    this.timeValid(this.dateChangeValue.getTime(), new Date(this.model.UpdateDate));
    setTimeout(() => { this.loadingScreenService.stopLoading(); }, 1000);
    this.actualStatusModal.show();
  }

  // Valida al cambiar el evento fecha si la fecha real inicial es mayor o igual a la
  // fecha inicial programada
  changeStartRealDate(event: any) {
    this.disabledButtonSaveModalDates = false
    this.model.RealStartDate = moment(event).format('MM/DD/YYYY HH:mm');
    //conversion de fechas a milisegundos
    const fIniRealConsig = this.utils.convertStringDateToEpochTime(this.model.RealStartDate);
    const fFinRealConsig = this.utilities.isNullOrUndefined(this.model.RealEndDate) ? this.model.RealEndDate : this.utils.convertStringDateToEpochTime(this.model.RealEndDate);
    const fIniProgramadaConsig = this.utils.convertStringDateToEpochTime(this.model.ScheduledStartDate);
    const fFinProgramadaConsig = this.utils.convertStringDateToEpochTime(this.model.ScheduledEndDate);
    this.showAlert = this.showAlert1 = this.showAlert2 = this.showAlert3 = false;
    //Rules of dates in consignaments
    this.showAlert = (fIniRealConsig < fIniProgramadaConsig); //fecha inicio real de la consignacion debe ser mayor o igual a la fecha inicio programada de la consignacion

    if (!this.showAlert) this.showAlert1 = (fIniRealConsig > fFinProgramadaConsig); //fecha inicio real de la consignacion debe ser menor o igual a la fecha fin programada de la consignacion

    if (!this.showAlert && !this.showAlert1) {
      if (!this.utilities.isNullOrUndefined(this.datesStartAffectation)) {
        this.datesStartAffectation.forEach(dateAffe => {
          if (!this.utilities.isNullOrUndefined(dateAffe)) {
            let fIniRealAff = this.utils.convertStringDateToEpochTime(dateAffe);
            if (fIniRealConsig > fIniRealAff) this.showAlert3 = true; //fecha inicio real de la consignacion debe ser menor o igual a la fecha inicio real de las afectaciones
          }
        });
      }
    }

    if (!this.showAlert && !this.showAlert1 && !this.showAlert3) {
      if (!this.utilities.isNullOrUndefined(fFinRealConsig)) {
        this.showAlert2 = (fIniRealConsig > fFinRealConsig);  // fecha inicio real de la consignacion debe ser menor o igual a la fecha fin real de la consignacion
        this.disabledButtonSaveModalDates = this.showAlert2;
      }
    } else {
      this.disabledButtonSaveModalDates = true;
    }
  }

  // Valida al cambiar el evento fecha si la fecha real inicial de la afectación es mayor o igual a
  // la fecha inicial programada de la afectación
  changeStartRealDateElement(event: any) {
    if (this.utilities.isNullOrUndefined(event)) {
      this.disabledButtonSaveModalDates = true;
      return
    }
    this.disabledButtonSaveModalDates = false;
    this.affectations.RealStartDate = moment(event).format('MM/DD/YYYY HH:mm');
    //conversion de fechas a milisegundos
    const fIniRealAfectacion = this.utils.convertStringDateToEpochTime(this.affectations.RealStartDate);
    const fFinRealAfectacion = this.utilities.isNullOrUndefined(this.affectations.RealEndDate) ? this.affectations.RealEndDate : this.utils.convertStringDateToEpochTime(this.affectations.RealEndDate);
    const fIniRealConsignation = this.utils.convertStringDateToEpochTime(this.model.RealStartDate);
    const fIniProgramadaAfectacion = this.utils.convertStringDateToEpochTime(this.affectations.ScheduledStartDate);
    const fFinProgramadaAfectacion = this.utils.convertStringDateToEpochTime(this.affectations.ScheduledEndDate);
    this.showAlert = this.showAlert1 = this.showAlert2 = this.showAlert3 = false;
    //Rules of dates in affectations
    if (this.affectations.CauseRealStartDateChangeId != '287458b4-50ce-489a-a965-019e2dd43dfb') {
      this.showAlert = (fIniRealAfectacion < fIniProgramadaAfectacion); //fecha inicio real de la afectaciones debe ser mayor a fecha inicio programada de la afectacion
    }
    if (!this.showAlert)
      this.showAlert1 = (fIniRealAfectacion < fIniRealConsignation); //fecha inicio real de la afectaciones debe ser mayor o igual a  la fecha inicio real de la consignacion

    if (!this.showAlert && !this.showAlert1) {
      if (this.utilities.isNullOrUndefined(fFinRealAfectacion)) this.showAlert2 = (fIniRealAfectacion > fFinProgramadaAfectacion);//fecha inicio real de la afectaciones debe ser menor o igual a  la fecha fin programada de la afectacion
      else
        if (!this.showAlert && !this.showAlert1) this.showAlert3 = (fIniRealAfectacion > fFinRealAfectacion);//fecha inicio real de la afectaciones debe ser menor o igual a  la fecha fin real de la afectacion
    }
    if (this.showAlert || this.showAlert1 || this.showAlert2 || this.showAlert3) {
      this.disabledButtonSaveModalDates = true;
    }

  }

  changeStartDateStatusElement(event: any) {
    if (event.itemData != undefined && event.itemData != null) {
      this.affectations.CauseRealStartDateChangeId = event.itemData.id;
      const fIniRealAff = this.utils.convertStringDateToEpochTime(this.affectations.RealStartDate);
      const fIniProgrAff = this.utils.convertStringDateToEpochTime(this.affectations.ScheduledStartDate);
      if (this.affectations.CauseRealStartDateChangeId != '287458b4-50ce-489a-a965-019e2dd43dfb' && (fIniRealAff < fIniProgrAff)) {
        this.calendarAffectation.setValue(moment(this.affectations.ScheduledStartDate).toDate());
        this.realStartDateElementValue = moment(this.affectations.ScheduledStartDate).format('YYYY-MM-DDTHH:mm:ss');
        this.affectations.RealStartDate = this.realStartDateElementValue;
      }
      this.showAlert = this.showAlert1 = this.showAlert2 = this.showAlert3 = false;
      this.disabledButtonSaveModalDates = false;
    }
    else
      this.affectations.CauseRealStartDateChangeId = "";
  }

  changeEndDateStatusElement(event: any) {
    if (event.itemData != undefined && event.itemData != null) this.affectations.CauseRealEndDateChangeId = event.itemData.id;
    else this.affectations.CauseRealEndDateChangeId = "";
  }

  // Valida al cambiar el evento fecha si la fecha real final de la consignación es mayor o igual a
  // la fecha inicial programada y si es mayor a la fecha inicial real de la consignación.
  changeEndRealDate(event: any) {
    this.disabledButtonSaveModalDates = false;
    this.model.RealEndDate = moment(event).format('MM/DD/YYYY HH:mm');
    //conversion de fechas a milisegundos
    const fFinRealConsig = this.utils.convertStringDateToEpochTime(this.model.RealEndDate);
    const fIniRealConsig = this.utils.convertStringDateToEpochTime(this.model.RealStartDate);
    this.showAlert = this.showAlert1 = false;

    this.showAlert = (fFinRealConsig < fIniRealConsig); // fecha fin real de la consignacion debe ser mayor o igual a la fecha inicio real de la consignacion

    if (!this.showAlert) {
      if (!this.utilities.isNullOrUndefined(this.datesEndAffectation)) {
        this.datesEndAffectation.forEach(dateAffe => {
          if (!this.utilities.isNullOrUndefined(dateAffe)) {
            let fEndRealAff = this.utils.convertStringDateToEpochTime(dateAffe);
            if (fFinRealConsig < fEndRealAff) {
              this.showAlert1 = true; //fecha fin real de la consignacion debe ser mayor a la fecha fin real de las afectaciones
              this.disabledButtonSaveModalDates = true;
            }
          }
        });
      }
    } else {
      this.disabledButtonSaveModalDates = true;
    }
  }

  changeEndRealDateElement(event: any) {
    if (this.utilities.isNullOrUndefined(event)) {
      this.disabledButtonSaveModalDates = true;
      return
    }
    this.disabledButtonSaveModalDates = false;
    this.affectations.RealEndDate = moment(event).format('MM/DD/YYYY HH:mm');
    //conversion de fechas a milisegundos
    const fFinRealAfect = this.utils.convertStringDateToEpochTime(this.affectations.RealEndDate);
    const fIniRealAfectacion = this.utils.convertStringDateToEpochTime(this.affectations.RealStartDate);
    const fFinRealConsignacion = this.utilities.isNullOrUndefined(this.model.RealEndDate) ? this.model.RealEndDate : this.utils.convertStringDateToEpochTime(this.model.RealEndDate);
    this.showAlert = this.showAlert1 = false;

    this.showAlert = (fFinRealAfect < fIniRealAfectacion); //fecha fin real de la afectacion debe ser mayor o igual a fecha inicio real de la afectacion

    if (!this.utilities.isNullOrUndefined(fFinRealConsignacion)) this.showAlert1 = (fFinRealAfect > fFinRealConsignacion);  //fecha fin real de la afectacion debe ser menor o igual a fecha inicio real de la consignacion
    if (this.showAlert || this.showAlert1) { this.disabledButtonSaveModalDates = true; }
  }

  /* istanbul ignore next */
  hideModals() {
    //modales consignacion
    $("#levelImpactModal").modal('hide');
    $("#levelImpactOperativeModal").modal('hide');
    this.actualStatusModal.hide();
    this.endRealDateModal.hide();
    this.startRealDateModal.hide();
    this.endRealDateModal.hide();
    //modales afectacion
    this.startRealDateElementModal.hide();
    this.endRealDateElementModal.hide();
  }

  updateRealStartDate() {
    const updatedData = new ConsignacionesModel();
    updatedData.Id = this.model.Id;
    updatedData.Consecutive = this.model.Consecutive;
    updatedData.ActualStatusId = this.model.ActualStatusId;
    if (this.showAlertdelete === false) {
      updatedData.RealStartDate = this.model.RealStartDate;
      if (!this.utilities.isNullOrUndefined(this.model.RealStartDate)
        && this.model.ActualStatusId !== environment.statusConsignmentWithRealStartDate
        && this.model.ActualStatusId !== environment.statusConsignmentWithRealEndDate) {
        updatedData.NewStatusId = environment.statusConsignmentWithRealStartDate;
        updatedData.CauseStatusChangeId = environment.defaultCauseAffectation;
        updatedData.StatusChangeDate = this.model.StatusChangeDate;
        updatedData.StatusChangeObservation = this.model.StatusChangeObservation;
      } else {
        updatedData.NewStatusId = this.model.ActualStatusId;
        updatedData.CauseStatusChangeId = environment.defaultCauseAffectation;
      }
    } else {
      updatedData.removeRealStartDate = true;
      if (this.model.ActualStatusId === environment.statusConsignmentWithRealStartDate) {
        updatedData.NewStatusId = environment.aprobadaStatusConsingment;
        updatedData.StatusChangeDate = this.model.StatusChangeDate;
        updatedData.CauseStatusChangeId = environment.defaultCauseAffectation;
        updatedData.StatusChangeObservation = this.model.StatusChangeObservation;
      }
    }

    updatedData.CauseRealStartDateChangeId = this.model.CauseRealStartDateChangeId;

    if (this.showAlert === false && this.showAlert1 === false && this.showAlertdelete1 === false
      && this.showAlert2 === false && this.showAlert3 === false) {
      this.saveChangeConsignment(updatedData);
      this.callServiceUpdateAdffectations(updatedData, 'updateDateInit');
      this.showAlertdelete = false;
      this.showAlertdelete2 = false;
    }
  }

  //Refactor1 by code smell
  callServiceUpdateAdffectations(updatedData, originUpdate) {
    this.loadingScreenService.startLoading();
    if (this.isReplicate) {
      let mapObjectUpdateDefault = {
        ConsignmentId: !this.utilities.isNullOrUndefined(updatedData.Id) ? updatedData.Id : updatedData.consignmentId,
        ScheduledStartDate: !this.utilities.isNullOrUndefined(this.model.ScheduledStartDate) && this.utilities.isNullOrUndefined(this.affectations.ScheduledStartDate) ? this.model.ScheduledStartDate : this.affectations.ScheduledStartDate,
        ScheduledEndDate: !this.utilities.isNullOrUndefined(this.model.ScheduledEndDate) && this.utilities.isNullOrUndefined(this.affectations.ScheduledEndDate) ? this.model.ScheduledEndDate : this.affectations.ScheduledEndDate,
        RealDate: originUpdate == 'updateDateInit' ? updatedData.RealStartDate : updatedData.RealEndDate,
        CauseRealStartDateChangeId: this.utilities.isNullOrUndefined(updatedData.CauseRealStartDateChangeId) ? environment.defaultCauseAffectationId : updatedData.CauseRealStartDateChangeId,
        CauseRealEndDateChangeId: this.utilities.isNullOrUndefined(updatedData.CauseRealEndDateChangeId) ? environment.defaultCauseAffectationId : updatedData.CauseRealEndDateChangeId
      };

      this.getOriginUpdate(mapObjectUpdateDefault, originUpdate, updatedData);

    } else {
      if (this.utilities.isNullOrUndefined(updatedData.ActualStatusId)) {
        this.updateOneAffectation(updatedData);
      }
    }
  }

  //Refactor2 by code smell
  getOriginUpdate(mapObjectUpdateDefault, originUpdate, updatedData) {
    switch (originUpdate) {
      case 'updateDateInit':
        this.selectOriginUpdateDateInit(mapObjectUpdateDefault, updatedData);
        break;
      case 'updateDateEnd':
        this.selectOriginUpdateDateEnd(mapObjectUpdateDefault, updatedData);
        break;
      default:
        break;
    }
  }

  //Refactor3 by code smell
  selectOriginUpdateDateInit(mapObjectUpdateDefault, updatedData) {
    let updatedDataAffectations = new Array<AffectationModel>();
    this.affectationsUpdate.forEach(aff => {
      const updatedDataTemp = new AffectationModel();
      if ((aff.scheduledStartDate == mapObjectUpdateDefault.ScheduledStartDate) && (this.utilities.isNullOrUndefined(aff.realStartDate) || updatedData.removeRealStartDate)) {
        updatedDataTemp.id = aff.id;
        updatedDataTemp.consignmentId = mapObjectUpdateDefault.ConsignmentId;
        if (updatedData.removeRealStartDate)
          updatedDataTemp.removeRealStartDate = updatedData.removeRealStartDate;
        else
          updatedDataTemp.RealStartDate = mapObjectUpdateDefault.RealDate;

        updatedDataTemp.CauseRealStartDateChangeId = updatedData.CauseRealStartDateChangeId;
        if (!updatedData.removeRealStartDate || (updatedData.removeRealStartDate && this.utilities.isNullOrUndefined(aff.realEndDate))) {
          updatedDataAffectations.push(updatedDataTemp);
        }
      }
    });
    this.setUpdatedDataAffectations(updatedDataAffectations, updatedData);
  }

  //Refactor4 by code smell
  selectOriginUpdateDateEnd(mapObjectUpdateDefault, updatedData) {
    let updatedDataAffectations = new Array<AffectationModel>();
    this.affectationsUpdate.forEach(aff => {
      const updatedDataTemp = new AffectationModel();
      if ((aff.scheduledEndDate == mapObjectUpdateDefault.ScheduledEndDate) && (this.utilities.isNullOrUndefined(aff.realEndDate) || updatedData.removeRealEndDate)) {
        if ((moment(aff.realStartDate).toDate() < moment(mapObjectUpdateDefault.RealDate).toDate()) || updatedData.removeRealEndDate) {
          updatedDataTemp.id = aff.id;
          updatedDataTemp.consignmentId = mapObjectUpdateDefault.ConsignmentId;
          updatedDataTemp.RealStartDate = aff.realStartDate;
          updatedDataTemp.CauseRealStartDateChangeId = mapObjectUpdateDefault.CauseRealStartDateChangeId;
          if (updatedData.removeRealEndDate)
            updatedDataTemp.removeRealEndDate = updatedData.removeRealEndDate;
          else
            updatedDataTemp.RealEndDate = mapObjectUpdateDefault.RealDate;
          updatedDataTemp.CauseRealEndDateChangeId = mapObjectUpdateDefault.CauseRealEndDateChangeId;
          updatedDataAffectations.push(updatedDataTemp);
        }
      }
    });
    this.setUpdatedDataAffectations(updatedDataAffectations, updatedData);
  }

  //Refactor5 by code smell
  setUpdatedDataAffectations(updatedDataAffectations, updatedData) {
    updatedDataAffectations.forEach((elementAff, index) => {
      this.saveChangeAffectation(elementAff, updatedDataAffectations, (index + 1));
    });
    if (updatedDataAffectations.length == 0 && this.utilities.isNullOrUndefined(updatedData.ActualStatusId)) {
      this.updateOneAffectation(updatedData);
    }
  }

  updateOneAffectation(updatedData) {
    this.isOneAffectation = true;
    this.saveChangeAffectation(updatedData, [], 0);
  }

  thenInAffectation(updatedData) {
    this.hideModals();
    setTimeout(() => { this.loadingScreenService.stopLoading(); }, 1000);
    this.sioAlert.userMessages('success', 'Afectación: ' + updatedData.id + ' actualizada');
    this.isOneAffectation = false;
  }

  updateRealEndDate() {
    const updatedData = new ConsignacionesModel();
    updatedData.Id = this.model.Id;
    updatedData.Consecutive = this.model.Consecutive;
    updatedData.ActualStatusId = this.model.ActualStatusId;
    if (this.showAlertdelete === false) {
      updatedData.RealEndDate = this.model.RealEndDate;
      if (this.model.RealEndDate !== undefined && this.model.ActualStatusId !== environment.statusConsignmentWithRealEndDate) {
        updatedData.NewStatusId = environment.statusConsignmentWithRealEndDate;
        updatedData.CauseStatusChangeId = environment.defaultCauseAffectation;
        updatedData.StatusChangeDate = this.model.StatusChangeDate;
        updatedData.StatusChangeObservation = this.model.StatusChangeObservation;
      } else {
        updatedData.NewStatusId = this.model.ActualStatusId;
        updatedData.CauseStatusChangeId = environment.defaultCauseAffectation;
      }
    } else {
      updatedData.removeRealEndDate = true;
      if (this.model.ActualStatusId === environment.statusConsignmentWithRealEndDate) {
        updatedData.NewStatusId = environment.statusConsignmentWithRealStartDate;
        updatedData.CauseStatusChangeId = environment.defaultCauseAffectation;
        updatedData.StatusChangeDate = this.model.StatusChangeDate;
        updatedData.StatusChangeObservation = this.model.StatusChangeObservation;
      }
    }

    updatedData.CauseRealEndDateChangeId = this.model.CauseRealEndDateChangeId;

    if (this.showAlert === false && this.showAlert1 === false && this.validateConsignmentForChangeState(updatedData)) {
      this.sendDataForChangeEndRealDate(updatedData);
    }
  }

  sendDataForChangeEndRealDate(updatedData) {
    this.saveChangeConsignment(updatedData);
    this.callServiceUpdateAdffectations(updatedData, 'updateDateEnd');
    this.showAlertdelete = false;
    this.showAlertdelete1 = false;
  }

  updateLevelImpact() {
    const updatedData = new ConsignacionesModel();
    updatedData.Id = this.model.Id;
    updatedData.Consecutive = this.model.Consecutive;
    updatedData.LevelImpactId = this.model.LevelImpactId;
    this.saveChangeConsignment(updatedData);
  }

  updateActualStatus() {
    const updatedData = new ConsignacionesModel();
    updatedData.Id = this.model.Id;
    updatedData.Consecutive = this.model.Consecutive;
    updatedData.ActualStatusId = this.model.ActualStatusId;
    updatedData.NewStatusId = this.model.NewStatusId;
    updatedData.UpdateDate = this.model.UpdateDate;
    updatedData.CauseStatusChangeId = this.model.CauseStatusChangeId;
    updatedData.StatusChangeObservation = this.formModalCauseStatus.value.observation;
    if (this.statusChange === false && this.validateConsignmentForChangeState(updatedData)) {
      this.saveChangeConsignment(updatedData);
    }
  }

  // actuliaza la data en grid de consignaciones
  saveChangeConsignment(consigmentData: ConsignacionesModel) {
    this.loadingScreenService.startLoading();
    const dateService = moment(this.date).format('YYYY-MM-DD');
    this.maneuversService.updateFields(consigmentData, dateService, this.userConst.userId, this.userConst.userName)
      .then((data) => {
        if (data && data == "Recuerde finalizar las maniobras en estado Aprobado o En ejecución.") {
          this.setObjectAlert(consigmentData);
          this.searchConsignments(); 
        } else {
          this.searchConsignments(); 
          this.alertUpdateSuccefullConsignment(consigmentData);
        }
      })
      .catch((error) => {
        this.loadingScreenService.stopLoading();
        this.hideModals();
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  alertUpdateSuccefullConsignment(consigmentData) {
    this.hideModals(); 
    if (!this.isReplicate) {
      this.loadingScreenService.stopLoading();
    } else {
      setTimeout(() => { this.loadingScreenService.stopLoading(); }, 2000);
    }
    const message = 'Consignación: ' + consigmentData.Consecutive + ' actualizada.';
    const typeMessage = 'success';
    this.sioAlert.userMessages(typeMessage, message);
  }

  // con la opcion clic del boton guardar verifica si la fecha del modal cumple con la regla
  // si fecha inicial real del modal es mayor a la fecha inicial programada
  updateChangeAffectation() {
    if (this.utilities.isNullOrUndefined(this.affectations.CauseRealStartDateChangeId)
      && this.showAlertdelete === false) {
      this.showAlert4 = true;
    } else {
      const updatedData = new AffectationModel();
      updatedData.id = this.affectations.id;
      updatedData.consignmentId = this.affectations.consignmentId;
      if (this.affectations.removeRealStartDate === undefined) {
        updatedData.RealStartDate = this.affectations.RealStartDate;
        updatedData.CauseRealStartDateChangeId = this.affectations.CauseRealStartDateChangeId;
      } else {
        updatedData.removeRealStartDate = this.affectations.removeRealStartDate;
        updatedData.CauseRealStartDateChangeId = null;
      }
      updatedData.CauseRealEndDateChangeId = this.affectations.CauseRealEndDateChangeId;
      updatedData.RealEndDate = this.affectations.RealEndDate;
      if (this.showAlert === false && this.showAlert1 === false && this.showAlert2 === false && this.showAlert3 === false
        && this.showAlertdelete1 === false && this.showAlert4 === false) {
        this.callServiceUpdateAdffectations(updatedData, 'updateDateInit');
        this.showAlertdelete = false;
        this.showAlertdelete1 = false;
        this.affectations.removeRealStartDate = undefined;
      }
    }
  }
  updateEndChangeAffectation() {
    if (this.utilities.isNullOrUndefined(this.affectations.CauseRealEndDateChangeId) && this.showAlertdelete === false) {
      this.showAlert3 = true;
    } else {
      const updatedData = new AffectationModel();
      updatedData.id = this.affectations.id;
      updatedData.consignmentId = this.affectations.consignmentId;
      if (this.affectations.removeRealEndDate === undefined) {
        updatedData.RealEndDate = this.affectations.RealEndDate;
        updatedData.CauseRealEndDateChangeId = this.affectations.CauseRealEndDateChangeId;
      } else {
        updatedData.removeRealEndDate = this.affectations.removeRealEndDate;
        updatedData.CauseRealEndDateChangeId = null;
      }
      updatedData.CauseRealStartDateChangeId = this.affectations.CauseRealStartDateChangeId;
      updatedData.RealStartDate = this.affectations.RealStartDate;
      if (this.showAlert === false && this.showAlert1 === false && this.showAlertdelete1 === false) {
        this.callServiceUpdateAdffectations(updatedData, 'updateDateEnd');
        this.showAlertdelete = false;
        this.showAlert3 = false;
        this.affectations.removeRealEndDate = undefined;
      }
    }
  }
  // actualiza la data en grid de afectaciones
  saveChangeAffectation(affectationData: AffectationModel, updatedDataAffectations: Array<AffectationModel>, index: number) {
    this.maneuversService.updateAffectation(affectationData)
      .then(() => {
        if (this.isOneAffectation) { this.thenInAffectation(affectationData) }
        if (updatedDataAffectations.length > 0 && updatedDataAffectations.length == index) {
          this.hideModals();
          this.sioAlert.userMessages('success', 'Las afectaciones han sido actualizadas');
          this.loadingScreenService.stopLoading();
        }
        this.clearForm();
      })
      .catch((error) => {
        this.loadingScreenService.stopLoading();
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }
  deleteRealStartDate() {
    const index = this.data.findIndex(item => item.consecutive == this.model.Id);
    this.isReplicate ? this.deleteRealStartDateIsReplicate(index) : this.deleteRealStartDateIsNotReplicate(index);
  }

  //Se permitirá borrar la fecha inicial real de la consignación solo si no existe registro de fecha final real para la consignación y además 
  //no existe registro de fecha inicial real para ninguna de las afectaciones.
  deleteRealStartDateIsNotReplicate(index) {
    this.dateStartAffTrue = false;
    //Recorre las afectaciones de la consignación y valida si existe fecha real inicio antes de eliminar
    this.datesStartAffectation.forEach(dateAffe => {
      if (!this.utilities.isNullOrUndefined(dateAffe)) {
        this.dateStartAffTrue = true;
      }
    });
    //Valida si puede eliminar la fecha inical real de la cosignacion
    if (this.utilities.isNullOrUndefined(this.data[index].realEndDate) && this.dateStartAffTrue === false) {
      this.showAlertdelete = true;
    } else {
      this.showAlertdelete1 = true;
    }
  }

  //Se permitirá borrar la fecha inicial real de la consignación y sus afectaciones solo si no existe registro de fecha final real para la consignación 
  //no existe registro de fecha fin real para ninguna de las afectaciones.
  deleteRealStartDateIsReplicate(index) {
    let affectationsForDeleteREalDate = [];
    affectationsForDeleteREalDate = this.data[index].affectations.filter(affectation => affectation.scheduledStartDate == this.data[index].scheduledStartDate && this.utilities.isNullOrUndefined(affectation.realEndDate));
    if ((this.data[index].affectations.length == affectationsForDeleteREalDate.length) && this.utilities.isNullOrUndefined(this.data[index].realEndDate))
      this.showAlertdelete = true;
    else
      this.showAlertdelete1 = true;
  }

  //Se permitirá borrar la fecha inicial real de las afectaciones solo si no existe registro de fecha final real para la afectación
  deleteRealStartDateElement() {
    const index = this.data.findIndex(item => item.consecutive == this.affectations.consignmentId);
    const indexAfect = this.data[index].affectations.findIndex(item => item.id == this.affectations.id);
    if (this.utilities.isNullOrUndefined(this.data[index].affectations[indexAfect].realEndDate)) {
      this.affectations.removeRealStartDate = true;
      this.showAlertdelete = true;
    } else {
      this.showAlertdelete1 = true;
      this.affectations.removeRealStartDate = false;
    }
  }
  //Valida eliminación de la fecha real fin del elemento si solo si no tiene registro de la fecha fin real de la consignación 
  deleteRealEndDateElement() {
    const index = this.data.findIndex(item => item.consecutive == this.affectations.consignmentId);
    if (this.utilities.isNullOrUndefined(this.data[index].realEndDate)) {
      this.affectations.removeRealEndDate = true;
      this.showAlertdelete = true;
    } else {
      this.affectations.removeRealEndDate = false;
      this.showAlertdelete1 = true;
    }
  }
  //Habilita el borrado de la fecha fin real de la consignacion
  deleteRealEndDate() {
    this.showAlertdelete = true;
  }

  // Evento para registrar cambios en el campo fecha de los filtros de consignaciones
  searchByDate(event: any) {
    localStorage.removeItem('TempFilter');
    this.search.text = '';
    this.consigmentsFilter.Consecutive = null;
    this.consigmentsFilter.ScheduledStartDate = event == null ? null : this.utils.convertDate(this.utils.convertDateWithoutHours(event));
    this.consigmentsFilter.ActualStatusIds = JSON.parse(JSON.stringify(this.multiselect.value));
    if (this.consigmentsFilter.ScheduledStartDate != null) {
      this.consignmentImpact.date = this.utils.setYearMonthDayInDate(event);
    }
    this.date = event == null ? null : this.utils.convertDateWithoutHours(event);
    this.dateRealTime = this.datepipe.transform(this.date, 'yyyyMMdd');
    this.signalRService.broadCastListener('SetReceleImpact_' + this.dateRealTime, this.editReceleListener, this);
    this.signalRService.broadCastListener('PanelExecutionDate_' + this.dateRealTime, this.dateModeListener, this);
    this.signalRService.broadCastListener('PanelExecutionEditGroupConsignment_' + this.dateRealTime, this.editConsigmentModeListener, this);
  }

  // Busqueda de consignaciones a partir de los filtros seleccionados
  searchConsignments(filterByState: boolean = false) {
    this.loadingScreenService.startLoading();
    this.TempFilter();
    let statusFilter = JSON.parse(JSON.stringify(this.consigmentsFilter.ActualStatusIds));
    this.maneuversService.get(this.consigmentsFilter)
      .then((data) => {
        if (!this.utilities.isNullOrUndefined(this.multiselect)) {
          this.multiselect.value = statusFilter;
        }
        data = this.utilsSecuences.listSecuences(data);
        this.dataGridReport = data;
        this.data = data;
        this.defaultMultiselect = [];
        this.setDefaultStates(this.consigmentsFilter.ActualStatusIds, "value");
        this.utilsSecuences.maneuverSecuence(this.data);
        this.utilsSecuences.asignationStructFlag(this.data);
        this.utilsSecuences.calculateFlagPreAuthorization(this.data);
        if (!this.utilities.isNullOrUndefined(this.grid)) {
          this.grid.searchSettings.key = '';
          this.grid.clearFiltering();
          this.grid.clearSorting();
          if (moment(this.date).format("YYYY/MM/DD") <= moment(Date.now()).format("YYYY/MM/DD")) {
            this.grid.filterByColumn("consignmentImpact.hasOperativeImpact", "equal", "Si");
            this.action = 'Ascending';
            this.sortOptions = { columns: [{ field: 'flowConsignmentGroup.groupNumber', direction: 'Ascending' }] };
          }
          else {
            this.sortOptions = { columns: [{ field: 'scheduledStartDate', direction: 'Ascending' }] };
          }
          if (!this.utilities.isNullOrUndefined(this.grid.renderModule)) { this.grid.refresh() }
        }
        this.results = this.showAffectationsView ? this.showAffectations.affectations.length : this.data.length;
        this.dateRealConsult = moment(this.date).format("YYYY/MM/DD");
        this.getReceleConsignmet();
        this.showAffectations.affectationsView(this.data);
        this.loadingScreenService.stopLoading();
      })
      .catch((error) => {
        this.loadingScreenService.stopLoading();
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  // Busqueda de consignaciones a partir del consecutivo de la consignacion
  searchByConsignment(filterByState: boolean = false) {
    this.loadingScreenService.startLoading();
    this.maneuversService.get(this.filterByConsigments)
      .then((data) => {
        this.dataGridReport = data;
        this.data = data;
        this.utilsSecuences.maneuverSecuence(this.data);
        this.utilsSecuences.asignationStructFlag(this.data);
        this.utilsSecuences.calculateFlagPreAuthorization(this.data);
        this.results = this.showAffectationsView ? this.showAffectations.affectations.length : this.data.length;
        this.dateRealConsult = moment(this.date).format("YYYY/MM/DD");
        if (!this.utilities.isNullOrUndefined(this.grid)) {
          this.grid.searchSettings.key = '';
          this.grid.clearFiltering();
          if (!this.utilities.isNullOrUndefined(this.grid.renderModule)) { this.grid.refresh() }
        }
        this.showAffectations.affectationsView(this.data);
        this.loadingScreenService.stopLoading();
      })
      .catch((error) => {
        this.loadingScreenService.stopLoading();
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });

  }

  // evento de seleccion de nivel de impacto
  changeLevelImpact(event: any) {
    this.model.LevelImpact = event.itemData;
    this.model.LevelImpactId = event.itemData.id;
  }

  changeCause(event: any) {
    let itemDataId = this.getItemDataId(event);
    if (!this.utilities.isNullOrUndefined(itemDataId)) {
      this.model.CauseStatusChangeId = event.itemData.id;
      this.changeStatusCause = (this.model.CauseRealStartDateChangeId == this.model.CauseStatusChangeId);
      this.statusChange = this.changeStatus && this.changeStatusCause;
    }
  }

  getItemDataId(event) {
    if (!this.utilities.isNullOrUndefined(event.itemData)) {
      return !this.utilities.isNullOrUndefined(event.itemData.id) && event.itemData.id != '' ? event.itemData.id : undefined;
    }
    return undefined;
  }

  changeActualStatus(event: any) {
    if (!this.utilities.isNullOrUndefined(event.itemData.id) && event.itemData.id != '') {
      this.model.NewStatusId = event.itemData.id;
      this.changeStatus = (this.model.ActualStatus.id == this.model.NewStatusId);
      this.statusChange = this.changeStatus && this.changeStatusCause;
    }
  }

  // Solo se permitirá el registro de fechas reales de inicio y fin de las consignaciones y sus elementos
  // adicionales, para las consignaciones en estado Aprobado, En ejecución o Ejecutadas
  realStartDateConsignationValidation(data: any) {
    const index = this.data.findIndex(item => item.consecutive == data.id);
    if ((this.data[index].actualStatus.value === 'Aprobada') || (this.data[index].actualStatus.value === 'EnEjecucion') || (this.data[index].actualStatus.value === 'Ejecutada')) {
      this.realStartDateConsignmentIsOk = true;
    } else {
      this.realStartDateConsignmentIsOk = false;
    }
    //validación de registro de fecha real inicial solo si el agente del usuario logueado es igual al agente del elemento
    this.agentDate = (this.user['companies'].companiaID == data.element.companyId);
    this.lockValidate = !data.consignmentImpact.operativeImpact;
  }

  // Si no existe registro real de fecha/hora de inicio para una consignación o si existe al menos un elemento 
  // adicional con fecha de inicio real y sin fecha de finalización real, no se habilitará el registro
  // de la respectiva fecha/hora real final de la consignación.
  realEndDateConsignationValidation(data: any) {
    const index = this.data.findIndex(item => item.consecutive == data.id);
    const element = this.data.filter(consignment => consignment.id === data.id)[0].affectations.filter(typeAffectation =>
      (new Date(moment(typeAffectation.scheduledEndDate).format('YYYY-MM-DD')) <= new Date(moment(this.date).format('YYYY-MM-DD'))
        || (moment(this.date, "MM/DD/YYYY").isSameOrAfter(typeAffectation.scheduledStartDate) && moment(this.date, "MM/DD/YYYY").isSameOrBefore(typeAffectation.scheduledEndDate)))
      && environment.typeAffectations.some(affectationFilter => typeAffectation.affectationTypeId.includes(affectationFilter)));
    const elementsForRealEndDate = element.filter(aff => aff.elementId == this.data[index].elementId);
    const elementsAffWithRealEndDate = elementsForRealEndDate.filter(endDate => endDate.realEndDate != null).length;
    const elementsWithRealEndDate = element.filter(endDate => endDate.realEndDate != null).length;
    const elementsithRealStartDates = element.filter(startDate => startDate.realStartDate != null).length;
    if (!this.utilities.isNullOrUndefined(this.data[index].realStartDate) && ((this.data[index].actualStatus.value === 'Aprobada') || (this.data[index].actualStatus.value === 'EnEjecucion') || (this.data[index].actualStatus.value === 'Ejecutada'))) {

      if ((element.length == 0) || (elementsithRealStartDates == element.length && elementsWithRealEndDate == element.length) || (elementsForRealEndDate.length == elementsAffWithRealEndDate)) {
        this.realEndDateConsignmentIsOk = true;
      } else {
        this.realEndDateConsignmentIsOk = false;
      }
    } else {
      this.realEndDateConsignmentIsOk = false;
    }
    //validación de registro de fecha real inicial solo si el agente del usuario logueado es igual al agente del elemento
    this.agentDate = (this.user['companies'].companiaID == data.element.companyId);
    this.lockValidate = !data.consignmentImpact.operativeImpact;
  }

  // Si no existe registro real de fecha/hora de inicio para la consignación, se deshabilitará el registro 
  // de tiempos reales para los elementos adicionales (tanto inicio como fin).
  realStartDateAffectationValidation(data: any) {
    const startDateIsNull = this.data.filter(consignment => consignment.id === data.id)[0];
    if (!this.utilities.isNullOrUndefined(startDateIsNull.realStartDate) && ((startDateIsNull.actualStatus.value === 'Aprobada') || (startDateIsNull.actualStatus.value === 'EnEjecucion') ||
      (startDateIsNull.actualStatus.value === 'Ejecutada'))) {
      this.realStartDateElementIsOk = true;
    } else {
      this.realStartDateElementIsOk = false;
    }
    //validación de registro de fecha real inicial solo si el agente del usuario logueado es igual al agente del elemento
    this.agentDate = (this.user['companies'].companiaID == data.companyId);
    this.lockValidate = !data.consignmentImpact.operativeImpact;
  }

  // Si no existe registro real de fecha/hora de inicio para el elemento adicional,
  // se deshabilitará el registro de tiempos reales de finalización.
  realEndDateAffectationValidation(data: any) {
    const index = this.data.findIndex(item => item.consecutive == data.id);
    const indexAfect = this.data[index].affectations.findIndex(item => item.id == data.idAffectation);
    if (!this.utilities.isNullOrUndefined(this.data[index].affectations[indexAfect].realStartDate) && ((this.data[index].actualStatus.value === 'Aprobada') ||
      (this.data[index].actualStatus.value === 'EnEjecucion') || (this.data[index].actualStatus.value === 'Ejecutada'))) {
      this.realEndDateElementIsOk = true;
    } else {
      this.realEndDateElementIsOk = false;
    }
    //validación de registro de fecha real inicial solo si el agente del usuario logueado es igual al agente del elemento
    this.agentDate = (this.user['companies'].companiaID == data.companyId);
    this.lockValidate = !data.consignmentImpact.operativeImpact;
  }

  enablePreAuthorization(flows) {
    let flowsFilter = flows.filter(flow => flow.flowStatusId == environment.approved || flow.flowStatusId == environment.inaction);
    this.enableRowPreAuthorization = flowsFilter.length > 0;
  }

  preAuthorizationFlowsByConsigment(consignment, flagAuthorization) {
    let flows = consignment.flows.filter(flow => flow.flowStatusId == environment.approved || flow.flowStatusId == environment.inaction);
    if (flows.length > 0) {
      this.loadingScreenService.startLoading();
      if (flagAuthorization != environment.flagsAuthorization.preAuthorizationNeither) {
        const updatedData = new OperativeImpactLevelModel();
        updatedData.consignmentId = consignment.id;
        updatedData.date = updatedData.date = moment(this.date).format('YYYY-MM-DD');
        updatedData.preAuthorization = !consignment.consignmentImpact.preAuthorization;
        updatedData.suspencion = consignment.consignmentImpact.suspencion;
        this.updateFieldsOfConsignmentImpact(updatedData).then(() => {
          if (!updatedData.preAuthorization) {
            let isPreAuthorization = flagAuthorization != environment.flagsAuthorization.preAuthorizationAllInfo;
            this.preauthorizationFlows(flows, isPreAuthorization);
          }
          else {
            this.loadingScreenService.stopLoading();
          }
        });
      } else {
        this.preauthorizationFlows(flows, true);
      }
    }
  }

  preauthorizationFlows(flows, isPreAuthorization) {
    let flowsOrder = this.utilsSecuences.orderArray(flows);
    flowsOrder = flowsOrder.map(flowOrder => flowOrder.flowId);
    this.flowService.updatePreauthorizationByAction(isPreAuthorization, flowsOrder, this.date)
      .then(() => {
        this.loadingScreenService.stopLoading();
        const successalert = new SioAlertModel(
          {
            type: "success",
            text: isPreAuthorization ? 'Las acciones de los flujos de maniobra han sido pre autorizadas con exito.' :
              'Las acciones de los flujos de maniobra ya no se encuentran pre autorizadas.'
          }
        );
        this.sioAlertService.alert(successalert);
      })
      .catch((error) => {
        this.loadingScreenService.stopLoading();
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  changeLevelImpactEvent(data: any) {
    this.dateResult = this.date;
    this.loadingScreenService.startLoading();
    this.openLockedImpact(data, this.data);
    this.QuestionOne();
    this.updateOperativeLevelImpact();
  }

  openLockedImpact(data: any, dataGrid: any) {
    const consignmentSelected = dataGrid.filter((item) => item.id === data.id)[0];
    this.model.Id = data.id;
    this.model.Consecutive = data.consecutive;
    this.consignmentImpact.consignmentId = consignmentSelected.consecutive;
    this.consignmentImpact.recele = consignmentSelected.consignmentImpact.recele;
    this.consignmentImpact.operativeImpact = consignmentSelected.consignmentImpact.operativeImpact;
    this.consignmentImpact.operativeImpactManually = consignmentSelected.consignmentImpact.operativeImpactManually;
  }

  // Manejo de radiobutton de Impacto Operativo
  QuestionOne() {
    this.consignmentImpact.operativeImpact = !this.consignmentImpact.operativeImpact;
    if (this.consignmentImpact.operativeImpact)
      this.consignmentImpact.operativeImpactManually = true;
    else
      this.consignmentImpact.operativeImpactManually = false;
  }

  // Manejo button Guardar de operativeImpact
  updateOperativeLevelImpact() {
    this.changeReceleOrOperativeImpact();
  }

  changeReceleOrOperativeImpact() {
    const updatedData = new OperativeImpactLevelModel();
    updatedData.date = this.consignmentImpact.date;
    updatedData.recele = this.consignmentImpact.recele;
    updatedData.consignmentId = this.consignmentImpact.consignmentId;
    updatedData.operativeImpact = this.consignmentImpact.operativeImpact;
    updatedData.operativeImpactManually = this.consignmentImpact.operativeImpactManually;
    if (updatedData.date === undefined) {
      updatedData.date = this.utils.setYearMonthDayInDate(this.dateResult);
    }
    this.UpdateImpactOperativeLevel(updatedData);
  }

  // Ejecución del servicio
  UpdateImpactOperativeLevel(updatedData: any) {
    this.maneuversService.updateConsignmentImpact(updatedData).then((data) => {
      this.loadingScreenService.stopLoading();
      this.saveAuthorization = false;
      this.sioAlert.userMessages('success', 'Consignación: ' + updatedData.consignmentId + ' actualizada.');
    })
      .catch((error) => {
        const authorizationOrLevelImpact = this.saveAuthorization ? "autorización" : "impacto operativo";
        const message = "Se ha producido un error al guardar " + authorizationOrLevelImpact + " de la consignación " + updatedData.consignmentId;
        this.sioAlert.userMessages('error', message);
        setTimeout(() => { this.loadingScreenService.stopLoading(); }, 1000);
      });
  }

  // Carga de data para el template ChildrenGrid en grid maestro detalle de consignaciones
  getElementsByConsignmentId(event: any) {
    const id = event.data.id;
    this.detail.length = 0;
    let lockValidateImpact = event.data.consignmentImpact;
    event.data.affectations.forEach(affectation => {
      try {
        let affe = this.detail.find(item => item.idAffectation === affectation.id);

        if (!affe) {
          affe = new Object();
          this.detail.push(affe);
        }
        // Validación para carga de icono del elemento
        if (affectation.element.typeId === 'ND') {
          affe.urlTypeElement = 'ND';
        } else {
          affe.urlTypeElement = affectation.element.typeId;
        }
        
        affe.flag = affectation.flag;
        affe.id = id;
        affe.idAffectation = affectation.id;
        affe.scheduledStartDate = affectation.scheduledStartDate;
        affe.scheduledEndDate = affectation.scheduledEndDate;
        affe.flagStartColor = affectation.flagStartColor;
        affe.flagEndColor = affectation.flagEndColor;
        affe.flag.flagStartDateAffectationBold = affectation.scheduledStartDate != affectation.realStartDate && affectation.realStartDate != null ? "true" : "false";
        affe.flag.flagEndDateAffectationBold = affectation.scheduledEndDate != affectation.realEndDate && affectation.realEndDate != null ? "true" : "false";
        affe.name = affectation.element.name;
        affe.company = affectation.element.companyName;
        affe.companyId = affectation.element.companyId;
        affe.shorName = affectation.element.companyShortName;
        affe.realStartDateAffectation = affectation.realStartDate;
        affe.realEndDateAffectation = affectation.realEndDate;
        affe.realStartDate = event.data.realStartDate;
        affe.realEndDate = event.data.realEndDate;
        affe.causeRealStartDateChangeId = event.data.causeRealStartDateChangeId;
        affe.causeRealEndDateChangeId = event.data.causeRealEndDateChangeId;
        affe.additionalInformation = affectation.affectationType.description;
        affe.additionalDetail = this.utilities.isNullOrUndefined(affectation.value) || affectation.value == '' ? affectation.aditionalInfo : affectation.value;
        affe.ifparent = (affectation.element.name === event.data.element.name || this.elementsRingsAndBarSegments(event.data.elementId, affectation));
        affe.type = affectation.element.typeId;
        affe.consignmentImpact = lockValidateImpact;
        if (!this.utilities.isNullOrUndefined(affectation.element.subareaName)) {
          affe.substation = affectation.element.subareaName;
        } else {
          affe.substation = 'SubArea No Definida';
        }
      } catch (error) {
        this.sioAlert.userMessages('error', `Error cargando la afectación para el elemento ${affectation.elementId}`);
      }
    });
    let affElementFirst = this.detail.filter(dt => dt.name == event.data.element.name);
    this.detail.filter(dt => dt.name != event.data.element.name).forEach(ae => { affElementFirst.push(ae); });
    this.detail = [...affElementFirst];
    event.childGrid.dataSource = [...this.detail];
  }

  // Validación para elementos anillos y segmentos barra
  elementsRingsAndBarSegments(mainElement, affectation){
    let findElement = null;
    let findElementSwSg = false;
    findElement = this.allElements.find(e => e.id == affectation.elementId);
    console.log("affectation: ", affectation);
    console.log("this.allElements: ", this.allElements);
    console.log("findElement: ",findElement);
    if(findElement.switchesForBays.length > 0){
      findElementSwSg = findElement.switchesForBays.find(sw => sw.bayObjId == mainElement) ? true : false;
    }
    if(findElement.segmentsForBars.length > 0){
      findElementSwSg = findElement.segmentsForBars.find(sg => sg.barObjId == mainElement) ? true : false;
    }
    return findElementSwSg;
  }

  clearForm() {
    this.statusCauseValue
      = this.statusToShow
      = this.model.StatusChangeDate
      = this.statusEndDateConsignment
      = this.realEndDateConsignmentValue
      = this.realStartDateConsignmentValue
      = this.statusStartDateConsignment
      = this.realEndDateElementValue
      = this.statusEndDateElement
      = this.realStartDateElementValue
      = this.statusStartDateElement
      = this.levelImpactValue
      = this.realStartDate
      = '';
    this.model = new ConsignacionesModel();
    this.affectations = new AffectationModel();
    this.showAlert = false;
    this.showAlert1 = false;
    this.showAlert2 = false;
    this.showAlert3 = false;
    this.showAlert4 = false;
    this.showAlertdelete = false;
    this.showAlertdelete1 = false;
    this.showAlertdelete2 = false;
    this.affectations.removeRealEndDate = undefined;
    this.affectations.removeRealStartDate = undefined;
    this.isReplicate = false;
  }

  /* istanbul ignore next */
  exportQueryToExcel() {
    this.getDataToExcelExport(this.data)
      .then((dataExportObject: any) => {
        const wb = XLSX.utils.book_new();
        const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(dataExportObject.dataToExport);

        ws["!cols"] = dataExportObject.colsLength;
        XLSX.utils.book_append_sheet(wb, ws, 'Consignaciones');
        XLSX.writeFile(wb, 'Consignaciones.xlsx');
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
        'Código': { width: 0 },
        'Sub Ýrea': { width: 0 },
        'Tipo': { width: 0 },
        'Elemento': { width: 0 },
        'Agente': { width: 0 },
        'Fecha Inicio': { width: 0 },
        'Fecha Fin': { width: 0 },
        'Fecha Inicio Real': { width: 0 },
        'Fecha Fin Real': { width: 0 },
        'Autorización': { width: 0 },
        'Impacto Operativo': { width: 0 },
        'Recele': { width: 0 },
        'Grupo': { width: 0 },
        'Estado': { width: 0 },
        'Secuencia': { width: 0 },
      };

      dataExportSort.forEach((maneuver: any, index: number) => {
        dataToExport.push({
          'Código': this.setColumnWidth(colsWidth, 'Código', maneuver.consecutive),
          'Sub Ýrea': this.setColumnWidth(colsWidth, 'Sub Ýrea', maneuver.element.subareaName),
          'Tipo': this.setColumnWidth(colsWidth, 'Tipo', maneuver.element.typeId),
          'Elemento': this.setColumnWidth(colsWidth, 'Elemento', maneuver.element.name),
          'Agente': this.setColumnWidth(colsWidth, 'Agente', maneuver.element.companyShortName),
          'Fecha Inicio': this.setColumnWidth(colsWidth, 'Fecha Inicio', maneuver.scheduledStartDate ? this.utils.convertDateddMMyyyy(maneuver.scheduledStartDate) : null),
          'Fecha Fin': this.setColumnWidth(colsWidth, 'Fecha Fin', maneuver.scheduledStartDate ? this.utils.convertDateddMMyyyy(maneuver.scheduledEndDate) : null),
          'Fecha Inicio Real': this.setColumnWidth(colsWidth, 'Fecha Inicio Real', maneuver.realStartDate ? this.utils.convertDateddMMyyyy(maneuver.realStartDate) : null),
          'Fecha Fin Real': this.setColumnWidth(colsWidth, 'Fecha Fin Real', maneuver.realEndDate ? this.utils.convertDateddMMyyyy(maneuver.realEndDate) : null),
          'Autorización': this.setColumnWidth(colsWidth, 'Autorización', maneuver.consignmentImpact.hasAuthorization),
          'Impacto Operativo': this.setColumnWidth(colsWidth, 'Impacto Operativo', maneuver.consignmentImpact.hasOperativeImpact),
          'Recele': this.setColumnWidth(colsWidth, 'Recele', maneuver.consignmentImpact.receleConsecutiveByDate),
          'Grupo': this.setColumnWidth(colsWidth, 'Grupo', maneuver.flowConsignmentGroup.groupNumber),
          'Estado': this.setColumnWidth(colsWidth, 'Estado', maneuver.actualStatus.description),
          'Secuencia': this.setColumnWidth(colsWidth, 'Secuencia', maneuver.param)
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
      if (valueToValidate.toString().length > columns[columnId].width) {
        columns[columnId].width = valueToValidate.toString().length;
      }
    }

    return valueToValidate;
  }

  changeChevron() {
    this.chevron = !this.chevron;
  }

  // Evento tooltip para Grid y childrenGrid
  headerCellInfo(args: QueryCellInfoEventArgs) {
    if (args.column.field === 'element.companyShortName') {
      return new Tooltip({
        closeDelay: 3,
        opensOn: 'Auto',
        content: args.data['element']['companyName'].toString()
      }, args.cell as HTMLTableRowElement);
    }
    if (args.column.field === 'shorName') {
      return new Tooltip({
        closeDelay: 3,
        opensOn: 'Auto',
        content: args.data['company'].toString()
      }, args.cell as HTMLTableRowElement);
    }
    if (args.column.field === 'urlTypeElement') {
      return new Tooltip({
        closeDelay: 3,
        opensOn: 'Auto',
        content: args.data['type'].toString()
      }, args.cell as HTMLTableRowElement);
    }
  }
  /**
  * muestra tooltip segun tipo de elemento in grid
  * @param args obtiene evento mouseover in grid
  */
  mouseover(args) {
    if (args.target.classList.contains('icono-in-grid')) {
      let tooltipString = args.target.innerHTML.split('-');
      tooltipString = tooltipString[6].split('"');
      this.tooltip.content = tooltipString[0];
    }
  }
  onRender(args) {
    if (!this.utilities.isNullOrUndefined(args.target.innerText) && (args.target.innerText != "" && args.target.innerText != "ico_unavailable") && !args.target.innerText.includes('M')) {
      this.content = args.target.innerText;
      this.boleanTooltip = true;
    }
    if (!this.utilities.isNullOrUndefined(args.target.innerHTML) && (args.target.innerHTML != "" && args.target.innerHTML != "ico_unavailable") && !args.target.innerHTML.includes('M')) {
      let tooltipString = args.target.innerHTML.split('/');
      tooltipString = tooltipString[6].split('.');
      this.content = tooltipString[0];
      this.boleanTooltip = true;
    }
  }

  /**
   * Evento para eliminar archivo cargado
   * @param args
   */
  onFileRemove(): void {
    this.file.nativeElement.value = "";
  }

  /**
   * Evento de carga de archivos
   * @param args
   */
  onSuccess(args: any) {
    if (args.length > 0) {
      this.loadingScreenService.startLoading();
      setTimeout(() => { this.parseExcel(args[0]); }, 1000);
    }
  }

  /* istanbul ignore next */
  parseExcel(file) { //Lectura de archivo excel y conversion a Json
    const date = new Date(this.date);
    const latestDate = this.datePipe.transform(date, 'yyyy-MM-dd');
    const DayWeek = new Array('Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado');
    const day = DayWeek[date.getDay()];
    const numbers = /(\d+)/g;
    let weekNow = day != 'Domingo' ? this.calcularSemana(date) : String(Number(this.calcularSemana(date)) - 1);
    const numberWeek = file.name.match(numbers);
    const reader = new FileReader();
    let fileSelect;
    reader.onload = (e) => {
      const data = (<any>e.target).result;
      const workbook = XLSX.read(data, { type: 'binary' });
      if (!this.utilities.isNullOrUndefined(workbook.Sheets[day]) && numberWeek[0] === weekNow) {
        fileSelect = JSON.stringify(XLSX.utils.sheet_to_json(workbook.Sheets[day], { blankrows: false }));
        if (!this.utilities.isNullOrUndefined(fileSelect)) {
          this.receleService.uploadRecele(JSON.parse(fileSelect), latestDate).
            subscribe((result) => {
              if (result) {
                this.onFileRemove();
                this.loadingScreenService.stopLoading();
                let datemessage = moment(date).format('DD/MM/YYYY');
                const successalertModel = new SioAlertModel(
                  {
                    type: "success",
                    title: "",
                    text: 'El RECELE para el ' + datemessage + ' fue cargado de forma exitosa.'
                  }
                );
                this.sioAlertService.alert(successalertModel);
              } else { this.errorFileRecele(); }
            },
              error => {
                this.loadingScreenService.stopLoading();
                this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
              });
        }
        else {
          this.loadingScreenService.stopLoading();
          const receleerroralertModel = new SioAlertModel(
            {
              type: "error",
              title: "",
              text: 'Se produjo un error en la lectura del archivo.'
            }
          );
          this.sioAlertService.alert(receleerroralertModel);
          this.onFileRemove();
        }
      } else {
        this.loadingScreenService.stopLoading();
        const weekdatealertModel = new SioAlertModel(
          {
            type: "error",
            title: "",
            text: 'El archivo seleccionado no corresponde a la semana actual o al día actual.'
          }
        );
        this.sioAlertService.alert(weekdatealertModel);
        this.onFileRemove();
      }
    }
    reader.onerror = function (ex) {
      // This is intentional
    };
    reader.readAsBinaryString(file);
  }

  errorFileRecele() {
    this.onFileRemove();
    this.loadingScreenService.stopLoading();
    const erroralertModel = new SioAlertModel(
      {
        type: "error",
        title: "",
        text: 'El archivo seleccionado no cumple con la estructura definida para RECELE'
      }
    );
    this.sioAlertService.alert(erroralertModel);
  }

  /**
   * Calcula el numero de semana a partir de la fecha
   * @param fecha
   */
  calcularSemana(fecha: Date): string {
    const numberDay = fecha.getDay();
    let angularNumberWeek = this.datePipe.transform(fecha, 'ww');
    if (numberDay === 0) {
      angularNumberWeek = String(Number(angularNumberWeek));
    }
    return angularNumberWeek;
  }

  asociationGroupAutomaticRequestConfirmation() {
    const alertModel = new SioAlertModel(
      {
        type: 'question',
        title: '',
        text: '¿Desea agrupar consignaciones para el ' + this.datePipe.transform(new Date(this.date), 'dd/MM/yyyy') + '?',
        showConfirmButton: true
      }
    );

    this.sioAlertService.alert(alertModel).then(result => {
      if (result.value) {
        this.asociationGroupAutomatic();
      }
    });
  }

  asociationGroupAutomatic() {
    this.loadingScreenService.startLoading();
    const date = this.utils.setYearMonthDayInDate(this.date);
    this.maneuversService.setGroups(date)
      .then(() => {
        this.searchConsignments();
      })
      .catch((error) => {
        this.loadingScreenService.stopLoading();
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  /*** Clasifica las consignaciones en con Impacto y Sin Impacto*/
  classifyOperationalImpactRequestConfirmation() {
    const alertModel = new SioAlertModel(
      {
        type: 'question',
        title: '',
        text: '¿Desea ejecutar impacto operativo para el ' + this.datePipe.transform(new Date(this.date), 'dd/MM/yyyy') + '?',
        showConfirmButton: true
      }
    );

    this.sioAlertService.alert(alertModel).then(result => {
      if (result.value) {
        this.classifyOperationalImpact();
      }
    });
  }

  classifyOperationalImpact() {
    try {
      const date = new Date(this.date);
      const latestDate = this.datePipe.transform(date, 'yyyy-MM-dd');
      this.loadingScreenService.startLoading();
      this.maneuversService.setOperationalImpact(latestDate).
        then((data) => {
          if (!this.utilities.isNullOrUndefined(data)) {
            this.searchConsignments();
          }
        });
    } catch (error) {
      this.loadingScreenService.stopLoading();
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    }
  }

  /** evento que captura cuando se da click en el boton Aperturas continuas */
  continuousAfectation() {
    this.modalOpenAffectationsComponent.scheduledStartDate = this.consigmentsFilter.ScheduledStartDate;
    this.modalOpenAffectationsComponent.allConsigments = this.data;
    this.modalOpenAffectationsComponent.validated = this.validated;
    this.modalOpenAffectationsComponent.showModal();
  }

  //se guarda la maniobra en la tabla flow
  saveManeuver(data) {
    this.loadingScreenService.startLoading();
    this.flow.consignmentId = data.id;
    this.flow.startDate = this.utilsSecuences.getLowerDate(data, this.date, this.data);
    this.flow.endDate = moment(this.flow.startDate).add(5, 'm').format('MM/DD/YYYY HH:mm:ss');
    this.flow.flowTypeId = environment.FlowType.operativa;
    this.flow.statusTypeId = this.validated['CREAR_MANIOBRA_APROBADA'] ? environment.requested : environment.created;
    this.flow.userEditing = this.validated['CREAR_MANIOBRA_APROBADA'] ? this.user['name'] : '';
    this.flow.realStartDate = null;
    this.flow.realEndDate = null;
    this.flow.actions = [];
    this.flow.description = data.element.name.length > 50 ? data.element.name.slice(0, 50) : data.element.name;
    this.flow.statusAuthorizationId = environment.type_values.statusAuthorizationNeither;

    let date = this.datePipe.transform(new Date(this.date), 'MM-dd-yyyy');

    this.flowService.saveFlow(this.flow, this.validated.USUARIO_CND)
      .then((flow) => {
        const url = '/maniobras/maneuvers/' + data.id + '/' + flow.id + '/' + data.flowConsignmentGroup.groupNumber + '/' + data.actualStatus.id + '/' + date;
        window.open(url);
        this.loadingScreenService.stopLoading();
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        this.loadingScreenService.stopLoading();
      });
  }

  /**
   * redirecciona a flujos de maniobras en nueva pestaña
   * @param data 
   */
  redirectLinkManeuvers(data, flow) {
    let url = '/maniobras/maneuvers/' + data.id + '/' + flow.flowId + '/' + data.flowConsignmentGroup.groupNumber + '/' + data.actualStatus.id + '/' + this.utils.convertDateMMddAAAATwo(this.date);
    window.open(url, '_blank');
  }

  /**
* collapsa el card de filtros de busqueda
*/
  collapseCardFilter(): void {
    this.cardFiltersCollapsed = !this.cardFiltersCollapsed;
  }

  //Guarda los filtros seleccionados por el usuario    
  TempFilter() {
    if (localStorage.getItem('TempFilter') != null) {
      if (localStorage.getItem('TempFilter').length == 19) {
        localStorage.removeItem('TempFilter');
        localStorage.setItem('TempFilter', JSON.stringify(this.consigmentsFilter));
      }

      var tmp = JSON.parse(localStorage.getItem('TempFilter'));
      if (this.consigmentsFilter.Consecutive) {
        this.consigmentsFilter.Consecutive = tmp.Consecutive == null ? null : tmp.Consecutive;
      }

      this.consigmentsFilter.ScheduledStartDate = tmp.ScheduledStartDate == null ? null : tmp.ScheduledStartDate;
      this.setStatusTemp(tmp.ActualStatusIds);
      this.setConsigmentFilter();
      localStorage.setItem('TempFilter', JSON.stringify(this.consigmentsFilter));
      this.date = this.consigmentsFilter.ScheduledStartDate;
      this.dateRealTime = this.datepipe.transform(this.date, 'yyyyMMdd');
    }
    else {
      this.setConsigmentFilter();
      localStorage.setItem('TempFilter', JSON.stringify(this.consigmentsFilter));
    }
  }

  setConsigmentFilter() {
    if (this.states.length > 0) {
      this.consigmentsFilter.ActualStatusIds = [];
      this.setDefaultStates(this.multiselect.value, "id");
      localStorage.removeItem('TempFilter');
    }
  }

  setStatusTemp(statusTemp) {
    if (this.utilities.isNullOrUndefined(this.multiselect)) {
      this.consigmentsFilter.ActualStatusIds = JSON.parse(JSON.stringify(statusTemp));
    } else if (JSON.stringify(this.multiselect.value) != JSON.stringify(statusTemp)) {
      this.consigmentsFilter.ActualStatusIds = JSON.parse(JSON.stringify(this.multiselect.value));
      localStorage.removeItem('TempFilter');
      localStorage.setItem('TempFilter', JSON.stringify(this.consigmentsFilter));
    }
  }

  //Invocación a modal de flujos de maniobra
  modalFlows(flows, data, consecutive, groupNumber) {
    this.tittleConsecutive = groupNumber != 0 ? groupNumber : consecutive;
    this.modalFlow.panel = 'maneuvers';
    this.modalFlow.date = this.date;
    this.modalFlow.data = data;
    this.modalFlow.flows = flows;
  }

  /* istanbul ignore next */
  validateConsignmentForChangeState(updatedConsignment) {
    let changeStatusConsignment = true;
    let consignmentUpdate = this.data.find(consignmentItem => consignmentItem.consecutive == updatedConsignment.Consecutive);
    let maneuversConsignment: boolean = false;
    let errorInUpdateConsingment: number = 0;
    if (updatedConsignment.NewStatusId == environment.consignmentState.executedId) {
      let consignmentsGroupFilter = this.data.some(consignment => consignment.flowConsignmentGroup.flowGroupConsecutive == consignmentUpdate.flowConsignmentGroup.flowGroupConsecutive && consignment.consecutive != consignmentUpdate.consecutive && consignment.actualStatusId != environment.consignmentState.executed);

      maneuversConsignment = consignmentsGroupFilter ? false : consignmentUpdate.flows.some(flowItem => (flowItem.flowStatusId == environment.approved) || (flowItem.flowStatusId == environment.inaction));
      //Presentación de errores segun maniobras, afectaciones y cambios de estado
      errorInUpdateConsingment = this.getErrorInUpdateConsingment(updatedConsignment, consignmentUpdate, maneuversConsignment);

    } else if (updatedConsignment.NewStatusId == environment.consignmentState.cancelledId || updatedConsignment.NewStatusId == environment.consignmentState.reprogrammedId) {
      let statusConsignment = (consignmentUpdate.actualStatusId == environment.consignmentState.inExecution) ||
        (consignmentUpdate.actualStatusId == environment.consignmentState.inExecutionSuspended) ||
        (consignmentUpdate.actualStatusId == environment.consignmentState.executed);

      maneuversConsignment = consignmentUpdate.flows.some(flowItem => (flowItem.flowStatusId == environment.inaction) || (flowItem.flowStatusId == environment.finished) || (flowItem.flowStatusId == environment.validated));
      errorInUpdateConsingment = this.getManeuversConsignmentOtherRule(statusConsignment, maneuversConsignment);
      if (this.utilities.isNullOrUndefined(this.formModalCauseStatus.value.observation) || this.formModalCauseStatus.value.observation == "") {
        errorInUpdateConsingment = 7;
      }
    }

    if (!this.utilities.isNullOrUndefined(errorInUpdateConsingment) && errorInUpdateConsingment != 0) {
      this.hideModals();
      this.sendRequestForChangeStatus = false;
      this.errorMessageWhenChangeState(errorInUpdateConsingment, updatedConsignment);
      changeStatusConsignment = this.sendRequestForChangeStatus;
    }
    return changeStatusConsignment;
  }

  questionNotification(notification, textTittle, message, confirmation) {
    return new SioAlertModel(
      {
        type: notification,
        title: textTittle,
        text: message,
        //showConfirmButton: confirmation,
        showCloseButton: true,
        showCancelButton: true,
      }
    );
  }

  getErrorInUpdateConsingment(updatedConsignment, consignmentUpdate, maneuversConsignment) {
    if (this.utilities.isNullOrUndefined(consignmentUpdate.realEndDate) && this.utilities.isNullOrUndefined(updatedConsignment.RealEndDate)) {
      return 2;
    }
    if (maneuversConsignment && this.utilities.isNullOrUndefined(updatedConsignment.RealEndDate))
      return 3;

    return maneuversConsignment && !this.utilities.isNullOrUndefined(updatedConsignment.RealEndDate) ? 4 : 0;
  }

  getManeuversConsignmentOtherRule(statusConsignment, maneuversConsignment) {
    if (statusConsignment) {
      return 5;
    }
    return maneuversConsignment ? 6 : 0;
  }

  errorMessageWhenChangeState(numberMessage, updatedConsignment?) {
    let message = '';
    switch (numberMessage) {
      case 1:
        message = 'No es posible actualizar el estado de la consignación porque existen afectaciones sin finalizar.';
        break;
      case 2:
        message = 'No es posible actualizar el estado porque la consignación aun no posee fecha fin real.';
        break;
      case 3:
        message = 'No es posible actualizar el estado de la consignación porque existen flujos de maniobra en estado aprobada o en ejecución.'
        break;
      case 4:
        this.sendDataForChangeEndRealDate(updatedConsignment);
        message = null;
        break;
      case 5:
        message = 'No es posible actualizar el estado porque la consignación se encuentra en estado en ejecución, ejec.suspendida o ejecutada.'
        break;
      case 6:
        message = 'No es posible actualizar el estado de la consignación porque existen flujos de maniobra en estado en ejecución, finalizada o validada.'
        break;
      case 7:
        message = 'No es posible actualizar el estado de la consignación porque se necesita que el campo observación sea diligenciado.'
        break;
    }
    if (message != null) {
      this.sioAlert.userMessages('error', message);
    }
  }

  setObjectAlert(updatedConsignment) {
    const dataAlert: any = {
      type: 'info',
      message: 'Recuerde finalizar las maniobras en estado Aprobado o En ejecución.'
    };
    this.hideModals();
    this.sioAlertService.alert(this.questionNotification(dataAlert.type, '', dataAlert.message, true))
      .then(() => {
        this.sendRequestForChangeStatus = true;
        this.alertUpdateSuccefullConsignment(updatedConsignment);
      });
  }

  public sortComparer = (reference: number, comparer: number) => {
    return this.utils.sortComparer(reference, comparer, this.action);
  }

  closeModalsDates() {
    this.clearForm();
    this.hideModals();
  }

  validateDatesInAffectation(dateAffectation) {
    return moment(moment(dateAffectation).format("YYYY-MM-DD")).isAfter(this.dateRealConsult);
  }
  /**
  * Realiza update a BD segun campo seleccionado DNA,Suspención y PNC
  * @param dataGridSelect data seleccionada
  * @param option identificador para case
  */
  changeConsignmentFlags(dataGridSelect, option) {
    this.loadingScreenService.startLoading();
    const updatedData = new OperativeImpactLevelModel();
    updatedData.consignmentId = dataGridSelect.id;
    updatedData.date = updatedData.date = moment(this.date).format('YYYY-MM-DD');
    switch (option) {
      case 1:
        if (this.utilities.isNullOrUndefined(dataGridSelect.consignmentImpact.dna))
          updatedData.dna = true;
        else
          if (dataGridSelect.consignmentImpact.dna)
            updatedData.dna = false;
          else
            updatedData.dna = null;
        updatedData.suspencion = dataGridSelect.consignmentImpact.suspencion;
        updatedData.npc = dataGridSelect.consignmentImpact.npc;
        break;
      case 3:
        updatedData.dna = dataGridSelect.consignmentImpact.dna;
        updatedData.suspencion = dataGridSelect.consignmentImpact.suspencion;
        updatedData.npc = !dataGridSelect.consignmentImpact.npc;
        break;
    }
    this.updateFieldsOfConsignmentImpact(updatedData).then(() => {
      let indexConsignment = this.data.findIndex(consignment => consignment.id == updatedData.consignmentId);
      if (indexConsignment != -1) {
        this.data[indexConsignment].consignmentImpact.dna = updatedData.dna;
        this.data[indexConsignment].consignmentImpact.suspencion = updatedData.suspencion;
        this.data[indexConsignment].consignmentImpact.hasSuspencion = updatedData.suspencion ? 'Si' : 'No';
        this.data[indexConsignment].consignmentImpact.npc = updatedData.npc;
        this.data[indexConsignment].consignmentImpact.hasNPC = updatedData.npc ? 'Si' : 'No';
      }
      this.sioAlert.userMessages('success', 'Consignación: ' + updatedData.consignmentId + ' actualizada.');
      this.loadingScreenService.stopLoading();
    });
  }

  updateSuspension(dataGridSelect, date) {
    this.$suspensionModal.showModal([], dataGridSelect, date);
  }

  updateFieldsOfConsignmentImpact(updatedData) {
    return new Promise((resolve) => {
      this.maneuversService.updateFlags(updatedData).subscribe(() => {
        resolve(true);
      },
        () => {
          this.sioAlert.userMessages('error', "Se ha producido un error al actualizar la consignación " + updatedData.consignmentId);
          this.loadingScreenService.stopLoading();
        });
    });
  }

  changeReplicate() {
    this.isReplicate = !this.isReplicate;
    this.showAlertdelete = this.showAlertdelete1 = false;
  }

  openAffectationEmit(args) {
    this.loadingScreenService.startLoading();
    let message: string = '';
    this.consigmentIdAddedList = [];
    let consigmentIdAddedListlocal: Array<string> = this.consigmentIdAddedList;
    let currentData = this.data;
    let SelectedAffectationsList = args;
    let utilities = this.utilities;
    SelectedAffectationsList.forEach(function (element) {
      if ((consigmentIdAddedListlocal.findIndex(consigmentId => consigmentId == element.consignmentId) == -1)
        && utilities.isNullOrUndefined(currentData.find(consigmentDataId => consigmentDataId.id == element.consignmentId))
      ) {
        message += ' ' + element.consignmentId + ',';
        consigmentIdAddedListlocal.push(element.consignmentId)
      }
    });
    this.counterAddedList = 0;
    if (consigmentIdAddedListlocal.length > 0) {
      this.getOpenAfectationsAddedConsigments(message);
    }
    else {
      this.modalOpenAffectationsComponent.closeModal();
    }
    this.loadingScreenService.stopLoading();
  }

  showAddAffectationsSuccessMessage(message) {
    const successalert = new SioAlertModel(
      {
        type: "success",
        text: 'Se han añadido exitosamente a la consulta las siguientes consignaciones' + message.substring(0, message.length - 1) + '.'
      }
    );
    this.sioAlertService.alert(successalert);
  }

  getOpenAfectationsAddedConsigments(message: string) {
    let filterByAddConsigments: ConsignmentFilterModel = new ConsignmentFilterModel();
    filterByAddConsigments.Consecutive = this.consigmentIdAddedList[this.counterAddedList]
    this.maneuversService.get(filterByAddConsigments)
      .then((data) => {
        this.data.push(data[0]);
        if (this.counterAddedList == this.consigmentIdAddedList.length - 1) {
          this.utilsSecuences.maneuverSecuence(this.data);
          this.utilsSecuences.asignationStructFlag(this.data);
          this.grid.searchSettings.key = '';
          this.grid.clearFiltering();
          this.results = this.showAffectationsView ? this.showAffectations.affectations.length : this.data.length;
          this.dateRealConsult = moment(this.date).format("YYYY/MM/DD");
          if (!this.utilities.isNullOrUndefined(this.grid.renderModule)) { this.grid.refresh() }
          this.counterAddedList = 0;
          this.modalOpenAffectationsComponent.closeModal();
          this.showAddAffectationsSuccessMessage(message)
        }
        else {
          this.counterAddedList++;
          this.getOpenAfectationsAddedConsigments(message);
        }
      })
      .catch((error) => {
        this.loadingScreenService.stopLoading();
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));

      });
  }

  definedShowComponent() {
    this.showAffectations.affectations = [];
    this.showAffectationsView = !this.showAffectationsView;
    this.tooltipShowView = this.showAffectationsView ? "Vista: Consignaciones día" : "Vista: Afectaciones día";
    this.showAffectations.showAffectationsView = this.showAffectationsView;
    this.results = this.showAffectationsView ? this.showAffectations.affectationscopy.length : this.data.length;
    setTimeout(() => {
      if (this.showAffectationsView) {
        this.showAffectations.grid.clearFiltering();
        let stringsAffectations = this.showAffectations.affectationscopy.map(affectation => {
          if (!this.utilities.isNullOrUndefined(environment.filtersAffectationsView.find(itemFilter => affectation.affectationName.includes(itemFilter)))) {
            return affectation.affectationName;
          }
        });
        this.showAffectations.grid.filterByColumn("affectationName", "notEqual", stringsAffectations, 'and', false, true, '', 'notEqual');
        this.showAffectations.affectations = this.showAffectations.affectationscopy;
      }
    }, 50);
  }

  SuspensionValidation(data) {
    //validación de registro de fecha real inicial solo si el agente del usuario logueado es igual al agente del elemento
    this.agentSuspension = ((this.user['companies'].companiaID == data.element.companyId) || this.validated.CRUD_MODAL_SUSPENSIONES);
  }

  setDefaultStates(status, property) {
    status.forEach(item => {
      let statusFilter = this.states.find(i => i[property] == item);
      if (property == "value") {
        this.defaultMultiselect.push(statusFilter.id);
      } else {
        this.consigmentsFilter.ActualStatusIds.push(statusFilter.value);
      }
    });
  }

  initImpact(type: boolean) {
    this.$initConsignmentImpact.showNotification(type, this.data, this.date);
  }

  showModalRecele() {
    this.$receleModal.showModal(this.date);
  }
}
