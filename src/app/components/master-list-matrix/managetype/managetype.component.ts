import { Component, OnInit, ViewChild, Output, EventEmitter, Input } from '@angular/core';
import { ComboBoxComponent } from '@syncfusion/ej2-angular-dropdowns';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { ElementActionTypeService } from 'src/app/api/services/sio/element-action-type'
import { environment } from 'src/environments/environment';
import { GridComponent, SelectionSettingsModel } from '@syncfusion/ej2-angular-grids';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import convertString from 'src/app/utils/utilities';
import Utilities from 'src/app/utils/utilities';
import { SioNotification } from 'src/app/shared/interface/notification.interface';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import { isNullOrUndefined } from 'util';
@Component({
  selector: 'managetype',
  templateUrl: './managetype.component.html',
  styleUrls: ['./managetype.component.css']
})
export class ManagetypeComponent implements OnInit {
  utilities = new Utilities();
  allAction: Array<any>;
  actionState: Array<any>;
  actionOperate: Array<any>;
  actualstatus: string;
  filterSettings: any;
  filter: any;
  listActionsPair: Array<any>;
  elementActionType: Array<any>;
  index: number;
  convertString

  public comboElements: ComboBoxComponent;
  public fields: Object = { text: 'name', value: 'Id' };
  public matrizWaterMark: string = 'Seleccione Elemento';
  @Input() listElements: Array<any>;
  @Input() allDependencies;
  @Input() allElementsAction;
  @Output() private allActionsEmit = new EventEmitter();
  @ViewChild('comboElements')
  @ViewChild('gridManageType')
  public grid: GridComponent;
  selectionSettings: SelectionSettingsModel;
  dataMessage = {
    message: '',
    class: '',
    visibility: false
  };

  constructor(
    private sioAlertService: SioAlertService,
    private typeValuesService: TypeValuesService,
    private elementActionTypeService: ElementActionTypeService,
    private loadingScreenService: LoadingScreenService
  ) { this.convertString = new convertString() }

  ngOnInit() {
    this.loadingScreenService.startLoading();
    this.filterSettings = { type: 'Excel' };
    let allAction = [];
    let typeValuesService = this.typeValuesService;
    //servicio para coleccion de datos
    for (let i = 0; i < environment.type_values.matrixTypeActions.length; i++) {
      typeValuesService.getbytype(environment.type_values.matrixTypeActions[i].name).then((typeAction) => {
        allAction = allAction.concat(typeAction);
        if (i == environment.type_values.matrixTypeActions.length - 1) {
          this.allAction = allAction;
          this.allActionsEmit.emit(this.allAction)
        }
        this.loadingScreenService.stopLoading();
      })
        .catch((error) => {
          this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    }

    this.elementActionTypeService.getElementActionType().then((allElementsAction) => {
      this.allElementsAction = allElementsAction;
    })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  functionGrid() {
    let dependency = this.allDependencies;
    let actionOnly = [];
    let actionPresent;
    let listgrid = [];
    this.allAction.forEach(function (action) {
      actionPresent = dependency.filter(value => action.id == value.typeOriginId || action.id == value.typeTargetId);
      if (actionPresent == null || actionPresent == '' && actionOnly != undefined) {
        actionOnly.push(action);
      } else if (actionPresent == null || actionPresent == '' && actionOnly == undefined) {
        actionOnly = action;
      }
    });

    this.allDependencies.forEach(function (dependencyList) {
      let arrayComplet = [];
      environment.type_values.matrixTypeActions.forEach(function (actionsType) {
        if (dependencyList.typeOrigin.typeId === actionsType.id) {
          arrayComplet['typeAction'] = actionsType.name;
        }
      });
      arrayComplet['name'] = dependencyList.typeOrigin.value + " - " + dependencyList.typeTarget.value;
      arrayComplet['typeOriginId'] = dependencyList.typeOriginId;
      arrayComplet['typeTargetId'] = dependencyList.typeTargetId;
      listgrid.push(arrayComplet);
    });

    actionOnly.forEach(function (actionOnlyList) {
      let arrayComplet = [];
      environment.type_values.matrixTypeActions.forEach(function (actionsType) {
        if (actionOnlyList.typeId === actionsType.id) {
          arrayComplet['typeAction'] = actionsType.name;
        }
      });
      arrayComplet['name'] = actionOnlyList.value;
      arrayComplet['typeOriginId'] = actionOnlyList.id;
      arrayComplet['typeTargetId'] = null;
      listgrid.push(arrayComplet);
    });
    this.listActionsPair = this.fuctionOrderAction(listgrid);
  }


  fuctionOrderAction(listgrid: Array<any>) {
    let listActionsOrder: Array<any> = [];
    environment.type_values.matrixTypeActions.forEach(typeActions => {
      let actions = listgrid.filter(item => item.typeAction == typeActions.name);
      listActionsOrder = listActionsOrder.concat(this.convertString.functionOrderAction(actions));
    });
    return listActionsOrder;
  }

  functionFiltroTypeElement(elementActionType) {
    if (this.listActionsPair != null && elementActionType != null) {
      this.listActionsPair.forEach(function (actionPair) {
        actionPair['propertieCheck'] = false;
        actionPair['voltageControl'] = false;
        elementActionType.forEach(function (element) {
          if (element.actionType.id === actionPair.typeOriginId || element.actionType.id === actionPair.typeTargetId) {
            actionPair.propertieCheck = true;
            if (element.voltageControl) {
              actionPair.voltageControl = true;
            }
          } else if (!element.nuevapropiedad) {
            element['propertieCheck'] = false;
          }
        });
      });
    }
  }

  functionCreateAssociation(actionTypeElements) {
    let elementServcice = this.elementActionTypeService;
    for (let i = 0; i < actionTypeElements.length; i++) {
      elementServcice.getCreateElementActionType(actionTypeElements[i]).then(() => {
        this.updateElementActionType(actionTypeElements, i);
      })
        .catch((error) => {
          this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    }
  }

  functionDeleteAssociation(actionTypeElements) {
    let elementServcice = this.elementActionTypeService;
    for (let i = 0; i < actionTypeElements.length; i++) {
      elementServcice.getDeleteElementActionType(actionTypeElements[i].id).then(() => {
        this.updateElementActionType(actionTypeElements, i);
      })
        .catch((error) => {
          this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    }
  }

  updateElementActionType(actionTypeElements, i) {
    if (i == actionTypeElements.length - 1) {
      this.elementActionTypeService.getElementActionType().then((allElementsAction) => {
        this.allElementsAction = allElementsAction;
        this.elementActionType = this.allElementsAction.filter(value => value.elementType == this.actualstatus);
        if(!isNullOrUndefined(this.grid.renderModule)) {this.grid.refresh()}
        this.functionFiltroTypeElement(this.elementActionType);
      })
        .catch((error) => {
          this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    }
  }

  onClickElement(index, id) {
    this.index = index;
    this.actualstatus = id;
    this.elementActionType = this.allElementsAction.filter(value => value.elementType == this.actualstatus);
    this.functionGrid();
    this.functionFiltroTypeElement(this.elementActionType);
  }

  onchangeCheckAction(typeOriginId, typeTargetId) {
    let actionTypeElements = [];
    let elementType = this.actualstatus;
    this.elementActionTypeService.getElementActionType().then((allElementsAction) => {
      this.allElementsAction = allElementsAction;
      this.elementActionType = this.allElementsAction.filter(value => value.elementType == this.actualstatus);
      const createDeleteAction = this.elementActionType.filter(value => value.actionTypeId == typeOriginId || value.actionTypeId == typeTargetId);
      if (createDeleteAction.length != 0) {
        this.functionDeleteAssociation(createDeleteAction);
      } else {
        if (typeTargetId != null) {
          actionTypeElements[0] = { 'elementType': elementType, 'actionTypeId': typeOriginId };
          actionTypeElements[1] = { 'elementType': elementType, 'actionTypeId': typeTargetId };
        } else {
          actionTypeElements[0] = { 'elementType': elementType, 'actionTypeId': typeOriginId };
        }
        this.functionCreateAssociation(actionTypeElements);
      }
    })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  onchangeCheckVoltage(typeOriginId, typeTargetId) {
    this.elementActionType = this.allElementsAction.filter(value => value.elementType == this.actualstatus);
    const elementsAction = this.elementActionType.filter(value => value.actionTypeId == typeOriginId || value.actionTypeId == typeTargetId);
    let jsonUpdate = [];
    for (let i = 0; i < elementsAction.length; i++) {
      if (elementsAction[i].voltageControl) {
        elementsAction[i].voltageControl = false;
      } else {
        elementsAction[i].voltageControl = true;
      }
      jsonUpdate[i] = { 'id': elementsAction[i].id, 'elementType': elementsAction[i].elementType, 'actionTypeId': elementsAction[i].actionTypeId, 'voltageControl': elementsAction[i].voltageControl };
    }

    for (let i = 0; i < jsonUpdate.length; i++) {
      this.elementActionTypeService.getUpdateElementActionType(jsonUpdate[i]).then(() => {
        if (i == elementsAction.length - 1) {
          this.elementActionTypeService.getElementActionType().then((allElementsAction) => {
            this.allElementsAction = allElementsAction;
          })
            .catch((error) => {
              this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
            });
        }
      })
        .catch((error) => {
          this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    }
  }

  userMessages(type, message) {
    let notifications: SioNotification = new SioNotification();
    notifications.Message = message;
    notifications.Type = type;
    this.sioAlertService.notifications(notifications);
  }
}
