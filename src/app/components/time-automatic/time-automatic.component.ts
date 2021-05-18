import { Component, Input, Output, ViewChild, ElementRef, EventEmitter } from '@angular/core';
import { ActionsModel } from "../../model/Actions.model";
import { environment } from '../../../environments/environment';
import { isNullOrUndefined } from '@syncfusion/ej2-base';
import { DatePipe } from '@angular/common';

declare var require: any
var $ = require('jquery');
@Component({
  selector: 'time-automatic',
  templateUrl: './time-automatic.component.html',
  styleUrls: ['./time-automatic.component.css']
})
export class TimeAutomaticComponent {
  @Input() data: Array<ActionsModel> = [];
  @Input() elements: Array<any> = [];
  @Input() indexActions: number;

  @Output() sendActionsTodraggableCreate = new EventEmitter();
  @Output() sendActionsTodraggableEdit = new EventEmitter();

  @ViewChild('closeAutomaticTime', {static: false}) closeAutomaticTime: ElementRef;

  ce: string = environment.ce;
  co: string = environment.co;
  ms: string = environment.ms;
  c: string = environment.c;
  va: string = environment.verification_action;
  instructionTime: string = environment.instructionTime;
  occurrenceTime: string = environment.ocurrrenceTime;
  confirmationTime: string = environment.confirmationTime;
  arrayActionsReverse: any = [];
  action: ActionsModel;
  actionsModel = new ActionsModel;
  actionIndexSelected: ActionsModel;
  actionsTemporal: ActionsModel;
  selectedRowIndex: number;
  modalTitle: string;

  TypeTimeAssociated = 2;
  ParentTypeTimeAssociated = 2;
  tabIndex = 2;

  public dataMessageActions = {
    "message": '',
    "class": '',
    "visibility": false
  };

  public dataMessageButtons = {
    "message": '',
    "class": '',
    "visibility": false
  };

  constructor(private datepipe: DatePipe) { }

  ngOnInit() {
    $("#associationTimesActionModal").draggable({ handle: ".modal-header" }); //Acciona drag a modal
  }

  showAssociationTimes(index) {
    this.indexActions = index;
    $('#associationTimesActionModal').modal('show');
    this.getAssociationTimesActions(this.data);
  }

  getAssociationTimesActions(data) {
    //this.data = data;
    let actions = data.filter(item => item.index != -1);
    if (!isNullOrUndefined(actions))
      this.data = actions;
    else
      this.data = data;
    if (!isNullOrUndefined(this.indexActions) && !isNullOrUndefined(this.data)) {
      if (!isNullOrUndefined(this.data[this.indexActions].index)) {
        this.dataMessageButtons.visibility = false;
        if (this.data[this.indexActions].index === this.indexActions
          && !isNullOrUndefined(this.data[this.indexActions].parentTimeActionId)
          && !isNullOrUndefined(this.data[this.indexActions].parentTypeTimeAssociatedId)
          && !isNullOrUndefined(this.data[this.indexActions].typeTimeAssociatedId)) {
          this.actionIndexSelected = this.data.find(action => action.id === this.data[this.indexActions].parentTimeActionId);
          this.getActionsAssociated(this.actionIndexSelected);
          this.getArrayActionsReverse();

          this.TypeTimeAssociated = this.data[this.indexActions].typeTimeAssociatedId.toLocaleLowerCase() === this.instructionTime.toLocaleLowerCase() ? 1 :
            this.data[this.indexActions].typeTimeAssociatedId.toLocaleLowerCase() === this.occurrenceTime.toLocaleLowerCase() ? 2 :
              this.data[this.indexActions].typeTimeAssociatedId.toLocaleLowerCase() === this.confirmationTime.toLocaleLowerCase() ? 3 : null;
          this.getTypeTimeAssociated(this.TypeTimeAssociated);
          this.ParentTypeTimeAssociated = this.data[this.indexActions].parentTypeTimeAssociatedId.toLocaleLowerCase() === this.instructionTime.toLocaleLowerCase() ? 1 :
            this.data[this.indexActions].parentTypeTimeAssociatedId.toLocaleLowerCase() === this.occurrenceTime.toLocaleLowerCase() ? 2 :
              this.data[this.indexActions].parentTypeTimeAssociatedId.toLocaleLowerCase() === this.confirmationTime.toLocaleLowerCase() ? 3 : null;
          this.dataMessageActions.visibility = false;
        }
        else if (!this.action || this.action.index != this.indexActions) {
          this.getArrayActionsReverse();
          this.TypeTimeAssociated = 2;
          this.getTypeTimeAssociated(this.TypeTimeAssociated);
          if (this.indexActions >= 1) {
            this.actionIndexSelected = this.data[this.indexActions - 1];
            this.getActionsAssociated(this.actionIndexSelected);
          }
          if (this.arrayActionsReverse.length > 0)
            this.dataMessageActions.visibility = false;
          else {
            this.dataMessageActions.visibility = true;
            this.dataMessageActions.message = 'No se encontraron registros';
            this.dataMessageActions.class = 'alert-info';
          }
        }
        else {
          this.getArrayActionsReverse();
          if (this.indexActions >= 1) {
            this.actionIndexSelected = this.data[this.indexActions - 1];
            this.getActionsAssociated(this.actionIndexSelected);
          }
        }
      }
    }
  }

  getArrayActionsReverse() {
    this.TypeTimeAssociated = this.ParentTypeTimeAssociated = 2;
    if (!isNullOrUndefined(this.data[this.indexActions].index))
      this.action = this.data.find(a => a.index == this.indexActions);
    this.arrayActionsReverse = [];
    if (!isNullOrUndefined(this.indexActions)) {
      let indexAction = this.indexActions - 1;
      for (this.data[indexAction]; this.data[indexAction]; this.data[indexAction--]) {
        this.arrayActionsReverse.push(this.data[indexAction]);
        //this.arrayReverse =  this.arrayActionsReverse.slice().reverse();
        if (indexAction - 1 < 0)
          break;
      }

      let numberAction = this.indexActions + 1;
      let scheduledDate = this.datepipe.transform(this.action.scheduledStartDate, 'dd/MM/yyyy');

      let nameAction;
      if (!isNullOrUndefined(this.action.transitions)){
        this.action.transitions.forEach((t) => {
          if (t.id === this.action.actionTypeId) {
            if (!isNullOrUndefined(t.value))
              nameAction = t.value;
            else if (!isNullOrUndefined(t.description))
              nameAction = t.description;
          }
        });
      }

      let nameElement;
      if (!isNullOrUndefined(this.elements)){
        this.elements.forEach((e) => {
          if (e.id === this.action.elementId)
            nameElement = e.value;
        });
      }

      this.modalTitle = "Asociación de tiempos para la acción: " + numberAction + ' - ' + scheduledDate + ' - ' + nameAction + ' - ' + nameElement;
    }
  }

  getTypeTimeAssociated(typeAction) {
    this.tabIndex = typeAction;
    this.TypeTimeAssociated = 2;
    if (!isNullOrUndefined(typeAction)) {
      this.TypeTimeAssociated = typeAction;
    }
  }

  btnce: string;
  getActionsAssociated(data) {
    this.btnce = null;
    this.ParentTypeTimeAssociated = 2;
    this.actionIndexSelected = data;
    this.btnce = data.actionType.typeId;
    this.dataMessageActions.visibility = false;
  }

  statusTimeAction: boolean = false;
  getParentTypeTimeAssociated(timeActions) {
    this.ParentTypeTimeAssociated = null;
    if (!isNullOrUndefined(timeActions)) {
      this.statusTimeAction = !this.statusTimeAction;
      this.ParentTypeTimeAssociated = timeActions;
    }
  }

  saveTimesActions(action) {
    try {
      if (this.arrayActionsReverse.length > 0) {
        this.actionsModel.typeTimeAssociatedId = this.TypeTimeAssociated === 1 ? this.instructionTime :
          this.TypeTimeAssociated === 2 ? this.occurrenceTime :
            this.TypeTimeAssociated === 3 ? this.confirmationTime : null;

        this.actionsModel.parentTimeActionId = this.actionIndexSelected !== null ? this.actionIndexSelected.id : null;

        this.actionsModel.order = this.indexActions;

        this.actionsModel.parentTypeTimeAssociatedId = this.ParentTypeTimeAssociated === 1 ? this.instructionTime :
          this.ParentTypeTimeAssociated === 2 ? this.occurrenceTime :
            this.ParentTypeTimeAssociated === 3 ? this.confirmationTime : null;

        this.actionsModel.id = action.id;

        this.sendActionsTodraggableCreate.emit(this.actionsModel);
        this.sendActionsTodraggableEdit.emit(this.actionsModel);

        this.closeAutomaticTime.nativeElement.click();
        this.dataMessageButtons.visibility = false;
      } else {
        this.dataMessageButtons.visibility = true;
        this.dataMessageButtons.message = 'No es posible asociar un tiempo sin acción';
        this.dataMessageButtons.class = 'alert alert-danger';
      }
    }
    catch (error) {
      this.dataMessageButtons.visibility = true;
      this.dataMessageButtons.message = error;
      this.dataMessageButtons.class = 'alert alert-danger';
    }
  }

  deleteTimesActions() {
    try {
      if (this.arrayActionsReverse.length > 0 && !isNullOrUndefined(this.data[this.indexActions].parentTimeActionId)) {
        this.TypeTimeAssociated = this.ParentTypeTimeAssociated = this.tabIndex = 2;
        this.actionIndexSelected = this.data[this.indexActions - 1];

        this.actionsModel.order = this.indexActions;
        this.actionsModel.typeTimeAssociatedId = this.actionsModel.parentTimeActionId = this.actionsModel.parentTypeTimeAssociatedId = null;

        //this.actionsModel.id = undefined;

        this.sendActionsTodraggableCreate.emit(this.actionsModel);
        this.sendActionsTodraggableEdit.emit(this.actionsModel);

        this.closeAutomaticTime.nativeElement.click();
      } else {
        this.dataMessageButtons.visibility = true;
        this.dataMessageButtons.message = 'No es posible realizar la acción';
        this.dataMessageButtons.class = 'alert alert-danger';
      }
    } catch (error) {
      this.dataMessageButtons.visibility = true;
      this.dataMessageButtons.message = error;
      this.dataMessageButtons.class = 'alert alert-danger';
    }
  }

  hideModal() {
    this.TypeTimeAssociated = this.ParentTypeTimeAssociated = this.tabIndex = 2;
  }

}