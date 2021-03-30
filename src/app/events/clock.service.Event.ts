import { Injectable,EventEmitter } from '@angular/core';

@Injectable()
export class ClockServiceEvent{

    public onServerTime: EventEmitter<Date> = new EventEmitter<Date>();

    public serverTimeChanged(date:Date) {
        this.onServerTime.emit(date);
        }
    
}