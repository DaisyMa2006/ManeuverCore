import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ModalFlowsComponent } from '@components/modal-flows/modal-flows.component';
import { AffectationViewModel } from '@models/affectation-view.model';
import { GridComponent } from '@syncfusion/ej2-angular-grids';
import { PageSettingsModel, SearchSettingsModel } from '@syncfusion/ej2-grids';
import utils from '@utils/utils';
import * as moment from 'moment';

declare var require: any;
const $ = require('jquery');

@Component({
  selector: 'affectations-view',
  templateUrl: './affectations-view.component.html',
  styleUrls: ['./affectations-view.component.scss']
})
export class AffectationsViewComponent implements OnInit {
  /**Input And Output */
  @Input() date;
  @Input() validated;
  @Input() dataGridReport;
  @Input() consigmentsFilter;
  @Input() tittleConsecutive;

  /**ViewChild's */
  @ViewChild('modalFlow') public modalFlow: ModalFlowsComponent;
  @ViewChild('grid') public grid: GridComponent;

  /**Configuration Grid */
  sortOptions = { columns: [{ field: 'date', direction: 'Ascending' }] };
  pageSettings: PageSettingsModel;
  searchSettings: SearchSettingsModel;
  filter: any;
  filterSettings: Object;

  /**Variables Globales */
  showAffectationsView: boolean = false;
  affectations: Array<AffectationViewModel> = [];
  affectationscopy: Array<AffectationViewModel> = [];
  utils = new utils();

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.setConfigurationsGrid();
    $('#modalFlows').draggable({ handle: '.modal-header' }); // Acciona drag a modal
  }

  setConfigurationsGrid() {
    let pageItems = ['Todos', 5, 10, 12, 20, 50, 100]
    this.pageSettings = { pageSizes: pageItems, pageSize: 100};
    this.searchSettings = { fields: ['consecutive'], operator: 'contains', ignoreCase: true };
    this.filter = { type: 'Excel' };
    this.filterSettings = { type: 'Excel' };
  }

  affectationsView(consignments) {
    this.affectations = [];
    consignments.forEach(consignment => {
      let affectations = consignment.affectations.filter(itemAffectation => moment(itemAffectation.scheduledStartDate).format('MM/DD/YYYY') == moment(this.date).format('MM/DD/YYYY') || 
        moment(itemAffectation.scheduledEndDate).format('MM/DD/YYYY') == moment(this.date).format('MM/DD/YYYY'));
      if(affectations.length > 0) {
        affectations.forEach(affectationItem => {
          let affectation = new AffectationViewModel();
          affectation.id = affectationItem.id;
          affectation.consignmentId = affectationItem.consignmentId;
          affectation.type = moment(affectationItem.scheduledStartDate).format('MM/DD/YYYY') == moment(this.date).format('MM/DD/YYYY') ? 'Inicio' : 'Fin';
          affectation.date = affectation.type == 'Inicio' ? affectationItem.scheduledStartDate : affectationItem.scheduledEndDate;
          affectation.flagColor = affectation.type == 'Inicio' ? affectationItem.flagStartColor : affectationItem.flagEndColor;
          affectation.affectationName = affectationItem.affectationType.value;
          affectation.details = affectationItem.aditionalInfo;
          if (affectationItem.aditionalInfo.endsWith(',') || affectationItem.aditionalInfo.startsWith(',')) {
            affectation.details = affectationItem.aditionalInfo.replace(/,/g, '');
          } else if (affectationItem.aditionalInfo.startsWith('-')) {
            affectation.details = affectationItem.aditionalInfo.replace('-,', '');
          } else {
            affectation.details = affectationItem.aditionalInfo;
          }
          affectation.elementId = affectationItem.elementId;
          affectation.elementTypeId = affectationItem.element.typeId;
          affectation.elementName = affectationItem.element.name;
          affectation.elementCompanyId = affectationItem.element.companyId;
          affectation.elementCompanyName = affectationItem.element.companyName;
          affectation.elementCompanyShortName = affectationItem.element.companyShortName;
          affectation.consignment = consignment;
          affectation.consignmentImpact = consignment.consignmentImpact;
          affectation.receleError = consignment.receleError;
          affectation.actualStatus = consignment.actualStatus;
          affectation.flowConsignmentGroup = consignment.flowConsignmentGroup;
          affectation.flows = consignment.flows;
          this.affectations.push(JSON.parse(JSON.stringify(affectation)));

          if(affectation.type == 'Inicio' && moment(affectationItem.scheduledEndDate).format('MM/DD/YYYY') == moment(this.date).format('MM/DD/YYYY')) {
            affectation.type = 'Fin';
            affectation.date = affectationItem.scheduledEndDate;
            affectation.flagColor = affectationItem.flagEndColor;
            this.affectations.push(JSON.parse(JSON.stringify(affectation)));
          }
        });
      }
    });
    this.affectationscopy = [...this.affectations];
  }

  openconsignmentReportModal(data) {
    let getObjectData = { panel: 'maneuvers', consignmentId: data.consecutive, data: encodeURIComponent(JSON.stringify(data)), dataGridReport: encodeURIComponent(JSON.stringify(this.dataGridReport)), dateConsult: this.consigmentsFilter };
    this.router.navigateByUrl("/maniobras/detalle-consignaciones", { state: getObjectData });
  }

  /**
 * redirecciona a flujos de maniobras en nueva pestaña
 * @param data 
 */
   redirectLinkManeuvers(data, flow) {
    let url = '/maniobras/maneuvers/' + data.id + '/' + flow.flowId + '/' + data.flowConsignmentGroup.groupNumber + '/' + data.actualStatus.id + '/' + this.utils.convertDateMMddAAAATwo(this.date);
    window.open(url, '_blank');
  }

  //Invocación a modal de flujos de maniobra
  modalFlows(flows, data, consecutive, groupNumber) {
    this.tittleConsecutive = groupNumber != 0 ? groupNumber : consecutive;
    this.modalFlow.panel = 'maneuvers';
    this.modalFlow.date = this.date;
    this.modalFlow.data = data;
    this.modalFlow.flows = flows;
  }

}
