import { Component, OnInit, ViewChild } from '@angular/core';
import { TypeValuesService } from '../../api/services/sio/type-values.service'
import { environment } from 'src/environments/environment';
import { ActionCauseMatrixComponent } from 'src/app/components/master-list-matrix/action-cause-matrix/action-cause-matrix.component';
import { isNullOrUndefined } from 'util';
import { MasterListServiceEvent } from 'src/app/events/masterList.service.Event';
import { TabComponent } from '@syncfusion/ej2-angular-navigations';
import { ElementActionTypeService } from 'src/app/api/services/sio/element-action-type';
import { Subscription } from 'rxjs';
import { TypesElementsService } from 'src/app/api/services/sio/types-elements.service';
import { TypeValueModel } from 'src/app/model/TypeValue';
import { ElementDetailedCauseComponent } from 'src/app/components/master-list-matrix/element-detailed-cause-matrix/element-detailed-cause.component';
import { DetailedCauseSystemMatrixComponent } from 'src/app/components/master-list-matrix/detailed-cause-system-matrix/detailed-cause-system-matrix.component';
import Utilities from 'src/app/utils/utilities';
import { SioNotification } from 'src/app/shared/interface/notification.interface';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
@Component({
  selector: 'master-list',
  templateUrl: './master-list.component.html',
  styleUrls: ['./master-list.component.css']
})
export class MasterListComponent implements OnInit {
  utilities = new Utilities();
  allActions: Array<any> = []
  causes: Array<any> = []
  columns: Array<any> = []
  systems: Array<any> = []
  detailedCauses: Array<TypeValueModel> = []
  elementsType: Array<TypeValueModel> = []
  listElements: Array<any>;
  flag: boolean = false;
  subscriptionGetFilterOptions: Subscription
  allDependencies
  allElementsAction
  @ViewChild('actionCauseComponent') actionCauseComponent: ActionCauseMatrixComponent;
  @ViewChild('elementDetailedCauses') elementDetailedCauses: ElementDetailedCauseComponent;
  @ViewChild('causeSystem') causeSystem: DetailedCauseSystemMatrixComponent;
  @ViewChild('actionCause') actionCauseTab: TabComponent;

  constructor(private typeValuesService: TypeValuesService,
    private sioAlertService: SioAlertService,
    private masterListServiceEvent: MasterListServiceEvent,
    private elementActionTypeService: ElementActionTypeService,
    private typesElementsService: TypesElementsService,) { }

  ngOnInit() {
    this.getCauses();
    this.getDetailedCauses(false);

    this.typeValuesService.getDependenciesMatrix(environment.accionesParesId).then((allDependencies) => {
      this.allDependencies = allDependencies;
    })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });

    this.elementActionTypeService.getElementActionType().then((allElementsAction) => {
      this.allElementsAction = allElementsAction;
    })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });

    this.typeValuesService.getbytype(environment.type_values.system).then(data => {
      this.systems = data;
    })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });

    this.typesElementsService.getTypesElements("").then((typeElements) => {
      this.listElements = typeElements;
    })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });

    this.typeValuesService.getbytype(environment.type_values.elementsType).then(data => {
      this.elementsType = data;
    })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  getDetailedCauses(event?) {
    this.typeValuesService.getbytype(environment.type_values.detailedCauses).then(data => {
      this.detailedCauses = data.map(item => { item.disabled = !item.disabled; return item })
      if (!isNullOrUndefined(this.causeSystem)) {
        this.causeSystem.udpateDataFromMasterComponent(this.detailedCauses)
      }
      if (event) {
        this.elementDetailedCauses.updateDataGrid(this.detailedCauses);
      }
    })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  updateDetailedCausesEvent(event) {
    this.getDetailedCauses(event);
  }

  allActionsEvent(actions) {
    this.allActions = actions
  }

  getCauses() {
    this.typeValuesService.getbytype(environment.type_values.causaCambioOperativo)
      .then(data => {
        this.causes = data.map(item => { item.disabled = !item.disabled; return item });
        this.causes = this.causes.filter(item => item.disabled);
        this.columns = [];
        this.causes.forEach(cause => {
          this.columns.push({ field: cause.description.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "").replace(' ', '').replace('.', ''), headerText: cause.value, width: "90", id: cause.id, allowFiltering: false })
        })
        if (!isNullOrUndefined(this.actionCauseComponent)) {
          this.flag = true;
          this.actionCauseComponent.changeColumns()
        }
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  updateColumnsEvent() {
    this.getCauses();
  }

  clickTab(event) {
    if (event.selectedItem.innerText.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "").replace(/ /g, '') == "accion-causa" && this.flag) {
      this.masterListServiceEvent.loadNewColumns(true);
      //flag should be setted before refresh
      this.flag = false;
      this.actionCauseTab.refresh();
    }
  }

  ngOnDestroy() {
    if (!isNullOrUndefined(this.subscriptionGetFilterOptions))
      this.subscriptionGetFilterOptions.unsubscribe()
  }

  userMessages(type, message) {
    let notifications: SioNotification = new SioNotification();
    notifications.Message = message;
    notifications.Type = type;
    this.sioAlertService.notifications(notifications);
  }
}
