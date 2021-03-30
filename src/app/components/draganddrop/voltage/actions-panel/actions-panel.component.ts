import { Component, OnInit, Output, EventEmitter, Input } from '@angular/core';
import { VoltageServiceEvent } from "../../../../events/voltage.service.Event";
import ElementsRestrictionsUtil from '../../../../utils/template/elements-restrictions'
import { ElementActionTypeControllerService } from '../../../../db/controller/elementactiontype.controller.service'
import { environment } from '../../../../../environments/environment'
import { isNullOrUndefined } from 'util';
import { ElementActionTypeService } from 'src/app/api/services/sio/element-action-type';
import Utilities from 'src/app/utils/utilities';
import { SioNotification } from 'src/app/shared/interface/notification.interface';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
declare var $: any;

@Component({
  selector: 'actions-panel-voltage',
  templateUrl: './actions-panel.component.html',
  styleUrls: ['./actions-panel.component.css']
})
export class ActionsPanelComponent implements OnInit {
  @Input() validated: Array<any>;
  @Output() changeCreateAction = new EventEmitter();
  private elementsRestrictionsUtils;
  co = environment.co;
  numberActionSelected: any;
  loadActionsCV = new Array<any>();
  actionsRestrictionsForElement: Array<any> = [];
  utilities = new Utilities();
  constructor(private voltageServiceEvent: VoltageServiceEvent,
    private sioAlertService: SioAlertService,
    private elementActionTypeService: ElementActionTypeService,
    private elementActionTypeControllerService: ElementActionTypeControllerService) {
    this.elementsRestrictionsUtils = new ElementsRestrictionsUtil(this.elementActionTypeControllerService);
  }

  ngOnInit() {
    this.onChangeElementType();
    this.onRowDeselect();
    this.remove();
    this.loadActionsDynamic();
  }

  loadActionsDynamic() {
    let dataActionsArray = new Array<any>();
    this.elementActionTypeService.getElementActionType()
      .then((data) => {
        let dataActionsCV = data.filter(actionCV => actionCV.voltageControl);
        dataActionsArray = dataActionsCV.map(item => item.actionType.id).filter((value, index, self) => self.indexOf(value) === index);
        dataActionsArray.forEach(itemIds => {
          this.loadActionsCV.push(dataActionsCV.find(itemActions => itemActions.actionType.id == itemIds));
        });
        this.getActionsWithShortName(this.loadActionsCV);
        this.functionOrderList(this.loadActionsCV);
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  /**
 * Ordena la lista de acciones
 * @param arrayAction contiene acciones
 */
  functionOrderList(arrayAction: Array<any>) {
    arrayAction.sort(function (a, b) {
      if (a.actionType.description.toLowerCase() > b.actionType.description.toLowerCase()) { return 1; }
      if (a.actionType.description.toLowerCase() < b.actionType.description.toLowerCase()) { return -1; }
      // a must be equal to b
      return 0;
    });
    return arrayAction;
  }

  getActionsWithShortName(actionsByGroup) {
    actionsByGroup.forEach(action => {
      let shortNameActionWithBracket = action.actionType.description.match(/\[[a-zA-ZñÑáéíóúÁÉÍÓÚ\s-]+\]/g);
      if (!isNullOrUndefined(shortNameActionWithBracket))
        action.actionType.description = shortNameActionWithBracket[0].match(/[a-zA-ZñÑáéíóúÁÉÍÓÚ\s-]+/g)[0];
    });
    return actionsByGroup;
  }

  mouseOverActions(posicion) {
    this.numberActionSelected = posicion;
  }

  mouseOutActions() {
    this.numberActionSelected = undefined;
  }

  createAction(type, actionTypeId) {
    let data = { type: type, actionTypeId: actionTypeId }
    this.changeCreateAction.emit(data);
  }

  onChangeElementType() {
    this.voltageServiceEvent.onChangeElementType.subscribe({
      next: (data: any) => {
        if (data != undefined && data.elementName.indexOf('(No Vigente)') < 0 &&
          isNullOrUndefined(this.actionsRestrictionsForElement.find(actionsByElement => actionsByElement.elementId == data.elementId))) {
          this.elementsRestrictionsUtils.getActionByElementType(data.elementType)
            .then((actions) => {
              this.actionsRestrictionsForElement.push({ elementId: data.elementId, elementName: data.elementName, actions: actions });
              this.lock(this.actionsRestrictionsForElement);
            })
            .catch((error) => {
              this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
            });
        }else if(data != undefined && data.elementName.includes('(No Vigente)')) {
        // }else if(data != undefined && data.elementName.indexOf('(No Vigente)') > 0) {
          this.disabledAllActions();
        }
      }
    });
  }

  onRowDeselect() {
    this.voltageServiceEvent.onRowDeselect.subscribe({
      next: (data: any) => {
        this.actionsRestrictionsForElement.splice(this.actionsRestrictionsForElement.findIndex(actionsByElement => actionsByElement.elementName == data.elementName), 1);
        if (!isNullOrUndefined(this.actionsRestrictionsForElement) && this.actionsRestrictionsForElement.length > 0)
          this.lock(this.actionsRestrictionsForElement);
        else
          this.remove();
      }
    });
  }

  lock(actionsForElement: Array<any>) {
    this.remove();
    for (let i = 0; i < this.loadActionsCV.length; i++) {
      const foundAction = actionsForElement.filter(item => item.actions.find(action => action.actionTypeId == this.loadActionsCV[i].actionType.id)).length;
      if(foundAction < actionsForElement.length) {
        $(`#${this.loadActionsCV[i].actionType.id}`).addClass('disable-action')
      }
    }
  }

  remove() {
    for (let i = 0; i < this.loadActionsCV.length; i++) {
      $(`#${this.loadActionsCV[i].actionType.id}`).removeClass('disable-action')
    }
  }

  disabledAllActions() {
    for (let i = 0; i < this.loadActionsCV.length; i++) {
      $(`#${this.loadActionsCV[i].actionType.id}`).addClass('disable-action')
    }
  }

  userMessages(type, message) {
    let notifications: SioNotification = new SioNotification();
    notifications.Message = message;
    notifications.Type = type;
    this.sioAlertService.notifications(notifications);
  }
}
