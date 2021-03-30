import { Component, OnInit, ViewChild, QueryList, ViewChildren, ElementRef, Input } from '@angular/core';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { environment } from 'src/environments/environment';
import { ComboBoxComponent } from '@syncfusion/ej2-angular-dropdowns';
import { CheckBoxComponent } from '@syncfusion/ej2-angular-buttons';
import { TypeValueDependencyModel } from '../../../model/typeValueDependency.model';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';
import { EmitType } from '@syncfusion/ej2-base';
import { ActivatedRoute } from '@angular/router';
import * as XLSX from 'xlsx';
import convertString from 'src/app/utils/utilities';
import Utilities from 'src/app/utils/utilities';
import { SioNotification } from 'src/app/shared/interface/notification.interface';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
@Component({
  selector: 'trasition-matriz',
  templateUrl: './trasition-matriz.component.html',
  styleUrls: ['./trasition-matriz.component.css']
})
export class TrasitionMatrizComponent implements OnInit {
  utilities = new Utilities();
  convertString
  allAction: Array<any>;
  allActionFilter: Array<any>;
  actionState: Array<any>;
  actionOperate: Array<any>;
  dependenciesMatrix: Array<any>;
  actualstatus: string;
  ocultTable: boolean = false;
  columnsTable: Array<any>;
  transitionMatriz: any[][] = new Array();
  actionAdd: string;
  flagFunction: boolean = false;
  checkPropertie: boolean = false;
  actionsActive: Array<any>;
  actionInclude: Array<any>;
  nameVar: any = environment.type_values.transitionMatrices;
  @Input() idMatrix: string;
  @Input() valueType: string;
  titleCard: string;
  public changeClass: boolean = true;
  public dataMessage = {
    "message": '',
    "class": '',
    "visibility": false
  };

  public listMatriz: Array<any>;
  public fields: Object = { text: 'value', value: 'Id' };
  public matrizWaterMark: string = 'Seleccione Matriz';

  // Activa el modal de notificación antes de persistir la consignación
  public confirmDlgBtnClick: EmitType<object> = () => {
    this.flagFunction = true;
    this.functionListDependenciesDelete();
    this.modalConfirmDeleteAction.hide();
  }

  // Cancela evento save en modal de notificación
  public cancelDlgBtnClick: EmitType<object> = () => {
    this.checkPropertie = true;
    const actionUpdate = this.allAction.filter(value => value.value == this.actionAdd);
    actionUpdate[0]['nuevapropiedad'] = true;
    this.allAction = JSON.parse(JSON.stringify(this.allAction));
    this.functioncreateMatrix(this.actionsActive);
    this.flagFunction = false;
    this.modalConfirmDeleteAction.hide();
  }

  @ViewChild('comboMatriz')
  public comboMatriz: ComboBoxComponent;

  @ViewChild('checkbox')
  public checkbox: CheckBoxComponent;

  @ViewChild('table')
  public table: ElementRef;

  @ViewChildren(CheckBoxComponent) query: QueryList<CheckBoxComponent>;

  @ViewChild('modalConfirmDeleteAction')
  public modalConfirmDeleteAction: DialogComponent;
  public showCloseIcon = false;
  public heightModal = '30%';
  public widthModal = '30%';
  public animationSettings = { effect: 'None' };
  public confirmDlgButtons = [{
    click: this.confirmDlgBtnClick.bind(this),
    buttonModel: { content: 'Aceptar', isPrimary: true }
  }, {
    click: this.cancelDlgBtnClick.bind(this),
    buttonModel: { content: 'Cancelar' }
  }];
  public tittleNotification = 'Notificación';
  public isModal = true;

  constructor(
    private sioAlertService: SioAlertService,
    private typeValuesService: TypeValuesService,
    private route: ActivatedRoute,
  ) { this.convertString = new convertString() }

  ngOnInit() {
    this.idMatrix = this.route.snapshot.paramMap.get("idType");
    this.valueType = 'Editar ' + this.route.snapshot.paramMap.get("valueType");

    // servicio para coleccion de datos
    if (this.idMatrix !== null && this.idMatrix !== undefined && this.idMatrix !== '') {
      this.functionAllAction();
    } else {
      this.valueType = 'Matriz de estados';
      this.titleCard = 'Estados';
      this.typeValuesService.getbytype(environment.type_values.typeState.name).then((typeState) => {
        this.allAction = this.functionOrderAction(JSON.parse(JSON.stringify(typeState)));
        this.allActionFilter = this.allAction;
        this.functionMatrix(environment.type_values.typeState.id);
      })
        .catch((error) => {
          this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    }

    this.typeValuesService.getbytype(environment.type_values.transitionMatrices).then((transitionMatrix) => {
      this.listMatriz = transitionMatrix;
    })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  //funciones del componente
  async functionAllAction() {
    let allAction = [];
    let typeValuesService = this.typeValuesService;
    this.titleCard = 'Acciones';

    for (let i = 0; i < environment.type_values.matrixTypeActions.length; i++) {
      await typeValuesService.getbytype(environment.type_values.matrixTypeActions[i].name).then((typeAction) => {
        allAction = allAction.concat(typeAction);
        if (i == environment.type_values.matrixTypeActions.length - 1) {
          this.allAction = this.functionOrderAction(JSON.parse(JSON.stringify(allAction)));
          this.allActionFilter = this.allAction;
          this.functionMatrix(this.idMatrix);
        }
      })
        .catch((error) => {
          this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    }
  }

  functionOrderAction(arrayAction: Array<any>) {
    arrayAction.sort(function (a, b) {
      if (a.value > b.value) {
        return 1;
      }
      if (a.value < b.value) {
        return -1;
      }
      // a must be equal to b
      return 0;
    });
    return arrayAction;
  }

  functionFiltroTypeId() {
    if (this.allAction != null && this.dependenciesMatrix != null) {
      let dependenciesMatrix = this.dependenciesMatrix;
      this.allAction.forEach(function (action) {
        action['nuevapropiedad'] = false;
        action['checkPropertie'] = false;
        dependenciesMatrix.forEach(function (dependency) {

          if (dependency.typeOrigin.id === action.id || dependency.typeTarget.id === action.id) {
            action.nuevapropiedad = true;
          } else if (!dependency.nuevapropiedad) {
            dependency['nuevapropiedad'] = false;
          }
        });
      });
      this.allAction = JSON.parse(JSON.stringify(this.allAction));
    }
  }

  functioncreateMatrix(actionsActive) {
    this.ocultTable = true;
    actionsActive = this.functionOrderAction(actionsActive);
    this.columnsTable = actionsActive;
    let transitionMatriz: any[][] = new Array();
    this.typeValuesService.getDependenciesMatrix(this.actualstatus).then((dependenciesMatrix) => {
      this.dependenciesMatrix = dependenciesMatrix;

      let dependencies = this.dependenciesMatrix;
      if (dependencies.length == 0 && this.columnsTable.length == 0) {
        this.transitionMatriz = [];
        this.transitionMatriz = JSON.parse(JSON.stringify(this.transitionMatriz));
      } else {
        for (let i = 0; i < actionsActive.length; i++) {
          let rowMatrix = actionsActive[i];
          let arrayMatrix = new Array(actionsActive.length);
          for (let j = 0; j < actionsActive.length; j++) {
            let columnMatrix = actionsActive[j];
            let testDependency: any = false;
            if (j == 0) {
              arrayMatrix[j] = rowMatrix.value;
            }
            if (rowMatrix.id == columnMatrix.id) {
              testDependency = 'pintar';
            }

            dependencies.forEach(function (dependency) {
              if ((rowMatrix.id == dependency.typeOrigin.id) && (columnMatrix.id == dependency.typeTarget.id) && (testDependency == 'pintar')) {
                testDependency = 'pintarTrue';
              } else if ((rowMatrix.id == dependency.typeOrigin.id) && (columnMatrix.id == dependency.typeTarget.id) && (!testDependency)) {
                testDependency = true;
              }
            });
            arrayMatrix[j + 1] = testDependency;
          }
          transitionMatriz.push(arrayMatrix);
          this.transitionMatriz = transitionMatriz;
          this.transitionMatriz = JSON.parse(JSON.stringify(this.transitionMatriz));
        }
        if (this.columnsTable.length < 12 && this.changeClass) {
          this.changeClass = false;
        } else if (this.columnsTable.length >= 12 && !this.changeClass) {
          this.changeClass = true;
        }
      }
    })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  async functionCreateDependency(typeValueDependency) {
    await this.typeValuesService.getCreateDependency(typeValueDependency).then(() => {
      this.dataMessage.visibility = true;
      this.dataMessage.message = 'dependencia actualizada';
      this.dataMessage.class = 'alert alert-success';
      this.functioncreateMatrix(this.columnsTable);
    })
      .catch((response) => {
        this.dataMessage.visibility = true;
        this.dataMessage.message = 'Se ha producido un error al guardar. ' + response._body;
        this.dataMessage.class = 'alert alert-danger';
      });
  }

  async functionDeleteDependency(findDependency, callFunction) {
    let serviceDelete = this.typeValuesService;
    let dataMessage = this.dataMessage;
    if (findDependency.length > 0) {
      await findDependency.forEach((dependencyDelete, index) => {
        serviceDelete.getDeleteDependency(dependencyDelete.id).then(() => {
          dataMessage.visibility = true;
          dataMessage.message = 'dependencia eliminada';
          dataMessage.class = 'alert alert-success';
          if(index == findDependency.length - 1) {
            let actionsCreateMatrix = callFunction == 'deleteManyActions' ? this.actionInclude : this.columnsTable;
            this.functioncreateMatrix(actionsCreateMatrix);
          }
        })
          .catch((response) => {
            dataMessage.visibility = true;
            dataMessage.message = 'Se ha producido un error al guardar. ' + response._body;
            dataMessage.class = 'alert alert-danger';
          });
      });
    }
  }

  functionListDependenciesDelete() {
    let actionAdd = this.actionAdd;
    const actionDelete = this.allAction.filter(value => value.value == actionAdd);
    const actionDeleteFilter = this.allActionFilter.filter(value => value.value == actionAdd);
    actionDelete[0]['nuevapropiedad'] = false;
    actionDeleteFilter[0]['nuevapropiedad'] = false;
    const findDependency = this.dependenciesMatrix.filter(value => value.typeOrigin.value == actionAdd || value.typeTarget.value == actionAdd);
    this.functionDeleteDependency(findDependency, 'deleteManyActions');
    this.flagFunction = true;
  }

  functionFilterAction(word, valueAction) {
    let wordFilter = word.toLowerCase();
    let valueActionFilter = valueAction.toLowerCase();
    return valueActionFilter.search(wordFilter) > -1
  }

  functionMatrix(id: any) {
    this.actualstatus = id;
    this.typeValuesService.getDependenciesMatrix(this.actualstatus).then((dependenciesMatrix) => {
      this.dependenciesMatrix = dependenciesMatrix;
      this.functionFiltroTypeId();
      const actionsActive = this.allAction.filter(value => value.nuevapropiedad);
      this.functioncreateMatrix(actionsActive);
    })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  onchangeCheckAction(actionAdd, event) {
    if (this.actualstatus != null && this.actualstatus != '') {
      let allActionTemp: Array<any>;
      if (this.allAction.length == this.allActionFilter.length) {
        this.allActionFilter = this.allAction;
        allActionTemp = this.allAction;
      } else {
        allActionTemp = this.allActionFilter;
      }
      let actionsActive = allActionTemp.filter(value => value.nuevapropiedad);
      const actionInclude = this.columnsTable.filter(value => value.value !== actionAdd);
      if (this.columnsTable.length == actionInclude.length) {
        const actionToInclude = allActionTemp.filter(value => value.value == actionAdd);
        actionToInclude[0]['nuevapropiedad'] = true;
        actionsActive.push(actionToInclude[0]);
        this.functioncreateMatrix(actionsActive);
      } else {
        const findDependency = this.dependenciesMatrix.filter(value => value.typeOrigin.value == actionAdd || value.typeTarget.value == actionAdd);
        if (findDependency.length == 0) {
          const actionToInclude = allActionTemp.filter(value => value.value == actionAdd);
          actionToInclude[0]['nuevapropiedad'] = false;
          this.functioncreateMatrix(actionInclude);
        } else {
          this.actionAdd = actionAdd;
          this.actionInclude = actionInclude;
          this.actionsActive = actionsActive;
          this.modalConfirmDeleteAction.show();
        }
      }
    }
  }

  async onchageCheckMatrix(indexRow, indexColumn) {
    await this.typeValuesService.getDependenciesMatrix(this.actualstatus).then((dependenciesMatrix) => {
      this.dependenciesMatrix = dependenciesMatrix;
      let actionOrigin = this.columnsTable[indexRow];
      let actionTarjet = this.columnsTable[indexColumn - 1];
      let dependencyMatrix = this.actualstatus;
      let typeValueDependency = new TypeValueDependencyModel();
      typeValueDependency.typeOriginId = actionOrigin.id;
      typeValueDependency.typeTargetId = actionTarjet.id;
      typeValueDependency.dependencyGroupId = dependencyMatrix;

      const findDependency = this.dependenciesMatrix.filter(value => value.typeOrigin.id == actionOrigin.id && value.typeTarget.id == actionTarjet.id)
      if (findDependency.length != 0) {
        this.functionDeleteDependency(findDependency, 'deleteOneAction');
      } else {
        this.functionCreateDependency(typeValueDependency);
      }
    })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  onchagefilterAction(event) {
    let filterAction = event.target.value;
    this.allAction = this.allActionFilter;
    if (filterAction != undefined && filterAction != '') {
      const filter = this.allAction.filter(value => this.functionFilterAction(filterAction, value.value));
      if (filter != null && filter != undefined) {
        this.allAction = filter;
      }
    }
    this.allAction = JSON.parse(JSON.stringify(this.allAction));
  }

  exportToExcel() {
    setTimeout(() => {
      var wsCols = [{ width: 25 }];
      this.columnsTable.forEach(function (nameColumn) {
        wsCols.push({ width: nameColumn.value.length });
      });
      const ws: XLSX.WorkSheet = XLSX.utils.table_to_sheet(this.table.nativeElement);
      ws["!cols"] = wsCols;

      const wb: XLSX.WorkBook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Matriz');

      /* save to file */
      XLSX.writeFile(wb, 'Matriz.xlsx');
    }, 800);
  }

  userMessages(type, message) {
    let notifications: SioNotification = new SioNotification();
    notifications.Message = message;
    notifications.Type = type;
    this.sioAlertService.notifications(notifications);
  }
}
