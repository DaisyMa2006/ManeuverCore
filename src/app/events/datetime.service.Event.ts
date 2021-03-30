import { Injectable,EventEmitter } from '@angular/core';

@Injectable()
export class DateTimeServiceEvent {

  public onChangeMinDate: EventEmitter<any> = new EventEmitter<any>();

  constructor() { }


  public minDateChange(date:any) {
    this.onChangeMinDate.emit(date);
    }

}