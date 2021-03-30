import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { MultiSelectComponent } from '@syncfusion/ej2-angular-dropdowns';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { ReceleService } from 'src/app/api/services/sio/recele.service';
import { isNullOrUndefined } from 'util';
declare var require: any
var $ = require('jquery');

@Component({
  selector: 'recele-operational-edit',
  templateUrl: './recele-operational-edit.component.html',
  styleUrls: ['./recele-operational-edit.component.scss']
})
export class ReceleOperationalEditComponent implements OnInit {
  @Output() updateOperationalEvent = new EventEmitter();
  @ViewChild('multiselect') multiselect: MultiSelectComponent;
  public fields = { text: 'description', value: 'value' };
  dataTableSelect = { "recommendationId": "", "recommendationDetailId": "", "description": "", "parameterString": "",  "category": "", "piFormula": null, "consignmentConsecutives": [], "consignments": [], "values": [] };
  updateDataService = { "id": "", "description": "", "piFormula": "", "parametersString": "", "consignments": [], "values": [] };
  public listConsignament = [];
  public defaultMultiselect = [];
  consecutive: any;
  description: any;
  consecutiveChange: any;
  buttonDescription: boolean = false;

  constructor(private loadingScreenService: LoadingScreenService,
    private receleServices: ReceleService) { }

  ngOnInit() {
  }

  showModal(data,listConsigment){
    this.dataTableSelect = data;
    this.listConsignament = listConsigment;
    this.defaultObject(data.consignmentConsecutives,data.description);
    this.defaultMultiselect = [...this.dataTableSelect.consignmentConsecutives];
    $('#editOperational').modal('show');
    $('#editOperational').draggable({ handle: '.modal-header' }); // Acciona drag a modal
  }

  defaultObject(consecutive: any, description: any) {
    this.consecutive = consecutive;
    this.description = description;
    this.buttonDescription = !isNullOrUndefined(description) && description != '' ? false : true;
  }

  changeSelectConsigment(event){
    if(this.defaultMultiselect != event.value){
      this.consecutiveChange = event.value;
      this.defaultMultiselect = [...this.consecutiveChange];
    }
  }

  updateValuesRecommendation() {
    this.loadingScreenService.startLoading();
    this.updateDataService.id = this.dataTableSelect.recommendationDetailId;
    this.dataTableSelect.consignmentConsecutives = !isNullOrUndefined(this.consecutiveChange) ? this.consecutiveChange : this.dataTableSelect.consignmentConsecutives;
    this.updateDataService.description = this.dataTableSelect.description;
    let deleteConsigment: any;
    this.listConsignament.forEach(consecutive => {
      if(!isNullOrUndefined(this.consecutiveChange)){
        deleteConsigment = this.consecutiveChange.find(consigment => consigment == consecutive.value) ? false : true;
      }else{
        deleteConsigment = this.dataTableSelect.consignmentConsecutives.find(consigment => consigment == consecutive.value) ? false : true;
      }
      this.updateDataService.consignments.push({"consecutive": consecutive.value,  "deleted": deleteConsigment })
    })
    this.dataTableSelect.consignments = [...this.updateDataService.consignments];
    this.receleServices.updateRecommendationDetail(this.updateDataService).subscribe(resp => {
      this.clearForm(false);
      this.loadingScreenService.stopLoading();
    },
    error => {
      this.updateDataService = { "id": "", "description": "", "piFormula": "", "parametersString": "", "consignments": [], "values": [] };
      this.loadingScreenService.stopLoading();
    });
  }

  updateDescription(event) {
    this.dataTableSelect.description = event.target.value;
    this.buttonDescription = !isNullOrUndefined(this.dataTableSelect.description) && this.dataTableSelect.description != '' ? false : true;
  }

  resetObject(){
    this.dataTableSelect.consignmentConsecutives = this.consecutive;
    this.dataTableSelect.description = this.description;
  }

  clearForm(option) {
    if(option){ this.resetObject() }
    this.updateDataService = { "id": "", "description": "", "piFormula": "", "parametersString": "", "consignments": [], "values": [] };
    $('#editOperational').modal('hide');
  }
}
