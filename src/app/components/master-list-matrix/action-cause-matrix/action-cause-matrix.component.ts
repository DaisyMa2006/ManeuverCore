import { Component, OnInit, ViewChild, Input, TemplateRef } from '@angular/core';
import { Column, FilterEventArgs, GridComponent } from '@syncfusion/ej2-angular-grids';
import { environment } from 'src/environments/environment'
import { TypeValuesService } from '../../../api/services/sio/type-values.service'
import { TypeDependency } from 'src/app/model/typeDependency.model';
import { Guid } from 'guid-typescript';
import { MasterListServiceEvent } from 'src/app/events/masterList.service.Event';
import { isNullOrUndefined } from 'util';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import convertString from 'src/app/utils/utilities';
import Utilities from 'src/app/utils/utilities';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';
@Component({
  selector: 'action-cause-matrix',
  templateUrl: './action-cause-matrix.component.html',
  styleUrls: ['./action-cause-matrix.component.css']
})
export class ActionCauseMatrixComponent implements OnInit {
  @ViewChild('grid') $grid: GridComponent;
  @ViewChild('template') template: TemplateRef<{}>;
  @Input() allActions;
  @Input() causesInput;
  @Input() columns;
  
  utilities = new Utilities();
  dataGrid: Array<object> = [];
  allDependenciesByGroup: Array<TypeDependency>;
  convertString
  filterSettings: any;
  flag: boolean = false;
  sioAlert

  constructor(private typeValuesService: TypeValuesService,
    private masterListServiceEvent: MasterListServiceEvent,
    private sioAlertService: SioAlertService,
    private loadingScreenService: LoadingScreenService) {
    this.sioAlert = new sioAlertMessage(sioAlertService);
    this.convertString = new convertString()
  }

  ngOnInit(): void {
    this.filterSettings = { type: 'Excel' };
    this.loadingScreenService.startLoading();
    this.allActions.forEach(action => {
      this.dataGrid.push({
        id: action.id,
        name: action.value,
        type: environment.type_values.matrixTypeActions.filter(type => type.id == action.typeId)[0].name
      })
    });
    this.setCauseInDataGrid(this.causesInput);
    this.getDepencies(true);
    this.setPanelsCheck(this.dataGrid);
  }

  changeCheck(event, data, column) {
    if (event.checked) {
      let newDependency = {
        id: Guid.create().toString(),
        typeOriginId: data.id,
        typeTargetId: column.id,
        dependencyGroupId: environment.type_values.actionCause
      }
      this.typeValuesService.getCreateDependency(newDependency)
      this.dataGrid[data.index][column.field] = true;
    }
    else {
      this.typeValuesService.getDependenciesMatrix(environment.type_values.actionCause)
        .then(dependencies => {
          this.allDependenciesByGroup = dependencies
          let dependency = this.allDependenciesByGroup.find(item => item.typeOriginId == data.id && item.typeTargetId == column.id);
          this.typeValuesService.getDeleteDependency(dependency.id)
          this.dataGrid[data.index][column.field] = false;
        })
        .catch((error) => {
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    }
  }

  setCauseInDataGrid(causes) {
    causes.forEach(cause => {
      let parameter = cause.description.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "").replace(' ', '').replace('.', '')
      this.dataGrid.forEach(data => {
        data[parameter] = false
      })
    });
    this.dataGrid = this.convertString.functionOrderAction(this.dataGrid);
  }

  getDepencies(triggerEvent) {
    this.typeValuesService.getDependenciesMatrix(environment.type_values.actionCause)
      .then(data => {
        this.allDependenciesByGroup = data
        if (triggerEvent) {
          this.masterListServiceEvent.loadDependencies(true);
        }
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  public actionComplete(args: FilterEventArgs): void {
    if (args.requestType.toString() === "filterafteropen") {
      this.flag = true;
    }
    if (args.requestType === "refresh" && this.flag) {
      this.typeValuesService.getDependenciesMatrix(environment.type_values.actionCause)
        .then(data => {
          this.masterListServiceEvent.loadDependencies(true);
          this.allDependenciesByGroup = data
          this.setCauseInDataGrid(this.causesInput);
          this.setData(this.dataGrid);
          this.dataGrid = JSON.parse(JSON.stringify(this.dataGrid));
        })
        .catch((error) => {
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
      this.flag = false;
    }
  }

  setPanelsCheck(data: Array<any>) {
    this.masterListServiceEvent.onChangeDependencies.subscribe({
      next: (res: any) => {
        if (isNullOrUndefined(this.allDependenciesByGroup)) { return }
        this.setData(data);
        this.dataGrid = data
        if(!isNullOrUndefined(this.$grid.renderModule)) {this.$grid.refresh()}
        this.loadingScreenService.stopLoading();
      }
    })
  }

  setData(data: Array<any>) {
    if (isNullOrUndefined(this.allDependenciesByGroup)) { return }
    data.forEach(action => {
      let dependenciesCause = this.allDependenciesByGroup.filter(dependency => dependency.typeOriginId == action.id);
      if (!isNullOrUndefined(dependenciesCause)) {
        dependenciesCause.forEach(causeItem => {
          let causeChecked = this.causesInput.find(cause => cause.id == causeItem.typeTargetId);
          if (!isNullOrUndefined(causeChecked)) {
            action[causeChecked.value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "").replace(' ', '').replace('.', '')] = true
          }
        });
      }
    });
  }

  changeColumns() {
    this.masterListServiceEvent.onChangeColumns.subscribe({
      next: (res: any) => {
        this.$grid.columns.splice(2);
        this.columns.forEach(column => {
          column.template = this.template;
          (this.$grid.columns as Column[]).push(column);
        });
        if(!isNullOrUndefined(this.$grid.renderModule)) {
          this.$grid.refreshColumns();
          this.$grid.refresh()
        }
      }
    })
  }
}