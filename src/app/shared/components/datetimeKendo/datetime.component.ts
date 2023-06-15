import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';

declare var require: any;
var $ = require('jquery');
/* istanbul ignore file */
@Component({
  selector: 'datetimekendo',
  templateUrl: './datetime.component.html',
  styleUrls: ['./datetime.component.css']
})
export class DatetimeKendoComponent implements OnInit, OnChanges {

  @Input() date: any;
  @Input() enableEdit = true;
  @Input() enabled = true;
  @Input() format = 'dd/MM/yyyy HH:mm';
  @Input() min: any;
  @Input() max: any;
  @Input() alert: any;
  @Input() defaultTab: string;
  @Input() readOnlyInput: boolean = false;
  @Output() valueChange = new EventEmitter();

  // private _alert: any;
  // get alert(): any {
  //   return this._alert;
  // }
  // @Input() set alert(alert: any) {
  //   this._alert = alert;
  // }

  public dateValue: Date;
  public minDate: Date;
  public maxDate: Date = new Date(2099, 12, 31, 23, 59);

  constructor() {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes.date && changes.date.currentValue){
      this.refreshDateValue();
    }
  }

  ngOnInit(): void {
    this.refreshDateValue();
    this.minDate = this.min !== null && this.min !== undefined ? new Date(this.min) : null;
  }

  change(event: any) {
    this.valueChange.emit(event);
  }

  focus(event: any) {
    if (this.defaultTab === 'time' && (this.dateValue === null || this.dateValue === undefined)) {
      this.dateValue = new Date();
      this.change(this.dateValue);
    }
  }

  refreshDateValue(){
    this.dateValue = this.date !== null && this.date !== undefined ? new Date(this.date) : null;
  }
}
