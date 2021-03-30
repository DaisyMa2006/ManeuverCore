import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { FilterEventArgs, GridComponent } from '@syncfusion/ej2-angular-grids';
import { Guid } from 'guid-typescript';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { MasterListServiceEvent } from 'src/app/events/masterList.service.Event';
import { TypeValuesModel } from 'src/app/model/type-values.model';
import { TypeDependency } from 'src/app/model/typeDependency.model';
import { environment } from 'src/environments/environment';
import { isNullOrUndefined } from 'util';
import Utilities from 'src/app/utils/utilities';
import { SioNotification } from 'src/app/shared/interface/notification.interface';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
declare var require: any;
const $ = require('jquery');

@Component({
  selector: 'detailed-cause-system-matrix',
  templateUrl: './detailed-cause-system-matrix.component.html',
  styleUrls: ['./detailed-cause-system-matrix.component.scss']
})
export class DetailedCauseSystemMatrixComponent implements OnInit {

  @ViewChild('grid') public grid: GridComponent;
  @Input() systems
  @Input() allDependencies
  @Input() detailedCauses
  actionState: Array<any>;
  actionOperate: Array<any>;
  detailedCause: string;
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
  detailedCausesActived;
  flag: boolean = false;
  utilities = new Utilities();
  callDeleteService = false;
  constructor(private typeValuesService: TypeValuesService,
    private sioAlertService: SioAlertService,
    private masterListServiceEvent: MasterListServiceEvent) { }


  ngOnInit() {
    this.filter = { type: 'Excel' };
    this.filterSettings = { type: 'Excel' };
    this.getDependencies(false);
    this.detailedCausesActived = this.detailedCauses.filter(item => item.disabled);
  }

  udpateDataFromMasterComponent(data) {
    this.detailedCausesActived = data.filter(item => item.disabled);

    if (!isNullOrUndefined(this.grid)) {
      this.detailedCause = null;
      this.index = null;
      this.dataGrid = null;
      if(!isNullOrUndefined(this.grid.renderModule)) {this.grid.refresh()}
    }
  }

  public actionComplete(args: FilterEventArgs): void {
    if (args.requestType.toString() === "filterafteropen") {
      this.flag = true;
    }
    if (args.requestType === "refresh" && this.flag) {
      this.typeValuesService.getDependenciesMatrix(environment.type_values.detailedCausesSystem)
        .then(data => {
          this.allDependenciesByGroup = data
          this.dataGrid = JSON.parse(JSON.stringify(this.getSystemsByDetailedCause(this.detailedCause)));
          if(!isNullOrUndefined(this.grid.renderModule)) {this.grid.refresh()}
        })
        .catch((error) => {
          this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
      this.flag = false;
    }
  }

  getSystemsByDetailedCause(detailedCauseId) {
    let causesDetailedIds = this.allDependenciesByGroup
      .filter(item => item.typeOriginId == detailedCauseId)
      .map(itemCause => { return itemCause.typeTargetId });
    this.systems.forEach(cause => {
      let found = causesDetailedIds.findIndex(itemId => itemId == cause.id);
      cause = found != -1 ? cause.disabled = true : cause.disabled = false; //el campo disabled en DB deshabilitado es true pero para el checkBox habilitado es true;
    });
    return this.systems;
  }

  onClickElement(position, detailedCause) {
    this.dataGrid = JSON.parse(JSON.stringify(this.getSystemsByDetailedCause(detailedCause)));
    this.detailedCause = detailedCause;
    this.index = position;
  }

  clearInput() {
    let input = $('#detailedCause');
    input.val('');
  }

  saveNewCause() {
    if (this.errorMessage != "") { return; }
    this.typeValuesService.createTypeValue(this.newDetailedCause)
      .then(data => {
        if(!isNullOrUndefined(this.grid.renderModule)) {this.grid.refresh()}
        $('#createDetailedCauseModal').modal('hide');
        $('body').removeClass('modal-open');
        $('.modal-backdrop').remove();
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    this.clearInput();
  }

  getDependencies(triggerEvent) {
    this.typeValuesService.getDependenciesMatrix(environment.type_values.detailedCausesSystem)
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
    let deleteDependency: boolean = true;
    if (event.checked) {
      let newDependency: TypeDependency = new TypeDependency();
      newDependency.id = Guid.create().toString();
      newDependency.typeOriginId = this.detailedCause;
      newDependency.typeTargetId = data.id;
      newDependency.dependencyGroupId = environment.type_values.detailedCausesSystem;
      this.typeValuesService.getCreateDependency(newDependency)
        .then(() => {
          this.getDependencies(false);
          this.dataGrid[data.index]['disabled'] = true;
        })
        .catch((error) => {
          this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    }
    else {
      this.callDeleteService = false;
      this.getDependencies(true)
      this.masterListServiceEvent.onChangeDependencies.subscribe({
        next: (res: any) => {
          if (deleteDependency) {
            let dependency = this.allDependenciesByGroup.find(item => item.typeOriginId == this.detailedCause && item.typeTargetId == data.id);
            if (!isNullOrUndefined(dependency) && !this.callDeleteService) {
              this.typeValuesService.getDeleteDependency(dependency.id)
                .then(() => {
                  this.getDependencies(false);
                  this.dataGrid[data.index]['disabled'] = false;
                })
                .catch((error) => {
                  this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
                });
              this.callDeleteService = true;
            }
          }
        }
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
