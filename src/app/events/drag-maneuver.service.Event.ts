import { Injectable,EventEmitter } from '@angular/core';

@Injectable()
export class DragManeuverServiceEvent {

  public onChangeData: EventEmitter<any> = new EventEmitter<any>();
  public onDateChangeScheduleStart: EventEmitter<any> = new EventEmitter<any>();
  public onDateChangeScheduleEnd: EventEmitter<any> = new EventEmitter<any>();
  public onActionIncomplete: EventEmitter<any> = new EventEmitter<any>();
  public removeErrorCompletedAllActions: EventEmitter<boolean> = new EventEmitter<boolean>();
  public onMoveTransitionActionError: EventEmitter<any> = new EventEmitter<any>();
  public onRemoveErrorTransitionAction: EventEmitter<boolean> = new EventEmitter<boolean>();
  public onRol: EventEmitter<string> = new EventEmitter<string>();

  constructor() { }


  public dataChange(data:any) {
    this.onChangeData.emit(data);
  }
 
  public dateChangeScheduleStart(data:any) {
    this.onDateChangeScheduleStart.emit(data);
  }
 
  public dateChangeScheduleEnd(data:any) {
    this.onDateChangeScheduleEnd.emit(data);
  }
 
  public incompleteAction(data:any) {
    this.onActionIncomplete.emit(data);
  }
    
  public removeErrorCompletedAction(value:boolean) {
    this.removeErrorCompletedAllActions.emit(value);
  }

  public moveTransitionActionError(move:any) {
    this.onMoveTransitionActionError.emit(move);
    }
  public removeErrorTransitionAction(value:boolean) {
    this.onRemoveErrorTransitionAction.emit(value);
  }

  public rol(rol:string) {
    this.onRol.emit(rol);
  }

}