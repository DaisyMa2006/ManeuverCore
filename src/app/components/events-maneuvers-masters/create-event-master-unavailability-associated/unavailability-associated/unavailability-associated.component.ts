import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';
import * as moment from 'moment';
import { ActionService } from 'src/app/api/services/sio/action.service';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { environment } from 'src/environments/environment';
import Utilities from 'src/app/utils/utilities';
import { SioNotification } from 'src/app/shared/interface/notification.interface';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import { GridComponent, SelectionSettingsModel } from '@syncfusion/ej2-angular-grids';
import { DatetimeComponent } from '@components/datetime/datetime.component';

@Component({
  selector: 'unavailability-associated',
  templateUrl: './unavailability-associated.component.html',
  styleUrls: ['./unavailability-associated.component.scss']
})
export class UnavailabilityAssociatedComponent implements OnInit {
  @Input() allElements;
  @Input() actionsEvent;
  @Input() allCneZones:  Array<any> = [];
  @Output() addActionUnavailable = new EventEmitter();
  
  /**Define propiedades en modal */
  @ViewChild('modalAddUnavailability', { static: false }) public modalAddUnavailability: DialogComponent;
  @ViewChild('dateRealStart', { static: false }) public dateRealStart: DatetimeComponent;
  @ViewChild('dateRealEnd', { static: false }) public dateRealEnd: DatetimeComponent;
  @ViewChild('gridActionsUnavailable') grid:GridComponent;
  public widthModalAddUnavailability = '70%';
  public animationSettingsModalAddUnavailability = { effect: 'None' };
  public showCloseIconModalAddUnavailability = true;
  public position: object = { X: 'center', Y: 'top' };
  public isModalAddUnavailability: boolean = true;
  public titleModal = 'Agregar eventos';

  /**Define propiedades de la grid */
  filterSettings;
  pageSettings;
  selectionSettings: SelectionSettingsModel;
  public formatoptions: Object;

  /**Define variables globales */
  cardFiltersCollapsed: boolean = false;
  startDateFilter: any = new Date();
  endDateFilter: any = new Date();
  disabledButtonSearch : boolean = true;
  messageError = null;
  actionsUnavailable: Array<any> = [];
  startSearchDate: Date = new Date();
  endSearchDate: Date = new Date();
  dataGridAction: any;
  utilities = new Utilities();
  sioAlert: any;  
  public editSettings: Object; 
  availableActionsByElement: Array<any> = [];
  noOpeActionsByElement: Array<any> = [];
  finNoOpeActionsByElement: Array<any> = [];
  allCneElements: Array<any> = [];
  causeEventMaster: string;

  constructor(
    private loadingScreenService: LoadingScreenService,
    private actionService: ActionService,
    private sioAlertService: SioAlertService) { }

  ngOnInit(): void {
    this.allElements = [];
    this.filterSettings = { type: 'Excel' };
    this.selectionSettings = { persistSelection: false, type: 'Single', checkboxOnly: true, mode:'Row' };
    this.pageSettings = { pageSize: 5 };
    this.formatoptions = { type: 'dateTime', format: 'dd/MM/y HH:mm' };
    this.editSettings = { allowDeleting: true };
  }

  showModal(starZone: Date, endDate: Date, cause: string) {
    this.clearFields(); 
    this.setAllCneElements();     
    this.startSearchDate = starZone;
    this.endSearchDate = endDate;
    this.causeEventMaster = cause;
    const dataSearch = this.calculateFilters("showModal");
    this.getActionsByDates(dataSearch); 
    this.modalAddUnavailability.width = '1140px';    
    this.modalAddUnavailability.show();
  }

  calculateFilters(callMethod) {
    if(callMethod =="showModal") {
      this.startDateFilter = moment(moment(this.startSearchDate).format('MM/DD/YYYY') +  ' 00:00');
      this.endDateFilter = moment(moment(this.endSearchDate).format('MM/DD/YYYY') + ' 23:59');
      this.dateRealStart.setValue(this.startDateFilter.toDate());
      this.dateRealEnd.setValue(this.endDateFilter.toDate());
    }
    this.disabledButtonSearch = this.utilities.isNullOrUndefined(this.startDateFilter) || this.utilities.isNullOrUndefined(this.endDateFilter) ? true : false;
    
    return {
      'dateFrom': moment(this.startDateFilter).format('MM/DD/YYYY HH:mm'),
      'dateTo': moment(this.endDateFilter).format('MM/DD/YYYY HH:mm'),
      'statusIds': [
        environment.type_values.statusValidatedAction
      ],
      'actionTypeIds': [
        environment.indisponible,   
        environment.type_values.disponible,
        environment.type_values.noOperativo,
        environment.type_values.finalizaNoOperativo
      ],
      'limitTo': 10000,
      sourceCND : false,
      sourceAgents: true
    };
  }

  getActionsByDates(filtersToSearch) {
    this.loadingScreenService.startLoading();
    this.actionService.filterActions(filtersToSearch)
    .then((data) => {  
      let mappedActions = this.mapElementsUnavailable(data);    
      this.actionsUnavailable = this.utilities.filterActions(mappedActions,this.allCneElements, this.actionsEvent); 
      this.loadingScreenService.stopLoading();
    })
    .catch((error) => {
      this.loadingScreenService.stopLoading();
      this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    });
  }

  mapElementsUnavailable(data) {
    if(environment.causeTypeElementMaster.eventInStn == this.causeEventMaster || environment.causeTypeElementMaster.eventInStr == this.causeEventMaster){
      let qualityScheme = environment.causeTypeElementMaster.eventInStn == this.causeEventMaster ? 'Stn' : 'Str';
      data = data.filter(itemQualityScheme => itemQualityScheme.qualityScheme == qualityScheme);
    }
    let unavailableActions = data.filter(itemActionUnavailable => itemActionUnavailable.actionTypeId == environment.indisponible);
    let availableActions = data.filter(itemActionUnavailable => itemActionUnavailable.actionTypeId == environment.type_values.disponible);
    let noOpeActions = data.filter(itemActionUnavailable => itemActionUnavailable.actionTypeId == environment.type_values.noOperativo);
    let finNoOpeActions = data.filter(itemActionUnavailable => itemActionUnavailable.actionTypeId == environment.type_values.finalizaNoOperativo);
    let actionsGrid = unavailableActions.map(action => {
      let dateFilter = !this.utilities.isNullOrUndefined(action.occurrenceTime) ? action.occurrenceTime : action.scheduledStartDate; 
      let actionEndDateItem = null;
      if(availableActions.length > 0) {
        actionEndDateItem = availableActions.find(item => (!this.utilities.isNullOrUndefined(item.occurrenceTime) ? item.occurrenceTime >= dateFilter : !this.utilities.isNullOrUndefined(item.scheduledStartDate) ? item.scheduledStartDate >= dateFilter : false) && item.elementId == action.elementId);    
        if (!this.utilities.isNullOrUndefined(actionEndDateItem)){
          this.availableActionsByElement.push({idUnavailableAction : action.id, availableAction: actionEndDateItem});
        }       
      }
      if(noOpeActions.length > 0) {
        noOpeActions = [...this.utilities.sortingByLessDate(noOpeActions,'occurrenceTime')];
        var noOpeElement = noOpeActions.filter(item => item.elementCausingId == action.elementId && item.occurrenceTime >= dateFilter 
          && (this.utilities.isNullOrUndefined(actionEndDateItem) || item.occurrenceTime <= actionEndDateItem.occurrenceTime));     
        if(noOpeElement.length > 0) {
          noOpeElement.forEach(i => { this.noOpeActionsByElement.push({idUnavailableAction : action.id, noOperative: i})}); 
        }
        if(finNoOpeActions.length > 0 ) {
          finNoOpeActions = [...this.utilities.sortingByLessDate(finNoOpeActions,'occurrenceTime')];
          var finNoOpeElement = finNoOpeActions.filter(z => noOpeElement.find(y => y.occurrenceTime >= dateFilter && y.elementId == z.elementId && z.occurrenceTime >= y.occurrenceTime 
            && (this.utilities.isNullOrUndefined(actionEndDateItem) || z.occurrenceTime <= actionEndDateItem.occurrenceTime)) !== undefined );
          if(finNoOpeElement.length > 0 ){
            finNoOpeElement.forEach(i => { this.finNoOpeActionsByElement.push({idUnavailableAction : action.id, finNoOperative: i})}); 
          }
        }
      }
      return this.mapToActionModel(action, actionEndDateItem);
    });
    return actionsGrid;
  }

  mapToActionModel(action, actionEndDateItem){
    return  {
      id: action.id,
      startDate: !this.utilities.isNullOrUndefined(action.occurrenceTime) ? action.occurrenceTime : action.scheduledStartDate, 
      endDate: !this.utilities.isNullOrUndefined(actionEndDateItem) ? !this.utilities.isNullOrUndefined(actionEndDateItem.occurrenceTime) ? actionEndDateItem.occurrenceTime :  action.scheduledStartDate : null, 
      elementName: action.elementName,
      elementId: action.elementId,
      elementTypeId: action.elementTypeId,
      detail: this.getDetail(action), 
      statusValue: action.statusType.value, 
      statusId: action.statusTypeId,
      actionTypeName: action.actionType.value,
      elementCompanyId : action.elementCompanyId,
      elementCompanyShortName : action.elementCompanyShortName,
      occurrenceTime : action.occurrenceTime
    };
  }

  getDetail(action): string{
    if(this.utilities.isNullOrUndefined (action.causeOrigin)){
      return this.utilities.isNullOrUndefined(action.causeOperational) ? '' : action.causeOperational.description ;
    }
    else{
      return action.causeOrigin;
    }     
  }

  valueChangeStartDate(event) {
    if (!this.utilities.isNullOrUndefined(event)) {
    this.startDateFilter = event;
    this.dateRealStart.setValue(event);
    this.disabledButtonSearch = this.utilities.isNullOrUndefined(this.startDateFilter) || this.utilities.isNullOrUndefined(this.endDateFilter);
    if(moment(this.endDateFilter).isSameOrBefore(moment(this.startDateFilter))){
      this.endDateFilter = this.dateRealStart;
      this.dateRealEnd.setValue(event);
    }
    }
  }

  valueChangeEndDate(event) {
    if (!this.utilities.isNullOrUndefined(event)) {
    this.endDateFilter = event;
    this.dateRealEnd.setValue(event);
    this.disabledButtonSearch = this.utilities.isNullOrUndefined(this.startDateFilter) || this.utilities.isNullOrUndefined(this.endDateFilter);
    }
  }

  searchActionsByDates() {
    if(moment(this.startDateFilter).isSameOrBefore(this.endDateFilter)) {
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

  addAction() {
    let availableAction = this.availableActionsByElement.find(item => item.idUnavailableAction == this.dataGridAction.id); 
    let noOpeActions = this.noOpeActionsByElement.filter((item, index, self) =>
      item.idUnavailableAction == this.dataGridAction.id &&
      self.findIndex(i => i.noOperative.id === item.noOperative.id) === index
    );
    let finNoOpeActions = this.finNoOpeActionsByElement.filter((item, index, self) => 
      item.idUnavailableAction == this.dataGridAction.id &&
      self.findIndex(i => i.finNoOperative.id === item.finNoOperative.id) === index
    ); 
    let actionToemit = [this.dataGridAction];
    if (!this.utilities.isNullOrUndefined(availableAction)){
      let action = this.mapToActionModel(availableAction.availableAction,null);
      actionToemit.push(action);
    }
    if(noOpeActions.length > 0){
      noOpeActions.forEach(item => {
        let action = this.mapToActionModel(item.noOperative,null);
        actionToemit.push(action);
      });
    }
    if(finNoOpeActions.length > 0){
      finNoOpeActions.forEach(item => {
        let action = this.mapToActionModel(item.finNoOperative,null);
        actionToemit.push(action);
      });
    }
    this.addActionUnavailable.emit(actionToemit);
    this.grid.clearFiltering();
    this.closeModal();
  }

  clearFields() {
    this.grid.clearFiltering();
    this.actionsUnavailable = [];
    this.startDateFilter = null;
    this.endDateFilter = null;
    this.messageError = null;
    this.disabledButtonSearch = true;
    this.actionsUnavailable = [];
    this.dataGridAction = undefined;
    this.availableActionsByElement = [];
    this.noOpeActionsByElement = [];
    this.finNoOpeActionsByElement = [];
  }

  closeModal() {
    this.grid.clearFiltering();
    this.modalAddUnavailability.hide();
  }

  collapseCardFilter(): void {
    this.cardFiltersCollapsed = !this.cardFiltersCollapsed;
  }

  userMessages(type, message) {
    let notifications: SioNotification = new SioNotification();
    notifications.Message = message;
    notifications.Type = type;
    this.sioAlertService.notifications(notifications);
  }  

  setAllCneElements(){
    let localAllCneElements = [];

    this.allCneZones.forEach(cneZone => { 
      if(cneZone.elements.length > 0){
        localAllCneElements = localAllCneElements.concat(cneZone.elements.map(element => {
          return {
            statusTypeId: cneZone.statusTypeId,
            startDate: cneZone.startDate,
            endDate:  cneZone.endDate,
            elementId: element.elementId          
          }
        }));
      }
    });

    this.allCneElements = localAllCneElements;
  }
}
