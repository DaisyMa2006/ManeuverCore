import { Component, OnInit, ViewChild, Output, EventEmitter } from '@angular/core';
import { GridComponent, PageSettingsModel, FilterSettingsModel, ToolbarItems, FilterEventArgs } from '@syncfusion/ej2-angular-grids';
import { environment } from 'src/environments/environment';
import { TypeValuesModel } from 'src/app/model/type-values.model';
import { ClickEventArgs, ItemModel } from '@syncfusion/ej2-angular-navigations';
import { TypeDependency } from 'src/app/model/typeDependency.model'
import Utilities from 'src/app/utils/utilities';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import  sioAlertMessage  from 'src/app/utils/template/sioAlertMessage';
//Services
import { TypeValuesService } from '../../../api/services/sio/type-values.service'
import { Guid } from 'guid-typescript';
import { MasterListServiceEvent } from 'src/app/events/masterList.service.Event';
import { isNullOrUndefined } from 'util';
import { LoadingScreenService } from '../../../api/services/sio/loading-screen.service';

declare var require: any;
const $ = require('jquery');
@Component({
  selector: 'cause-panel-matrix',
  templateUrl: './cause-panel-matrix.component.html',
  styleUrls: ['./cause-panel-matrix.component.css']
})
export class CausePanelMatrixComponent implements OnInit {
  utilities = new Utilities();
  @ViewChild('grid') public grid: GridComponent;
  @Output() updateColumns = new EventEmitter();
  public permissionGridPageOptions: PageSettingsModel;
  public filterOptions: FilterSettingsModel;
  public toolbar: (ToolbarItems | ItemModel)[];
  causesList: Array<TypeValuesModel> = []
  errorMessage: string = null;
  cause: TypeValuesModel = new TypeValuesModel();
  panels: Array<any>;
  dependencyGroudId: Array<TypeDependency>;
  allDependenciesByGroup: Array<TypeDependency> = [];
  filterSettings: any;
  filter: any;
  flag: boolean = false;
  sioAlert;
  callDeleteService = false;

  constructor(private typeValuesService: TypeValuesService,
    private sioAlertService: SioAlertService,
    private masterListServiceEvent: MasterListServiceEvent,
    private loadingScreenService: LoadingScreenService) { 
      this.sioAlert = new sioAlertMessage(sioAlertService);
    }
  ngOnInit(): void {
    this.filter = { type: 'Excel' };
    this.filterSettings = { type: 'Excel' };
    this.loadingScreenService.startLoading();
    this.getPanels();
    this.getDepencies(false);
    this.toolbar = [
      { text: 'Nueva causa', tooltipText: 'Nueva causa', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewCause' }
    ];
    this.permissionGridPageOptions = { pageSize: 15 };
  }

  getPanels() {
    this.typeValuesService.getbytype(environment.type_values.originType)
      .then(data => {
        this.panels = data;
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  getDepencies(triggerEvent) {
    this.typeValuesService.getDependenciesMatrix(environment.type_values.causePanel)
      .then(data => {
        this.allDependenciesByGroup = data
        if (triggerEvent) {
          this.masterListServiceEvent.loadDependencies(true);
        }
        else {
          this.getCauses();
        }
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  getPanelId(name) {
    return this.panels.find(item => item.value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "").replace(' ', '') == name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "").replace(' ', '')).id;
  }

  clickHandler(args: ClickEventArgs): void {
    if (args.item.id === 'btnNewCause') {
      $('#createCauseModal').modal('show');
    }
  }

  changeStatus(event, data) {
    let obj = Object.assign({}, data);
    obj.disabled = !event.checked
    this.causesList = this.updateDataGrid(obj, this.causesList);
    this.typeValuesService.updateTypeValue(obj, obj.id)
      .then(() => {
        this.updateColumns.emit();
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }


  updateDataGrid(data, dataSource) {
    let position = dataSource.findIndex(item => item.description == data.description)
    if (position != -1) {
      dataSource[position].disabled = !data.disabled;
    }
    return dataSource;
  }

  changeDependency(event, data, panel) {
    let deleteDependency: boolean = true;
    if (event.checked) {
      let newDependency: TypeDependency = new TypeDependency();
      newDependency.id = Guid.create().toString();
      newDependency.typeOriginId = data.id
      newDependency.typeTargetId = this.getPanelId(panel)
      newDependency.dependencyGroupId = environment.type_values.causePanel;
      this.typeValuesService.getCreateDependency(newDependency)
      this.causesList[data.index][panel] = true;
    }
    else {
      this.callDeleteService = false;
      this.getDepencies(true)
      this.masterListServiceEvent.onChangeDependencies.subscribe({
        next: (res: any) => {
          if (deleteDependency) {
            let dependency = this.allDependenciesByGroup.find(item => item.typeOriginId == data.id && item.typeTargetId == this.getPanelId(panel));
            if (!isNullOrUndefined(dependency) && !this.callDeleteService) {
              this.typeValuesService.getDeleteDependency(dependency.id)
                .then()
                .catch((error) => {
                  this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
                });
              this.causesList[data.index][panel] = false;
              this.callDeleteService = true;
            }
          }
        }
      });
    }
  }



  saveNewCause() {
    if (this.errorMessage != null) { return; }
    this.typeValuesService.createTypeValue(this.cause)
      .then(data => {
        this.getDepencies(false);
        if(!isNullOrUndefined(this.grid.renderModule)) {this.grid.refresh()}
        $('#createCauseModal').modal('hide');
        $('body').removeClass('modal-open');
        $('.modal-backdrop').remove();
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    this.clearInput();

  }

  public actionComplete(args: FilterEventArgs): void {
    if (args.requestType.toString() === "filterafteropen") {
      this.flag = true;
    }
    if ((args.requestType === "refresh" || args.requestType === "filtering") && this.flag) {
      this.typeValuesService.getDependenciesMatrix(environment.type_values.causePanel)
        .then(data => {
          this.allDependenciesByGroup = data
          this.causesList = this.setPanelsCheck(this.causesList);
          this.causesList = JSON.parse(JSON.stringify(this.causesList));
        })
        .catch((error) => {
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
      this.flag = false;
    }
  }

  valueChangeText(event) {
    let found = this.causesList.findIndex(item => item.value.toLowerCase() == event.srcElement.value.toLowerCase())
    if (found != -1) { this.errorMessage = "El nombre ingresado ya existe." }
    else {
      this.errorMessage = null
      this.cause.id = Guid.create().toString();
      this.cause.typeId = environment.type_values.idCauses;
      this.cause.value = event.srcElement.value;
      this.cause.description = event.srcElement.value;
      this.cause.disabled = false;
      this.cause.order = this.causesList.length + 1;
    }
  }

  setPanelsCheck(data: Array<any>) {
    if (isNullOrUndefined(this.allDependenciesByGroup)) { return data }
    data.forEach(cause => {
      cause = this.addPropertyPanelInCause(cause)
      let dependenciesCause = this.allDependenciesByGroup.filter(dependency => dependency.typeOriginId == cause.id);
      if (!isNullOrUndefined(dependenciesCause)) {
        dependenciesCause.forEach(panelItem => {
          let panelChecked = this.panels.find(panel => panel.id == panelItem.typeTargetId);
          cause[panelChecked.value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "").replace(' ', '')] = true
        });
      }
    });
    return data
  }

  addPropertyPanelInCause(cause) {
    let panelProperty = this.panels.map(item => { return item.description.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "").replace(' ', '') })
    panelProperty.forEach(panelItem => {
      cause[panelItem] = false;
    })
    return cause
  }

  getCauses() {
    this.typeValuesService.getbytype(environment.type_values.causaCambioOperativo)
      .then(data => {
        this.causesList = data.map(item => { item.disabled = !item.disabled; return item });
        this.causesList = this.setPanelsCheck(this.causesList);
        this.loadingScreenService.stopLoading();
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  ngOnDestroy() {
    this.masterListServiceEvent.onChangeDependencies.next();
    this.masterListServiceEvent.onChangeDependencies.complete();
  }

  clearInput() {
    let input = $('#cause');
    input.val('');
    this.cause = new TypeValuesModel();
  }
}
