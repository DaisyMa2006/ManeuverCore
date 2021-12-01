import { Component, OnInit } from '@angular/core';
import { PageSettingsModel, SearchSettingsModel } from '@syncfusion/ej2-grids';

@Component({
  selector: 'affectations-view',
  templateUrl: './affectations-view.component.html',
  styleUrls: ['./affectations-view.component.scss']
})
export class AffectationsViewComponent implements OnInit {

  /**Configuration Grid */
  sortOptions = { columns: [{ field: 'scheduledStartDate', direction: 'Ascending' }] };
  pageSettings: PageSettingsModel;
  searchSettings: SearchSettingsModel;
  filterSettings: any;

  /**Variables Globales */
  showAffectationsView: boolean = false;
  affectations: Array<any> = [];

  constructor() { }

  ngOnInit(): void {
    this.setConfigurationsGrid();
  }

  setConfigurationsGrid() {
    let pageItems = ['Todos', 5, 10, 12, 20, 50, 100]
    this.pageSettings = { pageSizes: pageItems, pageSize: 100};
    this.searchSettings = { fields: ['consecutive'], operator: 'contains', ignoreCase: true };
    this.filterSettings = { type: 'Excel' };
  }

  affectationsView(showAffectationsView) {
    this.showAffectationsView = showAffectationsView;
    //hacer tratamiento de datos
  }

}
