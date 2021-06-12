import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { GridComponent } from '@syncfusion/ej2-angular-grids';
import { SelectionSettingsModel } from '@syncfusion/ej2-grids';
import { ActionService } from 'src/app/api/services/sio/action.service';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { ActionsModel } from 'src/app/model/Actions.model';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';
import Utils from 'src/app/utils/utils';
import { isNullOrUndefined } from 'util';
import Utilities from 'src/app/utils/utilities';
import { environment } from 'src/environments/environment';
import { DatePipe } from '@angular/common';

declare var require: any
var $ = require('jquery');

@Component({
  selector: 'additional-fields-unavailability',
  templateUrl: './additional-fields-unavailability.component.html',
  styleUrls: ['./additional-fields-unavailability.component.scss']
})
export class AdditionalFieldsUnavailabilityComponent implements OnInit {
  @ViewChild('gridActionsUnavailable', {static: false}) grid:GridComponent
  filterSettings;
  pageSettings;
  selectionSettings: SelectionSettingsModel;
  actionsUnavailable: Array<any> = [];
  dataGridAction: any;
  cardFiltersCollapsed: boolean = false;
  messageError = null;
  startDateFilter: any = new Date();
  endDateFilter: any = new Date();
  disabledButtonSearch : boolean = true;
  utils: any;
  utilities = new Utilities();
  action: ActionsModel;
  sioAlert: any;

  @Output() addActionAdditionalFields = new EventEmitter();
  

  constructor(
    private actionService: ActionService,
    private loadingScreenService: LoadingScreenService,
    private sioAlertService: SioAlertService,
    private datePipe: DatePipe
  ) { 
    this.utils = new Utils();
    this.sioAlert = new sioAlertMessage(sioAlertService);
  }

  ngOnInit() {
    this.filterSettings = { type: 'Excel' };
    // this.filterSettings = { mode: 'Immediate', immediateModeDelay: 500 };
    this.selectionSettings = { persistSelection: true, type: 'Single', checkboxOnly: false };
    this.pageSettings = { pageCount: 5 };
  }

  show(action) {
    this.clearFields();
    this.action = action;
    // this.panel = panel;
    const dataSearch = this.calculateDefaultFilters();
    this.getActionsByDates(dataSearch);
    $('#additionalFieldsUnavailability').modal('show');
    $('#additionalFieldsUnavailability').draggable({ handle: ".modal-header" });
  }

  calculateDefaultFilters() {
    this.startDateFilter = this.datePipe.transform(this.action.scheduledStartDate, 'MM/dd/yyyy') + ' 00:00';
    this.endDateFilter = !isNullOrUndefined(this.action.occurrenceTime) ? this.utils.convertDate(this.action.occurrenceTime) : this.utils.convertDate(this.action.scheduledStartDate);
    // this.endDateFilter = !isNullOrUndefined(this.action.occurrenceTime) ? 
    //   this.datePipe.transform(this.action.occurrenceTime, 'MM/dd/yyyy') :  
    //   this.datePipe.transform(this.action.scheduledStartDate, 'MM/dd/yyyy') + ' 23:59';
    this.disabledButtonSearch = isNullOrUndefined(this.startDateFilter) || isNullOrUndefined(this.endDateFilter) ? true : false;
    
    const dataSearch = {
      'dateFrom': this.utils.convertDate(this.startDateFilter), 
      'dateTo': this.utils.convertDate(this.endDateFilter),
      'statusIds': [
        environment.type_values.statusCreateAction,
        environment.type_values.statusApprovedAction,
        environment.type_values.statusEnEjecucionAction,
        environment.type_values.statusEjecutadaAction,
        environment.type_values.statusEditAction,
        environment.type_values.statusValidatedAction
      ],
      'actionTypeIds': [environment.indisponible],
      'limitTo': 10000
    };
    return dataSearch;
  }

  getActionsByDates(filtersToSearch) {
    this.loadingScreenService.startLoading();
    this.actionService.filterActions(filtersToSearch)
    .then((data) => {
      let dataConvertDates = data.filter(action => action.causeOperationalId == environment.eventCause);
      dataConvertDates = this.sortingByHighestDate(data);
      this.actionsUnavailable = dataConvertDates.map(item => {
        item.occurrenceTime = !isNullOrUndefined(item.occurrenceTime) ? this.utils.convertDateddMMyyyy(item.occurrenceTime) : item.occurrenceTime;
        // item.scheduledEndDate = this.utils.convertDateddMMyyyy(item.scheduledEndDate);
        return item
      });
      this.loadingScreenService.stopLoading();
    })
    .catch((err) => {
      this.loadingScreenService.stopLoading();
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(err));
    });
  }

  sortingByHighestDate(actions) {
    let utils = this.utils;
    actions.sort(function (a, b) {
        a = utils.convertDateToNumberWithHour(utils.convertDate(a.scheduledStartDate));
        b = utils.convertDateToNumberWithHour(b.scheduledStartDate);
        return b - a;
      });
    return actions;
  }

  searchActionsByDates() {
    if(this.utils.convertDateToNumberWithHour(this.startDateFilter) <= this.utils.convertDateToNumberWithHour(this.endDateFilter)) {
      this.messageError = null;
      
      const dataSearch = {
        'dateFrom': this.utils.convertDate(this.startDateFilter), 
        'dateTo': this.utils.convertDate(this.endDateFilter), 
        'statusIds': [
          environment.type_values.statusCreateAction,
          environment.type_values.statusApprovedAction,
          environment.type_values.statusEnEjecucionAction,
          environment.type_values.statusEjecutadaAction,
          environment.type_values.statusEditAction,
          environment.type_values.statusValidatedAction
        ],
        'actionTypeIds': [environment.indisponible],
        'limitTo': 10000
      };
      this.getActionsByDates(dataSearch);
    }else {
      this.messageError = 'La fecha final debe ser mayor a la inicial.';
      this.disabledButtonSearch = true;
    }
  }

  onchangeCheckAction(action) {
    if(!isNullOrUndefined(this.dataGridAction)) {
      if(this.dataGridAction.id == action.id) {
        this.dataGridAction = undefined;
        this.actionsUnavailable[this.actionsUnavailable.findIndex(item => item.id == action.id)].propertieCheck = false;
      }else {
        this.actionsUnavailable.forEach(item => {
          if(item.id == action.id) {
            item.propertieCheck = true;
          }else if(item.id == this.dataGridAction.id) {
            item.propertieCheck = false;
          }
        });
        action.propertieCheck = true;
        this.dataGridAction = action;
      }
    }else {
      action.propertieCheck = true;
      this.dataGridAction = action;
      this.actionsUnavailable[this.actionsUnavailable.findIndex(item => item.id == action.id)].propertieCheck = true;
    }
    this.actionsUnavailable = JSON.parse(JSON.stringify(this.actionsUnavailable));
  }

  valueChangeStartDate(event) {
    this.startDateFilter = event;
    this.disabledButtonSearch = isNullOrUndefined(this.startDateFilter) || isNullOrUndefined(this.endDateFilter) ? true : false;
  }

  valueChangeEndDate(event) {
    this.endDateFilter = event;
    this.disabledButtonSearch = isNullOrUndefined(this.startDateFilter) || isNullOrUndefined(this.endDateFilter) ? true : false;
  }

  addActionUnavailable() {
      this.addActionAdditionalFields.emit({"action": this.dataGridAction, "positionAction": this.action.position});
  }

  clearFields() {
    this.action = new ActionsModel();
    this.startDateFilter = null;
    this.endDateFilter = null;
    this.messageError = null;
    this.disabledButtonSearch = true;
    this.actionsUnavailable = [];
    this.dataGridAction = undefined;
  }

  collapseCardFilter(): void {
    this.cardFiltersCollapsed = !this.cardFiltersCollapsed;
  }

  /**
   * Agrega tipo de filtrado a compontente grid por columna
   * @param args captura eventos en grids
   */
   begin(args:any):void{
    if(args.requestType == "filtering" && !isNullOrUndefined(args.currentFilteringColumn)) {  
          args.columns.forEach(col => { col.operator = col.field != 'typeId' ? 'contains' : 'startswith'; });// set the “contains” operator for the columns
    }
  }

}
