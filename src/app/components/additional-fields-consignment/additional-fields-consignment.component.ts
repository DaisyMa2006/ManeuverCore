import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { GridComponent } from '@syncfusion/ej2-angular-grids';
import { SelectionSettingsModel } from '@syncfusion/ej2-grids';
import * as moment from 'moment';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { ActionsServiceEvent } from 'src/app/events/actions.service.Event';
import { ActionsModel } from 'src/app/model/Actions.model';
import { SioAlertModel } from 'src/app/shared/model/sio-alert.model';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import  sioAlertMessage  from 'src/app/utils/template/sioAlertMessage';
import Utils from 'src/app/utils/utils';
import Utilities from 'src/app/utils/utilities';

declare var require: any
var $ = require('jquery');
@Component({
  selector: 'additional-fields-consignment',
  templateUrl: './additional-fields-consignment.component.html',
  styleUrls: ['./additional-fields-consignment.component.scss', "../../../../node_modules/@sio/utility-styleguide/sass/components/_cards.scss"]
})
export class AdditionalFieldsConsignmentComponent implements OnInit {
  @ViewChild('gridConsignments') grid:GridComponent
  filterSettings;
  pageSettings;
  selectionSettings: SelectionSettingsModel;
  consignments: Array<any> = [];
  dataGridConsignment: any;
  utils: any;
  startDateFilter: Date;
  endDateFilter: Date;
  minStartDate: Date;
  action: ActionsModel;
  cardFiltersCollapsed: boolean = false;
  messageError = null;
  disabledButtonSearch : boolean = true;
  panel;
  utilities = new Utilities();
  private sioAlert;

  @Output() addConsignmentAdditionalFields = new EventEmitter();

  constructor(
    private maneuversService: ManeuversService,
    private loadingScreenService: LoadingScreenService,
    private sioAlertService: SioAlertService,
    private actionsServiceEvent: ActionsServiceEvent,
    ) { 
    this.sioAlert = new sioAlertMessage(sioAlertService);
    this.utils = new Utils();
  }

  ngOnInit() {
    this.filterSettings = { type: 'Excel' };
    this.selectionSettings = { persistSelection: true, type: 'Single', checkboxOnly: false };
    this.pageSettings = { pageCount: 5 };
  }

  show(action, panel) {
    this.clearFields();
    this.action = action;
    this.panel = panel;
    const dataSearch = this.calculateDefaultFilter(); 
    this.getConsignmentsByDates(dataSearch);
    $('#additionalFieldsConsignment').modal('show');
    $('#additionalFieldsConsignment').draggable({ handle: ".modal-header" });
  }

  calculateDefaultFilter() {
    let dateConsult = !this.utilities.isNullOrUndefined(this.action.instructionTime) ? this.action.instructionTime :  this.action.scheduledStartDate
    let startDate = new Date(dateConsult);
    let endDate = new Date(dateConsult);
    this.startDateFilter = new Date(startDate.setDate(startDate.getDate() - 1));
    this.minStartDate = moment(moment(this.startDateFilter).subtract('1', 'month')).toDate();
    this.endDateFilter = new Date(endDate.setDate(endDate.getDate() + 1));
    this.disabledButtonSearch = this.utilities.isNullOrUndefined(this.startDateFilter) || this.utilities.isNullOrUndefined(this.endDateFilter) ? true : false;
    
    return {
      'startDate': this.utils.convertDate(this.startDateFilter), 
      'endDate': this.utils.convertDate(this.endDateFilter), 
      'element': this.action.elementId
    };
  }

  getConsignmentsByDates(filters) {
    this.loadingScreenService.startLoading();
    this.maneuversService.getConsignmentsByDate(filters)
    .then((data) => {
      let dataConvertDates = this.sortingByHighestDate(data);
      this.consignments = dataConvertDates.map(item => {
        item.scheduledStartDate = this.utils.convertDateddMMyyyy(item.scheduledStartDate);
        item.scheduledEndDate = this.utils.convertDateddMMyyyy(item.scheduledEndDate);
        return item
      });
      this.consignments = this.filterConsigments(this.consignments );
      this.loadingScreenService.stopLoading();
    })
    .catch((err) => {
      this.loadingScreenService.stopLoading();
      const mns = "error: (" + err.status + ": " + err.statusText + ")";
        const alertModel = new SioAlertModel(
          {
            type: "error",
            title: "",
            text: mns
          }
        );
        this.sioAlertService.alert(alertModel);
    });
  }

  filterConsigments(consignments){    
    let occurenceValue = moment(this.utilities.setDateWithFormat(this.action.occurrenceTime, 'DD/MM/YYYY HH:mm', 'MM/DD/YYYY HH:mm')).toDate().getTime();
    return consignments.filter(consigment =>
      moment(this.utilities.setDateWithFormat(consigment.scheduledStartDate, 'DD/MM/YYYY HH:mm', 'MM/DD/YYYY HH:mm')).toDate().getTime() <= occurenceValue
      && occurenceValue <= moment(this.utilities.setDateWithFormat(consigment.scheduledEndDate, 'DD/MM/YYYY HH:mm', 'MM/DD/YYYY HH:mm')).toDate().getTime()
      );
  }

  sortingByHighestDate(consignments) {
    let utils = this.utils;
    consignments.sort(function (a, b) {
        a = utils.convertDateToNumberWithHour(utils.convertDate(a.scheduledStartDate));
        b = utils.convertDateToNumberWithHour(b.scheduledStartDate);
        return b - a;
      });
    return consignments;
  }

  onchangeCheckConsignment(consignment) {
    if(!this.utilities.isNullOrUndefined(this.dataGridConsignment)) {
      if(this.dataGridConsignment.id == consignment.id) {
        this.dataGridConsignment = undefined;
        this.consignments[this.consignments.findIndex(item => item.id == consignment.id)].propertieCheck = false;
      }else {
        this.consignments.forEach(item => {
          if(item.id == consignment.id) {
            item.propertieCheck = true;
          }else if(item.id == this.dataGridConsignment.id) {
            item.propertieCheck = false;
          }
        });
        consignment.propertieCheck = true;
        this.dataGridConsignment = consignment;
      }
    }else {
      consignment.propertieCheck = true;
      this.dataGridConsignment = consignment;
      this.consignments[this.consignments.findIndex(item => item.id == consignment.id)].propertieCheck = true;
    }
    this.consignments = JSON.parse(JSON.stringify(this.consignments));
  }

  valueChangeStartDate(event) {
    this.startDateFilter = moment(event).isBefore(this.minStartDate) ? new Date(this.minStartDate) : event;
    this.disabledButtonSearch = this.utilities.isNullOrUndefined(this.startDateFilter) || this.utilities.isNullOrUndefined(this.endDateFilter) ? true : false;
  }

  valueChangeEndDate(event) {
    this.endDateFilter = event;
    this.disabledButtonSearch = this.utilities.isNullOrUndefined(this.startDateFilter) || this.utilities.isNullOrUndefined(this.endDateFilter) ? true : false;
  }

  searchConsignmentsByDates() {
    if(this.utils.convertDateToNumberWithHour(this.startDateFilter) <= this.utils.convertDateToNumberWithHour(this.endDateFilter)) {
      this.messageError = null;
      
      const dataSearch = {
        'startDate': this.utils.convertDate(this.startDateFilter), 
        'endDate': this.utils.convertDate(this.endDateFilter), 
        'element': this.action.elementId
      };
      this.getConsignmentsByDates(dataSearch);
    }else {
      this.messageError = 'La fecha final debe ser mayor a la inicial.';
      this.disabledButtonSearch = true;
    }
  }

  addConsignment() {
    if(!this.utilities.isNullOrUndefined(this.panel)) {
      this.addConsignmentAdditionalFields.emit({"consignment": this.dataGridConsignment, "positionAction": this.action.position});
    }else {
      this.actionsServiceEvent.aditionalFields({"consignment": this.dataGridConsignment, "positionAction": this.action.position});
    }
  }

  clearFields() {
    this.action = new ActionsModel();
    this.startDateFilter = null;
    this.endDateFilter = null;
    this.minStartDate = null;
    this.consignments = [];
    this.dataGridConsignment = undefined;
    this.messageError = null;
    this.disabledButtonSearch = true;
  }

  collapseCardFilter(): void {
    this.cardFiltersCollapsed = !this.cardFiltersCollapsed;
  }

  /**
   * Agrega tipo de filtrado a compontente grid por columna
   * @param args captura eventos en grids
   */
  begin(args:any):void{
    if(args.requestType == "filtering" && !this.utilities.isNullOrUndefined(args.currentFilteringColumn)) {
          args.columns.forEach(col => { col.operator = col.field != 'typeId' ? 'contains' : 'startswith'; });// set the “contains” operator for the columns
    }
  }

}
