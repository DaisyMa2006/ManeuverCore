import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { GridComponent } from '@syncfusion/ej2-angular-grids';
import { SelectionSettingsModel } from '@syncfusion/ej2-grids';
import { ActionService } from 'src/app/api/services/sio/action.service';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { ActionsModel } from 'src/app/model/Actions.model';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';
import Utils from 'src/app/utils/utils';
import Utilities from 'src/app/utils/utilities';
import { environment } from 'src/environments/environment';
import { DatePipe } from '@angular/common';
import {ElementsService} from '../../api/services/sio/elements.service';
import {SioAlertModel} from 'src/app/shared/model/sio-alert.model';

declare var require: any
var $ = require('jquery');

@Component({
  selector: 'additional-fields-unavailability',
  templateUrl: './additional-fields-unavailability.component.html',
  styleUrls: ['./additional-fields-unavailability.component.scss', "../../../../node_modules/@sio/utility-styleguide/sass/components/_cards.scss"],
})
export class AdditionalFieldsUnavailabilityComponent implements OnInit {
  @ViewChild('gridActionsUnavailable') grid:GridComponent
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
  maxDate;
  subSystemId: Array<any> = [];

  @Output() addActionAdditionalFields = new EventEmitter();
  

  constructor(
    private actionService: ActionService,
    private loadingScreenService: LoadingScreenService,
    private sioAlertService: SioAlertService,
    private elementsService: ElementsService,
    private datePipe: DatePipe
  ) { 
    this.utils = new Utils();
    this.sioAlert = new sioAlertMessage(sioAlertService);
  }

  ngOnInit() {
    this.filterSettings = { type: 'Excel' };
    this.selectionSettings = { persistSelection: true, type: 'Single', checkboxOnly: false };
    this.pageSettings = { pageCount: 5 };
  }

  show(action) {
    if (action.qualityScheme != "Stn" && action.qualityScheme != "Str"){
      const alertModel = new SioAlertModel(
        {
          type: "error",
          title: "",
          text: 'El activo ' + action.elementName + ' no hace parte del esquema de calidad del STN o STR'
        }
      );
      this.sioAlertService.alert(alertModel);
      return;
    }
    this.clearFields();
    this.action = action;
    const dataSearch = this.calculateFilters("showModal");
    this.subSystemId = [];
    if (this.action.qualityScheme == "Stn"){
      this.start(dataSearch);
    } else {
      this.elementsService.getSubsystems(this.action.elementId)
      .then((subSystems) => {
        if (subSystems.length > 0 && subSystems[0].elements)
          subSystems[0].elements.forEach(item => {this.subSystemId.push(item.id)});
        this.start(dataSearch);
      })
      .catch((err) => {
        this.loadingScreenService.stopLoading();
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(err));
      });  
    }
  }

  start(dataSearch) {
    this.getActionsByDates(dataSearch);
    $('#additionalFieldsUnavailability').modal('show');
    $('#additionalFieldsUnavailability').draggable({ handle: ".modal-header" });
  }

  calculateFilters(callMethod) {
    if(callMethod =="showModal") {
      this.startDateFilter = new Date(this.datePipe.transform(this.action.scheduledStartDate, 'MM/dd/yyyy') + ' 00:00');
      this.endDateFilter = this.maxDate = !this.utilities.isNullOrUndefined(this.action.occurrenceTime) ? new Date(this.utils.convertDate(this.action.occurrenceTime)) : new Date(this.utils.convertDate(this.action.scheduledStartDate));
    }
    this.disabledButtonSearch = this.utilities.isNullOrUndefined(this.startDateFilter) || this.utilities.isNullOrUndefined(this.endDateFilter) ? true : false;
    
    return {
      'dateFrom': this.utils.convertDate(this.startDateFilter),
      'dateTo': this.utils.convertDate(this.endDateFilter),
      'statusIds': [
        environment.type_values.statusApprovedAction,
        environment.type_values.statusEnEjecucionAction,
        environment.type_values.statusEjecutadaAction,
        environment.type_values.statusEditAction,
        environment.type_values.statusValidatedAction
      ],
      'actionTypeIds': [
        environment.indisponible,
        environment.type_values.disponible
      ],
      'limitTo': 10000,
      sourceCND : true
    };
  }

  getActionsByDates(filtersToSearch) {
    this.loadingScreenService.startLoading();
    this.actionService.filterActions(filtersToSearch)
    .then((data) => {
      let dataConvertDates = this.sortingByLessDate(data.filter(action => action.qualityScheme == this.action.qualityScheme && !this.subSystemId.includes(action.elementId)));
      this.actionsUnavailable = this.mapElementsUnavailable(dataConvertDates)
      this.loadingScreenService.stopLoading();
    })
    .catch((err) => {
      this.loadingScreenService.stopLoading();
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(err));
    });
  }

  mapElementsUnavailable(data) {
    let unavailableActions = data.filter(itemActionUnavailable => itemActionUnavailable.actionTypeId == environment.indisponible);
    let availableActions = data.filter(itemActionUnavailable => itemActionUnavailable.actionTypeId == environment.type_values.disponible);
    return unavailableActions.map(action => {
      let actionEndDateItem = null;
      if(availableActions.length > 0) {
        let dateFilter = !this.utilities.isNullOrUndefined(action.occurrenceTime) ? action.occurrenceTime : action.scheduledStartDate;
        actionEndDateItem = availableActions.find(item => ((!this.utilities.isNullOrUndefined(item.occurrenceTime) && item.occurrenceTime >= dateFilter) || (!this.utilities.isNullOrUndefined(item.scheduledStartDate) && item.scheduledStartDate >= dateFilter)) && item.elementId == action.elementId);
      }
      return {
        id: action.id,
        startDate: !this.utilities.isNullOrUndefined(action.occurrenceTime) ? this.utils.convertDateddMMyyyy(action.occurrenceTime) : this.utils.convertDateddMMyyyy(action.scheduledStartDate), 
        endDate: !this.utilities.isNullOrUndefined(actionEndDateItem) ? !this.utilities.isNullOrUndefined(actionEndDateItem.occurrenceTime) ? this.utils.convertDateddMMyyyy(actionEndDateItem.occurrenceTime) :  this.utils.convertDateddMMyyyy(action.scheduledStartDate): null, 
        elementName: action.elementName,
        elementId: action.elementId,
        elementTypeId: action.elementTypeId,
        detail: action.causeOrigin, 
        statusValue: action.statusType.value, 
        statusId: action.statusTypeId
      };
    });
  }

  sortingByLessDate(actions) {
    let utils = this.utils;
    actions.sort(function (a, b) {
        a = utils.convertDateToNumberWithHour(utils.convertDate(a.scheduledStartDate));
        b = utils.convertDateToNumberWithHour(b.scheduledStartDate);
        return a - b;
      });
    return actions;
  }

  searchActionsByDates() {
    if(this.utils.convertDateToNumberWithHour(this.startDateFilter) <= this.utils.convertDateToNumberWithHour(this.endDateFilter)) {
      this.messageError = null;
      const dataSearch = this.calculateFilters("buttonSearch");
      this.getActionsByDates(dataSearch);
    }else {
      this.messageError = 'La fecha final debe ser mayor a la inicial.';
      this.disabledButtonSearch = true;
    }
  }

  onchangeCheckAction(action) {
    if(!this.utilities.isNullOrUndefined(this.dataGridAction)) {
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
    this.startDateFilter = this.datePipe.transform(event, 'MM/dd/yyyy HH:mm') > this.maxDate ? new Date(this.startDateFilter) : event;
    this.disabledButtonSearch = this.utilities.isNullOrUndefined(this.startDateFilter) || this.utilities.isNullOrUndefined(this.endDateFilter) ? true : false;
  }

  valueChangeEndDate(event) {
    this.endDateFilter = this.datePipe.transform(event, 'MM/dd/yyyy HH:mm') > this.maxDate ? new Date(this.endDateFilter) : event;
    this.disabledButtonSearch = this.utilities.isNullOrUndefined(this.startDateFilter) || this.utilities.isNullOrUndefined(this.endDateFilter) ? true : false;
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
    if(args.requestType == "filtering" && !this.utilities.isNullOrUndefined(args.currentFilteringColumn)) {  
          args.columns.forEach(col => { col.operator = col.field != 'typeId' ? 'contains' : 'startswith'; });// set the “contains” operator for the columns
    }
  }

}
