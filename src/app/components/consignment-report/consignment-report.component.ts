import { Component, OnInit, Input, ViewChild } from '@angular/core';
import { GridComponent } from '@syncfusion/ej2-angular-grids';
import {
  PageSettingsModel,
  SearchSettingsModel,
  SelectionSettingsModel
} from '@syncfusion/ej2-angular-grids';
import utils from '../../utils/utils';
import { ActivatedRoute, Router } from '@angular/router';
import { ModalFlowsComponent } from '../modal-flows/modal-flows.component';
import UtilsSecuences from '../../utils/utilsSecuences';
import { isNullOrUndefined } from 'util';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { ConsigmentGroupsModel } from 'src/app/model/consignmentGroups.model';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';

import { ConsignmentGroupComponent } from '../consignment-group/consignment-group.component';

@Component({
  selector: 'consignment-report',
  templateUrl: './consignment-report.component.html',
  styleUrls: ['./consignment-report.component.css']
})
export class ConsignmentReportComponent implements OnInit {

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
    consignacionDetalle: 40,
    afectaciones: 290
  };
  public sortOptions = { columns: [{ field: 'scheduledStartDate', direction: 'Ascending' }] }

  @Input() dataGridReport;
  @Input() consigmentsFilter;
  @Input() dataConsignment;
  @ViewChild('gridReportConsignment') public gridReportConsignment: GridComponent;
  @ViewChild('gridDataAffectation') public gridDataAffectation: GridComponent;
  @ViewChild('modalFlow') public modalFlow: ModalFlowsComponent;
  @ViewChild('selectGroup') public $selectGroup: ConsignmentGroupComponent;
  typePanel: string;
  consignmentId: string;
  consignmentsfilter: any = [];
  data: any;
  dataGridReportN: Array<any> = [];
  dataFilter: any;
  purl: string;
  tittleConsecutive: any;
  dataUrl: any;
  validated: any[];
  dateConsult: any;

  constructor(
    private router: Router,
    private auth: AuthenticationService,
    ) { 
    this.dataUrl = this.router.getCurrentNavigation().extras.state;
  }

  ngOnInit() {
    this.validated = this.auth.objectPermissions();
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
    if (isNullOrUndefined(args.data.flag)) { this.utilsSecuences.asignationStructFlag([args.data]) }
    const dataFilter = this.dataConsultConsignment.filter(item => item.consecutive == args.data['consecutive']);
    this.dataConsignment = [args.data];
    this.dataAfectations = dataFilter[0].affectations;
    this.consecutiveConsignment = args.data['consecutive'];

    this.agent = args.data['element'].companyShortName;
    this.entryType = args.data['entryTypeId'];
    this.origin = args.data['maintenanceOrigin'];
    this.descriptionWork = args.data['descriptionWork'];
    this.observations = args.data['observations'];
    this.observationCnd = args.data['observationCnd'];
    this.conditionEmergency = args.data['conditionEmergency'];
    this.observationEmergency = args.data['observationEmergency'];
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

}
