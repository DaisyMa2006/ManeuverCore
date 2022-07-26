import { Component, OnInit } from '@angular/core';
import { SignalRService } from './events/signalr.service'
import { SignalrRecelePI } from './events/signalrRecelePI.service';
import { L10n, setCulture } from '@syncfusion/ej2-base';

// Translator Syncfusion
import locale_ES from '../assets/l10n/es'
setCulture('es');
L10n.load(locale_ES);

declare var $: any;

@Component({
  selector: 'maneuvers-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  private permission: Array<string> = [
    "/login",
    "/maneuvers",
    "/create-templates",
    "/edit",
    "/events-panel",
    "voltage"
  ]


  constructor(
    private signalRService: SignalRService,
    private signalrRecelePIService: SignalrRecelePI,
  ) {}

  ngOnInit() {
    this.startSignalR();
  }

  startSignalR() {
    this.signalRService.startConnection()
      .then((data) => {

      });
    this.signalrRecelePIService.startConnection()
      .then((data) => {

      });
  }
}