import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { DatetimeComponent } from '@components/datetime/datetime.component';
import { environment } from '@environments/environment';
import { GridComponent, PageSettingsModel } from '@syncfusion/ej2-angular-grids';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';
import * as moment from 'moment';
import Utilities from 'src/app/utils/utilities';
import { isNullOrUndefined } from 'util';

@Component({
  selector: 'create-maneuver-automatic',
  templateUrl: './create-maneuver-automatic.component.html',
  styleUrls: ['./create-maneuver-automatic.component.scss']
})
export class CreateManeuverAutomaticComponent implements OnInit {

  /**Define propiedades en modal */
  @ViewChild('modalManeuverAutomatic', { static: false }) public modalManeuverAutomatic: DialogComponent;
  public widthModalManeuverAutomatic = '50%';
  public animationSettingsManeuverAutomatic = { effect: 'None' };
  public showCloseIconManeuverAutomatic = true;
  public position: object = { X: 'center', Y: 'top' };
  public isModalManeuverAutomatic: boolean = true;
  public titleModal = 'Nueva Secuencia';

  /**Grid y ViewChilds*/
  @ViewChild('dateCreateManeuver', { static: false }) public dateCreateManeuver: DatetimeComponent;
  @ViewChild('grid', { static: false }) public grid: GridComponent;
  pageSettings: PageSettingsModel;
  public formatoptions: Object;

  /**Variables Globales */
  dateManeuver: string;
  dateManeuverMessage: string = '';
  valueDescription: string = '';
  descriptionMessage: string = '';
  dataEvent: any;
  actionsEvent: Array<any> = [];
  maneuvers: Array<any> = [];
  utilities = new Utilities();

  constructor() { }

  ngOnInit(): void {
    this.pageSettings = { pageSizes: false, pageSize: 3 }
    this.formatoptions = { type: 'dateTime', format: 'dd/MM/y HH:mm' };
  }

  showModal(dataEvent) {
    this.clearFields();
    this.dataEvent = JSON.parse(JSON.stringify(dataEvent));
    this.mapDataModal();
    this.modalManeuverAutomatic.width = '800px';
    this.modalManeuverAutomatic.show();
  }

  mapDataModal() {
    this.actionsEvent = this.setActionsModal(this.dataEvent.actionsTemporary);
    console.log("actionsSort", this.actionsEvent);
    this.dateManeuver = this.actionsEvent.length > 0 ? this.setLessDateOfActions() : moment(new Date()).format("MM/DD/YYYY HH:mm");
    this.dateCreateManeuver.setValue(moment(this.dateManeuver).toDate());
    this.maneuvers = this.dataEvent.flows;
    this.valueDescription = this.setDescription();
  }

  setActionsModal(actionsFather: Array<any>) {
    let actionsSort = []
    actionsFather.forEach(actionsChild => {
      actionsSort = actionsSort.concat(actionsChild);
    });

    actionsSort = this.setActionType([...this.utilities.sortingByLessDate(actionsSort, 'occurrenceTime')]);
    return actionsSort;
  }

  setActionType(actions) {
    actions.forEach(itemAction => {
      itemAction.actionType = environment.type_values.actionsTypical.find(actionTypical => actionTypical.id == itemAction.actionTypeId);
    });
    return actions;
  }

  setLessDateOfActions(): string {
    let actionsFilter = this.actionsEvent.filter(itemAction => !isNullOrUndefined(itemAction.instructionTime));
    let date = moment(new Date()).format("MM/DD/YYYY HH:mm");
    if(actionsFilter.length > 0) {
      let actionsSort = this.utilities.sortingByLessDate([...actionsFilter], 'instructionTime');
      date = moment(actionsSort[0].instructionTime).format("MM/DD/YYYY HH:mm");
    }
    return date;
  }

  setDescription() {
    let description = '';
    if(this.actionsEvent.length > 0) {
      let actionIndisponible = this.actionsEvent.find(itemAction => itemAction.actionTypeId == environment.indisponible);
      if(!isNullOrUndefined(actionIndisponible)) {
        description = actionIndisponible.elementName;
      }else {
        description = this.actionsEvent[0].elementName;
      }
    }else if(!isNullOrUndefined(this.dataEvent.description) && this.dataEvent.description != '') {
      description = this.dataEvent.description.slice(0, 60);
    }
    return description;
  }

  onChangeDate(event) {

  }

  onChangeDescription(event) {

  }

  deleteAction(action) {

  }

  createManeuver() {

  }

  clearFields() {
    this.dateManeuver = '';
    this.dateManeuverMessage = '';
    this.valueDescription = '';
    this.descriptionMessage = '';
    this.dataEvent = undefined;
    this.actionsEvent = [];
  }

  closeModal() {
    this.modalManeuverAutomatic.hide();
  }
}
