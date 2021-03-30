import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { ElementControllerService } from '../../db/controller/element.controller.service'
import Utilities from 'src/app/utils/utilities';
import { SioNotification } from 'src/app/shared/interface/notification.interface';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
declare var $: any;
@Component({
  selector: 'element-modal',
  templateUrl: './element-modal.component.html',
  styleUrls: ['./element-modal.component.css']
})
export class ElementModalComponent implements OnInit {
  utilities = new Utilities();
  @Input() private elements: Array<any> = [];
  @Output() private changeElements = new EventEmitter()
  private allElements;
  public dataMessageElements = {
    "message": '',
    "class": '',
    "visibility": false
  };

  constructor(private elementControllerService: ElementControllerService,
    private sioAlertService: SioAlertService) { }

  ngOnInit() {
  }

  showModal() {
    this.getAllElements()
    $('#elementsModal').modal('show')
  }
  private getAllElements() {
    this.elementControllerService.index()
      .then((data) => {
        data[0].forEach(function (element) {
          if (element.substation == null) {
            element.substation = { name: '' };
          }
        });
        this.allElements = data[0];
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  private changeAditionalElements(event) {
    this.changeElements.emit(event);
  }

  private messageElementsMethod(event) {
    this.dataMessageElements.visibility = true;
    this.dataMessageElements.message = event + ' ya ha sido ingresado';
    this.dataMessageElements.class = 'alert alert-danger';
  }

  userMessages(type, message) {
    let notifications: SioNotification = new SioNotification();
    notifications.Message = message;
    notifications.Type = type;
    this.sioAlertService.notifications(notifications);
  }
}
