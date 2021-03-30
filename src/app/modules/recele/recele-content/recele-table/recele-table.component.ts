import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { environment } from 'src/environments/environment';
@Component({
  selector: 'recele-table',
  templateUrl: './recele-table.component.html',
  styleUrls: ['./recele-table.component.scss']
})
export class ReceleTableComponent implements OnInit {
  @Input() dataTable: any;
  @Input() modeEditEmit: any;
  @Output() emitChangeEdit = new EventEmitter();
  list = [];
  category = environment.recele;
  constructor() { }
  ngOnInit() {
    if (this.list.length == 0) {  this.periodList(); }
  }

  emitChangeEditTable(dataTable: any) {
    let objectDataEmit = {"data": dataTable, "list": this.list};
    this.emitChangeEdit.emit(objectDataEmit);
  }

  periodList() {
    for (let i = 1; i < 25; i++) {
      this.list.push({ "description": i, "value": i });
    }
  }
}
