import { Component, OnInit, ViewChild } from '@angular/core';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';

@Component({
  selector: 'app-modal-result-text',
  templateUrl: './modal-result-text.component.html',
  styleUrls: ['./modal-result-text.component.scss']
})
export class ModalResultTextComponent implements OnInit {

  public widthModalResult = '90%';
  public animationSettingsResult = { effect: 'None' };
  public showCloseIconResult = true;
  public positionResult: object = { X: 'center', Y: 'top' };
  public isModalResult: boolean = true;
  public titleModalResult = '';
  public typeIcon = '';
  messageResult: any;

  @ViewChild('notificationResult') modalNotificationResult: DialogComponent;

  constructor() { }

  ngOnInit(): void {
  }

  showModalResultText(type, message){
    this.typeIcon = type;
    this.messageResult = message;
    this.modalNotificationResult.show();
  }

  closeModalResult(){
    this.modalNotificationResult.hide();
  }

}
