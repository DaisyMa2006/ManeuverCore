import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

declare var require: any;
const $ = require('jquery');

@Component({
  selector: 'maneuvers-list',
  templateUrl: './maneuvers-list.component.html',
  styleUrls: ['./maneuvers-list.component.scss']
})
export class ManeuversListComponent implements OnInit {
  @Input() flowsForDay;
  @Output() showList = new EventEmitter();
  public formatoptions = { type: 'dateTime', format: 'd/M/y HH:mm' };  
  public pageSettings = { pageSizes: true, pageSize: 20 };
  public sortOptions = { columns: [{ field: 'consignmentId', direction: 'Ascending' }] };
  constructor() { 
    // This is intentional
  }

  ngOnInit() {
    // This is intentional
  }

}
