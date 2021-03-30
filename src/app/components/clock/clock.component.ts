import { Component,AfterViewInit,ChangeDetectorRef, NgZone} from '@angular/core';
import { SignalRService } from 'src/app/events/signalr.service';
import {ClockServiceEvent} from '../../events/clock.service.Event'

@Component({
    selector: 'clock',
    templateUrl: './clock.component.html',
    styleUrls: ['./clock.component.css']
})
export class ClockComponent implements AfterViewInit {

  // datos$: Observable<Clock>;
  hour: any;
  minutes: any;
  seconds: any;
  time:Date
  constructor(private signalRService : SignalRService,
              private clockServiceEvent:ClockServiceEvent,
              private cdRef: ChangeDetectorRef,
              private zone:NgZone) { }


ngAfterViewInit(){
  this.signalRService.broadCastListener("ServerTime", this.updateTime, this);
}
  updateTime(times){
      this.time=new Date(times)
      this.clockServiceEvent.serverTimeChanged(this.time);
      
      this.zone.run(()=>{
        this.hour=this.time.getHours();
        this.minutes = (this.time.getMinutes() < 10) ? '0' + this.time.getMinutes() : this.time.getMinutes().toString();
        this.seconds = (this.time.getSeconds() < 10) ? '0' + this.time.getSeconds() : this.time.getSeconds().toString();
      });
  }
}
