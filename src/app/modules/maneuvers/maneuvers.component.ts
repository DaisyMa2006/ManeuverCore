import { Component, OnInit, ViewChild, AfterViewInit, ViewContainerRef, Inject, ElementRef} from '@angular/core';
import {
  DetailRowService, PageService, FilterService, SortService, GroupService, GridModel,
  PageSettingsModel, SearchSettingsModel
} from '@syncfusion/ej2-angular-grids';
import { enableRipple, EmitType } from '@syncfusion/ej2-base';
import { GridComponent, ToolbarItems, QueryCellInfoEventArgs } from '@syncfusion/ej2-angular-grids';
import { Button } from '@syncfusion/ej2-buttons';
import { ClickEventArgs } from '@syncfusion/ej2-angular-navigations';
import { FormBuilder, FormGroup } from '@angular/forms';
import { TooltipComponent, Tooltip, DialogComponent } from '@syncfusion/ej2-angular-popups';
import { ConsignacionesService } from '../../api/services/sio/consignaciones.service';
import { ManeuversService } from '../../api/services/sio/maneuvers.service';
import { AffecttionsService } from '../../api/services/sio/affectations.service';
import { FlowService } from '../../api/services/sio/flow.service';
import utils from '../../utils/utils';
import { TypeValuesService } from '../../api/services/sio/type-values.service';
import { environment } from '../../../environments/environment';
import { AffectationModel } from '../../model/Affectations.model';
import { DateTimeServiceEvent } from '../../events/datetime.service.Event';
import { Blade } from 'src/app/components/blader';
import { LoadingScreenService } from '../../api/services/sio/loading-screen.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ConsignmentFilterModel } from 'src/app/model/ConsignmentFilter.model';
import { FilterConsignmentComponent } from 'src/app/components/filter-consignment/filter-consignment.component';
import { ConsignacionesModel } from 'src/app/model/consignaciones.model';
import { OperativeImpactLevelModel } from 'src/app/model/operativeImpactLevel.model';
import { MultiSelectComponent, ComboBoxComponent } from '@syncfusion/ej2-angular-dropdowns';
import * as XLSX from 'xlsx';
import { DatePipe } from '@angular/common';
import { SignalRService } from 'src/app/events/signalr.service';
import { ConsigmentGroupsModel } from '../../model/consignmentGroups.model';
import { ManiobrasModel } from 'src/app/model/maniobras.model';
import { isNullOrUndefined } from 'util';
import { ClockService } from 'src/app/api/services/sio/clock.service';
import { AuthenticationService } from './../../auth/authentication.service';
import { ConsignmentReportComponent } from 'src/app/components/consignment-report/consignment-report.component';
import { FlowModel } from 'src/app/model/Flow.model';
import { SignalrRecelePI } from 'src/app/events/signalrRecelePI.service';
import { ModalFlowsComponent } from 'src/app/components/modal-flows/modal-flows.component';
import UtilsSecuences from '../../utils/utilsSecuences';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import Utilities from 'src/app/utils/utilities';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';

declare var require: any;
const $ = require('jquery');
enableRipple(true);

@Component({
  selector: 'maniobras',
  templateUrl: './maneuvers.component.html',
  styleUrls: ['./maneuvers.component.css'],
  providers: [DetailRowService, PageService, SortService, GroupService, FilterService]
})

export class ManeuversComponent implements OnInit, AfterViewInit, Blade {
  // Propiedades del modal de notificación
  // Activa modal de notificación de error
  public aceptBtnClick: EmitType<object> = () => {
    this.modalNotification.hide();
  }
  @ViewChild('modalNotification') public modalNotification: DialogComponent;
  @ViewChild('modalFlow') public modalFlow: ModalFlowsComponent;
  @ViewChild('file') file: ElementRef;
  @ViewChild('grid') public grid: GridComponent;
  @ViewChild('childtemplateStartDate') public childtemplateStartDate: any;
  @ViewChild('childtemplateEndDate') public childtemplateEndDate: any;
  @ViewChild('childtemplateFlag') public childtemplateFlag: any;
  @ViewChild('childtemplateFlagEnd') public childtemplateFlagEnd: any;
  @ViewChild('tooltip') public tooltip: TooltipComponent;
  @ViewChild(ManeuversComponent, { static: true } as any) maneu: ElementRef;
  @ViewChild(FilterConsignmentComponent) filterConsignment: any;
  @ViewChild('multiselect')
  @ViewChild('comboGroup')
  @ViewChild('consignmentReport') consignmentReport: ConsignmentReportComponent;
  public showCloseIcon = true;
  public animationSettings = { effect: 'None' };
  public tittleNotification = 'Notificación';
  public heightModal = '25%';
  public widthModal = '30%';
  public messageNotification: string;
  public aceptButtons = [{ click: this.aceptBtnClick.bind(this), buttonModel: { content: 'Aceptar', isPrimary: true } }];
  public sortOptions = { columns: [{ field: 'scheduledStartDate', direction: 'Ascending' }] };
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
  states: any;
  enableEditFilterConsignment = false;
  public fields = { text: 'description', value: 'id' };
  companiesValue: any;
  statusValue: any;
  colorValue: any;
  typeValue: any;
  rol: any;
  dateActual: Date;// = Date.now();
  dateResult: Date;
  realTimeResult;
  dateString: string;
  finishDateBefore: any;
  groupConsecutive: Array<any> = [];
  SecuenceStates: Array<any> = [];
  // groupConsecutive: Array<any> = [{id: 0, value: 'Sin Grupo', description: 'Sin Grupo'}, {id: 1, value: 'Grupo 1', description: 'Grupo 1'}];
  groupValue: string;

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
  consigmentsFilter: ConsignmentFilterModel = new ConsignmentFilterModel();
  filterByConsigments: ConsignmentFilterModel = new ConsignmentFilterModel();
  affectations: AffectationModel;
  consignmentImpact: OperativeImpactLevelModel;
  consignmentGroup: ConsigmentGroupsModel;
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
  flagColor;
  dataGridReport: Array<any> = [];
  flow = new FlowModel();
  public customAttri: object;
  public comboGroup: ComboBoxComponent;
  public multiselect: MultiSelectComponent;
  public defaultMultiselect = [environment.enEjecucionStatusConsingment, environment.aprobadaStatusConsingment];
  public box = 'Box';
  dateUndefined: string = '12/31/1969 19:00';
  user: object;
  agentDate: any;
  content: any;
  boleanTooltip: boolean;
  showGrid: any;
  validated: any[];
  recommendationsRecelePi: Array<any> = [];
  onSelectFlows: Array<any> = [];
  tittleConsecutive: any;
  height = {
    consignaciones: 350
  };
  consignmentConsecutive: Array<any>;
  lockValidate: any;
  saveAuthorization: boolean = false;
  saveLevelImpact: boolean = false;
  utilities = new Utilities();
  sioAlert
  dateChangeValue: number;
  messageError: boolean = false;
  updateDateService: any;
  constructor(
    private formBuider: FormBuilder,
    private consignacionesService: ConsignacionesService,
    private maneuversService: ManeuversService,
    private affecttionsService: AffecttionsService,
    private typeValuesService: TypeValuesService,
    private flowService: FlowService,
    private clockService: ClockService,
    private dateTimeServiceEvent: DateTimeServiceEvent,
    private loadingScreenService: LoadingScreenService,
    private route: ActivatedRoute,
    private datePipe: DatePipe,
    private signalRService: SignalRService,
    private datepipe: DatePipe,
    private auth: AuthenticationService,
    private router: Router,
    private signalrRecelePI: SignalrRecelePI,
    private readonly sioAlertService: SioAlertService,
    @Inject(ViewContainerRef,
    ) private viewContainerRef?: ViewContainerRef
  ) {
    this.model = new ConsignacionesModel();
    this.affectations = new AffectationModel();
    this.consignmentImpact = new OperativeImpactLevelModel();
    this.consignmentGroup = new ConsigmentGroupsModel();
    this.sioAlert = new sioAlertMessage(sioAlertService);
  }

  ngAfterViewInit() {
    this.childtemplateStartDate.elementRef.nativeElement._viewContainerRef = this.viewContainerRef;
    this.childtemplateEndDate.elementRef.nativeElement._viewContainerRef = this.viewContainerRef;
    this.childtemplateFlag.elementRef.nativeElement._viewContainerRef = this.viewContainerRef;
    this.childtemplateFlagEnd.elementRef.nativeElement._viewContainerRef = this.viewContainerRef;
    this.childtemplateStartDate.elementRef.nativeElement.propName = 'template';
    this.childtemplateEndDate.elementRef.nativeElement.propName = 'template';
    this.childtemplateFlag.elementRef.nativeElement.propName = 'template';
    this.childtemplateFlagEnd.elementRef.nativeElement.propName = 'template';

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

    this.signalRService.broadCastListener("ServerTime", this.callManeuverSecuence, this);

    this.signalrRecelePI.broadCastListener("piComparedRecommendations", this.recomendationsPiModeListener, this);

    if (this.route.snapshot.queryParams['updateSuccess']) {
      let message = 'Plantilla actualizada con éxito';
      let typeMessage = 'success';
      this.sioAlert.userMessages(typeMessage, this.utilities.parseMessageServerInMessageUser(message));
    }
    this.user = this.auth.user();//obtiene la información de loggin del usuario
    if (localStorage.getItem('TempTextCons') != null) {
      this.search.text = localStorage.getItem('TempTextCons');
      this.grid.search(localStorage.getItem('TempTextCons'));
    }
  }

  ngOnInit() {
    this.customAttri = { 'class': 'customcss' };
    this.dateRealTime = this.datepipe.transform(this.date, 'yyyyMMdd');
    this.formModalCauseStatus = this.formBuider.group({
      observation: [''],
    });
    this.typeValuesService.gettypes(environment.type_values.stateNow)
      .then((data) => {
        this.stateNow = this.states = data;
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    this.typeValuesService.gettypes(environment.type_values.StatusCauses).
      then((data) => {
        this.statusCauses = data;
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    this.typeValuesService.gettypes(environment.type_values.DateCausesAffectation).
      then((data) => {
        this.dateCause = data;
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    this.typeValuesService.gettypes(environment.type_values.levelImpact)
      .then((data) => {
        this.levelImpact = data;
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });

    this.addButton.appendTo('#addButton');
    this.filterCheckbox = { type: 'CheckBox' };
    this.addChildGrid();
    this.model.ScheduledStartDate = this.utils.getDateWithoutHours();
    if (!this.consigmentsFilter.ScheduledStartDate) {
      this.consigmentsFilter.ScheduledStartDate = this.utils.getDateWithoutHours();
      this.consigmentsFilter.ActualStatusIds = this.defaultMultiselect;
    }

    this.maneuversService.getGroupsConsigment(this.utils.setYearMonthDayInDate(this.date))
      .then((groupsDay) => {
        const groupConsecutive = this.groupConsecutive;
        const groupZero = { id: 0, value: 0, description: 'Desasignar grupo', flowGroupConsecutive: null };
        groupConsecutive.push(groupZero);
        groupsDay.forEach((group) => {
          const flowGroup = {
            id: group.groupNumber, value: group.groupNumber, description:
              group.flowGroupConsecutive != null ? group.groupNumber : group.groupNumber
                + ' (Nuevo Grupo) ', flowGroupConsecutive: group.flowGroupConsecutive
          };
          groupConsecutive.push(flowGroup);
        });
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });

    this.filter = { type: 'Excel' };
    this.selectionSettings = { persistSelection: true, type: 'Multiple', checkboxOnly: true };
    this.pageSettings = { pageSizes: true, pageSize: 20 };
    this.searchSettings = { fields: ['consecutive'], operator: 'contains', ignoreCase: true };
    this.toolbarOptions = ['ExcelExport'];
    this.filterSettings = { type: 'Excel' };
    this.dragModal();
    // this.consignmentReport.consigmentsFilter = this.consigmentsFilter;
    this.validated = this.auth.objectPermissions();
    this.showGrid = this.auth.hasUserPermissions(environment.permissions.VER_GRID);//Valida si debe o no mostrar la grid y consulta de inicio
    if (this.showGrid) { this.searchConsignments(); }
  }

  action = '';
   actionBegin(args) {
    if (args.requestType == "sorting") {
      this.action = args.direction;
    }
   }
  
  //Valida roles, permisos y obtiene los permisos logeados
  /* istanbul ignore next */
  get permissions() {
    return environment.permissions
  }
  hasPermission(permission): boolean {
    let resp = this.auth.hasUserPermissions(permission);
    return resp;
  }
  /* istanbul ignore next */
  hasRole(role): boolean {
    return this.auth.hasUserRoles(role);
  }
  //Fin de roles,permisos
  dragModal() {
    $('#startRealDateElementModal').draggable({ handle: '.modal-header' }); // Acciona drag a modal
    $('#startRealDateModal').draggable({ handle: '.modal-header' }); // Acciona drag a modal
    $('#endRealDateModal').draggable({ handle: '.modal-header' }); // Acciona drag a modal
    $('#endRealDateElementModal').draggable({ handle: '.modal-header' }); // Acciona drag a modal
    $('#levelImpactModal').draggable({ handle: '.modal-header' }); // Acciona drag a modal
    $('#levelImpactOperativeModal').draggable({ handle: '.modal-header' }); // Acciona drag a modal
    $('#receleModal').draggable({ handle: '.modal-header' }); // Acciona drag a modal
    $('#selectGrupo').draggable({ handle: '.modal-header' }); // Acciona drag a modal
    $('#actualStatusModal').draggable({ handle: '.modal-header' }); // Acciona drag a modal
    $('#consignmentReportModal').draggable({ handle: '.modal-header' }); // Acciona drag a modal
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
        { field: 'urlTypeElement', headerText: 'Tipo elemento', width: 80, textAlign: 'Center' },
        { field: 'name', headerText: 'Elemento', width: 140 },
        { field: 'substation', headerText: 'Subárea', width: 100 },
        { field: 'flagStartColor', headerText: '', width: 40, textAlign: 'Right', template: this.childtemplateFlag },
        { field: 'scheduledStartDate', headerText: 'Fecha Inicio', textAlign: 'Left', width: 90, template: this.childtemplateStartDate },
        { field: 'flagEndColor', headerText: '', width: 40, textAlign: 'Right', template: this.childtemplateFlagEnd },
        { field: 'scheduledEndDate', headerText: 'Fecha Fin', textAlign: 'Left', width: 90, template: this.childtemplateEndDate },
        { field: 'additionalInformation', headerText: 'Afectación', textAlign: 'Left', width: 150 },
        { field: 'additionalDetail', headerText: 'Detalles', textAlign: 'Center', width: 200 }
      ],
      queryCellInfo: this.headerCellInfo,
    };
  }
  /**
   * Busqueda por cada caracter ingresado en filtro por codigo
   * @param searchConsecutive
   */
  filterConsignments(searchConsecutive: any) {
    this.grid.search(searchConsecutive);
    localStorage.setItem('TempTextCons', searchConsecutive);
  }
  /**
   * Limpia filtro por codigo
   * @param event
   */
  cleanFilter() {
    this.grid.search('c');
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
  /**
   * trigger event real time in update
   * @param consignmentSend
   */
  editConsigmentModeListener(consignmentSend) {
    if (this.realTimeResult === this.dateRealTime) {
      if (isNullOrUndefined(consignmentSend.value)) {
        consignmentSend.forEach((dataConsignment, indexConsignmentSend) => {
          const index = this.data.findIndex(item => item.consecutive === dataConsignment.consecutive);
          if (index !== -1) {
            const data = consignmentSend.map((dataConsignmentItem: ManiobrasModel) => new ManiobrasModel().deserialize(dataConsignmentItem))[indexConsignmentSend];
            this.setDataRealtime(index, data);
          }
        });
      } else {
        consignmentSend.value.forEach((dataConsignment, indexConsignmentSend) => {
          const index = this.data.findIndex(item => item.consecutive === dataConsignment.consecutive);
          if (index !== -1) {
            const data = consignmentSend.value.map((consignmentSendItem: ManiobrasModel) => new ManiobrasModel().deserialize(consignmentSendItem))[indexConsignmentSend];
            this.setDataRealtime(index, data);
          }
        });
      }
    }
  }
  setDataRealtime(index: number, data: any) {
    this.data[index].consignmentImpact.operativeImpact = data.consignmentImpact.operativeImpact;
    this.data[index].consignmentImpact.hasOperativeImpact = data.consignmentImpact.hasOperativeImpact ;
    this.data[index].consignmentImpact.lockedAuthorization = data.consignmentImpact.lockedAuthorization;
    this.data[index].consignmentImpact.hasAuthorization = data.consignmentImpact.hasAuthorization;
    this.data[index].consignmentImpact.recele = data.consignmentImpact.recele;
    this.data[index].consignmentImpact.hasRECELE = data.consignmentImpact.hasRECELE;
    this.data[index].flowConsignmentGroup.id = data.flowConsignmentGroup.id;
    this.data[index].flowConsignmentGroup.consignmentId = data.flowConsignmentGroup.consignmentId;
    this.data[index].flowConsignmentGroup.date = data.flowConsignmentGroup.date;
    this.data[index].flowConsignmentGroup.groupNumber = data.flowConsignmentGroup.groupNumber;
    this.data[index].flowConsignmentGroup.flowGroupConsecutive = data.flowConsignmentGroup.flowGroupConsecutive;
    //Agrega nuevas maniobras en tiempo real
    if (this.data[index].flows.length < data.flows.length) {
      let flowsNew = Math.max(this.data[index].flows.length, data.flows.length);
      for (let item = 0; item < flowsNew; item++) {
        this.data[index].flows[item] = data.flows[item];
      }
    }
    this.maneuverSecuence(this.data);
    this.data = JSON.parse(JSON.stringify(this.data));
  }
  /**
   * Se actualiza data desde los flujos de maniobra
   * @param consignmentSend 
   */
  editedFromFlow(consignmentSend) {
    consignmentSend.forEach((dataConsignment, indexConsignmentSend) => {
      const index = this.data.findIndex(item => item.consecutive === dataConsignment.consecutive);
      if (index !== -1) {
        const data = consignmentSend.map((dataConsignmentItem: ManiobrasModel) => new ManiobrasModel().deserialize(dataConsignmentItem))[indexConsignmentSend];
        this.setDataRealtime(index, data);
        //Elimina maniobras en tiempo real
        if (this.data[index].flows.length > data.flows.length) {
          let itemLess = 0;
          const flowsLength = this.data[index].flows.length;
          for (let item = 0; item < flowsLength; item++) {
            if (!isNullOrUndefined(data.flows[item])) {
              this.data[index].flows[item] = data.flows[item];
            }
            else {
              this.data[index].flows.splice(item - itemLess, 1);
              itemLess++;
            }
          }
        }
        //Valida los cambios de estado en tiempo real
        if (this.data[index].flows.length > 0 && data.flows.length > 0) {
          this.data[index].flows.forEach(dataGrid => {
            data.flows.forEach(dataFlows => {
              if (dataGrid.flowId === dataFlows.flowId) {
                dataGrid.flowId = dataFlows.flowId;
                dataGrid.flowStatusId = dataFlows.flowStatusId;
                dataGrid.flowStatusName = dataFlows.flowStatusName;
                dataGrid.startDate = dataFlows.startDate;
                dataGrid.endDate = dataFlows.endDate;
              }
            });
          });
        }
        this.maneuverSecuence(this.data);
        this.data = JSON.parse(JSON.stringify(this.data));
      }
    });
  }
  /**
   * trigger event real time in update
   * @param consignmentSend
   */
  editConsigmentListener(consignmentSend) {
    const index = this.data.findIndex(item => item.consecutive === consignmentSend[0].consecutive);
    if (index !== -1) {
      const data = consignmentSend.map((dataConsignment: ManiobrasModel) => new ManiobrasModel().deserialize(dataConsignment))[0];
      this.data[index].realStartDate = data.realStartDate;
      this.data[index].realEndDate = data.realEndDate;
      this.data[index].flagStartColor = data.flagStartColor;
      this.data[index].flagEndColor = data.flagEndColor;
      this.data[index].flag.flagStartColor = data.flagStartColor;
      this.data[index].flag.flagStartColorId = data.flagStartColor;
      this.data[index].flag.flagEndColor = data.flagEndColor;
      this.data[index].flag.flagEndColorId = data.flagEndColor;
      this.data[index].actualStatusId = data.actualStatusId;
      this.data[index].actualStatus.id = data.actualStatus.id;
      this.data[index].actualStatus.value = data.actualStatus.value;
      this.data[index].actualStatus.description = data.actualStatus.description;
      this.data[index].causeStatusChangeId = data.causeStatusChangeId;
      this.data[index].causeStatusChange.id = data.causeStatusChange.id;
      this.data[index].causeStatusChange.value = data.causeStatusChange.value;
      this.data[index].causeStatusChange.description = data.causeStatusChange.description;
      this.data[index].updateDate = data.updateDate;
      this.data[index].updateRealDate = data.updateRealDate;
      this.data[index].statusChangeObservation = data.statusChangeObservation;
      this.data[index].flows = this.updateDataFlowConsignment(index, data.flows);
      this.maneuverSecuence(this.data);
      this.data = JSON.parse(JSON.stringify(this.data));
    }
  }

  updateDataFlowConsignment(consignmentPosition, flows) {
    let updateFlows = this.data[consignmentPosition].flows.map(flowItem => {
      let findFlow = flows.find(item => item.flowId == flowItem.flowId);
      if(!isNullOrUndefined(findFlow)) {
        flowItem = findFlow;
      }
      return flowItem;
    });
    return updateFlows;
  }

  /**
   * trigger event real time in update for affectation
   * @param consignmentSend
   */
  editAffectationListener(consignmentSend) {
    const index = this.data.findIndex(item => item.consecutive === consignmentSend.value[0].consecutive);
    if (index !== -1) {
      const affecttionsData = consignmentSend.value.map((dataConsignment: ManiobrasModel) => new ManiobrasModel().deserialize(dataConsignment))[0].affectations;
      for (let item = 0; item < this.data[index].affectations.length; item++) {
        for (let send = 0; send < affecttionsData.length; send++) {
          if (this.data[index].affectations[item].id == affecttionsData[send].id) {
            this.data[index].affectations[item].realStartDate = affecttionsData[send].realStartDate;
            this.data[index].affectations[item].realEndDate = affecttionsData[send].realEndDate;
            this.data[index].affectations[item].causeRealStartDateChangeId = affecttionsData[send].causeRealStartDateChangeId;
            this.data[index].affectations[item].causeRealStartDateChange.id = affecttionsData[send].causeRealStartDateChange.id;
            this.data[index].affectations[item].causeRealStartDateChange.value = affecttionsData[send].causeRealStartDateChange.value;
            this.data[index].affectations[item].causeRealStartDateChange.description = affecttionsData[send].causeRealStartDateChange.description;
            this.data[index].affectations[item].causeRealEndDateChangeId = affecttionsData[send].causeRealEndDateChangeId;
            this.data[index].affectations[item].causeRealEndDateChange.id = affecttionsData[send].causeRealEndDateChange.id;
            this.data[index].affectations[item].causeRealEndDateChange.value = affecttionsData[send].causeRealEndDateChange.value;
            this.data[index].affectations[item].causeRealEndDateChange.description = affecttionsData[send].causeRealEndDateChange.description;
            this.data[index].affectations[item].flagStartColor = affecttionsData[send].flagStartColor;
            this.data[index].affectations[item].flagEndColor = affecttionsData[send].flagEndColor;
            this.data[index].affectations[item].flag.flagStartColor = affecttionsData[send].flagStartColor;
            this.data[index].affectations[item].flag.flagStartColorId = affecttionsData[send].flagStartColor;
            this.data[index].affectations[item].flag.flagEndColor = affecttionsData[send].flagEndColor;
            this.data[index].affectations[item].flag.flagEndColorId = affecttionsData[send].flagEndColor;
          }
        }
      }
    }
  }

  callManeuverSecuence(timeSecuence: any) {
    const seconds = new Date(timeSecuence).getSeconds();
    const minutes = new Date(timeSecuence).getMinutes();
    if (seconds === 0) {
      this.maneuverSecuence(this.data);
    }
    if (minutes === 0 && seconds === 0) {
      this.getReceleConsignmet();
    }
  }

  recomendationsPiModeListener(recommendations) {
    let recommendationsError = recommendations.data.filter(r => !r.isOk && !isNullOrUndefined(r.isOk));
    if (recommendationsError.length > 0) {
      this.data.forEach((consignment, index) => {
        let consigmentRecele = this.consignmentConsecutive.find(item => item.consignmentId == consignment.consecutive);
        if (!isNullOrUndefined(consigmentRecele)) {
          let recommendationsDescriptions: Array<any> = consigmentRecele.recommendationDetails.map(r => r.description);
          let foundRecommendations = recommendationsError.find(r => recommendationsDescriptions.some(rm => rm == r.description));
          if (!isNullOrUndefined(foundRecommendations) && !foundRecommendations.isOk) {
            this.data[index].receleError = true;
          }
        }
      });
    }
  }

  getReceleConsignmet() {
    let consignamentConsecutive: Array<any>;
    if (!isNullOrUndefined(this.data)) {
      consignamentConsecutive = this.data.map(item => item.consecutive);
      const today = this.datePipe.transform(new Date(), 'yyyy-MM-dd');
      let period = new Date().getHours() + 1;
      this.flowService.getRecommendationsByConsignmentByDate(consignamentConsecutive, today, period)
        .then((consignmentData) => {
          this.consignmentConsecutive = consignmentData;
        })
        .catch((error) => {
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    }
  }

  /**
   * Busqueda de condignaciones por codigo o consecutivo
   */
  searchByConsecutive() {
    if (this.search.text.length > 5) {
      this.filterByConsigments.Consecutive = this.search.text;
      this.filterByConsigments.ActualStatusIds = [];
      this.filterByConsigments.ScheduledStartDate = null;
      this.filterByConsigments.ActualStatusIds = null;
      this.searchByConsignment();
      this.grid.clearFiltering();
    }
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
      ? this.consigmentsFilter.ActualStatusIds : null;
    this.searchConsignments();
  }

  async openconsignmentReportModal(data) {
    const dataFilter = this.dataGridReport.filter(item => item.consecutive === data.consecutive);
    this.router.navigate(['/consignment-report/maneuvers/' + data.consecutive, { data: encodeURIComponent(JSON.stringify(data)), dataGridReport: encodeURIComponent(JSON.stringify(this.dataGridReport)), dataFilter: encodeURIComponent(JSON.stringify(dataFilter)) }]);
  }

  openCalendarStartRealDate(data: any) {
    this.loadingScreenService.startLoading();
    this.datesStartAffectation = this.datesEndAffectation = [];
    this.disabledButtonSaveModalDates = false;
    const index = this.data.findIndex(item => item.consecutive == data.consecutive);
    //modal date real init consignament
    this.data[index].affectations.forEach(dateAffectation => this.datesStartAffectation.push(dateAffectation.realStartDate));
    this.realStartDateConsignmentValue = isNullOrUndefined(this.data[index].realStartDate) ? this.data[index].scheduledStartDate : this.data[index].realStartDate;
    this.cleanDate = !(isNullOrUndefined(this.data[index].realStartDate));
    this.flagColor = this.data[index].flagStartColor;
    this.dateTimeServiceEvent.minDateChange(this.data[index].scheduledStartDate);
    this.statusStartDateConsignment = isNullOrUndefined(data.causeRealStartDateChangeId) ? environment.defaultCauseConsingment : this.data[index].causeRealStartDateChangeId;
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
  }

  openCalendarStartRealDateElement(data: any) {
    this.loadingScreenService.startLoading();
    const index = this.data.findIndex(item => item.consecutive == data.id);
    const indexAfect = this.data[index].affectations.findIndex(item => item.id == data.idAffectation);
    this.disabledButtonSaveModalDates = false;
    //data consignament
    this.model.Id = this.data[index].Id;
    this.model.ScheduledStartDate = this.data[index].scheduledStartDate;
    this.model.ScheduledEndDate = this.data[index].scheduledEndDate;
    this.model.RealStartDate = this.data[index].realStartDate;
    //load modal date real init element
    this.realStartDateElementValue = !isNullOrUndefined(this.data[index].affectations[indexAfect].realStartDate) ? this.data[index].affectations[indexAfect].realStartDate :
      !isNullOrUndefined(this.data[index].realStartDate) ? this.data[index].realStartDate : this.data[index].affectations[indexAfect].scheduledStartDate;

    this.dateTimeServiceEvent.minDateChange(this.data[index].affectations[indexAfect].scheduledStartDate);
    this.cleanDate = !(isNullOrUndefined(this.data[index].affectations[indexAfect].realStartDate));
    this.flagColor = this.data[index].affectations[indexAfect].flagStartColor;
    this.statusStartDateElement = isNullOrUndefined(this.data[index].affectations[indexAfect].causeRealStartDateChangeId) ? environment.defaultCauseConsingment : this.data[index].affectations[indexAfect].causeRealStartDateChangeId;
    //update affectations
    this.affectations.id = this.data[index].affectations[indexAfect].id;
    this.affectations.consignmentId = this.data[index].affectations[indexAfect].consignmentId;
    this.affectations.ScheduledStartDate = this.data[index].affectations[indexAfect].scheduledStartDate;
    this.affectations.ScheduledEndDate = this.data[index].affectations[indexAfect].scheduledEndDate;
    this.affectations.RealEndDate = this.data[index].affectations[indexAfect].realEndDate;
    this.affectations.RealStartDate = this.realStartDateElementValue;
    this.affectations.CauseRealStartDateChangeId = isNullOrUndefined(this.data[index].affectations[indexAfect].causeRealStartDateChangeId) ? environment.defaultCauseConsingment : this.data[index].affectations[indexAfect].causeRealStartDateChangeId;
    setTimeout(() => {
      this.loadingScreenService.stopLoading();
    }, 1000);
  }

  openCalendarEndRealDate(data: any) {
    this.loadingScreenService.startLoading();
    this.datesStartAffectation = this.datesEndAffectation = [];
    const index = this.data.findIndex(item => item.consecutive == data.consecutive);
    this.disabledButtonSaveModalDates = false;
    //load modal date real end
    this.realEndDateConsignmentValue = !isNullOrUndefined(this.data[index].realEndDate) ? this.data[index].realEndDate :
      !isNullOrUndefined(this.data[index].affectations[this.data[index].affectations.length - 1].realEndDate) ? this.data[index].affectations[this.data[index].affectations.length - 1].realEndDate :
        this.data[index].scheduledEndDate;
    this.data[index].affectations.forEach(dateAffectation => this.datesEndAffectation.push(dateAffectation.realEndDate));
    this.data[index].affectations.forEach(dateAffectation => this.datesStartAffectation.push(dateAffectation.realStartDate));
    this.dateTimeServiceEvent.minDateChange(this.data[index].realStartDate);
    this.statusEndDateConsignment = this.data[index].causeRealEndDateChangeId;
    this.cleanDate = !(isNullOrUndefined(this.data[index].realEndDate));
    this.flagColor = this.data[index].flagEndColor;
    this.statusEndDateConsignment = isNullOrUndefined(this.data[index].causeRealEndDateChangeId) ? environment.defaultCauseConsingment : this.data[index].causeRealEndDateChangeId;
    //update consignament
    this.model.Id = this.data[index].id;
    this.model.Consecutive = this.data[index].consecutive;
    this.model.RealStartDate = this.data[index].realStartDate;
    this.model.RealEndDate = this.realEndDateConsignmentValue;
    this.model.ActualStatusId = this.data[index].actualStatusId;
    this.model.CauseStatusChangeId = this.data[index].causeStatusChangeId;
    this.model.StatusChangeDate = this.data[index].statusChangeDate;
    this.model.StatusChangeObservation = this.data[index].statusChangeObservation;
    setTimeout(() => {
      this.loadingScreenService.stopLoading();
    }, 1000);
  }

  openCalendarEndRealDateElement(data: any) {
    this.loadingScreenService.startLoading();
    const index = this.data.findIndex(item => item.consecutive == data.id);
    const indexAfect = this.data[index].affectations.findIndex(item => item.id == data.idAffectation);
    const element = this.data.filter(consignment => consignment.id === this.data[index].affectations[indexAfect].consignmentId)[0].affectations;
    const RealStartDate = element.filter(elementItem => elementItem.id === this.data[index].affectations[indexAfect].id)[0].realStartDate;
    this.disabledButtonSaveModalDates = false;
    //load modal
    this.realEndDateElementIsOk = !(isNullOrUndefined(RealStartDate));
    this.realEndDateElementValue = isNullOrUndefined(this.data[index].affectations[indexAfect].realEndDate) ? this.data[index].affectations[indexAfect].scheduledEndDate : this.data[index].affectations[indexAfect].realEndDate;
    this.dateTimeServiceEvent.minDateChange(this.data[index].affectations[indexAfect].realStartDate);
    this.cleanDate = !(isNullOrUndefined(this.data[index].affectations[indexAfect].realEndDate));
    this.flagColor = this.data[index].affectations[indexAfect].flagEndColor;
    this.statusEndDateElement = isNullOrUndefined(this.data[index].affectations[indexAfect].causeRealEndDateChangeId) ? environment.defaultCauseConsingment : this.data[index].affectations[indexAfect].causeRealEndDateChangeId;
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
    this.affectations.CauseRealStartDateChangeId = isNullOrUndefined(this.data[index].affectations[indexAfect].causeRealEndDateChangeId) ? environment.defaultCauseConsingment : this.data[index].affectations[indexAfect].causeRealEndDateChangeId;
    setTimeout(() => {
      this.loadingScreenService.stopLoading();
    }, 1000);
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

  changeAutorizationOrLevelImpact(data: any, type: any) {
    this.loadingScreenService.startLoading();

    this.openLockedAuthorization(data);
    type == 1 ? this.QuestionThree() : this.QuestionOne();
    this.updateOperativeLevelImpact();
  }

  openLevelImpact(data: any) {
    const consignmentSelected = this.data.filter((item) => item.id === data.id)[0];
    this.model.Id = data.id;
    this.model.Consecutive = data.consecutive;
    this.levelImpactValue = consignmentSelected.levelImpactId;
  }

  openLockedAuthorization(data: any) {
    const consignmentSelected = this.data.filter((item) => item.id === data.id)[0];
    this.model.Id = data.id;
    this.model.Consecutive = data.consecutive;
    this.consignmentImpact.consignmentId = consignmentSelected.consecutive;
    this.consignmentImpact.recele = consignmentSelected.consignmentImpact.recele;
    this.consignmentImpact.operativeImpact = consignmentSelected.consignmentImpact.operativeImpact;
    this.consignmentImpact.operativeImpactManually = consignmentSelected.consignmentImpact.operativeImpactManually;
    this.consignmentImpact.lockedAuthorization = consignmentSelected.consignmentImpact.lockedAuthorization;
    this.consignmentImpact.lockedAuthorizationManually = consignmentSelected.consignmentImpact.lockedAuthorizationManually;
  }

  async openAsociationGroup(id: any) {
    const date = this.utils.setYearMonthDayInDate(this.date);
    const consignmentSelected = this.data.filter((item) => item.id === id)[0];
    this.consignmentGroup.id = consignmentSelected.flowConsignmentGroup.id;
    this.consignmentGroup.consignmentId = consignmentSelected.consecutive;
    this.consignmentGroup.date = date;
    this.groupValue = consignmentSelected.flowConsignmentGroup.groupNumber === 0 ? null
      : consignmentSelected.flowConsignmentGroup.groupNumber;
    this.groupConsecutive = [];
    this.activeCombo = this.groupValue == null;
    await this.maneuversService.getGroupsConsigment(date)
      .then((groupsDay) => {
        const groupConsecutive = this.groupConsecutive;
        if (this.groupValue != null && this.groupValue !== '0') {
          const groupZero = { id: 0, value: 0, description: 'Desasignar grupo', flowGroupConsecutive: null };
          groupConsecutive.push(groupZero);
        }
        
        groupsDay.forEach(group => {
          const flowGroup = {
            id: group.groupNumber, value: group.groupNumber, description:
              group.flowGroupConsecutive != null ? group.groupNumber : group.groupNumber
                + ' (Nuevo Grupo) ', flowGroupConsecutive: group.flowGroupConsecutive
          };
          groupConsecutive.push(flowGroup);
        });
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    this.groupConsecutive = JSON.parse(JSON.stringify(this.groupConsecutive));
  }

  openActualStatus(data: any) {
    this.loadingScreenService.startLoading();
    this.model.ActualStatusId = data.actualStatusId;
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
    this.statusCauseValue = isNullOrUndefined(ConsignmentSelected.causeStatusChangeId) ? environment.defaultstatusCauseConsignment : ConsignmentSelected.causeStatusChangeId;
    this.dateChangeValue = new Date().getTime();
    this.timeValid(this.dateChangeValue , new Date(this.model.UpdateDate));
    setTimeout(() => { this.loadingScreenService.stopLoading(); }, 1000);
  }

  changeDate(event){
    this.model.UpdateDate = this.updateDateService;
    if(!isNullOrUndefined(this.model.UpdateDate) && this.model.UpdateDate != ''){
      this.timeValid(event,new Date(this.model.UpdateDate));
    }
  }

  timeValid(dateField,updateDate){
    if(dateField > updateDate){
      this.model.UpdateDate = this.utils.convertDateFormatServer(dateField);
      return this.messageError=false;    
    }else{
      return this.messageError=true;
    }
  }

  // Valida al cambiar el evento fecha si la fecha real inicial es mayor o igual a la
  // fecha inicial programada
  changeStartRealDate(event: any) {
    this.disabledButtonSaveModalDates = false
    this.model.RealStartDate = this.utils.convertDateFormatServer(event);
    //conversion de fechas a milisegundos
    const fIniRealConsig = this.utils.convertStringDateToEpochTime(this.model.RealStartDate);
    const fFinRealConsig = isNullOrUndefined(this.model.RealEndDate) ? this.model.RealEndDate : this.utils.convertStringDateToEpochTime(this.model.RealEndDate);
    const fIniProgramadaConsig = this.utils.convertStringDateToEpochTime(this.model.ScheduledStartDate);
    const fFinProgramadaConsig = this.utils.convertStringDateToEpochTime(this.model.ScheduledEndDate);
    this.showAlert = this.showAlert1 = this.showAlert2 = this.showAlert3 = false;
    //Rules of dates in consignaments
    this.showAlert = (fIniRealConsig < fIniProgramadaConsig); //fecha inicio real de la consignacion debe ser mayor o igual a la fecha inicio programada de la consignacion

    if (!this.showAlert) this.showAlert1 = (fIniRealConsig > fFinProgramadaConsig); //fecha inicio real de la consignacion debe ser menor o igual a la fecha fin programada de la consignacion

    if (!this.showAlert && !this.showAlert1) {
      if (!isNullOrUndefined(this.datesStartAffectation)) {
        this.datesStartAffectation.forEach(dateAffe => {
          if (!isNullOrUndefined(dateAffe)) {
            let fIniRealAff = this.utils.convertStringDateToEpochTime(dateAffe);
            if (fIniRealConsig > fIniRealAff) this.showAlert3 = true; //fecha inicio real de la consignacion debe ser menor o igual a la fecha inicio real de las afectaciones
          }
        });
      }
    }

    if (!this.showAlert && !this.showAlert1 && !this.showAlert3) {
      if (!isNullOrUndefined(fFinRealConsig)) {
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
    this.disabledButtonSaveModalDates = false;
    this.affectations.RealStartDate = this.utils.convertDateFormatServer(event);
    //conversion de fechas a milisegundos
    const fIniRealAfectacion = this.utils.convertStringDateToEpochTime(this.affectations.RealStartDate);
    const fFinRealAfectacion = isNullOrUndefined(this.affectations.RealEndDate) ? this.affectations.RealEndDate : this.utils.convertStringDateToEpochTime(this.affectations.RealEndDate);
    const fIniRealConsignation = this.utils.convertStringDateToEpochTime(this.model.RealStartDate);
    const fIniProgramadaAfectacion = this.utils.convertStringDateToEpochTime(this.affectations.ScheduledStartDate);
    const fFinProgramadaAfectacion = this.utils.convertStringDateToEpochTime(this.affectations.ScheduledEndDate);
    this.showAlert = this.showAlert1 = this.showAlert2 = this.showAlert3 = false;
    //Rules of dates in affectations
    this.showAlert = (fIniRealAfectacion < fIniProgramadaAfectacion); //fecha inicio real de la afectaciones debe ser mayor a fecha inicio programada de la afectacion

    if (!this.showAlert) this.showAlert1 = (fIniRealAfectacion < fIniRealConsignation); //fecha inicio real de la afectaciones debe ser mayor o igual a  la fecha inicio real de la consignacion

    if (!this.showAlert && !this.showAlert1) {
      if (isNullOrUndefined(fFinRealAfectacion)) this.showAlert2 = (fIniRealAfectacion > fFinProgramadaAfectacion);//fecha inicio real de la afectaciones debe ser menor o igual a  la fecha fin programada de la afectacion
      else
        if (!this.showAlert && !this.showAlert1) this.showAlert3 = (fIniRealAfectacion > fFinRealAfectacion);//fecha inicio real de la afectaciones debe ser menor o igual a  la fecha fin real de la afectacion
    }
    if (this.showAlert || this.showAlert1 || this.showAlert2 || this.showAlert3) {
      this.disabledButtonSaveModalDates = true;
    }
  }

  changeStartDateStatusElement(event: any) {
    if (event.itemData != undefined && event.itemData != null) this.affectations.CauseRealStartDateChangeId = event.itemData.id;
    else this.affectations.CauseRealStartDateChangeId = "";
  }

  changeEndDateStatusElement(event: any) {
    if (event.itemData != undefined && event.itemData != null) this.affectations.CauseRealEndDateChangeId = event.itemData.id;
    else this.affectations.CauseRealEndDateChangeId = "";
  }

  // Valida al cambiar el evento fecha si la fecha real final de la consignación es mayor o igual a
  // la fecha inicial programada y si es mayor a la fecha inicial real de la consignación.
  changeEndRealDate(event: any) {
    this.disabledButtonSaveModalDates = false;
    this.model.RealEndDate = this.utils.convertDateFormatServer(event);
    //conversion de fechas a milisegundos
    const fFinRealConsig = this.utils.convertStringDateToEpochTime(this.model.RealEndDate);
    const fIniRealConsig = this.utils.convertStringDateToEpochTime(this.model.RealStartDate);
    this.showAlert = this.showAlert1 = false;

    this.showAlert = (fFinRealConsig < fIniRealConsig); // fecha fin real de la consignacion debe ser mayor o igual a la fecha inicio real de la consignacion

    if (!this.showAlert) {
      if (!isNullOrUndefined(this.datesEndAffectation)) {
        this.datesEndAffectation.forEach(dateAffe => {
          if (!isNullOrUndefined(dateAffe)) {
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
    this.disabledButtonSaveModalDates = false;
    this.affectations.RealEndDate = this.utils.convertDateFormatServer(event);
    //conversion de fechas a milisegundos
    const fFinRealAfect = this.utils.convertStringDateToEpochTime(this.affectations.RealEndDate);
    const fIniRealAfectacion = this.utils.convertStringDateToEpochTime(this.affectations.RealStartDate);
    const fFinRealConsignacion = isNullOrUndefined(this.model.RealEndDate) ? this.model.RealEndDate : this.utils.convertStringDateToEpochTime(this.model.RealEndDate);
    this.showAlert = this.showAlert1 = false;

    this.showAlert = (fFinRealAfect < fIniRealAfectacion); //fecha fin real de la afectacion debe ser mayor o igual a fecha inicio real de la afectacion

    if (!isNullOrUndefined(fFinRealConsignacion)) this.showAlert1 = (fFinRealAfect > fFinRealConsignacion);  //fecha fin real de la afectacion debe ser menor o igual a fecha inicio real de la consignacion
    if (this.showAlert || this.showAlert1) { this.disabledButtonSaveModalDates = true; }
  }

  /* istanbul ignore next */
  hideModals() {
    //modales consignacion
    $("#startRealDateModal").modal('hide');
    $("#endRealDateModal").modal('hide');
    $("#levelImpactModal").modal('hide');
    $("#levelImpactOperativeModal").modal('hide');
    $("#actualStatusModal").modal('hide');

    //modales afectacion
    $("#startRealDateElementModal").modal('hide');
    $("#endRealDateElementModal").modal('hide');
  }

  updateRealStartDate() {
    const updatedData = new ConsignacionesModel();
    updatedData.Id = this.model.Id;
    updatedData.Consecutive = this.model.Consecutive;
    updatedData.ActualStatusId = this.model.ActualStatusId;
    if (this.showAlertdelete === false) {
      updatedData.RealStartDate = this.model.RealStartDate;
      if (!isNullOrUndefined(this.model.RealStartDate)
        && this.model.ActualStatusId !== environment.statusConsignmentWithRealStartDate
        && this.model.ActualStatusId !== environment.statusConsignmentWithRealEndDate) {
        updatedData.NewStatusId = environment.statusConsignmentWithRealStartDate;
        updatedData.CauseStatusChangeId = environment.defaultCauseConsingment;
        updatedData.StatusChangeDate = this.model.StatusChangeDate;
        updatedData.StatusChangeObservation = this.model.StatusChangeObservation;
      }else{
          updatedData.NewStatusId = this.model.ActualStatusId;
          updatedData.CauseStatusChangeId = environment.defaultCauseConsingment;
      }
    } else {
      updatedData.removeRealStartDate = true;
      if (this.model.ActualStatusId === environment.statusConsignmentWithRealStartDate) {
        updatedData.NewStatusId = environment.aprobadaStatusConsingment;
        updatedData.StatusChangeDate = this.model.StatusChangeDate;
        updatedData.StatusChangeObservation = this.model.StatusChangeObservation;
      }
    }

    updatedData.CauseRealStartDateChangeId = this.model.CauseRealStartDateChangeId;

    if (this.showAlert === false && this.showAlert1 === false && this.showAlertdelete1 === false
      && this.showAlert2 === false && this.showAlert3 === false) {
      this.saveChangeConsignment(updatedData);
      this.showAlertdelete = false;
      this.showAlertdelete2 = false;
    }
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
        updatedData.CauseStatusChangeId = environment.defaultCauseConsingment;
        updatedData.StatusChangeDate = this.model.StatusChangeDate;
        updatedData.StatusChangeObservation = this.model.StatusChangeObservation;
      }else{
        updatedData.NewStatusId = this.model.ActualStatusId;
        updatedData.CauseStatusChangeId = environment.defaultCauseConsingment;
      }
    } else {
      updatedData.removeRealEndDate = true;
      if (this.model.ActualStatusId === environment.statusConsignmentWithRealEndDate) {
        updatedData.NewStatusId = environment.statusConsignmentWithRealStartDate;
        updatedData.CauseStatusChangeId = this.model.CauseStatusChangeId;
        updatedData.StatusChangeDate = this.model.StatusChangeDate;
        updatedData.StatusChangeObservation = this.model.StatusChangeObservation;
      }
    }

    updatedData.CauseRealEndDateChangeId = this.model.CauseRealEndDateChangeId;
    if (this.showAlert === false && this.showAlert1 === false && this.validateConsignmentForChangeState(updatedData)) {
      this.saveChangeConsignment(updatedData);
      this.showAlertdelete = false;
      this.showAlertdelete1 = false;
    }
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

  updateConsignmentGroup() {
    this.loadingScreenService.startLoading();
    this.maneuversService.updateGroupConsignment(this.consignmentGroup)
      .then(() => {
        $("#selectGrupo").modal('hide');
        this.loadingScreenService.stopLoading();
        this.groupValue = undefined;
        let message = 'Consignación: ' + this.consignmentGroup.consignmentId + ' actualizada.';
        let typeMessage = 'success';
        
        this.sioAlert.userMessages(typeMessage, this.utilities.parseMessageServerInMessageUser(message));
      })
      .catch((response) => {
        this.loadingScreenService.stopLoading();
        $("#selectGrupo").modal('hide');
        let message = "Se ha producido un error al guardar grupo de la consignación " + this.consignmentGroup.consignmentId;
        let typeMessage = 'error';
        this.sioAlert.userMessages(typeMessage, this.utilities.parseMessageServerInMessageUser(message));
      });
  }

  // actuliaza la data en grid de consignaciones
  saveChangeConsignment(consigmentData: ConsignacionesModel) {
    this.loadingScreenService.startLoading();
    this.maneuversService.updateFields(consigmentData, new Date(this.date).toISOString())
      .then(() => {
        this.loadingScreenService.stopLoading();
        this.hideModals();
        let message = 'Consignación: ' + consigmentData.Consecutive + ' actualizada.';
        let typeMessage = 'success';
        this.sioAlert.userMessages(typeMessage, this.utilities.parseMessageServerInMessageUser(message));
      })
      .catch((response) => {
        this.loadingScreenService.stopLoading();
        this.hideModals();
        let message = 'Se ha producido un error al guardar la consignación. '
          + consigmentData.Consecutive;
        let typeMessage = 'error';
        this.sioAlert.userMessages(typeMessage, this.utilities.parseMessageServerInMessageUser(message));
      });
  }

  // con la opcion clic del boton guardar verifica si la fecha del modal cumple con la regla
  // si fecha inicial real del modal es mayor a la fecha inicial programada
  updateChangeAffectation() {
    if (isNullOrUndefined(this.affectations.CauseRealStartDateChangeId)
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
      if (this.showAlert === false && this.showAlert1 === false && this.showAlert2 === false && this.showAlert3 === false
        && this.showAlertdelete1 === false && this.showAlert4 === false) {
        this.saveChangeAffectation(updatedData);
        this.showAlertdelete = false;
        this.showAlertdelete1 = false;
        this.affectations.removeRealStartDate = undefined;
      }
    }
  }
  updateEndChangeAffectation() {
    if (isNullOrUndefined(this.affectations.CauseRealEndDateChangeId) && this.showAlertdelete === false) {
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
      if (this.showAlert === false && this.showAlert1 === false && this.showAlertdelete1 === false) {
        this.saveChangeAffectation(updatedData);
        this.showAlertdelete = false;
        this.showAlert3 = false;
        this.affectations.removeRealEndDate = undefined;
      }
    }
  }
  // actualiza la data en grid de afectaciones
  saveChangeAffectation(affectationData: AffectationModel) {
    this.loadingScreenService.startLoading();
    this.maneuversService.updateAffectation(affectationData)
      .then(() => {
        this.loadingScreenService.stopLoading();
        this.hideModals()
        let message = 'Afectacion: ' + affectationData.id + ' actualizada';
        let typeMessage = 'success';
        this.sioAlert.userMessages(typeMessage, this.utilities.parseMessageServerInMessageUser(message));
      })
      .catch((response) => {
        this.loadingScreenService.stopLoading();
        this.hideModals()
        let message = 'Se ha producido un error al guardar la afectación. ' + affectationData.id;
        let typeMessage = 'error';
        this.sioAlert.userMessages(typeMessage, this.utilities.parseMessageServerInMessageUser(message));
      });
  }
  //Se permitirá borrar la fecha inicial real de la consignación solo si no existe registro de fecha final real para la consignación y además 
  //no existe registro de fecha inicial real para ninguna de las afectaciones.
  deleteRealStartDate() {
    this.dateStartAffTrue = false;
    const index = this.data.findIndex(item => item.consecutive == this.model.Id);
    //Recorre las afectaciones de la consignación y valida si existe fecha real inicio antes de eliminar
    this.datesStartAffectation.forEach(dateAffe => {
      if (!isNullOrUndefined(dateAffe)) {
        this.dateStartAffTrue = true;
      }
    });
    //Valida si puede eliminar la fecha inical real de la cosignacion
    if (isNullOrUndefined(this.data[index].realEndDate) && this.dateStartAffTrue === false) {
      this.showAlertdelete = true;
    } else {
      this.showAlertdelete1 = true;
    }
  }
  //Se permitirá borrar la fecha inicial real de las afectaciones solo si no existe registro de fecha final real para la afectación
  deleteRealStartDateElement() {
    const index = this.data.findIndex(item => item.consecutive == this.affectations.consignmentId);
    const indexAfect = this.data[index].affectations.findIndex(item => item.id == this.affectations.id);
    if (isNullOrUndefined(this.data[index].affectations[indexAfect].realEndDate)) {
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
    if (isNullOrUndefined(this.data[index].realEndDate)) {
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
    this.consigmentsFilter.ActualStatusIds = this.defaultMultiselect;
    if (this.consigmentsFilter.ScheduledStartDate != null) {
      //this.searchConsignments();
      this.consignmentImpact.date = this.utils.setYearMonthDayInDate(event);
    }
    this.date = event == null ? null : this.utils.convertDateWithoutHours(event);
    this.dateRealTime = this.datepipe.transform(this.date, 'yyyyMMdd');
    this.signalRService.broadCastListener('PanelExecutionDate_' + this.dateRealTime, this.dateModeListener, this);
    this.signalRService.broadCastListener('PanelExecutionEditGroupConsignment_' + this.dateRealTime, this.editConsigmentModeListener, this);
  }

  // Busqueda de consignaciones a partir de los filtros seleccionados
  searchConsignments(filterByState: boolean = false) {   
    this.loadingScreenService.startLoading();
    this.TempFilter();
    this.maneuversService.get(this.consigmentsFilter)
      .then((data) => {
        this.maneuverSecuence(data);
        data = this.utilsSecuences.listSecuences(data);
        this.dataGridReport = data;
        this.data = this.changeData === true ? this.afectationOcult(data) : data;
        this.utilsSecuences.asignationStructFlag(this.data);
        if(!isNullOrUndefined(this.grid)) {
          this.grid.searchSettings.key = '';
          this.grid.clearFiltering();
          if(!isNullOrUndefined(this.grid.renderModule)) {this.grid.refresh()}
        }
        this.results = this.data.length;
        this.getReceleConsignmet();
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
        this.maneuverSecuence(data);
        this.dataGridReport = data;
        this.data = data;
        this.utilsSecuences.asignationStructFlag(this.data);
        this.grid.searchSettings.key = '';
        this.grid.clearFiltering();
        this.results = this.data.length;
        if(!isNullOrUndefined(this.grid.renderModule)) {this.grid.refresh()}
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

  // evento de seleccion de grupo para una consignacion
  changeSelectGroup(event: any) {
    if (event.itemData != null) {
      this.activeCombo = false;
      this.consignmentGroup.groupNumber = event.itemData.value;
      this.groupValue = event.itemData.value;
      this.consignmentGroup.flowGroupConsecutive = event.itemData.flowGroupConsecutive;
    } else {
      this.activeCombo = true;
    }
  }

  // Manejo de radiobutton de Impacto Operativo
  QuestionOne() {
    this.consignmentImpact.operativeImpact = !this.consignmentImpact.operativeImpact;
    this.saveLevelImpact = true;
    if (this.consignmentImpact.operativeImpact) {
      this.consignmentImpact.operativeImpactManually = true;
    } else {
      this.consignmentImpact.operativeImpactManually = false;
    }
  }

  QuestionThree() {
    this.consignmentImpact.lockedAuthorization = !this.consignmentImpact.lockedAuthorization;
    this.saveAuthorization = true;
    if (this.consignmentImpact.lockedAuthorization) {
      this.consignmentImpact.lockedAuthorizationManually = true;
    } else {
      this.consignmentImpact.lockedAuthorizationManually = false;
    }
  }

  // Manejo de radiobutton de recele
  QuestionTwo(event: any) {
    this.consignmentImpact.recele = event.checked;
  }

  // Manejo button Guardar de recele
  updateRecele() {
    this.changeReceleOrOperativeImpact();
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
    updatedData.lockedAuthorization = this.consignmentImpact.lockedAuthorization;
    updatedData.lockedAuthorizationManually = this.consignmentImpact.lockedAuthorizationManually;
    if (updatedData.date === undefined) {
      this.dateActual = new Date(this.clockService.getServerTime());
      this.dateResult = new Date(this.dateActual);
      this.dateString = this.dateResult.toDateString();
      updatedData.date = this.utils.setYearMonthDayInDate(this.dateString);
    }
    this.UpdateImpactOperativeLevel(updatedData);
  }

  // Ejecución del servicio
  UpdateImpactOperativeLevel(updatedData: any) {
    return new Promise((resolve) => {
      this.loadingScreenService.startLoading();
      this.maneuversService.updateConsignmentImpact(updatedData)
        .then((data) => {
          this.loadingScreenService.stopLoading();
          this.saveAuthorization = false;
          this.saveLevelImpact = false;
          let message = 'Consignación: ' + updatedData.consignmentId + ' actualizada.';
          let typeMessage = 'success';
          this.sioAlert.userMessages(typeMessage, this.utilities.parseMessageServerInMessageUser(message));
          resolve(data);
          setTimeout(() => {
            this.loadingScreenService.stopLoading();
          }, 1000);
        })
        .catch((error) => {
          this.loadingScreenService.stopLoading();
          const authorizationOrLevelImpact = this.saveAuthorization ? "autorización" : "impacto operativo";
          const message = "Se ha producido un error al guardar " + authorizationOrLevelImpact + " de la consignación " + updatedData.consignmentId;
          const typeMessage = 'error';
          this.sioAlert.userMessages(typeMessage, this.utilities.parseMessageServerInMessageUser(message));
          setTimeout(() => {
            this.loadingScreenService.stopLoading();
          }, 1000);
        });
    });
  }

  changeCause(event: any) {
    let itemDataId = !isNullOrUndefined(event.itemData) ? !isNullOrUndefined(event.itemData.id) && event.itemData.id != '' ? event.itemData.id : undefined : undefined;
    if (!isNullOrUndefined(itemDataId)) {
      this.model.CauseStatusChangeId = event.itemData.id;
      this.changeStatusCause = (this.model.CauseRealStartDateChangeId == this.model.CauseStatusChangeId);
      this.statusChange = this.changeStatus && this.changeStatusCause;
    }
  }

  changeActualStatus(event: any) {
    if (!isNullOrUndefined(event.itemData.id) && event.itemData.id != '') {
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
    this.agentDate = !isNullOrUndefined(this.user['companies'].find(item => item.companiaID == data.element.companyId));
    this.lockValidate = !data.consignmentImpact.lockedAuthorization;
  }

  // Si no existe registro real de fecha/hora de inicio para una consignación o si existe al menos un elemento 
  // adicional con fecha de inicio real y sin fecha de finalización real, no se habilitará el registro
  // de la respectiva fecha/hora real final de la consignación.
  realEndDateConsignationValidation(data: any) {
    const index = this.data.findIndex(item => item.consecutive == data.id);
    const element = this.data.filter(consignment => consignment.id === data.id)[0].affectations;
    const elementsWithRealEndDate = element.filter(endDate => endDate.realEndDate != null).length;
    const elementsithRealStartDates = element.filter(startDate => startDate.realStartDate != null).length;
    if (!isNullOrUndefined(this.data[index].realStartDate) && ((this.data[index].actualStatus.value === 'Aprobada') || (this.data[index].actualStatus.value === 'EnEjecucion') || (this.data[index].actualStatus.value === 'Ejecutada'))) {
      if ((elementsithRealStartDates == 0 && elementsWithRealEndDate == 0) || (elementsithRealStartDates == element.length && elementsWithRealEndDate == element.length)) {
        this.realEndDateConsignmentIsOk = true;
      } else {
        this.realEndDateConsignmentIsOk = false;
      }
    } else {
      this.realEndDateConsignmentIsOk = false;
    }
    //validación de registro de fecha real inicial solo si el agente del usuario logueado es igual al agente del elemento
    this.agentDate = !isNullOrUndefined(this.user['companies'].find(item => item.companiaID == data.element.companyId));
    this.lockValidate = !data.consignmentImpact.lockedAuthorization;
  }

  // Si no existe registro real de fecha/hora de inicio para la consignación, se deshabilitará el registro 
  // de tiempos reales para los elementos adicionales (tanto inicio como fin).
  realStartDateAffectationValidation(data: any) {
    const startDateIsNull = this.data.filter(consignment => consignment.id === data.id)[0];
    if (!isNullOrUndefined(startDateIsNull.realStartDate) && ((startDateIsNull.actualStatus.value === 'Aprobada') || (startDateIsNull.actualStatus.value === 'EnEjecucion') ||
      (startDateIsNull.actualStatus.value === 'Ejecutada'))) {
      this.realStartDateElementIsOk = true;
    } else {
      this.realStartDateElementIsOk = false;
    }
    this.lockValidate = !data.consignmentImpact.lockedAuthorization;
  }

  // Si no existe registro real de fecha/hora de inicio para el elemento adicional,
  // se deshabilitará el registro de tiempos reales de finalización.
  realEndDateAffectationValidation(data: any) {
    const index = this.data.findIndex(item => item.consecutive == data.id);
    const indexAfect = this.data[index].affectations.findIndex(item => item.id == data.idAffectation);
    if (!isNullOrUndefined(this.data[index].affectations[indexAfect].realStartDate) && ((this.data[index].actualStatus.value === 'Aprobada') ||
      (this.data[index].actualStatus.value === 'EnEjecucion') || (this.data[index].actualStatus.value === 'Ejecutada'))) {
      this.realEndDateElementIsOk = true;
    } else {
      this.realEndDateElementIsOk = false;
    }
    this.lockValidate = !data.consignmentImpact.lockedAuthorization;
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
          affe.urlTypeElement = '<span class="f-25 mr-2 sio-icon ico-' + affectation.element.typeId + '"></span>';
        }
        affe.flag = affectation.flag;

        affe.id = id;
        affe.idAffectation = affectation.id;
        affe.scheduledStartDate = affectation.scheduledStartDate;
        affe.scheduledEndDate = affectation.scheduledEndDate;
        affe.flagStartColor = affectation.flagStartColor;
        affe.flagEndColor = affectation.flagEndColor;
        affe.name = affectation.element.name;
        affe.company = affectation.element.companyName;
        affe.shorName = affectation.element.companyShortName;
        affe.realStartDateAffectation = affectation.realStartDate;
        affe.realEndDateAffectation = affectation.realEndDate;
        affe.realStartDate = event.data.realStartDate;
        affe.realEndDate = event.data.realEndDate;
        affe.causeRealStartDateChangeId = event.data.causeRealStartDateChangeId;
        affe.causeRealEndDateChangeId = event.data.causeRealEndDateChangeId;
        affe.additionalInformation = affectation.affectationType.description;
        affe.additionalDetail = affectation.aditionalInfo;
        affe.type = affectation.element.typeId;
        affe.consignmentImpact = lockValidateImpact;
        if (!isNullOrUndefined(affectation.element.subareaName)) {
          affe.substation = affectation.element.subareaName;
        } else {
          affe.substation = 'SubArea No Definida';
        }
      } catch (error) {
        let message = `Error cargando la afectación para el elemento ${affectation.elementId}`;
        let typeMessage = 'error';
        this.sioAlert.userMessages(typeMessage, this.utilities.parseMessageServerInMessageUser(message));
      }
    });
  }

  getFlowsByIdConsignment(id: any) {
    return new Promise((resolve) => {
      this.flowService.getFlowByIdConsignment(id)
        .then((data) => {
          resolve(data);
        })
        .catch((error) => {
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    });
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
    this.groupValue = undefined;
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
  }

/* istanbul ignore next */
  exportExcel() {    
    this.grid.excelExport();
  }

  changeChevron() {
    this.chevron = !this.chevron;
  }

  // Evento tooltip para Grid y childrenGrid
  headerCellInfo(args: QueryCellInfoEventArgs) {
    if (args.column.field === 'element.companyShortName') {
      new Tooltip({
        closeDelay: 3,
        opensOn: 'Auto',
        content: args.data['element']['companyName'].toString()
      }, args.cell as HTMLTableRowElement);
    }
    if (args.column.field === 'shorName') {
      new Tooltip({
        closeDelay: 3,
        opensOn: 'Auto',
        content: args.data['company'].toString()
      }, args.cell as HTMLTableRowElement);
    }
    if (args.column.field === 'urlTypeElement') {
      new Tooltip({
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
    if (!isNullOrUndefined(args.target.innerText) && (args.target.innerText != "" && args.target.innerText != "ico_unavailable") && !args.target.innerText.includes('M')) {
      this.content = args.target.innerText;
      this.boleanTooltip = true;
    }
    if (!isNullOrUndefined(args.target.innerHTML) && (args.target.innerHTML != "" && args.target.innerHTML != "ico_unavailable") && !args.target.innerHTML.includes('M')) {
      let tooltipString = args.target.innerHTML.split('/');
      tooltipString = tooltipString[6].split('.');
      this.content = tooltipString[0];
      this.boleanTooltip = true;
    }
  }
  // Evento change por cambio en el filtro estado en consignaciones
  changeState(event: any) {
    this.defaultMultiselect = event.value;
    this.consigmentsFilter.ActualStatusIds = event.value;
    localStorage.removeItem('TempFilter');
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

  /**
   * Lectura de archivo excel y conversion a Json
   * @param file
   */
  parseExcel(file) {
    const date = new Date(this.date);
    const latestDate = this.datePipe.transform(date, 'yyyy-MM-dd');
    const DayWeek = new Array('Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo');
    const day = DayWeek[date.getDay() - 1];
    const numbers = /(\d+)/g;
    const weekNow = this.calcularSemana(date);
    const numberWeek = file.name.match(numbers);
    const reader = new FileReader();
    let fileSelect;
    reader.onload = (e) => {
      const data = (<any>e.target).result;
      const workbook = XLSX.read(data, { type: 'binary' });
      if (!isNullOrUndefined(workbook.Sheets[day]) && numberWeek[0] === weekNow) {
        fileSelect = JSON.stringify(XLSX.utils.sheet_to_json(workbook.Sheets[day], { blankrows: false }));
        if (!isNullOrUndefined(fileSelect)) {
          this.maneuversService.uploadRecele(JSON.parse(fileSelect), latestDate).
            then((result) => {
              if (!isNullOrUndefined(result)) {
                this.searchConsignments();
                this.onFileRemove();
              }
            }).catch(error => {
              this.onFileRemove();
              this.loadingScreenService.stopLoading();
              this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
            });
        } else {
          this.loadingScreenService.stopLoading();
          this.modalNotification.show();
          this.messageNotification = 'Se produjo un error en la lectura del archivo.';
          this.onFileRemove();
        }
      }else {
        this.loadingScreenService.stopLoading();
        this.modalNotification.show();
        this.messageNotification = 'El archivo seleccionado no corresponde a la semana actual o al día actual.';
        this.onFileRemove();
      }
    }
    reader.onerror = function (ex) {
    };
    reader.readAsBinaryString(file);
  }
  createPiFormulasEvent() {
    this.maneuversService.createPiFormulas()
      .then((data) => {
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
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
  classifyOperationalImpact() {
    try {
      const date = new Date(this.date);
      const latestDate = this.datePipe.transform(date, 'yyyy-MM-dd');
      this.loadingScreenService.startLoading();
      this.consignacionesService.setOperationalImpact(latestDate).
        then((data) => {
          if (!isNullOrUndefined(data)) {
            this.searchConsignments();
          }
        });
    } catch (error) {
      this.loadingScreenService.stopLoading();
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    }
  }

  /** evento que captura cuando se da click en el boton ocultar/mostrar afectaciones */
  changeAfectationOcult() {
    this.changeData = !(this.changeData);
    this.searchConsignments();
  }

  /*** Oculta afectaciones de las consignaciones */
  afectationOcult(data) {
    const dateConvert = this.datePipe.transform(this.date, 'yyyy-MM-dd');
    let affectationArray = [];
    data.forEach(consigmentAfectation => {
      affectationArray = [];
      consigmentAfectation.affectations.forEach(affectation => {
        const scheduledStartDate = this.datePipe.transform(affectation.scheduledStartDate, 'yyyy-MM-dd');
        const scheduledEndDate = this.datePipe.transform(affectation.scheduledEndDate, 'yyyy-MM-dd');
        const realStartDate = affectation.realStartDate !== null ?
          this.datePipe.transform(affectation.realStartDate, 'yyyy-MM-dd') : affectation.realStartDate;
        const realEndDate = affectation.realEndDate !== null ?
          this.datePipe.transform(affectation.realEndDate, 'yyyy-MM-dd') : affectation.realEndDate;
        // if ((scheduledStartDate) < (dateConvert) && !(((scheduledEndDate) < (dateConvert)) && ((realStartDate) == null)) &&
        //   !(((realEndDate) !== null) && ((realEndDate) < (dateConvert)))) {
        if ((scheduledStartDate) <= (dateConvert) && !(((scheduledEndDate) < (dateConvert)) && ((realStartDate) == null)) &&
          !(((realEndDate) !== null) && ((realEndDate) < (dateConvert)))) {
          affectationArray.push(affectation);
        }
      });
      consigmentAfectation.affectations = affectationArray;
    });
    return data;
  }

  maneuverSecuence(data: any) {
    const datePipe = this.datePipe;
    const min = environment.timeManeuverSecuence * 60 * 1000;
    const timeServer = datePipe.transform(new Date(), 'yyyy-MM-dd HH:mm:ss');
    const timeDay = timeServer.substring(11, 19);
    let dateCurrent = this.utils.convertDate(this.utils.getDateWithoutHours()).slice(0, 10);
    const dateConsult = datePipe.transform((dateCurrent + ' ' + timeDay).toString(), 'yyyy-MM-dd HH:mm:ss');
    data.forEach(flowmaneuver => {
      flowmaneuver.param = '';
      flowmaneuver.receleError = false;
      if (flowmaneuver.flows !== undefined && flowmaneuver.flows.length !== 0) {
        flowmaneuver.param = 'SI';
        flowmaneuver.flows.forEach(secuenceManeuver => {
          const dateProgIni = datePipe.transform(new Date(secuenceManeuver.startDate).getTime() - (min), 'yyyy-MM-dd HH:mm:ss');
          if (secuenceManeuver.flowStatusName === environment.aprobadaStatusConsingment && (dateConsult >= dateProgIni)) {
            secuenceManeuver['classColor'] = 'maneuver-late';
          } else {
            secuenceManeuver['classColor'] = secuenceManeuver.flowStatusName === 'Creada' ? 'maneuver-create' :
              secuenceManeuver.flowStatusName === 'Aprobada' ? 'maneuver-approved' :
                secuenceManeuver.flowStatusName === 'Solicitada' ? 'maneuver-solicitada' :
                  secuenceManeuver.flowStatusName === 'En Ejecución' ? 'maneuver-inaction' :
                    secuenceManeuver.flowStatusName === 'Cancelada' ? 'maneuver-canceled' :
                      secuenceManeuver.flowStatusName === 'Finalizada' ? 'maneuver-finished' : 'maneuver-validated';
          }
        });
      } else {
        flowmaneuver.param = 'NO';
      }
      this.utilsSecuences.listSecuences(data);
    });
  }

  //se guarda la maniobra en la tabla flow
  saveManeuver(data) {
    this.loadingScreenService.startLoading();
    let consignmentGroup = data.flowConsignmentGroup.groupNumber != 0 ? this.data.filter(consignment => consignment.flowConsignmentGroup.groupNumber == data.flowConsignmentGroup.groupNumber) : [data];

    this.flow.consignmentId = data.id;
    this.flow.startDate = this.getLowerDate(consignmentGroup);
    this.flow.endDate = this.flow.startDate;
    this.flow.flowTypeId = environment.FlowType.operativa;
    this.flow.statusTypeId = this.validated['CREAR_MANIOBRA_APROBADA'] ? environment.approved : environment.created;
    this.flow.userEditing = this.validated['CREAR_MANIOBRA_APROBADA'] ? this.user['name'] : '';
    this.flow.realStartDate = null;
    this.flow.realEndDate = null;
    this.flow.actions = [];

    let date = this.datePipe.transform(new Date(this.date), 'MM-dd-yyyy');

    this.flowService.saveFlow(this.flow)
      .then((flow) => {
        this.router.navigate(['/maneuvers-edit/maneuvers/' + data.id + '/' + flow.id + '/' + data.flowConsignmentGroup.groupNumber + '/' + data.actualStatus.id + '/' + date]);
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  getLowerDate(dataConsigment) {
    let dataAfectations = [];
    let utilsForFunction = this.utils;
    let lowerDate = null;
    dataConsigment.forEach(consignment => {
      if (!isNullOrUndefined(consignment.affectations)) {
        let dateConsignment = this.utils.convertDate(this.date);
        const filterAffectations = consignment.affectations.filter(item => utilsForFunction.convertDateToNumberWithHour(item.scheduledStartDate) >= utilsForFunction.convertDateToNumberWithHour(dateConsignment));
        dataAfectations = dataAfectations.concat(filterAffectations);
      }
    });
    if (!isNullOrUndefined(dataAfectations) && dataAfectations.length != 0) {
      dataAfectations.sort(function (a, b) {
        a = utilsForFunction.convertDateToNumberWithHour(a.scheduledStartDate);
        b = utilsForFunction.convertDateToNumberWithHour(b.scheduledStartDate);
        return a - b;
      });
      lowerDate = dataAfectations[0].scheduledStartDate;
    }
    return lowerDate != null ? lowerDate : this.utils.convertDate(this.date).slice(0, 10);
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
      this.consigmentsFilter.ActualStatusIds = tmp.ActualStatusIds == null ? null : tmp.ActualStatusIds;
      this.date = this.consigmentsFilter.ScheduledStartDate;
      this.defaultMultiselect = this.consigmentsFilter.ActualStatusIds;
    }
    else {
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

  validateConsignmentForChangeState(updatedConsignment) {
    let changeStatusConsignment = true;
    let consignmentUpdate = this.data.find(consignmentItem => consignmentItem.consecutive == updatedConsignment.Consecutive);
    let maneuversConsignment: boolean;
    let errorInUpdateConsingment: number;
    if(updatedConsignment.NewStatusId == environment.consignmentState.executed) {
      let affectationsIniciated =  consignmentUpdate.affectations.some(affectationItem => !isNullOrUndefined(affectationItem.realStartDate) && isNullOrUndefined(affectationItem.realEndDate));
      maneuversConsignment = consignmentUpdate.flows.some(flowItem => (flowItem.flowStatusId == environment.approved) || (flowItem.flowStatusId == environment.inaction));
      errorInUpdateConsingment = affectationsIniciated ? 1 : isNullOrUndefined(consignmentUpdate.realEndDate) && isNullOrUndefined(updatedConsignment.RealEndDate) ? 2 : 
        maneuversConsignment && isNullOrUndefined(updatedConsignment.RealEndDate) ? 3 : maneuversConsignment && !isNullOrUndefined(updatedConsignment.RealEndDate) ? 4 : 0;
    }else if(updatedConsignment.NewStatusId == environment.consignmentState.cancelled || updatedConsignment.NewStatusId == environment.consignmentState.reprogrammed) {
      let statusConsignment = (consignmentUpdate.actualStatusId == environment.consignmentState.inExecution) || 
        (consignmentUpdate.actualStatusId == environment.consignmentState.inExecutionSuspended) || 
          (consignmentUpdate.actualStatusId == environment.consignmentState.executed);

      maneuversConsignment = consignmentUpdate.flows.some(flowItem => (flowItem.flowStatusId == environment.inaction) || (flowItem.flowStatusId == environment.finished) || (flowItem.flowStatusId == environment.validated));
      errorInUpdateConsingment = statusConsignment ? 5 : maneuversConsignment ? 6 : 0;
    }

    if(!isNullOrUndefined(errorInUpdateConsingment) && errorInUpdateConsingment != 0) {
      this.hideModals();
      this.errorMessageWhenChangeState(errorInUpdateConsingment);
      changeStatusConsignment = false;
    }
    return changeStatusConsignment;
  }

  errorMessageWhenChangeState(numberMessage) {
    let message = '';
    switch(numberMessage) {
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
        message = 'No es posible guardar la fecha fin real de la consignación porque existen flujos de maniobra en estado aprobada o en ejecución.'
        break;
      case 5:
        message = 'No es posible actualizar el estado porque la consignación se encuentra en estado en ejecución, ejec.suspendida o ejecutada.'
        break;
      case 6:
        message = 'No es posible actualizar el estado de la consignación porque existen flujos de maniobra en estado en ejecución, finalizada o validada.'
        break;
  }
  this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(message));
  }
  
  public sortComparer = (reference: number, comparer: number) => {
    var sortD = this.action;
    var sortAsc = sortD == 'Ascending';
    if (sortAsc && reference === 0) {
      return 1;
    }
    else if (sortAsc && comparer === 0) {
      return -1;
    }
    else if (!sortAsc && reference === 0) {
      return -1;
    }
    else if (!sortAsc && comparer === 0) {
      return 1;
    } else {
      return reference - comparer;
    }
  }

}
