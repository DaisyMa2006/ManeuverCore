import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { L10n, loadCldr } from '@syncfusion/ej2-base';
loadCldr(require("cldr-data/main/es-CO/numbers.json"),
  require("cldr-data/main/es-CO/ca-gregorian.json"),
  require("cldr-data/main/es-CO/timeZoneNames.json"));


@Component({
  selector: 'date',
  templateUrl: './date.component.html',
  styleUrls: ['./date.component.css']
})
export class DateComponent implements OnInit {

  @Input() date: any
  @Input() enableEdit = true;
  @Input() readOnly = false;
  @Input() enabled = true;
  @Input() format = "dd/MM/yyyy"
  @Input() min: any;
  @Input() max: any;
  @Input() showClearButton: boolean = false;

  @Output() valueChange = new EventEmitter();

  public dateValue: Date = new Date();
  public minDate: Date;
  public maxDate: Date;

  constructor() { 
    // This is intentional
  }

  change(event) {
    if (event != undefined && event != null ) this.valueChange.emit(event.value);
  }

  ngOnInit(): void {
    this.loadComponent();
    this.dateValue = this.date != null  && this.date != undefined ? new Date(this.date) : null;
  }


  public loadComponent() {
    L10n.load({
      'es-CO': {
        datepicker: {
          today: "Hoy",
          placeholder: "Elige una fecha"
        }
      }
    });
  }
}
