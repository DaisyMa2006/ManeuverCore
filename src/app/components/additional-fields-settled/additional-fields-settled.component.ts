import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { GridComponent } from '@syncfusion/ej2-angular-grids';
import { SelectionSettingsModel } from '@syncfusion/ej2-grids';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { ActionsModel } from 'src/app/model/Actions.model';
import { SioAlertModel } from 'src/app/shared/model/sio-alert.model';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import Utils from 'src/app/utils/utils';
import Utilities from 'src/app/utils/utilities';

declare var require: any
var $ = require('jquery');

@Component({
  selector: 'additional-fields-settled',
  templateUrl: './additional-fields-settled.component.html',
  styleUrls: ['./additional-fields-settled.component.scss', "../../../../node_modules/@sio/utility-styleguide/sass/components/_cards.scss"]
})
export class AdditionalFieldsSettledComponent implements OnInit {
  @ViewChild('gridSettled') grid:GridComponent
  filterSettings;
  pageSettings;
  selectionSettings: SelectionSettingsModel;
  settledNumbers: Array<any> = [];
  dataSelected: any;
  utils: any;
  startDateFilter: any;
  endDateFilter: any;
  action: ActionsModel;
  cardFiltersCollapsed: boolean = false;
  messageError = null;
  disabledButtonSearch : boolean = true;
  utilities = new Utilities();

  @Output() addSettledNumberOfAdditionalFields = new EventEmitter();

  constructor(
    private maneuversService: ManeuversService,
    private loadingScreenService: LoadingScreenService,
    private sioAlertService: SioAlertService,
  ) { 
    this.utils = new Utils();
  }

  ngOnInit() {
    this.filterSettings = { type: 'Excel' };
    this.selectionSettings = { persistSelection: true, type: 'Single', checkboxOnly: false };
    this.pageSettings = { pageCount: 5 };
  }

  show(action) {
    this.clearFields();
    this.action = action;
    const dataSearch = this.calculateDefaultFilter();
    this.getSettledNumbersByDates(dataSearch);
    $('#additionalFieldsSettled').modal('show');
    $('#additionalFieldsSettled').draggable({ handle: ".modal-header" });
  }

  calculateDefaultFilter() {
    let startDate = new Date();
    this.startDateFilter = new Date(startDate.setDate(startDate.getDate() - 30));
    this.endDateFilter = new Date();
    this.disabledButtonSearch = this.utilities.isNullOrUndefined(this.startDateFilter) || this.utilities.isNullOrUndefined(this.endDateFilter) ? true : false;

    return {
      'startDate': this.utils.convertDate(this.startDateFilter), 
      'endDate': this.utils.convertDate(this.endDateFilter),
    };
  }

  getSettledNumbersByDates(filters) {
    this.loadingScreenService.startLoading();
    this.maneuversService.getRadicadosByDate(filters)
    .then((data) => {
      let dataConvertDates = this.sortingByHighestDate(data);
      this.settledNumbers = dataConvertDates.map(item => {item.date = this.utils.convertDateddMMyyyy(item.date); return item});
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

  sortingByHighestDate(settledNumbers) {
    let utils = this.utils;
    settledNumbers.sort(function (a, b) {
        a = utils.convertDateToNumberWithHour(utils.convertDate(a.date));
        b = utils.convertDateToNumberWithHour(b.date);
        return b - a;
      });
    return settledNumbers;
  }

  onchangeCheckSettledNumber(settledNumber) {
    if(!this.utilities.isNullOrUndefined(this.dataSelected)) {
      if(this.dataSelected.number == settledNumber.number) {
        this.dataSelected = undefined;
        this.settledNumbers[this.settledNumbers.findIndex(item => item.number == settledNumber.number)].propertieCheck = false;
      }else {
        this.settledNumbers.forEach(item => {
          if(item.number == settledNumber.number) {
            item.propertieCheck = true;
          }else if(item.number == this.dataSelected.number) {
            item.propertieCheck = false;
          }
        });
        settledNumber.propertieCheck = true;
        this.dataSelected = settledNumber;
      }
    }else {
      settledNumber.propertieCheck = true;
      this.dataSelected = settledNumber;
      this.settledNumbers[this.settledNumbers.findIndex(item => item.number == settledNumber.number)].propertieCheck = true;
    }
    this.settledNumbers = JSON.parse(JSON.stringify(this.settledNumbers));
  }

  valueChangeStartDate(event) {
    this.startDateFilter = event;
    this.disabledButtonSearch = this.utilities.isNullOrUndefined(this.startDateFilter) || this.utilities.isNullOrUndefined(this.endDateFilter) ? true : false;
  }

  valueChangeEndDate(event) {
    this.endDateFilter = event;
    this.disabledButtonSearch = this.utilities.isNullOrUndefined(this.startDateFilter) || this.utilities.isNullOrUndefined(this.endDateFilter) ? true : false;
  }

  searchSettledByDates() {
    if(this.utils.convertDateToNumberWithHour(this.startDateFilter) <= this.utils.convertDateToNumberWithHour(this.endDateFilter)) {
      this.messageError = null;
      const dataSearch = {
        'startDate': this.utils.convertDate(this.startDateFilter), 
        'endDate': this.utils.convertDate(this.endDateFilter),
      };
      this.getSettledNumbersByDates(dataSearch);
    }else {
      this.messageError = 'La fecha final debe ser mayor a la inicial.';
      this.disabledButtonSearch = true;
    }
  }

  addSettledNumber() {
    this.addSettledNumberOfAdditionalFields.emit({"settledNumber": this.dataSelected, "positionAction": this.action.position});
  }

  clearFields() {
    this.action = new ActionsModel();
    this.startDateFilter = null;
    this.endDateFilter = null;
    this.settledNumbers = [];
    this.dataSelected = undefined;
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
