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
  // tslint:disable-next-line:ban-types
  dataEventList: Object = [];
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
    this.selectionSettings = {persistSelection: true, type: 'Multiple', checkboxOnly: true};
  }

  addingEvent() {
    console.info(this.eventsSelected)
    this.addingEvents.emit(this.eventsSelected);
    this.closeModal();
  }

  headerCellInfoDesact(args: any) {
    if (!this.callPage) {
      // tslint:disable-next-line:no-unused-expression
      args.node.getElementsByClassName('e-checkbox-wrapper')[0] && args.node.getElementsByClassName('e-checkbox-wrapper')[0].remove();
    }
  }

  onChangeDate(event: any): void {
  }

  showModalEvent(): void {
    this.modalEventMaster.show();
  }

  clearSearch(): void {

  }

  searchConsecutive(): void {
    this.eventService.getEventByConsecutive(this.consecutive).subscribe(response => {
      this.dataEventList = response;
    });
  }

  closeModal(): void {
    this.modalEventMaster.hide();
  }

  rowSelectedOrDeselected() {
    this.eventsSelected = this.grid.getSelectedRecords();
  }
}
