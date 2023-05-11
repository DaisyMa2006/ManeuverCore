import { Component, OnInit } from '@angular/core';
import { SignalRService } from './events/signalr.service'
import { SignalrRecelePI } from './events/signalrRecelePI.service';
import { L10n, setCulture } from '@syncfusion/ej2-base';

// Translator Syncfusion
import locale_ES from '../assets/l10n/es'
setCulture('es');
L10n.load(locale_ES);

@Component({
  selector: 'maneuvers-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  constructor(
    private signalRService: SignalRService,
    private signalrRecelePIService: SignalrRecelePI,
  ) {}

  ngOnInit() {
    this.startSignalR();
  }

  startSignalR() {
    this.signalRService.startConnection().then(data => {
      console.debug('SignalR connection maneuvers-core - ', data);
    });
    this.signalrRecelePIService.startConnection().then(data =>{
      console.debug('SignalR connection maneuvers-core-recele - ', data);
    });
  }
}