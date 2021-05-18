import { Component, OnInit, Input, ViewChild } from '@angular/core';
import { environment } from 'src/environments/environment';
import { PageSettingsModel } from '@syncfusion/ej2-grids';
import EditUtils from '../../../../utils/template/edit';
import Utils from '../../../../utils/utils';
import Utilities from 'src/app/utils/utilities';
import { SioNotification } from 'src/app/shared/interface/notification.interface';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
// Model
import { ActionsModel } from 'src/app/model/Actions.model';

// Services
import { ElementControllerService } from '../../../../db/controller/element.controller.service';
import { ActionService } from 'src/app/api/services/sio/action.service';
import { DatetimeComponent } from 'src/app/components/datetime/datetime.component';
import { GridComponent } from '@syncfusion/ej2-angular-grids';
import { isNullOrUndefined } from 'util';
import { DatePipe } from '@angular/common';

var $ = require('jquery');

const NUMBER_ACTIONS = 10;
const NUMBER_OF_ELEMENTS_GRID = 10;

@Component({
  selector: 'locked-edit',
  templateUrl: './locked-edit.component.html',
  styleUrls: ['./locked-edit.component.css']
})
export class LockedEditComponent implements OnInit {
  @Input() actions: Array<ActionsModel> = [];
  @Input() elements;
  @ViewChild('calendarStartDate', {static: false}) public dateFromDateTime: DatetimeComponent;
  @ViewChild('calendarEndDate', {static: false}) public dateToDateTime: DatetimeComponent;
  @ViewChild('lockedGrid', {static: false}) public grid: GridComponent;
  private editUtils: any;
  private utils: any;
  index
  initialFirstDate = (new Date(2099, 12, 31, 23, 59)).toString();
  islocked: boolean;
  actionsArray: Array<any> = []
  dateFromParam: string;
  positionActionSelected;
  public sortOptions: object = { columns: [{ field: 'scheduledStartDate', direction: 'Descending' }] };
  enableEndDate: boolean = false;
  disabledButtonSave: boolean = true;
  disabledDeleteButton: boolean = true;
  dateToParam: string;
  filterOptions: any = {
    dateFrom: "",
    dateTo: "",
    statusIds: []
  };
  public initialPage: PageSettingsModel;
  public orderDateFormat: any = { type: "date", format: "dd/MM/yyyy HH:mm" };
  isDisabled: boolean = true;
  utilities = new Utilities();
  rowPosition: number;
  idLocked;
  lastPage: number;
  actionSelected: ActionsModel;
  filterSettings;

  constructor(private actionService: ActionService,
    private elementControllerService: ElementControllerService,
    private sioAlertService: SioAlertService,
    private datePipe: DatePipe) {
    this.editUtils = new EditUtils();
    this.utils = new Utils();
  }

  ngOnInit() {
    this.initialPage = { pageSize: NUMBER_OF_ELEMENTS_GRID };
    $('#actionLocked').draggable({ handle: '.modal-header' });
    this.filterSettings = { mode: 'Immediate', immediateModeDelay: 500 };
  }

  /* istanbul ignore next */
  public rowDataBound(args): void {
    if (this.grid.pageSettings.currentPage != this.lastPage) {
      this.rowPosition = undefined
    }
    if (this.rowPosition == undefined) {
      if (this.idLocked == undefined) { return; }
      let action = this.actionsArray.filter(item => item.id == this.idLocked)[0]
      if (action != undefined) {
        if (args.data['id'] == action.id) {
          this.rowPosition = parseInt(args.row.getAttribute('aria-rowindex'), 10);
          this.lastPage = this.grid.pageSettings.currentPage;
        }
      }
    }
  }

  public dataBound(): void {
    if (this.rowPosition != null && this.islocked) {
      this.grid.selectRow(this.rowPosition);
    }
  }

  rowDeselected(event) {
    if (event.isInteracted) {
      this.disabledButtonSave = true;
      this.disabledDeleteButton = true;
    }
  }

  /* istanbul ignore next */
  rowSelecting(e) {
    if (e.isCtrlPressed) {
      this.grid.clearSelection();
    }
    const positionPage = this.grid.pageSettings.pageSize * (this.grid.pageSettings.currentPage - 1);
    this.lastPage = this.grid.pageSettings.currentPage;
    this.positionActionSelected = e.rowIndex + positionPage;
    this.disabledButtonSave = false;
    this.disabledDeleteButton = false;
    this.actionSelected = e.data;
  }

  showModal(event) {
    this.grid.clearFiltering();
    this.restartOnInitDateTimeComponents()
    this.initialFirstDate = (new Date(2099, 12, 31, 23, 59)).toString();
    this.disabledButtonSave = !this.actions[event].locked;
    this.disabledDeleteButton = !this.actions[event].locked;
    this.lastPage = this.grid.pageSettings.currentPage;
    this.idLocked = this.actions[event].lockedByActionId;
    if (this.elements == undefined) {
      this.elementControllerService.index()
        .then((data) => {
          this.elements = data[0];
        })
        .catch((error) => {
          this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    }
    this.index = event;
    this.islocked = this.actions[this.index].locked;
    this.filterOptions = {
      dateFrom: null,
      dateTo: this.datePipe.transform(Date.now(), 'yyyy/MM/dd') + " 23:59",
      statusIds: [environment.statusAction.aprobada, environment.statusAction.creada],
      limitTo: NUMBER_ACTIONS
    }

    this.getActions(this.filterOptions);
    $('#actionLocked').modal('show');
  }

  closeModal() {
    this.restartOnInitDateTimeComponents()
    $("#actionLocked").modal('hide');
    $('body').removeClass('modal-open');
    $('.modal-backdrop').remove();
    this.enableEndDate = false;
  }

  restartOnInitDateTimeComponents() {
    this.dateToParam = null
    this.dateFromParam = null
    this.dateFromDateTime.ngOnInit();
    this.dateToDateTime.ngOnInit();
  }

  SaveActionLocked() {
    if (this.disabledButtonSave) {
      this.deleteActionLocked();
      return;
    }
    this.actions[this.index].locked = true;
    this.islocked = true;
    this.actions = this.editUtils.lockActionTimes(this.actions, this.index);
    this.actions[this.index].lockedByActionId = this.actionSelected.id;
    this.closeModal();
  }

  deleteActionLocked() {
    this.actions[this.index].locked = false;
    this.islocked = false;
    this.actions = this.editUtils.lockActionTimes(this.actions, null);
    this.actions[this.index].lockedByActionId = null;
    this.closeModal();
  }

  getActions(filterOptions) {
    this.actionService.filterActions(filterOptions)
      .then((data) => {
        this.actionsArray = data;
        this.setElementValue();

      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  setElementValue() {
    this.actionsArray.forEach(item => {
      const value = this.elements.filter(element => element.id === item.elementId)[0];
      item.elementName = value != undefined ? value.name : 'N/A';
      item.flowConsecutive = item.flowConsecutive != undefined ? item.flowConsecutive : 'N/A';
    });
  }

  searchbyDate() {
    this.lastPage = 0;
    this.setParamsToFilter();
    this.getActions(this.filterOptions);
  }

  changeStartDate(event) {
    this.dateFromParam = event;
    this.disableSearchButton();
    this.enableEndDate = (this.dateFromParam != undefined);
  }

  changeEndDate(event) {
    this.dateToParam = event;
    this.disableSearchButton();
    this.initialFirstDate = isNullOrUndefined(this.dateToParam) ? this.initialFirstDate : this.dateToParam;
  }

  disableSearchButton() {
    this.isDisabled = ((this.dateFromParam && this.dateToParam) == undefined)
  }

  setParamsToFilter() {
    this.filterOptions = {
      dateFrom: this.datePipe.transform(this.dateFromParam, 'yyyy/MM/dd HH:mm'),
      dateTo: this.datePipe.transform(this.dateToParam, 'yyyy/MM/dd HH:mm'),
      statusIds: [environment.statusAction.aprobada, environment.statusAction.creada]
    }
  }

  userMessages(type, message) {
    let notifications: SioNotification = new SioNotification();
    notifications.Message = message;
    notifications.Type = type;
    this.sioAlertService.notifications(notifications);
  }
}
