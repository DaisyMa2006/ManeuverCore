import {Component, OnInit, ViewChild} from '@angular/core';
import {DialogComponent} from '@syncfusion/ej2-angular-popups';

@Component({
  selector: 'app-management-time-event',
  templateUrl: './management-time-event.component.html',
  styleUrls: ['./management-time-event.component.scss']
})
export class ManagementTimeEventComponent implements OnInit {

  public animationModal = {effect: 'None'};
  public boolShowClose = true;
  public position: object = {X: 'center', Y: 'top'};
  public titleModal = 'Gestion tiempos';
  public widthModal = '35%';

  @ViewChild('modalDialog') public $modalDialog: DialogComponent;

  constructor() {
  }

  ngOnInit(): void {
  }

  closeModal() {

  }
  onDialogClose(){

  }
  saveEvent() {

  }

  showModal(eventMaster){
    this.$modalDialog.show();
  }
}
