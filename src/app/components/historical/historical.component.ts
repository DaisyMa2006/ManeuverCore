import { Component, OnInit, Input, Output, EventEmitter, ViewChild, ElementRef } from '@angular/core';
import { ElementControllerService } from '../../db/controller/element.controller.service';
import { FlowService } from '../../api/services/sio/flow.service';
import { FlowModel } from '../../model/Flow.model';
import { ConsignacionesModel } from '../../model/consignaciones.model';
import { environment } from 'src/environments/environment';
import { GridComponent } from '@syncfusion/ej2-angular-grids';
import { ElementModel } from '../../model/element.model';
import Utilities from 'src/app/utils/utilities';
import { SioNotification } from 'src/app/shared/interface/notification.interface';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
declare var require: any
var $ = require('jquery');
@Component({
  selector: 'historical',
  templateUrl: './historical.component.html',
  styleUrls: ['./historical.component.css']
})
export class HistoricalComponent implements OnInit {
  utilities = new Utilities();
  modalTitle: string;
  selectedHistorical: any = null;
  actionsHistoricals;
  elementDefault;
  listConsignmentHistory = [];
  dataConsignmentHistory = [];
  nameElementsHistoricals: any = [];
  elements: Array<any> = [];
  consinaciones: any = null;
  validate: boolean = true;
  selectedActions:Array<any> = [];
  actionsSend:Array<any> = [];
  @Input() element: any;
  @Input() consignment: Array<ConsignacionesModel>;
  @Input() historicals: Array<FlowModel>;
  @Input() elementsIndexDb: Array<ElementModel>;

  @Output() sendActionsHistoricals = new EventEmitter();
  @Output() addHistoricalsElement = new EventEmitter();
  @Output() disabledButtonSaveAddIndex = new EventEmitter();

  @ViewChild('closeHistoricalsModal') closeHistoricalsModal: ElementRef;

  public dataMessage = {
    "message": '',
    "class": '',
    "visibility": false
  };

  @ViewChild('grid')
  grid: GridComponent;

  constructor(private elementControllerService: ElementControllerService,
    private sioAlertService: SioAlertService,
    private loadingScreenService: LoadingScreenService,
    private flowService: FlowService) { }

  ngOnInit() {
    $('#partners').sortable({
      sort: true,
      pull: 'clone'
    })
    $('#elements').sortable({
      connectWith: '.partners',
      animation: 150,
      pull: 'clone',
      sort: true
    })
  }

  dragModal(elementId) {
    $('#historicalManeuversModal' + elementId).draggable({ handle: ".modal-header" }); //Acciona drag a modal
  }

  show(elementId) {
    this.loadingScreenService.startLoading();
    $('#historicalManeuversModal' + elementId).modal('show');
    this.getHistoryFlowForId(this.element);
    this.validate = true;
    this.dragModal(elementId);
  }

  //Obtener maniobras históricas
  getHistoryFlowForId(element) {
    this.listConsignmentHistory = [];
    this.historicals = null;
    this.modalTitle = "Maniobras históricas del elemento: " + element.description;
    this.selectedHistorical = this.actionsHistoricals = null;
    this.nameElementsHistoricals = [];
    if (!this.utilities.isNullOrUndefined(this.consignment)) {
      this.consinaciones = JSON.parse(JSON.stringify(this.consignment));
      this.elementDefault = this.consinaciones.filter(item => item.elementId === element.id).length > 0 ? this.consinaciones.filter(item => item.elementId === element.id)[0].consecutive : undefined;
    }
    //Obtener maniobras históricas por id de elemento
    this.flowService.historicalFlowGetByElementId(element.id)
      .then((data) => {
        if (data.length == 0) {
          this.dataMessage.visibility = true;
          this.dataMessage.message = 'No se encontraron registros';
          this.dataMessage.class = 'alert-warning';
        }
        else {
          this.actionsHistoricals = null;
          this.historicals = this.allElementsForConsecutive(data);          
          this.dataMessage.visibility = false;
        }
        this.loadingScreenService.stopLoading();
      })
      .catch((error) => {
        this.loadingScreenService.stopLoading();
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  /**
   * Set a data segun orden y selección
   * @param event data seleccionada
   * @param i posición de la lista seleccionada
   */
  valueChangeCombo(event, i, action) {
    let busca;
    if (event.itemData !== null) {
      busca = this.consinaciones.filter(item => item.consecutive === event.itemData.consecutive)[0].consecutive;
    } else { busca = undefined }
    if (this.dataConsignmentHistory.length > 0) {
      if (!this.utilities.isNullOrUndefined(this.dataConsignmentHistory[i])) { this.dataConsignmentHistory[i].consecutiveAssociated = busca; }
      else { this.dataConsignmentHistory.push({ consecutiveAssociated: busca, consignmentForAction: action.consignmentId, order: i }); }
    } else { this.dataConsignmentHistory.push({ consecutiveAssociated: busca, consignmentForAction: action.consignmentId, order: i }); }
  }

  //Listar acciones correspondientes a una maniobra histórica
  listActionsFlowsHistorical(historicalsActions) {
    this.listConsignmentHistory = [];
    this.selectedHistorical = historicalsActions;
    this.actionsHistoricals = null;
    this.nameElementsHistoricals = [];
    this.dataConsignmentHistory = [];

    if (historicalsActions != null) {
      historicalsActions.actions.forEach(element => {
        //Obtiene lista de las consginaciones asociadas a las acciones
        let compara = environment.associateConsignmentForAction.filter(item => item.id === element.actionType.id);
        if (compara.length > 0) {
          if (!this.utilities.isNullOrUndefined(element.consignmentId)) {
            if (this.listConsignmentHistory.length > 0) {
              compara = this.listConsignmentHistory.filter(item => item.consignmentId === element.consignmentId);
              if (compara.length === 0) {
                this.listConsignmentHistory.push(element);
                //Asigna valores por defecto
                this.dataConsignmentHistory.push({ consecutiveAssociated: this.elementDefault, consignmentForAction: element.consignmentId });
              }
            } else {
              this.listConsignmentHistory.push(element);
              //Asigna valores por defecto
              this.dataConsignmentHistory.push({ consecutiveAssociated: this.elementDefault, consignmentForAction: element.consignmentId });
            }
          }
        }
        //Obtener lista de elementos con element.elementId de historicalsActions.actions
        if (!this.utilities.isNullOrUndefined(element.elementId)) {
          this.elementControllerService.getElementByIdFlows(element.elementId)
            .then((data) => {
              element.elementname = data.name;
              //Array de elementos de maniobras históricas
              this.nameElementsHistoricals.push(data);
              this.actionsHistoricals = historicalsActions.actions;
              if(!this.utilities.isNullOrUndefined(this.grid.renderModule)) {this.grid.refresh()}
            })
            .catch((error) => {
              this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
            });
        }
      });
      this.validate = historicalsActions.elementNotCurrent;
      this.dataMessage.visibility = false;
    }
    else {
      this.actionsHistoricals = null;
      this.dataMessage.visibility = true;
      this.dataMessage.message = 'No se encontraron registros';
      this.dataMessage.class = 'alert-warning';
    }
  }

  //Insertar flujo de maniobras y elementos a la lista de elementos seleccionable
  insertHistoricalFlows() {
    this.actionsSend = this.selectedActions.length > 0 ? this.selectedActions : this.actionsHistoricals;
    if (this.actionsSend != null) {
      for (let actionSend of this.actionsSend) {
        for (let consignmentHistory of this.dataConsignmentHistory) {
          if (consignmentHistory.consignmentForAction === actionSend.consignmentId) {
            actionSend.consignmentId = consignmentHistory.consecutiveAssociated;
            break;
          }
        }
      }
    }
    this.nameElementsHistoricals.forEach(element => {
      if (!this.elements.some(e => e.elementId === element.id)) {
        this.elements.push({
          companyName: element.companyName,
          company: element.companyShortName,
          companyId: element.companyId,
          system: element.system,
          description: element.name,
          elementId: element.id,
          elementType: element.typeId,
          id: element.id,
          value: element.name
        });
      }
    });

    this.sendActionsHistoricals.emit({ "actions": this.actionsSend, "elements": this.elements });
    this.disabledButtonSaveAddIndex.emit(true);
    this.closeHistoricalsModal.nativeElement.click();
  }

  allElementsForConsecutive(consecutiveHistoricals) {
    consecutiveHistoricals.forEach((historical, index) => {
      historical['elementNotCurrent'] = false;
      historical.actions.forEach(actionHistorical => {
        actionHistorical['elementNotCurrent'] = false;
        if (((!this.utilities.isNullOrUndefined(actionHistorical.elementId)) && (this.utilities.isNullOrUndefined(this.elementsIndexDb.find(item => item.id === actionHistorical.elementId))))) {
          historical['elementNotCurrent'] = true;
          actionHistorical['elementNotCurrent'] = true;
        }
      });
    })
    return consecutiveHistoricals;
  }

  userMessages(type, message) {
    let notifications: SioNotification = new SioNotification();
    notifications.Message = message;
    notifications.Type = type;
    this.sioAlertService.notifications(notifications);
  }

  rowSelectOrDeselect() {
    this.selectedActions = this.grid.getSelectedRecords();
  }
}
