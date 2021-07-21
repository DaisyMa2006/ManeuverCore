import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { GridComponent } from '@syncfusion/ej2-angular-grids';
import { SelectionSettingsModel } from '@syncfusion/ej2-grids';
import * as moment from 'moment';
import { isNullOrUndefined } from 'util';

declare var require: any
var $ = require('jquery');

@Component({
  selector: 'modal-actions-operatives',
  templateUrl: './modal-actions-operatives.component.html',
  styleUrls: ['./modal-actions-operatives.component.scss']
})
export class ModalActionsOperativesComponent implements OnInit {
  @Output() newActionsOperatives = new EventEmitter();
  
  @ViewChild('grid', { static: false }) public grid: GridComponent;
  filterSettings: any;
  selectionSettings: SelectionSettingsModel;
  filter: any;
  actionsGrid: Array<any> = [];
  actionsOperatives: Array<any> = [];
  messageInfo = '';
  selectActions: Array<any> = [];
  actionsToSave = {dataForOperativeAction: [], dataForNotOperativeAction: []};
  constructor() { }

  ngOnInit() {
    this.selectionSettings = { persistSelection: true, type: "Multiple", checkboxOnly: true };
    this.filterSettings = { type: 'Excel' };
    this.filter = { type: 'Excel' };
  }

  showModal(actionsOperatives) {
    this.clearFields();
    this.actionsOperatives = actionsOperatives;
    this.setDataActions(actionsOperatives, 'showModal');
    this.setMessages(actionsOperatives);
    $('#modifyDisponibilitiesOfElements').modal('show');
    $('#modifyDisponibilitiesOfElements').draggable({ handle: ".modal-header" });
    this.actionsGrid = [...this.actionsGrid];
  }

  setDataActions(actionsOperatives, callMethod) {
    if(actionsOperatives.dataForOperativeAction.length > 0) {
      actionsOperatives.dataForOperativeAction.forEach(dataActionOperative => {
        let saveActionsOperative = [];
        dataActionOperative.actionsToCreate.forEach(actionOperative => {
          if(callMethod == 'saveActions') {
            if(!isNullOrUndefined(this.selectActions.find(itemAction => itemAction.id == actionOperative.id))){
              saveActionsOperative.push(actionOperative);
            }
          }else {
            this.actionsGrid.push({
              id: actionOperative.id,
              scheduledStartDate: moment(actionOperative.scheduledStartDate).format('DD/MM/YYYY HH:mm'), 
              actionName: 'Finaliza No Operativo', 
              elementName: actionOperative.elementName
            });
          }
        });
        if(saveActionsOperative.length > 0) {
          this.actionsToSave.dataForOperativeAction.push({actionsToCreate: saveActionsOperative, idActionDisponible: dataActionOperative.idActionDisponible});
        }
      });
    }
    
    if(actionsOperatives.dataForNotOperativeAction.length > 0) {
      actionsOperatives.dataForNotOperativeAction.forEach(dataActionNotOperative => {
        let saveActionsNotOperative = [];
        dataActionNotOperative.actionsToCreate.forEach(actionNotOperative => {
          if(callMethod == 'saveActions') {
            if(!isNullOrUndefined(this.selectActions.find(itemAction => itemAction.id == actionNotOperative.id))){
              saveActionsNotOperative.push(actionNotOperative);
            }
          }else {
            this.actionsGrid.push({
              id: actionNotOperative.id,
              scheduledStartDate: moment(actionNotOperative.scheduledStartDate).format('DD/MM/YYYY HH:mm'), 
              actionName: 'No Operativo', 
              elementName: actionNotOperative.elementName
            });
          }
        });
        if(saveActionsNotOperative.length > 0) {
          this.actionsToSave.dataForNotOperativeAction.push({actionsToCreate: saveActionsNotOperative, idActionInDisponible: dataActionNotOperative.idActionInDisponible});
        }
      });
    }
  }

  setMessages(actionsOperatives) {
    if(actionsOperatives.dataForOperativeAction.length > 0 && actionsOperatives.dataForNotOperativeAction.length == 0) {
      this.messageInfo = 'Está modificando la disponibilidad de un elemento ¿Desea cerrar las no operatividades asociadas?';
    }else if(actionsOperatives.dataForNotOperativeAction.length > 0 && actionsOperatives.dataForOperativeAction.length == 0) {
      this.messageInfo = 'Está modificando la disponibilidad de un elemento asociado a una zona CNE ¿Desea ingresar las siguientes acciones?';
    }else {
      this.messageInfo = 'Está modificando la disponibilidad de un elemento ¿Desea ingresar las siguientes acciones?';
    }
  }

  rowSelected(event) {
    this.selectActions = this.grid.getSelectedRecords();
  }

  rowDeselected(event) {
    this.selectActions = this.grid.getSelectedRecords();
  }

  createActionsOperatives(event) {
    if(event == 'save') {
      this.setDataActions(this.actionsOperatives, 'saveActions');
      this.newActionsOperatives.emit(this.actionsToSave);
    }else {
      this.newActionsOperatives.emit();
    }
  }

  clearFields() {
    this.actionsGrid = [];
    this.actionsToSave.dataForNotOperativeAction = [];
    this.actionsToSave.dataForOperativeAction = [];
    this.actionsOperatives = [];
  }

}
