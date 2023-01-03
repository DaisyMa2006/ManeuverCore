import { Component, OnInit, Input, ViewChild, AfterViewInit } from '@angular/core';
import {
  GridComponent,
  PageSettingsModel,
  SearchSettingsModel,
  SelectionSettingsModel
} from '@syncfusion/ej2-angular-grids';
import utils from '../../utils/utils';
import { ModalFlowsComponent } from '../modal-flows/modal-flows.component';
import UtilsSecuences from '../../utils/utilsSecuences';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';

import { ConsignmentGroupComponent } from '../consignment-group/consignment-group.component';
import { ConsignacionesModel } from 'src/app/model/consignaciones.model';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import Utilities from 'src/app/utils/utilities';
import { OperativeImpactLevelModel } from 'src/app/model/operativeImpactLevel.model';
import { ActivatedRoute, Router } from '@angular/router';
import { ModalCreateManeuversComponent } from './modal-create-maneuvers/modal-create-maneuvers.component';
import { SignalRService } from 'src/app/events/signalr.service';
import * as moment from 'moment';
import { ReceleService } from 'src/app/api/services/sio/recele.service';
import { environment } from '@environments/environment';
import { FlowService } from '@services/sio/flow.service';
import { SioAlertModel } from '@shared/model/sio-alert.model';

@Component({
  selector: 'consignment-report',
  templateUrl: './consignment-report.component.html',
  styleUrls: ['./consignment-report.component.css']
})
export class ConsignmentReportComponent implements OnInit, AfterViewInit {
  model: ConsignacionesModel;
  consignmentImpact: any;
  saveLevelImpact: boolean;
  dateResult: Date;
  pageSettings: PageSettingsModel;
  searchSettings: SearchSettingsModel;
  selectionSettings: SelectionSettingsModel;
  filterSettings: any;
  filter: any;
  dataAfectations: Array<any> = [];
  dataConsultConsignment: Array<any> = [];
  rowIndex: number[] = [];
  consecutiveConsignment;
  deselectedRow = null;
  InformationConsignment;
  AditionalInformationConsignment;
  agent;
  entryType;
  origin;
  descriptionWork;
  observations;
  observationCnd;
  conditionEmergency;
  observationEmergency;
  utils = new utils();
  utilsSecuences = new UtilsSecuences();
  height = {
    consignaciones: 490,
    consignacionDetalle: 45,
    afectaciones: 290
  };
  public sortOptions = { columns: [{ field: 'scheduledStartDate', direction: 'Ascending' }] }

  @Input() consigmentsFilter;
  @Input() dataConsignment;
  @ViewChild('gridReportConsignment') public gridReportConsignment: GridComponent;
  @ViewChild('gridDataAffectation') public gridDataAffectation: GridComponent;
  @ViewChild('gridDataConsignment') public gridDataConsignment: GridComponent;
  @ViewChild('modalFlow') public modalFlow: ModalFlowsComponent;
  @ViewChild('selectGroup') public $selectGroup: ConsignmentGroupComponent;
  @ViewChild('createManeuver') public createManeuver: ModalCreateManeuversComponent;
  dataGridReport;
  typePanel: string;
  consignmentId: string;
  consignmentsfilter: any = [];
  data: any;
  dataGridReportN: Array<any> = [];
  dataFilter: any;
  purl: string;
  tittleConsecutive: any;
  dataUrl: any;
  validated: any;
  dateConsult: any;
  sioAlert: any;
  utilities = new Utilities();
  dataUrlConstructor: any
  user: object;
  public actionOrderDirection = '';
  realTimeResult: any;
  dateRealTime: any;
  consignmentConsecutive: any;
  dataGrid: any[];
  saveAuthorization: boolean;
  enableRowPreAuthorization: boolean = true;

  constructor(private router: Router,
    private maneuversService: ManeuversService,
    private loadingScreenService: LoadingScreenService,
    private auth: AuthenticationService,
    private signalRService: SignalRService,
    private receleService: ReceleService,
    private flowService: FlowService,
    private readonly sioAlertService: SioAlertService,
    private route: ActivatedRoute) {
    this.sioAlert = new sioAlertMessage(sioAlertService);
    this.model = new ConsignacionesModel();
    this.consignmentImpact = new OperativeImpactLevelModel();
  }

  ngOnInit() {   
    this.validated = this.auth.objectPermissions();
    this.user = this.auth.user();//obtiene la información de loggin del usuario
    this.getFiltersQueryPanel();

    // this.dataUrl =  JSON.parse(localStorage.getItem('dataObjectReport'));
    // this.pageSettings = { pageSizes: true, pageSize: 10 };
    // this.searchSettings = { fields: ['consecutive'], operator: 'contains', ignoreCase: true };
    // this.filterSettings = { type: 'Excel' };
    // this.filter = { type: 'Excel' };
    // this.selectionSettings = { mode: 'Both' };
    // this.typePanel = this.dataUrl.panel;
    // this.consignmentId = this.dataUrl.consignmentId;
    // this.dateConsult = this.dataUrl.dateConsult; //abc
    // this.dateRealTime = moment(this.dateConsult).format('YYYYMMDD');
    // this.dataGridReportN = JSON.parse(this.dataUrl.dataGridReport);
    // this.data = this.dataGridReportN.find(consigment => consigment.id == this.consignmentId);

    // if (this.utilities.isNullOrUndefined(this.data.flag)) { this.utilsSecuences.asignationStructFlag(this.data) }

    // if (this.data != null) {
    //   const dataConsignment: Array<any> = [this.data];
    //   this.dataConsignment = dataConsignment;

    //   const dataFilter = this.dataGridReportN.filter(item => item.consecutive === this.consignmentId);
    //   if (this.utilities.isNullOrUndefined(dataFilter[0].flag)) { this.utilsSecuences.asignationStructFlag(dataFilter) }
    //   this.dataAfectations = dataFilter[0].affectations;
    //   this.dataGridReport = [...this.dataGridReportN];
    //   this.consecutiveConsignment = this.consignmentId;
    //   this.functionGrid(this.dataGridReport);
    // }
  }

  getFiltersQueryPanel() {
    let filtersQuery = JSON.parse(localStorage.getItem('TempFilter'));
    let filterSend = JSON.parse(localStorage.getItem('dataFilters'));
    console.log('filtersTest', filterSend);
    this.maneuversService.get(filtersQuery).then((data) => {
      this.dataUrl = data;
      this.setFiltersReport(filterSend);
    }).catch((error) => {
      console.log('error', error);
    });
  }

  setFiltersReport(filters) {
    //this.dataUrl =  JSON.parse(localStorage.getItem('dataObjectReport'));
    let local =  JSON.parse(localStorage.getItem('dataObjectReport'));
    let vlocal =  JSON.parse(local.dataGridReport);
    console.log('local', vlocal);
    console.log('service', this.dataUrl);
    this.pageSettings = { pageSizes: true, pageSize: 10 };
    this.searchSettings = { fields: ['consecutive'], operator: 'contains', ignoreCase: true };
    this.filterSettings = { type: 'Excel' };
    this.filter = { type: 'Excel' };
    this.selectionSettings = { mode: 'Both' };

    this.typePanel = filters.panel;
    this.consignmentId = filters.consignmentId;
    this.dateConsult = filters.dateConsult;
    this.dateRealTime = moment(this.dateConsult).format('YYYYMMDD');
    this.dataGridReportN = this.dataUrl;

    // this.typePanel = this.dataUrl.panel;
    // this.consignmentId = this.dataUrl.consignmentId;
    // this.dateConsult = this.dataUrl.dateConsult;
    // this.dateRealTime = moment(this.dateConsult).format('YYYYMMDD');
    // this.dataGridReportN = JSON.parse(this.dataUrl.dataGridReport);

    this.data = this.dataGridReportN.find(consigment => consigment.id == this.consignmentId);
    console.log('dataFind', this.data);

    if (this.utilities.isNullOrUndefined(this.data.flag)) { this.utilsSecuences.asignationStructFlag(this.data) }

    if (this.data != null) {
      const dataConsignment: Array<any> = [this.data];
      this.dataConsignment = dataConsignment;

      const dataFilter = this.dataGridReportN.filter(item => item.consecutive === this.consignmentId);
      if (this.utilities.isNullOrUndefined(dataFilter[0].flag)) { this.utilsSecuences.asignationStructFlag(dataFilter) }
      this.dataAfectations = dataFilter[0].affectations;
      this.dataGridReport = [...this.dataGridReportN];
      this.consecutiveConsignment = this.consignmentId;
      this.functionGrid(this.dataGridReport);
    }
  }

  /* istanbul ignore next */
  ngAfterViewInit() {
    setTimeout(() => {
      // Tiempo real para obtener la fecha real de la actualización
      this.signalRService.broadCastListener('PanelExecutionDateReport_' + this.dateRealTime, this.dateModeListener, this);
      // Tiempo real de las consignaciones
      this.signalRService.broadCastListener('PanelExecutionEditConsignmentReport', this.editConsigmentListener, this);
      // Tiempo real de las afectaciones
      this.signalRService.broadCastListener('PanelEditAffectationReport', this.editAffectationListener, this);
      // Tiempo real para consignaciones dependiendo de la fecha seleccionada
      this.signalRService.broadCastListener('PanelExecutionEditGroupConsignmentReport_' + this.dateRealTime, this.editConsigmentModeListener, this);
      // Tiempo real para cambios de estados de las maniobras y eliminación
      this.signalRService.broadCastListener('ConsignmentFlowUpdatedReport', this.editedFromFlow, this);
    }, 3000);
  }

  updateDataFlowConsignment(consignmentPosition, flows) {
    let updateFlows = this.dataGridReport[consignmentPosition].flows.map(flowItem => {
      let findFlow = flows.find(item => item.flowId == flowItem.flowId);
      if (!this.utilities.isNullOrUndefined(findFlow)) {
        return findFlow;
      }
    });
    return updateFlows;
  }

  /**
* Obtiene la fecha del realtime accionado
* @param sDate
*/
  dateModeListener(sDate) {
    this.realTimeResult = sDate;
  }

  /**
   * trigger event real time in update for affectation
   * @param consignmentSend
   */
  editAffectationListener(editAffectationListener) {
    this.utilsSecuences.editAffectationListener(this.dataGridReport, editAffectationListener);
    this.dataGridReport = [...this.dataGridReport];
  }

  /**
   * trigger event real time in update
   * @param consignmentSend
   */
  editConsigmentModeListener(consignmentSend) {
    this.utilsSecuences.editConsigmentModeListener(this.dataGridReport, this.realTimeResult, this.dateRealTime, consignmentSend);
    this.dataGridReport = [...this.dataGridReport];
  }


  /**
   * Se actualiza data desde los flujos de maniobra
   * @param consignmentSend 
   */
  editedFromFlow(consignmentSend) {
    this.utilsSecuences.editedFromFlow(this.dataGridReport, consignmentSend);
    this.dataGridReport = [...this.dataGridReport];
  }
  /**
   * trigger event real time in update
   * @param consignmentSend
   */
  editConsigmentListener(consignmentSend) {
    this.utilsSecuences.editConsigmentListener(this.dataGridReport, consignmentSend);
    this.dataGridReport = [...this.dataGridReport];
  }

  callManeuverSecuence(timeSecuence: any) {
    const seconds = new Date(timeSecuence).getSeconds();
    const minutes = new Date(timeSecuence).getMinutes();
    if (seconds === 0) {
      this.utilsSecuences.maneuverSecuence(this.dataGridReport);
    }
    if (minutes === 0 && seconds === 0) {
      this.getReceleConsignmet();
    }
  }

  getReceleConsignmet() {
    let consignamentConsecutive: Array<any>;
    if (!this.utilities.isNullOrUndefined(this.dataGridReport)) {
      consignamentConsecutive = this.dataGridReport.map(item => item.consecutive);
      const today = moment().format('YYYY-MM-DD');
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
    let recommendationsError = recommendations.data.filter(r => !r.isOk && !this.utilities.isNullOrUndefined(r.isOk));

    if (recommendationsError.length > 0) {
      this.dataGridReport.forEach((consignment, index) => {
        if (!this.utilities.isNullOrUndefined(consignment.consignmentImpact)) {
          let flowWithError = !this.utilities.isNullOrUndefined(recommendationsError.flatMap(x => x.consignmentConsecutives).find(x => x == consignment.consignmentImpact.consignmentId));
          consignment.receleError = flowWithError || consignment.receleError;
        }
      }
      );
    }
  }

  async functionGrid(dataGrid) {
    let dataGridReportOrder = this.functionOrder(dataGrid);
    this.dataConsultConsignment = dataGrid;
    let rowIndex = this.rowIndex = [];
    const consecutiveConsignment = this.consecutiveConsignment;
    rowIndex.push(dataGridReportOrder.findIndex(item => item.consecutive === consecutiveConsignment));
  }

  public dataBound() {
    let dataGridReportOrder = this.functionOrder(this.dataGridReport);
    let rowIndex = this.rowIndex = [];
    const consecutiveConsignment = this.consecutiveConsignment;
    rowIndex.push(dataGridReportOrder.findIndex(item => item.consecutive === consecutiveConsignment));
    this.gridReportConsignment.selectionModule.selectRows(rowIndex);
  }

  rowSelected(args: any) {
    let dataSelect = this.utilities.isNullOrUndefined(args.data.flag) ? args.data[0] : args.data;
    const dataFilter = this.dataConsultConsignment.filter(item => item.consecutive == dataSelect['consecutive']);
    this.dataConsignment = [dataSelect];
    this.dataAfectations = dataFilter[0].affectations;
    this.consecutiveConsignment = dataSelect['consecutive'];
    this.agent = dataSelect['element'].companyShortName;
    this.entryType = dataSelect['entryTypeId'];
    this.origin = dataSelect['maintenanceOrigin'];
    this.descriptionWork = dataSelect['descriptionWork'];
    this.observations = dataSelect['observations'];
    this.observationCnd = dataSelect['observationCnd'];
    this.conditionEmergency = dataSelect['conditionEmergency'];
    this.observationEmergency = dataSelect['observationEmergency'];
  }

  functionOrder(data: Array<any>) {
    let utilsToFunction = this.utils;
    data.sort(function (a, b) {
      a = utilsToFunction.convertDateToNumberWithHour(a.scheduledStartDate);
      b = utilsToFunction.convertDateToNumberWithHour(b.scheduledStartDate);
      return a - b;
    });
    return data;
  }
  redirectLink() {    
    if (this.typePanel == 'maneuvers') { //if (this.typePanel == 'maneuvers' && this.utilities.isNullOrUndefined(this.purl))
      this.router.navigate(['/maniobras/tablero-control-ejecuciones']);
    } // else {
    //   this.router.navigate([this.purl]);
    // }
    localStorage.removeItem('dataObjectReport');
  }

  //Invocación a modal de flujos de maniobra
  modalFlows(flows, data, consecutive, groupNumber) {
    this.tittleConsecutive = groupNumber != 0 ? groupNumber : consecutive;
    this.modalFlow.panel = 'maneuvers';
    this.modalFlow.date = this.dateConsult;
    this.modalFlow.data = data;
    this.modalFlow.flows = flows;
  }

  openAsociationGroup(consignmentSelected) {
    this.$selectGroup.showModal(consignmentSelected, 'consignmentReport');
  }

  updateGroupEvent(event) {
    let indexConsignment = this.dataGridReport.findIndex((item) => item.id == event.consignmentId);
    if (indexConsignment != - 1) {
      this.dataGridReport[indexConsignment].flowConsignmentGroup.groupNumber = event.groupNumber;
    }
  }

  enablePreAuthorization(flows) {
    let flowsFilter = flows.filter(flow => flow.flowStatusId == environment.approved || flow.flowStatusId == environment.inaction);
    this.enableRowPreAuthorization = flowsFilter.length > 0;
  }

  preAuthorizationFlowsByConsigment(consignment, flagAuthorization) {
    let flows = consignment.flows.filter(flow => flow.flowStatusId == environment.approved || flow.flowStatusId == environment.inaction);
    if (flows.length > 0) {
      this.loadingScreenService.startLoading();
      if(flagAuthorization != environment.flagsAuthorization.preAuthorizationNeither) {
        const updatedData = new OperativeImpactLevelModel();
        updatedData.consignmentId = consignment.id;
        updatedData.date = updatedData.date = moment(this.dateRealTime).format('YYYY-MM-DD');
        updatedData.preAuthorization = !consignment.consignmentImpact.preAuthorization;
        this.updateFieldsOfConsignmentImpact(updatedData). then(() => {
          if(!updatedData.preAuthorization) {
            let isPreAuthorization = flagAuthorization != environment.flagsAuthorization.preAuthorizationAllInfo;
            this.preauthorizationFlows(flows, isPreAuthorization);
          }else {
            this.loadingScreenService.stopLoading();
          }
        });
      }else {
        this.preauthorizationFlows(flows, true);
      }
    }
  }

  preauthorizationFlows(flows, isPreAuthorization) {
    let flowsOrder = this.utilsSecuences.orderArray(flows);
    flowsOrder = flowsOrder.map(flowOrder => flowOrder.flowId);
    this.flowService.updatePreauthorizationByAction(isPreAuthorization, flowsOrder, this.dateRealTime)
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

  changeLevelImpactEvent(data: any, dataGrid: any, calendarDate) {
    this.dateResult = calendarDate;
    this.loadingScreenService.startLoading();
    this.openLockedImpact(data, dataGrid);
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
    this.consignmentImpact.operativeImpactManually = this.consignmentImpact.operativeImpact;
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
      let message = 'Consignación: ' + updatedData.consignmentId + ' actualizada.';
      let typeMessage = 'success';
      this.sioAlert.userMessages(typeMessage, this.utilities.parseMessageServerInMessageUser(message));
      if (!this.utilities.isNullOrUndefined(this.dataUrl)) { this.updataDataGrid(data.consignments[data.consignments.findIndex(item => item.id == updatedData.consignmentId)]); }
    })
      .catch((error) => {
        const authorizationOrLevelImpact = this.saveAuthorization ? "autorización" : "impacto operativo";
        const message = "Se ha producido un error al guardar " + authorizationOrLevelImpact + " de la consignación " + updatedData.consignmentId;
        const typeMessage = 'error';
        this.sioAlert.userMessages(typeMessage, this.utilities.parseMessageServerInMessageUser(message));
        setTimeout(() => { this.loadingScreenService.stopLoading(); }, 1000);
      });
  }

  updataDataGrid(data) {
    let dataUpdateIndex = this.dataGridReport.findIndex(item => item.id == data.id);
    this.dataGridReport[dataUpdateIndex].consignmentImpact = { ...data.consignmentImpact };
    this.dataGridReport[dataUpdateIndex].flowConsignmentGroup = { ...data.flowConsignmentGroup };
    this.dataGridReport = [...this.dataGridReport];
  }

  modalCreateManeuver(dataConsignment) {
    this.createManeuver.showModal(dataConsignment, this.dateConsult);
  }

  redirectTo(dataConsignment, flow) {
    const openLink = "/maniobras/maneuvers/" + dataConsignment.id + "/" + flow.flowId + "/" + dataConsignment.flowConsignmentGroup.groupNumber + "/" + dataConsignment.actualStatus.id + "/" + this.utils.convertDateMMddAAAATwo(this.dateConsult);
    window.open(openLink, '_blank');
  }

  actionBegin(args) {
    if (args.requestType == "sorting") {
      this.actionOrderDirection = args.direction;
    }
  }
  public sortComparer = (reference: number, comparer: number) => {
    return this.utils.sortComparer(reference, comparer, this.actionOrderDirection);
  }

}
