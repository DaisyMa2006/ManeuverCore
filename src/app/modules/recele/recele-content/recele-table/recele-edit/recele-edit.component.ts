import { Component, Input, OnInit, Output, ViewChild, EventEmitter } from '@angular/core';
import { MultiSelectComponent } from '@syncfusion/ej2-angular-dropdowns';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { ReceleService } from 'src/app/api/services/sio/recele.service';
import { environment } from 'src/environments/environment';
import { isNullOrUndefined } from 'util';
declare var require: any
var $ = require('jquery');

@Component({
  selector: 'recele-edit',
  templateUrl: './recele-edit.component.html',
  styleUrls: ['./recele-edit.component.scss']
})
export class ReceleEditComponent implements OnInit {
  @Input() dataTable: any;
  @Input() modeEditEmit: any;
  @Input() consignament = [];
  @Output() updateRecommendationEvent = new EventEmitter();
  @ViewChild('multiselect') multiselect: MultiSelectComponent;
  public fields = { text: 'description', value: 'value' };
  public type = 'Box';
  public listConsignament = [];
  public defaultMultiselect = [];
  updateDataService = { "id": "", "description": "", "piFormula": "", "parametersString": "", "consignments": [], "values": [] };
  dataTableSelect = { "id": "", "category": "", "piFormula": "", "item": 0, "consecutive": [], "description": "", "values": {} };
  list = [];
  change: boolean;
  configDatasource: any;
  init: any;
  end: any;
  value: any;
  buttonAssign: boolean = true;
  consecutive: any;
  description: any;
  values: any;
  consecutiveChange: any;
  descriptionChange: any;
  category = environment.recele;
  valuesConfig: string = '';
  constructor(private loadingScreenService: LoadingScreenService,
    private receleServices: ReceleService) { }

  ngOnInit() {
  }

  showModal(dataTable, list) {
    this.loadingScreenService.startLoading();
    this.defaultObject(dataTable.consecutive, dataTable.values, dataTable.description);
    if (dataTable.category == this.category.reconfiguracion) {
      for (const property in dataTable.values) {
        if (!isNullOrUndefined(`${dataTable.values[property]}`)) { dataTable.values[parseInt(`${property}`)] = parseInt(`${dataTable.values[property]}`) == 0 ? 'A' : 'C'; }
      }
    }
    this.dataTableSelect = dataTable;
    this.listConsignament = [...this.addNewListConsigment(this.consignament)];
    this.list = list;
    this.defaultMultiselect = [...this.dataTableSelect.consecutive];
    setTimeout(() => {
      $('#editRecommendation').modal('show');
      this.loadingScreenService.stopLoading();
    }, 500);
    $('#editRecommendation').draggable({ handle: '.modal-header' }); // Acciona drag a modal
  }

  addNewListConsigment(consecutive) {
    let listConsecutive = []
    if (consecutive.length > 0)
      consecutive.forEach(consignament => {
        listConsecutive.push({ "description": consignament.consecutive, "value": consignament.consecutive });
      });
    return listConsecutive;
  }

  defaultObject(consecutive: any, values: any, description: any) {
    this.consecutive = consecutive;
    this.values = JSON.parse(JSON.stringify(values));
    this.description = description;
  }

  resetObject() {
    this.dataTableSelect.consecutive = this.consecutive;
    this.dataTableSelect.values = this.values;
    this.dataTableSelect.description = this.description;
  }

  changeSelectConsigment(event) {
    if (this.defaultMultiselect != event.value) {
      this.consecutiveChange = event.value;
      this.defaultMultiselect = [...this.consecutiveChange];
    }
  }

  recommendationValue(event, position) {
    let eventValue;
    if (this.dataTableSelect.category == this.category.reconfiguracion) {
      eventValue = (!isNullOrUndefined(event.target.value) && event.target.value != '') ? event.target.value : null;
    }else {
      eventValue = !isNullOrUndefined(event.value) ? Number.parseFloat(Number.parseFloat(event.value).toFixed(1)) : null;
    }
    this.dataTableSelect.values[position] = !isNullOrUndefined(eventValue) ? eventValue : null;
  }

  updateValuesRecommendation() {
    this.loadingScreenService.startLoading();
    this.updateDataService.id = this.dataTableSelect.id;
    this.dataTableSelect.consecutive = !isNullOrUndefined(this.consecutiveChange) ? this.consecutiveChange : this.dataTableSelect.consecutive;
    this.dataTableSelect.description = this.updateDataService.description = !isNullOrUndefined(this.descriptionChange) ? this.descriptionChange : this.dataTableSelect.description;
    this.updateDataService.piFormula = this.dataTableSelect.piFormula;
    let deleteConsigment: any;
    this.listConsignament.forEach(consecutive => {
      if (!isNullOrUndefined(this.consecutiveChange)) {
        deleteConsigment = this.consecutiveChange.find(consigment => consigment == consecutive.value) ? false : true;
      } else {
        deleteConsigment = this.dataTableSelect.consecutive.find(consigment => consigment == consecutive.value) ? false : true;
      }
      this.updateDataService.consignments.push({ "consecutive": consecutive.value, "deleted": deleteConsigment })
    })
    if (this.dataTableSelect.category == this.category.reconfiguracion) {
      for (const property in this.dataTableSelect.values) {
        if (`${this.dataTableSelect.values[property]}` != 'null') {
          let value = (`${this.dataTableSelect.values[property]}` == 'a' || `${this.dataTableSelect.values[property]}` == 'A') ? 0 : (`${this.dataTableSelect.values[property]}` == 'c' || `${this.dataTableSelect.values[property]}` == 'C') ? 1 : `${this.dataTableSelect.values[property]}`;
          this.updateDataService.values.push({ "period": parseInt(`${property}`), "value": value })
          this.dataTableSelect.values[parseInt(`${property}`)] = value;
        }
      }
    } else {
      for (const property in this.dataTableSelect.values) {
        if (`${this.dataTableSelect.values[property]}` != 'null') {
          this.updateDataService.values.push({ "period": parseInt(`${property}`), "value": Number.parseFloat(`${this.dataTableSelect.values[property]}`) })
        }
      }
    }
    this.receleServices.updateRecommendationDetail(this.updateDataService).subscribe(resp => {
      const objectEmit = { 'data': this.dataTableSelect, 'values': this.updateDataService.values }
      this.updateRecommendationEvent.emit(objectEmit);
      this.clearForm();
      this.loadingScreenService.stopLoading();
    },
      error => {
        this.updateDataService = { "id": "", "description": "", "piFormula": "", "parametersString": "", "consignments": [], "values": [] };
        this.loadingScreenService.stopLoading();
      });
  }

  changePeriodInit(event) {
    this.init = event.value;
    this.validButtonAssign();
  }

  changePeriodtEnd(event) {
    this.end = event.value;
    this.validButtonAssign();
  }

  changePeriodValue(event) {
    this.value = this.dataTableSelect.category == this.category.reconfiguracion ? event.value : Number.parseFloat(Number.parseFloat(event.value).toFixed(1));
    this.validButtonAssign();
  }

  updateDescription(event) {
    this.dataTableSelect.description = event.target.value;
  }

  validButtonAssign() {
    this.buttonAssign = (!isNullOrUndefined(this.init) && !isNullOrUndefined(this.end) && (this.init < this.end)) ? false : true;
  }

  addValue() {
    if (this.init && this.end) {
      for (let index = this.init; index <= this.end; index++) {
        this.dataTableSelect.values[index] = !isNullOrUndefined(this.value) ? this.value : null;
      }
    }
  }

  charCode(event) {
    return (event.charCode == 97 || event.charCode == 65 || event.charCode == 99 || event.charCode == 67)
  }

  clearForm() {
    this.resetObject();
    this.descriptionChange = undefined;
    this.updateDataService = { "id": "", "description": "", "piFormula": "", "parametersString": "", "consignments": [], "values": [] };
    this.end = this.init = "";
    this.value = undefined;    
    $('#valorConfig').val(null);
    $('#editRecommendation').modal('hide');
  }

}
