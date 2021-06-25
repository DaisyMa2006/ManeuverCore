import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import * as moment from 'moment';

declare var require: any
var $ = require('jquery');

@Component({
  selector: 'modal-actions-operatives',
  templateUrl: './modal-actions-operatives.component.html',
  styleUrls: ['./modal-actions-operatives.component.scss']
})
export class ModalActionsOperativesComponent implements OnInit {
  @Output() newActionsOperatives = new EventEmitter();
  
  filterSettings: any;
  filter: any;
  actionsGrid: Array<any> = [];
  actionsOperatives: Array<any> = [];
  messageInfo = '';
  messageQuestion = '';
  constructor() { }

  ngOnInit() {
    this.filterSettings = { type: 'Excel' };
    this.filter = { type: 'Excel' };
  }

  showModal(actionsOperatives) {
    this.actionsOperatives = actionsOperatives;
    this.actionsGrid = [];
    this.setDataActions(actionsOperatives);
    this.setMessages(actionsOperatives);
    $('#modifyDisponibilitiesOfElements').modal('show');
    $('#modifyDisponibilitiesOfElements').draggable({ handle: ".modal-header" });
    this.actionsGrid = [...this.actionsGrid];
  }

  setDataActions(actionsOperatives) {
    if(actionsOperatives.dataForOperativeAction.length > 0) {
      actionsOperatives.dataForOperativeAction.forEach(dataActionOperative => {
        dataActionOperative.actionsToCreate.forEach(actionOperative => {
          this.actionsGrid.push({
            scheduledStartDate: moment(actionOperative.scheduledStartDate).format('DD/MM/YYYY HH:mm'), 
            actionName: 'Finaliza No Operativo', 
            elementName: actionOperative.elementName
          });
        });
      });
    }
    
    if(actionsOperatives.dataForNotOperativeAction.length > 0) {
      actionsOperatives.dataForNotOperativeAction.forEach(dataActionNotOperative => {
        dataActionNotOperative.actionsToCreate.forEach(actionNotOperative => {
          this.actionsGrid.push({
            scheduledStartDate: moment(actionNotOperative.scheduledStartDate).format('DD/MM/YYYY HH:mm'), 
            actionName: 'No Operativo', 
            elementName: actionNotOperative.elementName
          });
        });
      });
    }
  }

  setMessages(actionsOperatives) {
    if(actionsOperatives.dataForOperativeAction.length > 0 && actionsOperatives.dataForNotOperativeAction.length == 0) {
      this.messageInfo = 'Está modificando la disponibilidad de un elemento';
      this.messageQuestion = '¿Desea cerrar las no operatividades asociadas?'
    }else if(actionsOperatives.dataForNotOperativeAction.length > 0 && actionsOperatives.dataForOperativeAction.length == 0) {
      this.messageInfo = 'Está modificando la disponibilidad de un elemento asociado a una zona CNE';
      this.messageQuestion = '¿Desea ingresar las siguientes acciones?';
    }else {
      this.messageInfo = 'Está modificando la disponibilidad de un elemento';
      this.messageQuestion = '¿Desea ingresar las siguientes acciones?';
    }
  }

  createActionsOperatives(event) {
    if(event == 'save') {
      this.newActionsOperatives.emit(this.actionsOperatives);
    }else {
      this.newActionsOperatives.emit(undefined);
    }
  }

}
