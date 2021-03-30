import { Component, OnInit, Input, Output,ViewChild,ViewChildren, EventEmitter, AfterViewInit, SimpleChanges } from '@angular/core';

import {IndexComponent} from '../action/index/index.component'

import { ActionsModel } from '../../../../model/Actions.model';
import { VoltageModel } from '../../../../model/voltage.model';
import { Guid } from "guid-typescript";
import Utils from 'src/app/utils/utils';
import { isNullOrUndefined } from 'util';
import { ModalEditTimesComponent } from '../../modal-edit-times/modal-edit-times.component';
declare var $:any;
@Component({
  selector: 'panel-voltage',
  templateUrl: './panel.component.html',
  styleUrls: ['./panel.component.css']
})
export class PanelVoltageComponent implements OnInit,AfterViewInit {
  public id: Guid;
  @Input() validated: Array<any>;
  @Input() actions: Array<ActionsModel>;
  @Input() private elements: Array<VoltageModel>;
  @Input() private transitions: Array<any>;
  @Output() changeElement = new EventEmitter();
  @Output() cloneAction = new EventEmitter();
  @Output() changeTransition = new EventEmitter();
  @Output() changeSaveAction=new EventEmitter()
  @Output() changeInstructionTime = new EventEmitter();
  @Output() changeInstructionTimeChecked = new EventEmitter();
  @Output() changeOccurrenceTime = new EventEmitter();
  @Output() changeConfirmationTime = new EventEmitter();
  @Output() onDeleteAction = new EventEmitter();
  @Output() changeTimeAction = new EventEmitter();
  @Output() changeActions = new EventEmitter();

  @ViewChildren("contentvoltage") $content: Array<IndexComponent>;
  @ViewChild(ModalEditTimesComponent) $timeActionModal: ModalEditTimesComponent
  utils: any;

  constructor(){
    this.utils = new Utils();
  }

  ngOnInit() {
  }
  ngAfterViewInit(){
  }

  valueChangeElement(event){
    this.changeElement.emit(event)
  }
  valueChangeTransition(event){
    this.changeTransition.emit(event)
  }

  editAction(index){
    this.$timeActionModal.showModal(this.actions[index]);
  }

  onCheckedTimesAction(event){
    this.valueChangeTimeAction(event)
  }

  deleteAction(event){
    this.onDeleteAction.emit(event);
  }

  valueChangeInstructionTime(event){
    this.changeInstructionTime.emit(event);
  }

  valueChangeInstructionTimeChecked(event){
    this.changeInstructionTimeChecked.emit(event);
  }

  valueChangeOccurrenceTime(event){
    this.changeOccurrenceTime.emit(event);
  }

  valueChangeConfirmationTime(event){
    this.changeConfirmationTime.emit(event);
  }

  valueChangeTimeAction(action:ActionsModel){
    this.actions[action.index]=action;
    this.changeTimeAction.emit(action);
  }

  valueCloneAction(event) {
    this.cloneAction.emit(event);
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['actions'] != undefined) {
      if (changes['actions'].currentValue != undefined) {
        this.orderActionsByDateAndIndex();
      }
    }
  }
  orderActionsByDateAndIndex() {
    let actionsWithInstructionTime = this.actions.filter(action => !isNullOrUndefined(action.instructionTime));
    let actionsWithOutInstructionTime = this.actions.filter(action => isNullOrUndefined(action.instructionTime));
    actionsWithInstructionTime = this.sortingByHighestDate(actionsWithInstructionTime);
    const actionsSortByDate = actionsWithOutInstructionTime.concat(actionsWithInstructionTime);
    
    this.actions = actionsSortByDate.map((action, i) => {
      action.index = i;
      return action;
    });
    this.changeActions.emit(this.actions);
  }

  sortingByHighestDate(actions) {
    let utils = this.utils;
    actions.sort(function (a, b) {
        a = utils.convertDateToNumberWithHour(utils.convertDate(a.instructionTime));
        b = utils.convertDateToNumberWithHour(b.instructionTime);
        return b - a;
      });
    return actions;
  }
}
