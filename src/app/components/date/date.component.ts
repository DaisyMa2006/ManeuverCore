import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';


@Component({
  selector: 'date',
  templateUrl: './date.component.html',
  styleUrls: ['./date.component.css']
})
export class DateComponent implements OnInit {

  @Input() date: any
  @Input() enableEdit = true;
  @Input() readOnly = true;
  @Input() enabled = true;
  @Input() format = "dd/MM/yyyy"
  @Input() min: any;
  @Input() max: any;
  @Output() valueChange = new EventEmitter();

  public dateValue: Date = new Date();
  public minDate: Date;
  public maxDate: Date;

  constructor() { }

  change(event) {
    this.valueChange.emit(event);
  }

  ngOnInit(): void {
    this.dateValue = this.date != null  && this.date != undefined ? new Date(this.date) : null;
  }

  ngOnChanges(changes) {
    if (changes["date"] != undefined)
      this.dateValue = changes["date"].currentValue != null && changes["date"].currentValue != undefined ? new Date(changes["date"].currentValue) : changes["date"].previousValue != null && changes["date"].previousValue != undefined ? new Date(changes["date"].previousValue) : null;

    if (changes["format"] != undefined)
      this.format = changes["format"].currentValue

    if (changes["min"] != undefined)
      this.minDate = new Date(this.min);

    if (changes["max"] != undefined)
      this.minDate = new Date(this.max);
  }
}
