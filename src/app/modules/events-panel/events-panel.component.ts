import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'events-panel',
  templateUrl: './events-panel.component.html',
  styleUrls: ['./events-panel.component.scss']
})
export class EventsPanelComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

  clickTab(event) {
    // if (event.selectedItem.innerText.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "").replace(/ /g, '') == "accion-causa" && this.flag) {
    //   this.masterListServiceEvent.loadNewColumns(true);
    //   //flag should be setted before refresh
    //   this.flag = false;
    //   this.actionCauseTab.refresh();
    // }
  }

}
