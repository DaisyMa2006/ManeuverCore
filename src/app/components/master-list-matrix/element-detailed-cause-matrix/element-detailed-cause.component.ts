import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { ElementActionTypeService } from 'src/app/api/services/sio/element-action-type';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { environment } from 'src/environments/environment';
import convertString from 'src/app/utils/utilities';
import { FilterEventArgs, ToolbarItems } from '@syncfusion/ej2-grids';
import { ClickEventArgs, ItemModel } from '@syncfusion/ej2-angular-navigations';
import { TypeValuesModel } from 'src/app/model/type-values.model';
import { Guid } from 'guid-typescript';
import { GridComponent } from '@syncfusion/ej2-angular-grids';
import { TypeDependency } from 'src/app/model/typeDependency.model';
import { MasterListServiceEvent } from 'src/app/events/masterList.service.Event';
import { isNullOrUndefined } from 'util';
import Utilities from 'src/app/utils/utilities';
import { SioNotification } from 'src/app/shared/interface/notification.interface';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
declare var require: any;
const $ = require('jquery');

@Component({
  selector: 'element-detailed-cause-matrix',
  templateUrl: './element-detailed-cause.component.html',
  styleUrls: ['./element-detailed-cause.component.scss']
})
export class ElementDetailedCauseComponent implements OnInit {

  constructor(
    private sioAlertService: SioAlertService,
    private typeValuesService: TypeValuesService,
    private elementActionTypeService: ElementActionTypeService,
    private loadingScreenService: LoadingScreenService,
    private masterListServiceEvent: MasterListServiceEvent
  ) { this.convertString = new convertString() }
  utilities = new Utilities();
  public toolbar: (ToolbarItems | ItemModel)[];
  @ViewChild('grid') public grid: GridComponent;
  @Input() allDependencies
  @Input() detailedCauses
  @Input() elementsType: Array<TypeValuesModel>
  @Output() updateDetailedCauses = new EventEmitter();
  actionState: Array<any>;
  actionOperate: Array<any>;
  elementTypeId: string;
  listActionsPair: Array<any>;
  elementActionType: Array<any>;
  allDependenciesByGroup: Array<TypeDependency> = [];
  index: number;
  convertString
  filterSettings: any;
  filter: any;
  newDetailedCause: TypeValuesModel = new TypeValuesModel();
  errorMessage: string;
  dataGrid;
  flag: boolean = false;
  callDeleteService = false;


  ngOnInit() {
    this.filter = { type: 'Excel' };
    this.filterSettings = { type: 'Excel' };
    this.getDependencies(false);
  }

  clickHandler(args: ClickEventArgs): void {
    if (args.item.id === 'btnNewDetailedCause') {
      $('#createDetailedCauseModal').modal('show');
    }
  }

  getDetailedCausesByElementType(elementTypeId) {
    let causesDetailedIds = this.allDependenciesByGroup
      .filter(item => item.typeOriginId == elementTypeId)
      .map(itemCause => { return itemCause.typeTargetId });
    this.detailedCauses.forEach(cause => {
      let found = causesDetailedIds.findIndex(itemId => itemId == cause.id);
      cause = found != -1 ? cause.asociation = true : cause.asociation = false;
    });
    return this.detailedCauses;
  }

  public actionComplete(args: FilterEventArgs): void {
    if (args.requestType.toString() === "filterafteropen") {
      this.flag = true;
    }
    if (args.requestType === "refresh" && this.flag) {
      this.typeValuesService.getDependenciesMatrix(environment.type_values.elementDetailedCause)
        .then(data => {
          this.allDependenciesByGroup = data
          this.dataGrid = JSON.parse(JSON.stringify(this.getDetailedCausesByElementType(this.elementTypeId)));
          if(!isNullOrUndefined(this.grid.renderModule)) {this.grid.refresh()}
        })
        .catch((error) => {
          this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
      this.flag = false;
    }
  }

  onClickElement(position, elementTypeId) {
    this.toolbar = [{ text: 'Nueva causa detallada', tooltipText: 'Nueva causa detallada', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewDetailedCause' }];
    this.dataGrid = JSON.parse(JSON.stringify(this.getDetailedCausesByElementType(elementTypeId)));
    this.elementTypeId = elementTypeId;
    this.index = position;
  }

  clearInput() {
    let input = $('#cause');
    input.val('');
    this.newDetailedCause = new TypeValuesModel();
  }

  saveNewCause() {
    if (this.errorMessage != null) { return; }
    this.typeValuesService.createTypeValue(this.newDetailedCause)
      .then(data => {
        $('#createDetailedCauseModal').modal('hide');
        $('body').removeClass('modal-open');
        $('.modal-backdrop').remove();
        this.updateDetailedCauses.emit(true);
        this.loadingScreenService.startLoading();
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    this.clearInput();
  }

  updateDataGrid(data) {
    this.detailedCauses = data
    this.dataGrid = JSON.parse(JSON.stringify(this.getDetailedCausesByElementType(this.elementTypeId)));
    this.loadingScreenService.stopLoading();
  }

  valueChangeText(event) {
    let found = this.detailedCauses.findIndex(item => item.value.toLowerCase() == event.srcElement.value.toLowerCase())
    if (found != -1) { this.errorMessage = "El nombre ingresado ya existe." }
    else {
      this.errorMessage = null
      this.newDetailedCause.id = Guid.create().toString();
      this.newDetailedCause.typeId = environment.type_values.detailedCauseTypeId;
      this.newDetailedCause.value = event.srcElement.value;
      this.newDetailedCause.description = event.srcElement.value;
      this.newDetailedCause.disabled = true;
      this.newDetailedCause.order = this.detailedCauses.length + 1;
    }
  }

  getDependencies(triggerEvent) {
    this.typeValuesService.getDependenciesMatrix(environment.type_values.elementDetailedCause)
      .then(data => {
        this.allDependenciesByGroup = data
        if (triggerEvent) {
          this.masterListServiceEvent.loadDependencies(true);
        }
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  changeCheck(event, data) {
    let elementType = this.elementsType.filter(item => item.id == this.elementTypeId)[0];
    if (elementType == null) { console.log('No se encuentra el tipo de elemento'); return; }
    let deleteDependency: boolean = true;
    if (event.checked) {
      let newDependency: TypeDependency = new TypeDependency();
      newDependency.id = Guid.create().toString();
      newDependency.typeOriginId = elementType.id;
      newDependency.typeTargetId = data.id;
      newDependency.dependencyGroupId = environment.type_values.elementDetailedCause;
      this.typeValuesService.getCreateDependency(newDependency);
      this.dataGrid[data.index]['asociation'] = true;
    }
    else {
      this.callDeleteService = false;
      this.getDependencies(true)
      this.masterListServiceEvent.onChangeDependencies.subscribe({
        next: (res: any) => {
          if (deleteDependency) {
            let dependency = this.allDependenciesByGroup.find(item => item.typeOriginId == elementType.id && item.typeTargetId == data.id);
            if (!isNullOrUndefined(dependency) && !this.callDeleteService) {
              this.typeValuesService.getDeleteDependency(dependency.id)
              this.dataGrid[data.index]['asociation'] = true;
              this.callDeleteService = true;
            }
          }
        }
      });

    }
  }

  changeCheckStatus(event, data) {
    let obj = Object.assign({}, data);
    obj.disabled = !event.checked
    this.updateStatus(obj);
    this.typeValuesService.updateTypeValue(obj, obj.id)
      .then(res => {
        this.updateDetailedCauses.emit(false)
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  updateStatus(data) {
    let position = this.dataGrid.findIndex(item => item.description == data.description)
    if (position != -1) {
      this.dataGrid[position].disabled = !data.disabled;
    }
  }

  userMessages(type, message) {
    let notifications: SioNotification = new SioNotification();
    notifications.Message = message;
    notifications.Type = type;
    this.sioAlertService.notifications(notifications);
  }
}
