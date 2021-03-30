import { Component, OnInit, AfterViewInit, ViewChild, Input } from '@angular/core';
import { PanelVoltageComponent } from '../panel/panel.component';
import { RecommendedVoltageComponent } from '../recommended/recommended.component';
import { ActionsModel, CreateActionsParams } from 'src/app/model/Actions.model';
import ElementsResctrictionsUtils from 'src/app/utils/template/elements-restrictions';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
import { MatrixControllerService } from 'src/app/db/controller/matrix.controller.service';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { ErrorServiceEvent } from 'src/app/events/error.service.Event';
import { LocalStorageService } from 'src/app/api/services/local-storage.service';
import { VoltageService } from 'src/app/api/services/sio/voltage.service';
import { ElementActionTypeControllerService } from 'src/app/db/controller/elementactiontype.controller.service';
import { ActionService } from 'src/app/api/services/sio/action.service';
import { SignalRService } from 'src/app/events/signalr.service';
import { VoltageServiceEvent } from 'src/app/events/voltage.service.Event';
import Utils from 'src/app/utils/utils';
import CreateUtils from 'src/app/utils/template/create';
import EditUtils from 'src/app/utils/template/edit';
import ElementUtils from 'src/app/utils/template/elements';
import { Guid } from 'guid-typescript';
import { isNullOrUndefined } from 'util';
import { environment } from 'src/environments/environment';
import { ElementsService } from 'src/app/api/services/sio/elements.service';
import { TypeValueModel } from 'src/app/model/TypeValue';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { DatePipe } from '@angular/common';
import Utilities from 'src/app/utils/utilities';
import { SioNotification } from 'src/app/shared/interface/notification.interface';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
declare var $: any;
@Component({
  selector: 'draggable-voltage',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexVoltageComponent implements OnInit, AfterViewInit {
  @ViewChild('panelvoltage') $panelvoltage: PanelVoltageComponent;
  @ViewChild(RecommendedVoltageComponent) $recommendedvoltaje: RecommendedVoltageComponent;
  @Input() actions: Array<ActionsModel>;
  @Input() validated: Array<any>;
  elements: Array<any>;
  transitions: Array<any> = [];
  statusTypeValues: any;
  utils: any;
  editUtils: any;
  statusAction: Array<TypeValueModel> = []
  panels;
  private elementUtil: any;
  private createUtils: any;
  private elementsResctrictionsUtils: any;
  matrices: Array<any> = [];
  private elementSelected: any;
  elementsSelected: Array<any> = [];
  utilities = new Utilities();
  constructor(
    private sioAlertService: SioAlertService,
    private elementControllerService: ElementControllerService,
    private datePipe: DatePipe,
    private matrixControllerService: MatrixControllerService,
    private maneuverService: ManeuversService,
    private elementsService: ElementsService,
    private typeValuesService: TypeValuesService,
    private errorServiceEvent: ErrorServiceEvent,
    private localStorageService: LocalStorageService,
    private voltageService: VoltageService,
    private elementActionTypeControllerService: ElementActionTypeControllerService,
    private actionService: ActionService,
    private signalRService: SignalRService,
    private voltageServiceEvent: VoltageServiceEvent) {
    this.utils = new Utils();
    this.elementUtil = new ElementUtils();
    this.createUtils = new CreateUtils(elementControllerService);
    this.editUtils = new EditUtils();
    this.elementsResctrictionsUtils = new ElementsResctrictionsUtils(this.elementActionTypeControllerService);
  }

  ngOnInit() {
    this.getTransitions();
    this.onChangeElementSelected();
    this.onCreateNextAction();
    this.onCreateNextActionRecommended();
    this.onRowDeselect();
    this.typeValuesService.getbytype(environment.type_values.statusAction).then((data) => {
      this.statusTypeValues = data;
    })
    .catch((error) =>{
      this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    });
    this.typeValuesService.getbytype(environment.type_values.originType).then((data) => {
      this.panels = data;
    })
    .catch((error) =>{
      this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    });

  }
  ngAfterViewInit() {
    this.signalRService.broadCastListener(`AddVoltageControlAction`, this.createModeListenerAction, this);
    this.signalRService.broadCastListener(`UpdateVoltageControlAction`, this.updateModeListenerAction, this);
    this.signalRService.broadCastListener(`DeleteVoltageControAction`, this.deleteModeListenerAction, this);
    this.getMatrixByCollectionIndexWithTargets();
    this.getActions();
    this.getElements();
  }

  getActions() {
    this.voltageService.actions().then((data) => { this.actions = data; })
    .catch((error) =>{
      this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    });
  }

  getElements() {
    this.voltageService.elements().then((elements) => {
      this.elementControllerService.index()
        .then((data) => {
          this.elements = this.elementUtil.filterElementsById(data[0], elements);
        })
        .catch((error) =>{
          this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    })
    .catch((error) =>{
      this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    });
  }

  /* istanbul ignore next */
  getRecommendedActions() {
    if (this.$recommendedvoltaje != undefined) {
      this.$recommendedvoltaje.setVoltajeControl();
    }
  }

  getTransitions() {
    for (let i = 0; i < environment.type_values.matrixTypeActions.length; i++) {
      this.typeValuesService.getbytype(environment.type_values.matrixTypeActions[i].name)
        .then((actionsByGroup) => {
          this.transitions.push({ 'actionType': environment.type_values.matrixTypeActions[i].id, 'transitions': actionsByGroup });
        })
        .catch((error) =>{
          this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    }
  }

  createModeListenerAction(action) {
    this.getTransitionsByCollectionIndex('co')
      .then((transitions: Array<any>) => {
        action.error = false;
        action.transitions = transitions;
        const index = this.actions.findIndex(item => item.id == action.id);
        if (index != -1) {
          /* istanbul ignore next */
          this.$panelvoltage.$content.forEach((content, i) => {
            if (index == i) {
              content.$body.action.isNew = false;
              content.$body.disabledEnabledValueInput();
            }
          })
        } else {
          this.actions[index] = action;
        }
        if (!isNullOrUndefined(this.statusTypeValues) && !isNullOrUndefined(action.statusTypeId) && index != -1) {
          this.actions[index].statusType = this.statusTypeValues.filter(item => item.id == action.statusTypeId)[0];
          this.actions[index].statusTypeId = this.actions[index].statusType.id;
        } else {
          this.actions.unshift(action);
        }
        this.createUtils.moveActionIndexVoltage(this.actions)
          .then((orderIndexByAction) => {
            this.actions = orderIndexByAction.slice();
          })
          .catch((error) =>{
            console.error('error in method createUtils.moveActionIndexVoltage', error);
          });
      })
      .catch((error) =>{
        console.error('error in method getTransitionsByCollectionIndex', error);
      });
  }

  updateModeListenerAction(action: ActionsModel) {
    if (this.actions.length > 0) {
      const index = this.actions.findIndex(item => item.id == action.id);
      this.actions[index].instructionTimeChecked = action.instructionTimeChecked;
      this.actions[index].occurrenceTime = action.occurrenceTime;
      this.actions[index].occurrenceTimeChecked = action.occurrenceTimeChecked;
      this.actions[index].confirmationTime = action.confirmationTime;
      this.actions[index].confirmationTimeChecked = action.confirmationTimeChecked;
      //this.actions[index] = action;
      this.actions[index].error = false;
      if (!isNullOrUndefined(this.statusTypeValues) && !isNullOrUndefined(action.statusTypeId) && index != -1) {
        this.actions[index].statusType = this.statusTypeValues.filter(item => item.id == action.statusTypeId)[0];
        this.actions[index].statusTypeId = this.actions[index].statusType.id;
      }
      this.getTransitionsByCollectionIndex(action.actionType.typeId)
        .then((transitions: Array<any>) => {
          this.actions[index].transitions = transitions;
        })
        .catch((error) =>{
          this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
      this.createUtils.moveActionIndex(this.actions)
        .then((orderIndexByAction) => {
          this.actions = orderIndexByAction.slice();
        })
        .catch((error) =>{
          console.error('error in method createUtils.moveActionIndex', error);
        });
    }
    if (action.occurrenceTime != null) {
      this.getElements();
      this.getRecommendedActions();
    }
  }

  deleteModeListenerAction(id: string) {
    const index = this.actions.findIndex(item => item.id == id);
    if (index != -1) {
      this.deleteTransition(index);
    }
    this.getElements();
    this.getRecommendedActions();
  }

  createActionWithElementsSelected(type: string, actionTypeId: any) {
    if (!isNullOrUndefined(this.elementsSelected) && this.elementsSelected.length > 0) {
      this.elementsSelected.forEach(element => {
        this.createAction(type, actionTypeId, element);
      });
    } else {
      this.createAction(type, actionTypeId, undefined);
    }
  }

  async createAction(type: string, actionTypeId: any, elementSelected: any) {

    const actionsParams = new CreateActionsParams();
    actionsParams.type = type;
    actionsParams.actionTypeId = actionTypeId;
    actionsParams.elementId = elementSelected;
    actionsParams.date = new Date();
    actionsParams.order = this.actions.length;
    actionsParams.consignmentId = null;
    actionsParams.isNew = true;
    actionsParams.PriorAuthorizationValue = false;
    actionsParams.originPanelId = environment.actionOriginPanelIdVoltageControl;

    // Consulta de los elementos
    await this.setElementsById(actionsParams);

    this.createUtils.checkCompletedFieldVoltage(this.actions)
      .then(() => {
        this.getTransitionsByCollectionIndex(type)
          .then((transitions: Array<any>) => {
            const action: ActionsModel = this.createUtils.createActionModel(actionsParams);
            action.transitions = transitions;
            action.causeOperationalId = environment.cndInstruction;
            if (!isNullOrUndefined(this.statusTypeValues)) {
              action.statusType = this.statusTypeValues.filter(item => item.id == environment.type_values.statusCreateAction)[0];
            }
            this.actions.unshift(action);
            this.createUtils.moveActionIndex(this.actions)
              .then((orderIndexByAction) => {
                this.actions = orderIndexByAction;
              })
              .catch((error) =>{
                console.error('error in method createUtils.moveActionIndex', error);
              });
          })
          .catch((error) =>{
            console.error('error in method getTransitionsByCollectionIndex', error);
          });
      })
      .catch((index: number) => {
        const data = { index, text: 'Debe completar la información correctamente para poder continuar' }
        const typeError = 3;
        this.searchErrorComponent(typeError, index);
        this.errorServiceEvent.showError(data);
      });
  }

  // Consulta de los elementos
  async setElementsById(actionsParams: CreateActionsParams) {
    await this.elementsService.getElementById(actionsParams.elementId)
      .then((data) => {
        actionsParams.elementName = data.name;
        actionsParams.elementTypeId = data.typeId;
        actionsParams.elementCompanyName = data.companyName;
        actionsParams.elementCompanyShortName = data.companyShortName;
        actionsParams.system = data.system;
      })
      .catch((error) =>{
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    return actionsParams;
  }

  /* istanbul ignore next */
  valueChangeCreateAction(event) {
    this.createActionWithElementsSelected(event.type, event.actionTypeId);
  }

  valueChangeTransition(event) {
    this.removeErrors()
    this.actions[event.index].actionTypeId = event.transition.actionTypeId;
    this.actions = this.createUtils.removeAllErrorsTransitions(this.actions);
    this.createUtils.checkTransition(this.actions, this.matrices)
      .then((actions: any) => {
        this.actions = actions;
        this.showErrorsTransitions();
      })
      .catch((error) =>{
        console.error('error in method createUtils.checkTransition', error);
      });
  }

  valueChangeElement(event) {
    if (event.instructionTime == undefined) {
      return;
    }
    this.getLastAcionsTransitionsByElements(event)
      .then((actionsTypeFirstActions) => {
        this.removeErrors();
        this.elementsResctrictionsUtils.getActionByIdElement(event.elementType, event.actionType.typeId)
          .then((transitions) => {
            this.actions[event.index] = this.createUtils.checkTransitionFirstAction(actionsTypeFirstActions, event, this.matrices)
            this.actions[event.index].transitions = transitions
            this.showErrorsTransitions();
          })
          .catch((error) =>{
            console.error('error in method elementsResctrictionsUtils.getActionByIdElement', error);
          });
      })
      .catch((error) =>{
        console.error('error in method getLastAcionsTransitionsByElements', error);
      });
  }

  getTransitionsByCollectionIndex(type) {
    return new Promise((resolve) => {
      this.matrixControllerService.getTransitionsByTypeTransitions(type)
        .then((transitions) => {
          resolve(transitions);
        })
        .catch((error) =>{
          this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    });
  }


  getMatrixByCollectionIndexWithTargets() {
    const ids: Array<any> = this.localStorageService.getMatrixIds();
    ids.forEach((id, index) => {
      setTimeout(() => {
        this.matrixControllerService.getMatrixByCollectionIndexWithTargets(index)
          .then((data) => {
            this.matrices.push({ id, matrix: data });
          })
          .catch((error) =>{
            this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
          });
      }, 500);
    });
  }

  showErrorsTransitions() {
    let statusValue = undefined;
    for (let index = 0; index < this.actions.length; index++) {
      if (this.actions[index].error) {
        this.actions[index].errorData.errorInDB = false;
        statusValue = this.statusAction.find(item => item.id == this.actions[index].statusTypeId);
        if (statusValue != undefined) {
          this.actions[index].errorData.status = statusValue.value
        }
        const data = 1;
        this.searchErrorComponent(data, index);
      }
    }
  }

  searchErrorComponent(data, index) {
    setTimeout(() => {
      this.$panelvoltage.$content.forEach((content, i) => {
        if (index == i) {
          content.$body.$error.onError(data);
        }
      });
    }, 150);
  }
  removeErrors() {
    this.$panelvoltage.$content.forEach((content, i) => {
      content.$body.$error.clean();
    });
  }

  valueChangeInstructionTime(event) {
    this.getLastAcionsTransitionsByElements(event)
      .then((actionsTypeFirstActions: Array<any>) => {
        let matrixValidationInDB = [...actionsTypeFirstActions].reverse();
        this.removeErrors();
        let action = this.createUtils.checkTransitionFirstAction(actionsTypeFirstActions, event, this.matrices)
        const index = this.actions.findIndex(item => item.id == action.id);
        if (action.error) {
          this.actions[index].instructionTime = null;
          this.actions[index].instructionTimeChecked = false;
          this.validationErrorTooltip(matrixValidationInDB, index)
        } else {
          this.voltageService.createAction(event);
        }
      })
      .catch((error) =>{
        console.error('error in method getLastAcionsTransitionsByElements', error);
      });
  }

  valueChangeInstructionTimeChecked(action) {
    this.voltageService.updateAction(action);
  }

  validationErrorTooltip(matrixValidationInDB, index) {
    let statusValue = this.statusTypeValues.find(item => item.id == matrixValidationInDB[0].action.statusTypeId);
    if (statusValue != undefined) {
      this.actions[index].errorData.status = statusValue.value
    }
    this.actions[index].errorData.errorInDB = true;
    this.actions[index].errorData.scheduledDate = matrixValidationInDB[0].action.scheduledStartDate;
    this.actions[index].errorData.instruction = matrixValidationInDB[0].action.instructionTime;
    this.actions[index].errorData.ocurrence = matrixValidationInDB[0].action.occurrenceTime;
    this.actions[index].errorData.transition = matrixValidationInDB[0].action.actionType.value;
    this.actions[index].errorData.flowConsecutive = !isNullOrUndefined(matrixValidationInDB[0].action.flow) ? matrixValidationInDB[0].action.flow.consecutive : null;

    if (matrixValidationInDB[0].action.originPanelId == environment.actionOriginPanelIdEvents) {
      this.actions[index].errorData.route = "event/" + matrixValidationInDB[0].action.flowId;
    }
    else if (matrixValidationInDB[0].action.originPanelId == environment.actionOriginPanelIdConsignments) {
      let filter = { "consecutive": matrixValidationInDB[0].action.flow.consignmentId }
      this.maneuverService.get(filter)
        .then(data => {
          let consignmentGroupNumber = data[0].groupNumber == undefined ? '0' : data[0].groupNumber
          this.actions[index].errorData.route = "maneuvers/" + data[0].consecutive + "/" + matrixValidationInDB[0].action.flowId + "/" + consignmentGroupNumber + "/" + data[0].actualStatusId + "/" + this.datePipe.transform(data[0].scheduledStartDate, "MM-dd-yyyy");
        })
        .catch((error) =>{
          this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    }
    else if (matrixValidationInDB[0].action.originPanelId == environment.actionOriginPanelIdHistorical) {
      let panelName = ''
      if (this.panels != null) {
        panelName = this.panels.filter(item => item.id == environment.actionOriginPanelIdHistorical)[0].value;
      }
      this.actions[index].errorData.route = panelName;
      this.actions[index].errorData.flowConsecutive = null
    }

    else if (matrixValidationInDB[0].action.originPanelId == environment.actionOriginPanelIdVoltageControl) {
      let panelName = ''
      if (this.panels != null) {
        panelName = this.panels.filter(item => item.id == environment.actionOriginPanelIdVoltageControl)[0].value;
      }
      this.actions[index].errorData.route = panelName;
      this.actions[index].errorData.flowConsecutive = null
    }

    this.showErrorsTransitions();
  }

  valueChangeOccurrenceTime(event) {
    this.getLastAcionsTransitionsByElements(event)
      .then((actionsTypeFirstActions) => {
        this.removeErrors();
        let action = this.createUtils.checkTransitionFirstAction(actionsTypeFirstActions, event, this.matrices)
        const index = this.actions.findIndex(item => item.id == action.id);
        if (action.error) {
          this.actions[index].occurrenceTime = null;
          this.actions[index].occurrenceTimeChecked = false;
          this.showErrorsTransitions();
        } else {
          this.voltageService.updateAction(event);
        }
      })
      .catch((error) =>{
        console.error('error in method getLastAcionsTransitionsByElements', error);
      });
  }

  valueChangeConfirmationTime(event) {
    this.getLastAcionsTransitionsByElements(event)
      .then((actionsTypeFirstActions) => {
        this.removeErrors();
        let action = this.createUtils.checkTransitionFirstAction(actionsTypeFirstActions, event, this.matrices)
        const index = this.actions.findIndex(item => item.id == action.id);
        if (action.error) {
          this.actions[index].confirmationTime = null;
          this.actions[index].confirmationTimeChecked = false;
          this.actions[index].occurrenceTime = null;
          this.actions[index].occurrenceTimeChecked = false;
          this.showErrorsTransitions();
        } else {
          this.voltageService.updateAction(event);
        }
      })
      .catch((error) =>{
        console.error('error in method getLastAcionsTransitionsByElements', error);
      });
  }

  deleteAction(index) {
    this.removeErrors();
    if (this.actions[index].instructionTime != null) {
      this.voltageService.deleteAction(this.actions[index].id);
    } else {
      this.actions = this.actions.filter(item => item != this.actions[index]);
    }
    this.createUtils.moveActionIndex(this.actions)
      .then((orderIndexByAction) => {
        this.actions = orderIndexByAction;
      })
      .catch((error) =>{
        console.error('error in method createUtils.moveActionIndex', error);
      });
  }

  deleteTransition(index) {
    const remove = this.actions[index];
    this.actions = this.actions.filter(item => item != remove);
    this.actions = this.createUtils.removeAllErrorsTransitions(this.actions);
    let order = this.createUtils.changeOrderIndexAction(this.actions)
    this.createUtils.checkTransition(order, this.matrices)
      .then((transitions: any) => {
        this.actions = transitions;
        this.showErrorsTransitions();
      })
      .catch((error) =>{
        console.error('error in method createUtils.checkTransition', error);
      });
  }

  onChangeElementSelected() {
    this.voltageServiceEvent.onChangeElement.subscribe({
      next: (data: any) => {
        if (data != undefined && isNullOrUndefined(this.elementsSelected.find(element => element == data.elementId))) {
          this.elementsSelected.push(data.elementId);
        }
        this.voltageServiceEvent.changeElementType(data);
      }
    });
  }

  onRowDeselect() {
    this.voltageServiceEvent.onRowDeselect.subscribe({
      next: (data: any) => {
        this.elementsSelected.splice(this.elementsSelected.findIndex(elementSelectedId => elementSelectedId == data.elementId), 1);
      }
    });
  }

  onCreateNextAction() {
    this.voltageServiceEvent.onCreateNextAction.subscribe({
      next: (data: any) => {
        if (data.nextAction != null && data.nextAction != undefined) {
          this.elementSelected = data.elementId;
          this.createAction(environment.co, data.nextAction.id, this.elementSelected);
        }
        setTimeout(() => { this.elementSelected = undefined; }, 1000);
      }
    });
  }

  onCreateNextActionRecommended() {
    this.voltageServiceEvent.onCreateNextActionRecommended.subscribe({
      next: (data: any) => {
        if (data.action != null && data.action != undefined) {
          this.elementSelected = data.elementId;
          this.createAction('co', data.action.id, this.elementSelected);
        }
      }
    });
  }

  valueChangeTimeAction(action) {
    this.actions[action.index].statusTypeId = environment.type_values.statusEditAction;
    this.voltageService.updateAction(action);
  }

  getLastAcionsTransitionsByElements(action: ActionsModel) {
    return new Promise((resolve) => {
      this.actionService.getLastAcionsTransitionsByElements([action.elementId], action.instructionTime)
        .then((transitions) => {
          resolve(transitions);
        })
        .catch((error) =>{
          this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    });
  }


  valueCloneAction(event: number) {
    const actionToClone = Object.assign({}, this.actions[event]);
    actionToClone.instructionTime = null;
    actionToClone.occurrenceTime = null;
    actionToClone.confirmationTime = null;
    actionToClone.instructionTimeChecked = null;
    actionToClone.occurrenceTimeChecked = null;
    actionToClone.confirmationTimeChecked = null;
    this.actions.splice((event + 1), 0, actionToClone);
    this.actions[event + 1].isNew = true;
    this.actions[event + 1].id = Guid.create().toString();
    this.changeActionIndex(event);
  }

  changeActionIndex(position: number) {
    for (let i = position + 1; i < this.actions.length; i++) {
      this.actions[i].index = this.actions[i].index + 1;
      this.actions[i].order = this.actions[i].index;
    }
  }

  userMessages(type, message) {
    let notifications: SioNotification = new SioNotification();
    notifications.Message = message;
    notifications.Type = type;
    this.sioAlertService.notifications(notifications);
  }

  changeActionsEvent(event: any) {
    this.actions = event;
  }
}
