import { EventsMastersService } from 'src/app/api/services/sio/events-masters.service';
import { Component, OnInit, ViewChild } from '@angular/core';
import { LoadingScreenService } from '@services/sio/loading-screen.service';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';
import { SioAlertService } from '@shared/services/sio-alerts.service';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';
import { SioAlertModel } from '@shared/model/sio-alert.model';
import Utilities from 'src/app/utils/utilities';
import { GridComponent, PageSettingsModel, SearchSettingsModel, ToolbarItems } from '@syncfusion/ej2-angular-grids';
import { ItemModel } from '@syncfusion/ej2-angular-navigations';

@Component({
  selector: 'app-events-masters-validity',
  templateUrl: './events-masters-validity.component.html',
  styleUrls: ['./events-masters-validity.component.scss']
})
export class EventsMastersValidityComponent implements OnInit {

  @ViewChild('modalMastersEventValidity', { static: false }) public modalMastersEventValidity: DialogComponent;
  public widthModalMastersEventValidity = '50%';
  public animationSettingsMastersEventValidity = { effect: 'None' };
  public showCloseIconMastersEventValidity = true;
  public position: object = { X: 'center', Y: 'top' };
  public isModalMastersEventValidity: boolean = true;
  public titleModal = 'Finalizar Vigencias';
  
  public unavailabilities = [];

  private sioAlert: any;
  utilities = new Utilities();

  @ViewChild('grid', {static: false}) public grid: GridComponent;
  public sortOptions = { columns: [{ field: 'date', direction: 'Ascending' }] };
  public pageSettings: PageSettingsModel;
  public searchSettings: SearchSettingsModel;
  public filter: any;
  public filterSettings: any;
  public selectionSettings: any;
  public toolbarOptions: (ToolbarItems | ItemModel)[];
  public formatoptions: Object;
  public height = {
    gridHeight: 300
  };
  

  constructor(private eventsMastersService: EventsMastersService,
    private loadingScreenService: LoadingScreenService,
    private sioAlertService: SioAlertService,) { 

      this.sioAlert = new sioAlertMessage(sioAlertService);
    }

  ngOnInit(): void {
    this.setGridConf();
  }

  showModal() {
    this.getUnavailabilitiesMasterEvents();
    this.modalMastersEventValidity.width = '80%';
    this.modalMastersEventValidity.show();
  }

  closeModal() {
    this.modalMastersEventValidity.hide();
  }

  getUnavailabilitiesMasterEvents() {
    this.loadingScreenService.startLoading();
    this.eventsMastersService.getUnavailabilitiesMasterEvents().subscribe((data : any[]) => {
      this.unavailabilities = data.map(function(unavailability){
        unavailability.occurrenceTime = new Date(unavailability.occurrenceTime);
        return unavailability;
      });
      this.loadingScreenService.stopLoading();
    },
    (error) => {
      this.loadingScreenService.stopLoading();
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    });
  }

  finalizeEventsMaster(){
    this.loadingScreenService.startLoading();
    this.eventsMastersService.finalizeEventsMaster().subscribe((data) => {
      this.sioAlertService.alert(this.questionNotification('success', '', 'Eventos maestros relacionados con sus disponibilidades.', false))
        .then(() => {
          this.unavailabilities = [];
          this.modalMastersEventValidity.hide();
          this.grid.clearSelection();
        });
      this.loadingScreenService.stopLoading();
    },
    (error) => {
      this.loadingScreenService.stopLoading();
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    });
  }

  questionNotification(notification, textTittle, message, confirmation) {
    return new SioAlertModel(
      {
        type: notification,
        title: textTittle,
        text: message,
        showConfirmButton: confirmation
      }
    );
  }
  setGridConf() {
    this.filter = { type: 'Excel' };
    this.selectionSettings = { persistSelection: true, type: 'Multiple', checkboxOnly: true };
    this.pageSettings = { pageSizes: true, pageSize: 20 };
    this.searchSettings = { fields: ['consecutive'], operator: 'contains', ignoreCase: true };
    this.filterSettings = { type: 'Menu' };
    this.formatoptions = { type: 'dateTime', format: 'dd/MM/y HH:mm:ss' };
  }

  swEventsWithAvailability(){
    return (this.unavailabilities.length > 0 && this.unavailabilities.filter(x=>x['actionTypeName'] == 'Disponible').length > 0);
  }

}
