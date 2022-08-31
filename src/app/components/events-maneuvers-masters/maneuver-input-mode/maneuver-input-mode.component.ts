import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';

@Component({
  selector: 'maneuver-input-mode',
  templateUrl: './maneuver-input-mode.component.html',
  styleUrls: ['./maneuver-input-mode.component.scss']
})
export class ManeuverInputModeComponent implements OnInit {
  @Output() maneuverInputMode = new EventEmitter();
  
  /**Define propiedades en modal */
  @ViewChild('modalManeuverInputMode', { static: false }) public modalManeuverInputMode: DialogComponent;
  public widthModalManeuverInputMode = '50%';
  public animationSettingsManeuverInputMode = { effect: 'None' };
  public showCloseIconManeuverInputMode = true;
  public position: object = { X: 'center', Y: 'top' };
  public isModalManeuverInputMode: boolean = true;
  public titleModal = 'Modo de Ingreso';

  /**Variables Globales */
  dataEvent: any;

  constructor() { 
    // This is intentional
  }

  ngOnInit(): void {
    // This is intentional
  }

  showModal(dataEvent) {
    this.dataEvent = JSON.parse(JSON.stringify(dataEvent));
    this.modalManeuverInputMode.width = '300px';
    this.modalManeuverInputMode.show();
  }

  entryMode(mode) {
    this.maneuverInputMode.emit({dataEvent: this.dataEvent, mode: mode});
  }

  closeModal() {
    this.modalManeuverInputMode.hide();
  }

}
