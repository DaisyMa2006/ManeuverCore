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
  @ViewChild("gridSecuence", {static: false})  public gridSecuence: GridComponent;
  public sortOptions = { columns: [{ field: 'startDate', direction: 'Ascending' }] };
  pageSettings: PageSettingsModel;
  date: any;
  data: any;
  flows: any;
  panel: any;
  constructor(private datePipe: DatePipe,
    private router: Router) { }

  ngOnInit() {
  }

  openManeuvers(data) {
    switch (this.panel) {
      case 'maneuvers':{$("#modalFlows").modal('hide');
                        let date = this.utils.convertDateMMddAAAATwo(this.date);
                        this.router.navigate(['/maneuvers-edit/maneuvers/' + this.data.id + '/' + data.flowId + '/' + this.data.flowConsignmentGroup.groupNumber + '/' + this.data.actualStatus.id + '/' + date]);
                        break;
                      }
      case 'event':{        
                    $("#modalFlows").modal('hide');
                    this.router.navigate(['/maneuvers-edit/event/' + data.flowId]);
                    break;
                  }
    
      default:
        break;
    }
  }
}
