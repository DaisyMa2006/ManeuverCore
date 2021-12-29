import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import utils from '../../utils/utils';

declare var require: any;
var $ = require('jquery');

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
  @Output() valueChange = new EventEmitter();

  // _dateTime: Date;
  // @Input()
  // public set datetime(v: Date) {
  //   const newDate = new Date(v);
  //   if (this._dateTime != newDate) {
  //     this._dateTime = newDate;
  //     this.date = this.utils.convertDate(newDate);
  //     this.datetimeChange.emit(newDate);
  //   }
  // }
  // public get datetime(): Date { return this._dateTime; }

  // @Output() datetimeChange = new EventEmitter();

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
  utils = new utils();

  constructor() {
  }

  ngOnInit(): void {
    this.dateValue = this.date !== null && this.date !== undefined ? new Date(this.date) : null;
    this.minDate = this.min !== null && this.min !== undefined ? new Date(this.min) : null;
  }

  change(event: any) {
    //this.datetime = event;
    this.valueChange.emit(event);
  }

  focus(event: any) {
    if (this.defaultTab === 'time' && (this.dateValue === null || this.dateValue === undefined)) {
      this.dateValue = new Date();
      this.change(this.dateValue);
    }
  }

  ngOnChanges(changes: any) {
    if (changes['date'] !== undefined) {
      this.dateValue = changes['date'].currentValue !== null && changes['date'].currentValue !== undefined
        ? new Date(changes['date'].currentValue) : null;
    }
    // this.dateValue = changes["date"].currentValue !== null && changes["date"].currentValue !== undefined
    //   ? new Date(changes["date"].currentValue) : changes["date"].previousValue !== null
    //   && changes["date"].previousValue !== undefined
    //   ? new Date(changes["date"].previousValue) : null;

    this.utils.convertDate(this.dateValue);

    if (changes['format'] !== undefined) {
      this.format = changes['format'].currentValue;
    }

    if (changes['min'] !== undefined) {
      this.minDate = new Date(this.min);
    }

    if (changes['max'] !== undefined) {
      this.maxDate = new Date(this.max);
    }
  }
}
