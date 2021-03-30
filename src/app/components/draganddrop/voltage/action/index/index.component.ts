import { Component, OnInit, Input,ViewChild,Output,EventEmitter,AfterViewInit} from '@angular/core';
import { ActionsModel } from '../../../../../model/Actions.model';
import { BodyComponent } from '../body/body.component';

declare var $:any;
@Component({
  selector: 'index-action-voltage',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent implements OnInit,AfterViewInit {
  @Input() validated: Array<any>;
  @Input() index: number
  @Input() action:ActionsModel
  @Input() elements: Array<any> = [];
  @Input() transitions: Array<any> = [];
  @Output() cloneAction = new EventEmitter();
  @Output() changeElement = new EventEmitter();
  @Output() changeTransition = new EventEmitter();
  @Output() changeInstructionTime = new EventEmitter();
  @Output() changeInstructionTimeChecked = new EventEmitter();
  @Output() changeOccurrenceTime = new EventEmitter();
  @Output() changeConfirmationTime = new EventEmitter();
  @Output() onEditAction = new EventEmitter();
  @Output() onDeleteAction = new EventEmitter();
  @Output() checkedTimesAction = new EventEmitter();

  @ViewChild('bodyVoltaje') $body: BodyComponent

  constructor(){}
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

  valueChangeErrorTime(event){
    this.$body.$error.onError(event);
  }

  valueCleanErrorTime(event){
    this.$body.$error.clean();
  }

  editAction(event){
    this.onEditAction.emit(event);
  }

  deleteAction(event){
    this.onDeleteAction.emit(event);
  }

  valueCloneAction(event){
    this.cloneAction.emit(event)
  }

  onCheckedTimes(event){
    this.checkedTimesAction.emit(event);
  }
}
