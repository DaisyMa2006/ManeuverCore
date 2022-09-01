import { Component, OnInit, Input, Output, EventEmitter, ViewChild, ElementRef } from '@angular/core';
import { ElementControllerService } from '../../db/controller/element.controller.service';
import { FlowModel } from '../../model/Flow.model';
import { environment } from 'src/environments/environment';
import { ConsignacionesModel } from '../../model/consignaciones.model';
import { isNullOrUndefined } from '@syncfusion/ej2-base';
import { GridComponent } from '@syncfusion/ej2-angular-grids';
import { ElementModel } from '../../model/element.model';
import Utilities from 'src/app/utils/utilities';
import { SioNotification } from 'src/app/shared/interface/notification.interface';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { TypicalFlowService } from 'src/app/api/services/sio/typical-flow.service';
declare var require: any
var $ = require('jquery');
@Component({
  selector: 'typical',
  templateUrl: './typical.component.html',
  styleUrls: ['./typical.component.css']
})
export class TypicalComponent implements OnInit {
  utilities = new Utilities();
  modalTitle: string;
  nameElementsTypicals: any = [];
  actionsTypicals;
  selectedTypical: any = null
  elements: Array<any> = [];
  consinaciones: any = null;
  consignmentId;
  existAssociated: boolean = false;
  elementDefault;
  selectedActions:Array<any> = [];
  actionsSend:Array<any> = [];
  @Input() element: any;
  @Input() typicals: Array<FlowModel>;
  @Input() consignment: Array<ConsignacionesModel>;
  @Input() elementsIndexDb: Array<ElementModel>;

  @Output() sendActionTypicals = new EventEmitter();
  @Output() addTypicalElement = new EventEmitter();
  @Output() disabledButtonSaveAddIndex = new EventEmitter();

  @ViewChild('grid') public grid: GridComponent;
  @ViewChild('closeTypicalsModal') closeTypicalsModal: ElementRef;
  validate: boolean = true;
  public dataMessage = {
    "message": '',
    "class": '',
    "visibility": false
  };
  constructor(private elementControllerService: ElementControllerService,
    private sioAlertService: SioAlertService,
    private loadingScreenService: LoadingScreenService,
    private typicalFlowService: TypicalFlowService) { }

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
  /**
   * Set de id de la consignación seleccionada
   * @param event data del evento
   */
  asignationEvent(event) {
    this.consignmentId = event.itemData.consecutive;
  }

  dragModal(elementId) {
    $('#typicalManeuversModal' + elementId).draggable({ handle: ".modal-header" }); //Acciona drag a modal
  }

  show(elementId) {
    this.loadingScreenService.startLoading();
    this.existAssociated = false;
    $('#typicalManeuversModal' + elementId).modal('show')
    this.getTypicalFlowForId(this.element);
    this.validate = true;
    this.dragModal(elementId);
  }

  //Obtener maniobras típicas
  getTypicalFlowForId(element) {
    this.typicals = null;
    this.modalTitle = "Maniobras típicas del elemento: " + element.description;
    this.selectedTypical = this.actionsTypicals = null;
    this.nameElementsTypicals = [];
    if (!isNullOrUndefined(this.consignment)) {
      this.consinaciones = JSON.parse(JSON.stringify(this.consignment));
      this.elementDefault = this.consinaciones.filter(item => item.elementId === element.id).length > 0 ? this.consinaciones.filter(item => item.elementId === element.id)[0].consecutive : undefined;
      this.consignmentId = this.elementDefault;
    }
    //Obtener maniobras típicas por id de elemento
    this.typicalFlowService.typicalFlowGetByElementId(element.id)
      .then((data) => {
        if (data.length == 0) {
          this.typicals = null;
          this.dataMessage.visibility = true;
          this.dataMessage.message = 'No se encontraron registros';
          this.dataMessage.class = 'alert-warning';
        }
        else {
          this.actionsTypicals = null;
          this.typicals = this.allElementsForConsecutive(data);
          this.dataMessage.visibility = false;
        }
        this.loadingScreenService.stopLoading();
      })
      .catch((error) => {
        this.loadingScreenService.stopLoading();
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  //Listar acciones correspondientes a una maniobra típica
  listActionsFlowsTypical(typicalsActions) {
    this.existAssociated = false;
    this.selectedTypical = typicalsActions;
    this.actionsTypicals = null;
    this.nameElementsTypicals = [];

    if (typicalsActions != null) {
      typicalsActions.actions.forEach(element => {
        //Validación de acciones con campos adicionales para asignación del id de la consignación
        let compara = environment.associateConsignmentForAction.filter(item => item.id === element.actionType.id);
        if (compara.length > 0)
          this.existAssociated = true;

        //Obtener lista de elementos con element.elementId de typicalsActions.actions
        if (!isNullOrUndefined(element.elementId)) {
          this.elementControllerService.getElementByIdFlows(element.elementId)
            .then((data) => {
              element.elementname = data.name;
              this.nameElementsTypicals.push(data);
              this.actionsTypicals = typicalsActions.actions;
              this.validate = typicalsActions.elementNotCurrent || isNullOrUndefined(this.actionsTypicals);
              if(!isNullOrUndefined(this.grid.renderModule)) {this.grid.refresh()}
            })
            .catch((error) => {
              this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
            });
        }
      });
      this.dataMessage.visibility = false;
    }
    else {
      this.actionsTypicals = null;
      this.dataMessage.visibility = true;
      this.dataMessage.message = 'No se encontraron registros';
      this.dataMessage.class = 'alert-warning';
    }
  }

  //Insertar flujo de maniobras y elementos a la lista de elementos seleccionable
  insertTypicalFlow() {
    this.actionsSend = this.selectedActions.length > 0 ? this.selectedActions : this.actionsTypicals;
    if (this.actionsSend != null) {
      //Validación de acciones con campos adicionales para asignación del id de la consignación
      for (let actionSend of this.actionsSend) {
      // for (let i = 0; i < this.actionsSend.length; i++) {
        let compara = environment.associateConsignmentForAction.filter(item => item.id === actionSend.actionType.id);
        if (compara.length > 0) {
          if (actionSend.actionType.id === compara[0].id) {
            actionSend['consignmentId'] = this.consignmentId;
          }
        } else {
          actionSend['consignmentId'] = undefined;
        }
      }
    }

    this.nameElementsTypicals.forEach(element => {
      if (!this.elements.some(e => e.id === element.id)) {
        this.elements.push({
          companyName: element.companyName,
          company: element.companyShortName,
          system: element.system,
          description: element.name,
          elementId: element.id,
          elementType: element.typeId,
          id: element.id,
          value: element.name
        });
      }
    });

    this.sendActionTypicals.emit({ "actions": this.actionsSend, "elements": this.elements });
    this.disabledButtonSaveAddIndex.emit(true);
    this.closeTypicalsModal.nativeElement.click();
  }

  allElementsForConsecutive(consecutiveTypicals) {
    consecutiveTypicals.forEach((typical, index) => {
      typical['elementNotCurrent'] = false;
      typical.actions.forEach(actionTypical => {
        actionTypical['elementNotCurrent'] = false;
        if (((!isNullOrUndefined(actionTypical.elementId)) && (isNullOrUndefined(this.elementsIndexDb.find(item => item.id === actionTypical.elementId))))) {
          typical['elementNotCurrent'] = true;
          actionTypical['elementNotCurrent'] = true;
        }
      });
    })
    return consecutiveTypicals;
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
