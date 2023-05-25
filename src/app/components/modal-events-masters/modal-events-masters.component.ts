import {Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {DialogComponent} from '@syncfusion/ej2-angular-popups';
import {EventsService} from '@services/sio/events.service';
import {GridComponent, SelectionSettingsModel} from '@syncfusion/ej2-angular-grids';

@Component({
  selector: 'app-modal-events-masters',
  templateUrl: './modal-events-masters.component.html',
  styleUrls: ['./modal-events-masters.component.scss']
})
export class ModalEventsMastersComponent implements OnInit {
  public animationSettingsEventsMaster = {effect: 'None'};
  public consecutive = '';
  dataEventList;
  public datePublic = new Date();
  eventsSelected = [];
  public isModalEventsMaster = true;
  public position: object = {X: 'center', Y: 'top'};
  public titleModal = 'Agregar evento maestro';
  public widthModalEventsMaster = '35%';
  public showCloseIconEventsMaster = true;
  selectionSettings: SelectionSettingsModel;

  @Input() callPage;
  @Output() addingEvents = new EventEmitter();
  @ViewChild('gridEvents') public grid: GridComponent;
  @ViewChild('modalEventMaster', {static: false}) public modalEventMaster: DialogComponent;

  constructor(private eventService: EventsService) {
  }

  ngOnInit(): void {
    this.eventsSelected = [];
    this.selectionSettings = {persistSelection: true, type: 'Multiple', checkboxOnly: true};
  }

  addingEvent() {
    this.addingEvents.emit(this.eventsSelected);
    this.closeModal();
  }

  getEventByConsecutive(consecutive: string) {
    this.eventService.getEventByConsecutive(consecutive).subscribe(response => {
      this.addingEvents.emit(response);
      this.dataEventList = response;
    });
  }

  showModalEvent(): void {
    this.modalEventMaster.show();
  }

  clearSearch(): void {
    this.consecutive = '';
  }
  onDialogClose() {
    this.consecutive = '';
    this.eventsSelected = [];
    this.dataEventList = [];
    // Add your triggers here
  }
  searchConsecutive(): void {
    this.eventService.getEventByConsecutive(this.consecutive).subscribe(response => {
      this.dataEventList = response;
    });
  }

  closeModal(): void {
    this.modalEventMaster.hide();
    this.dataEventList = [];
    this.consecutive = '';
  }

  rowSelectedOrDeselected() {
    this.eventsSelected = this.grid.getSelectedRecords();
  }
}
