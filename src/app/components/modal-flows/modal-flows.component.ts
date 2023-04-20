import { DatePipe } from '@angular/common';
import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { GridComponent } from '@syncfusion/ej2-angular-grids';
import { PageSettingsModel } from '@syncfusion/ej2-grids';
import utils from '../../utils/utils';
declare var require: any;
const $ = require('jquery');
@Component({
  selector: 'modal-flows',
  templateUrl: './modal-flows.component.html',
  styleUrls: ['./modal-flows.component.css']
})
export class ModalFlowsComponent implements OnInit {
  @Input() onSelectFlows;
  utils = new utils();
  @ViewChild("gridSecuence") public gridSecuence: GridComponent;
  public sortOptions = { columns: [{ field: 'startDate', direction: 'Ascending' }] };
  pageSettings: PageSettingsModel;
  date: any;
  data: any;
  flows: any;
  panel: any;
  constructor(private datePipe: DatePipe,
    private router: Router) { }

  ngOnInit() {
    // This is intentional
  }

  openManeuvers(data) {
    $("#modalFlows").modal('hide');
    switch (this.panel) {
      case 'maneuvers': {
        let date = this.utils.convertDateMMddAAAATwo(this.date);
        let url = '/maniobras/maneuvers/' + this.data.id + '/' + data.flowId + '/' + this.data.flowConsignmentGroup.groupNumber + '/' + this.data.actualStatus.id + '/' + date;
        window.open(url, '_blank');
        break;
      }
      case 'event': {
        let url ='/maniobras/event/' + data.flowId;
        window.open(url, '_blank');
        break;
      }

      default:
        break;
    }
  }
}
