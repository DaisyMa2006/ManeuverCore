import { Component, OnInit, Input, ViewChild, AfterViewInit } from '@angular/core';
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

@Component({
  selector: 'consignment-report',
  templateUrl: './consignment-report.component.html',
  styleUrls: ['./consignment-report.component.css']
})
export class ConsignmentReportComponent implements OnInit, AfterViewInit {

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
  typePanel: string;
  consignmentId: string;
  consignmentsfilter: any = [];
  data: any;
  dataGridReportN: Array<any> = [];
  dataFilter: any;
  purl: string;
  tittleConsecutive: any;

  constructor(private route: ActivatedRoute, private router: Router) { }
  ngAfterViewInit(): void {
    // const allSizes = this.getSizeContent();
  }

  ngOnInit() {
    this.pageSettings = { pageSizes: true, pageSize: 10 };
    this.searchSettings = { fields: ['consecutive'], operator: 'contains', ignoreCase: true };
    this.filterSettings = { type: 'Excel' };
    this.filter = { type: 'Excel' };
    this.selectionSettings = { mode: 'Both' };
    this.typePanel = this.route.snapshot.paramMap.get('panel');
    this.consignmentId = this.route.snapshot.paramMap.get('consignmentId');
    this.data = JSON.parse(decodeURIComponent(this.route.snapshot.paramMap.get('data')));
    if (isNullOrUndefined(this.data.flag)) { this.utilsSecuences.asignationStructFlag(this.data) }
    this.dataGridReportN = JSON.parse(decodeURIComponent(this.route.snapshot.paramMap.get('dataGridReport')));
    this.dataFilter = JSON.parse(decodeURIComponent(this.route.snapshot.paramMap.get('dataFilter')));
    this.purl = decodeURIComponent(this.route.snapshot.paramMap.get('purl'));
    if (this.data != null) {
      const dataConsignment: Array<any> = [this.data];
      const dataConsignmentEdit: Array<any> = [this.data[0]];
      if (this.purl != 'null') {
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
    if (this.typePanel == 'maneuvers' && this.purl == 'null') {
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

}
