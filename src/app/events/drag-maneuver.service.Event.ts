import { Injectable,EventEmitter } from '@angular/core';

@Injectable()
export class DragManeuverServiceEvent {

  public onDateChangeScheduleStart: EventEmitter<any> = new EventEmitter<any>();
  public onDateChangeScheduleEnd: EventEmitter<any> = new EventEmitter<any>();
  public onRol: EventEmitter<string> = new EventEmitter<string>();
  public onLoadReportDetail: EventEmitter<any> = new EventEmitter<any>();

  constructor() { }

  public dateChangeScheduleStart(data:any) {
    this.onDateChangeScheduleStart.emit(data);
  }

  public dateChangeScheduleEnd(data:any) {
    this.onDateChangeScheduleEnd.emit(data);
  }

  public rol(rol:string) {
    this.onRol.emit(rol);
  }

  public loadReportDetail() {
    this.onLoadReportDetail.emit();
  }

}