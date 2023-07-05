import { Component, Input, Output, EventEmitter, OnInit, ViewChild } from '@angular/core';
import utils from '../../utils/utils';
import { L10n, loadCldr } from '@syncfusion/ej2-base';
import { DateTimePicker } from '@syncfusion/ej2-angular-calendars';
loadCldr(require("cldr-data/main/es-CO/numbers.json"),
  require("cldr-data/main/es-CO/ca-gregorian.json"),
  require("cldr-data/main/es-CO/timeZoneNames.json"));


@Component({
  selector: 'datetime',
  templateUrl: './datetime.component.html',
  styleUrls: ['./datetime.component.css']
})
export class DatetimeComponent implements OnInit {

  @Input() date: any;
  @Input() enableEdit = true;
  @Input() enabled = true;
  @Input() format = 'dd/MM/yyyy HH:mm';
  @Input() min: any;
  @Input() max: any;
  @Input() alert: any;
  @Input() defaultTab: string;
  @Input() readOnlyInput: boolean = false;
  @Input() titleComponent: string = "";
  @Input() showClearButton: boolean = false;

  @Output() valueChange = new EventEmitter();
  @Output() focusChange = new EventEmitter();
  @Output() focusOutChange = new EventEmitter();

  @ViewChild('calendar')
  public datetimepicker: DateTimePicker;

  public dateValue: Date;
  public minDate: Date;
  public maxDate: Date = new Date(2099, 12, 31, 23, 59);
  utils = new utils();

  constructor() {
    // This is intentional
  }

  ngOnInit(): void {
    this.loadComponent();
  }

  change(event: any) {
    if (event != undefined && event != null) {
      this.valueChange.emit(event.value);
    }
  }
  
  setValue(newValue: Date) {
    this.date = newValue;
    this.datetimepicker.value = newValue;
  }

  focusEvent(event) {
    this.focusChange.emit(event);
  }
  focusOutEvent(event){
    this.focusOutChange.emit(event);
  }
  public loadComponent() {
    L10n.load({
      'es-CO': {
        datetimepicker: {
          today: "Hoy",
          placeholder: "Elige una fecha"
        }
      }
    });
  }
}
