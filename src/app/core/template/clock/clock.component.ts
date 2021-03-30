import { Component, AfterViewInit } from '@angular/core';
import { SignalRService } from 'src/app/events/signalr.service';
import { ClockServiceEvent } from '../../../events/clock.service.Event'
import { ClockService } from 'src/app/api/services/sio/clock.service';
import { Observable } from 'rxjs';

@Component({
    selector: 'app-clock',
    templateUrl: './clock.component.html',
    styleUrls: ['./clock.component.css']
})
export class ClockComponent implements AfterViewInit {

    hora$: Observable<Date>;
    hora: number;
    minutos: string;
    segundos: string;

    constructor(private signalRService: SignalRService,
                private clockServiceEvent: ClockServiceEvent,
                private clockService: ClockService) { }

    ngAfterViewInit() {
        this.signalRService.broadCastListener('ServerTime', this.updateTime, this);
        this.hora$ = this.clockService.getClock();
    }

    updateTime(times) {
        if(this) {
            this.clockServiceEvent.serverTimeChanged(times);
        }        
    }
}
