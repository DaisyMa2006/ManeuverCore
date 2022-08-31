import { Component, OnInit, Input } from '@angular/core';
import { ActionsModel } from 'src/app/model/Actions.model';
import Utilities from 'src/app/utils/utilities';

declare var $: any;
@Component({
  selector: 'draggable-error-edit',
  templateUrl: './error.component.html',
  styleUrls: ['./error.component.css']
})
export class DraggableFooterErrorsEditComponent implements OnInit {
  @Input() action: ActionsModel
  @Input() typePanel;
  show: boolean = false
  typeError: number;
  type: string
  fechaProgramadaBorrar = "11:30"
  circleColor: string
  block: boolean = false
  messageIsTrue: any;
  utilities = new Utilities();
  constructor() { 
    // This is intentional
  }

  ngOnInit() {
    this.circleColor = 'default-color-circle'
    this.block = true
  }

  clear(index) {
    $(`#error${index}`).hide();
  }

  clean() {
    this.show = false;
    this.typeError = 0;
    this.typeClass(0)
  }

  onError(data) {
    if(!this.utilities.isNullOrUndefined(data)) {
      this.typeError = !this.utilities.isNullOrUndefined(data.type) ? data.type : data;
      this.show = true;
      this.messageIsTrue = !this.utilities.isNullOrUndefined(data.text) ? data.text : undefined;
      !this.utilities.isNullOrUndefined(data.type) ? this.typeClass(data.type) : this.typeClass(data);
    }
  }

  typeClass(type) {
    switch (type) {
      case 1:
        this.type = 'danger'
        this.circleColor = 'danger-color-circle'
        break;
      case 2:
        this.type = 'information'
        this.circleColor = 'information-color-circle'
        break;
      case 3:
      case 4:
        this.type = 'alert'
        this.circleColor = 'alert-color-circle'
        break;

      default:
        this.circleColor = 'default-color-circle'
        break;
    }
  }
}
