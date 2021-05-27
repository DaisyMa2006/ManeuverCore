import { Component, OnInit, Input, ViewChild, Output, EventEmitter } from '@angular/core';
import { GridComponent } from '@syncfusion/ej2-angular-grids';
import {
  PageSettingsModel,
  SearchSettingsModel,
  SelectionSettingsModel
} from '@syncfusion/ej2-angular-grids';
import utils from '../../utils/utils';
import { ModalFlowsComponent } from '../modal-flows/modal-flows.component';
import UtilsSecuences from '../../utils/utilsSecuences';
import { isNullOrUndefined } from 'util';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';

import { ConsignmentGroupComponent } from '../consignment-group/consignment-group.component';
import { ConsignacionesModel } from 'src/app/model/consignaciones.model';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import Utilities from 'src/app/utils/utilities';
import { OperativeImpactLevelModel } from 'src/app/model/operativeImpactLevel.model';
import { Router } from '@angular/router';
import { ModalCreateManeuversComponent } from './modal-create-maneuvers/modal-create-maneuvers.component';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'consignment-report',
  templateUrl: './consignment-report.component.html',
  styleUrls: ['./consignment-report.component.css']
})
export class ConsignmentReportComponent implements OnInit {
  model: ConsignacionesModel;
  consignmentImpact: any;
  saveLevelImpact: boolean;
  saveAuthorization: boolean;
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

  @Input() dataGridReport;
  @Input() consigmentsFilter;
  @Input() dataConsignment;
  @ViewChild('gridReportConsignment', {static: false}) public gridReportConsignment: GridComponent;
  @ViewChild('gridDataAffectation', {static: false}) public gridDataAffectation: GridComponent;
  @ViewChild('modalFlow', {static: false}) public modalFlow: ModalFlowsComponent;
  @ViewChild('selectGroup', {static: false}) public $selectGroup: ConsignmentGroupComponent;
  @ViewChild('createManeuver', {static: false}) public createManeuver: ModalCreateManeuversComponent;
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


  constructor(private router: Router,
    private maneuversService: ManeuversService,
    private loadingScreenService: LoadingScreenService,
    private auth: AuthenticationService,
    private datePipe: DatePipe,
    private readonly sioAlertService: SioAlertService) {
    this.dataUrlConstructor = this.router.getCurrentNavigation();
    this.sioAlert = new sioAlertMessage(sioAlertService);
    this.model = new ConsignacionesModel();
    this.consignmentImpact = new OperativeImpactLevelModel();
  }

  ngOnInit() {
    this.validated = this.auth.objectPermissions();
    this.user = this.auth.user();//obtiene la información de loggin del usuario
    if(!isNullOrUndefined(this.dataUrlConstructor)) {
      if (!isNullOrUndefined(this.dataUrlConstructor.extras.state)) {
        this.dataUrl = this.dataUrlConstructor.extras.state;
        this.pageSettings = { pageSizes: true, pageSize: 10 };
        this.searchSettings = { fields: ['consecutive'], operator: 'contains', ignoreCase: true };
        this.filterSettings = { type: 'Excel' };
        this.filter = { type: 'Excel' };
        this.selectionSettings = { mode: 'Both' };
        this.typePanel = this.dataUrl.panel;
        this.consignmentId = this.dataUrl.consignmentId;
        this.dateConsult = this.dataUrl.dateConsult;
        this.data = JSON.parse(decodeURIComponent(this.dataUrl.data));
        if (isNullOrUndefined(this.data.flag)) { this.utilsSecuences.asignationStructFlag(this.data) }
        this.dataGridReportN = JSON.parse(decodeURIComponent(this.dataUrl.dataGridReport));
  
        if (this.data != null) {
          const dataConsignment: Array<any> = [this.data];
          const dataConsignmentEdit: Array<any> = [this.data[0]];
          if (!isNullOrUndefined(this.dataUrl.purl)) {
            this.purl = decodeURIComponent(this.dataUrl.purl);
            this.dataConsignment = dataConsignmentEdit;
          }
          else {
            this.dataConsignment = dataConsignment;
          }
          const dataFilter = this.dataGridReportN.filter(item => item.consecutive === this.consignmentId);
          if (isNullOrUndefined(dataFilter[0].flag)) { this.utilsSecuences.asignationStructFlag(dataFilter) }
          this.dataAfectations = dataFilter[0].affectations;
          this.dataGridReport = this.dataGridReportN;
          this.consecutiveConsignment = this.consignmentId;
          this.functionGrid(this.dataGridReport);
        }
      }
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
    let dataSelect = isNullOrUndefined(args.data.flag) ?  args.data[0] : args.data;
    const dataFilter =  this.dataConsultConsignment.filter(item => item.consecutive == dataSelect['consecutive']);
    this.dataConsignment =  [dataSelect];
    this.dataAfectations = dataFilter[0].affectations;
    this.consecutiveConsignment =  dataSelect['consecutive'];
    this.agent =  dataSelect['element'].companyShortName;
    this.entryType =  dataSelect['entryTypeId'];
    this.origin =  dataSelect['maintenanceOrigin'];
    this.descriptionWork =  dataSelect['descriptionWork'];
    this.observations =  dataSelect['observations'];
    this.observationCnd =  dataSelect['observationCnd'];
    this.conditionEmergency =  dataSelect['conditionEmergency'];
    this.observationEmergency =  dataSelect['observationEmergency'];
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
    if (this.typePanel == 'maneuvers' && isNullOrUndefined(this.purl)) {
      this.router.navigate(['/maneuvers']);
    } else {
      this.router.navigate([this.purl]);
    }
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
    if(indexConsignment != - 1) {
      this.dataGridReport[indexConsignment].flowConsignmentGroup.groupNumber = event.groupNumber;
    }
  }


  changeAutorizationOrLevelImpact(data: any, type: any, dataGrid: any, calendarDate) {
    this.dateResult = calendarDate;
    this.loadingScreenService.startLoading();
    this.openLockedAuthorization(data, dataGrid);
    type == 1 ? this.QuestionThree() : this.QuestionOne();
    this.updateOperativeLevelImpact();
  }

  openLockedAuthorization(data: any, dataGrid: any) {
    const consignmentSelected = dataGrid.filter((item) => item.id === data.id)[0];
    this.model.Id = data.id;
    this.model.Consecutive = data.consecutive;
    this.consignmentImpact.consignmentId = consignmentSelected.consecutive;
    this.consignmentImpact.recele = consignmentSelected.consignmentImpact.recele;
    this.consignmentImpact.operativeImpact = consignmentSelected.consignmentImpact.operativeImpact;
    this.consignmentImpact.operativeImpactManually = consignmentSelected.consignmentImpact.operativeImpactManually;
    this.consignmentImpact.lockedAuthorization = consignmentSelected.consignmentImpact.lockedAuthorization;
    this.consignmentImpact.lockedAuthorizationManually = consignmentSelected.consignmentImpact.lockedAuthorizationManually;
  }

  // Manejo de radiobutton de Impacto Operativo
  QuestionOne() {
    this.consignmentImpact.operativeImpact = !this.consignmentImpact.operativeImpact;
    this.consignmentImpact.operativeImpact ? this.consignmentImpact.operativeImpactManually = true : this.consignmentImpact.operativeImpactManually = false;
  }

  QuestionThree() {
    this.saveAuthorization = true;
    this.consignmentImpact.lockedAuthorization = !this.consignmentImpact.lockedAuthorization;
    this.consignmentImpact.lockedAuthorization ? this.consignmentImpact.lockedAuthorizationManually = true : this.consignmentImpact.lockedAuthorizationManually = false;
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
      // this.dateResult = new Date();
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
          if (!isNullOrUndefined(this.dataUrl)) 
          { this.updataDataGrid(data.consignments[data.consignments.findIndex(item => item.id == updatedData.consignmentId)]); }
        })
        .catch((error) => {
          const authorizationOrLevelImpact = this.saveAuthorization ? "autorización" : "impacto operativo";
          const message = "Se ha producido un error al guardar " + authorizationOrLevelImpact + " de la consignación " + updatedData.consignmentId;
          const typeMessage = 'error';
          this.sioAlert.userMessages(typeMessage, this.utilities.parseMessageServerInMessageUser(message));
          setTimeout(() => { this.loadingScreenService.stopLoading(); }, 1000);
        });
  }

  updataDataGrid(data){
    let dataUpdateIndex = this.dataGridReport.findIndex(item => item.id == data.id);
    this.dataGridReport[dataUpdateIndex].consignmentImpact = {...data.consignmentImpact};
    this.dataGridReport[dataUpdateIndex].flowConsignmentGroup = {...data.flowConsignmentGroup};
    this.dataGridReport = [...this.dataGridReport];
  }

  modalCreateManeuver(dataConsignment){
    this.createManeuver.showModal(dataConsignment);
  }

  newFlowEmit(event){
    let dataUpdateIndex = this.dataGridReport.findIndex(item => item.id == event.consignmentId);
    this.dataGridReport[dataUpdateIndex].flows =[...this.dataGridReport[dataUpdateIndex].flows, event];
    this.utilsSecuences.maneuverSecuence([this.dataGridReport[dataUpdateIndex]]);
    this.dataGridReport = [...this.dataGridReport];
  }

  redirectTo(dataConsignment,flow){
    const openLink = "/maneuverCore/maneuvers-edit/maneuvers/"+dataConsignment.id+"/"+flow.flowId+"/"+dataConsignment.flowConsignmentGroup.groupNumber+"/"+dataConsignment.actualStatus.id+"/"+this.utils.convertDateMMddAAAATwo(this.dateConsult);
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
