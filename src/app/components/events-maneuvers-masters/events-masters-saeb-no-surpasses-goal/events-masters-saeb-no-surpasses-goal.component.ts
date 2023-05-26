import Utilities from 'src/app/utils/utilities';
import { GridComponent, SearchSettingsModel } from '@syncfusion/ej2-angular-grids';
import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { ItemModel } from '@syncfusion/ej2-angular-navigations';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';
import { PageSettingsModel, ToolbarItems } from '@syncfusion/ej2-grids';
import { DateComponent } from '@components/date/date.component';
import { EventsMastersService } from '@services/sio/events-masters.service';
import { LoadingScreenService } from '@services/sio/loading-screen.service';
import { SioAlertModel } from '@shared/model/sio-alert.model';
import { SioAlertService } from '@shared/services/sio-alerts.service';
import sioAlertMessage from '@utils/template/sioAlertMessage';
import * as moment from 'moment';

@Component({
  selector: 'app-events-masters-saeb-no-surpasses-goal',
  templateUrl: './events-masters-saeb-no-surpasses-goal.component.html',
  styleUrls: ['./events-masters-saeb-no-surpasses-goal.component.scss']
})
export class EventsMastersSAEBNoSurpassesGoalComponent implements OnInit {
  @Output() searchEventsMasters = new EventEmitter<any>();
  @ViewChild('dateFilter') public dateFilter: DateComponent;
  @ViewChild('modalMastersEventSAEB', { static: false }) public modalMastersEventSAEB: DialogComponent;
  public widthModalMastersEventSAEB= '50%';
  public animationSettingsMastersEventSAEB = { effect: 'None' };
  public showCloseIconMastersEventSAEB = true;
  public positionMasterEVentSAEB: object = { X: 'center', Y: 'top' };
  public isModalMastersEventSAEB: boolean = true;
  public titleModalMasterEVentSAEB = 'Validación meta no programa SAEB';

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
  public dateStartFilter: string = moment(moment(new Date()).subtract(3, 'day')).format('MM/DD/YYYY 23:59');
  public cardFiltersCollapsed = true;
  utilities = new Utilities();
  private sioAlert: any;
  elementsNoSurpassesGoal : any[] = [];

  constructor(private eventsMastersService: EventsMastersService,
    private loadingScreenService: LoadingScreenService,
    private sioAlertService: SioAlertService,
    ) { 

      this.sioAlert = new sioAlertMessage(sioAlertService);
    }

  ngOnInit(): void {
    this.elementsNoSurpassesGoal = [];
    this.setGridConf();
  }

  showModalMasterEventSAEB() {
    this.elementsNoSurpassesGoal = [];
    this.modalMastersEventSAEB.width = '80%';
    this.modalMastersEventSAEB.show();
  }

  closeModalMasterEventSAEB() {
    this.modalMastersEventSAEB.hide();
  }
  clearSearchMasterEventSAEB(){
    this.dateStartFilter = moment(moment(new Date()).subtract(3, 'day')).format('MM/DD/YYYY 23:59');
    this.dateFilter.setValue(new Date(this.dateStartFilter));
    this.elementsNoSurpassesGoal = [];
  }
  searchMasterEventSAEB(){
    this.elementsNoSurpassesGoal = [];
    this.loadingScreenService.startLoading();
    const dataFilter = {
      cutOffDateTime : moment(this.dateStartFilter).format('YYYY-MM-DD 00:00'),
      CutOffDateTimeEnd : moment(this.dateStartFilter).format('YYYY-MM-DD 23:59')
    }
    this.eventsMastersService.searchGoalSAEB(dataFilter).subscribe((data) => {
      console.log("Data", data)
      this.elementsNoSurpassesGoal = data;
      
      setTimeout(() => {
        this.grid.selectRows(this.utilities.getArrayNumbers(this.elementsNoSurpassesGoal.length));
        console.log("Prueba",this.grid.getSelectedRecords())
      }, 500);
      this.loadingScreenService.stopLoading();
    },
    (error) => {
      this.loadingScreenService.stopLoading();
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    });
  }
  createMasterEventSAEB(){
    this.loadingScreenService.startLoading();
    const dataFilter = {
      StartDate : moment(this.dateStartFilter).format('YYYY-MM-DD 00:00'),
      EndDate : moment(this.dateStartFilter).format('YYYY-MM-DD 23:59'),
      ElementsSAEB : this.grid.getSelectedRecords()
    }
    this.eventsMastersService.generateAutomaticMasterEvent(dataFilter).subscribe((data) => {
      this.loadingScreenService.stopLoading();
      let dataAlert : any = {
        type : data['created'] ? 'success' : 'info',
        message : data['created'] ? 'Los eventos maestros de SAEB fueron creados exitosamente' : 'Todos los eventos Maestros de SAEB se encuentran creados para la fecha.'
      } 
      this.sioAlertService.alert(this.questionNotification(dataAlert.type, '', dataAlert.message, false))
        .then(() => {
          this.closeModalMasterEventSAEB();
          this.searchEventsMasters.emit();
        });
    },
    (error) => {
      this.loadingScreenService.stopLoading();
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    });
  }
  isEnableCreate(){
    return this.grid && this.grid.getSelectedRecords().length == 0;
  }
  collapseCardFilter(): void {
    this.cardFiltersCollapsed = !this.cardFiltersCollapsed;
  }

  setGridConf() {
    this.filter = { type: 'Excel' };
    this.selectionSettings = { persistSelection: true, type: 'Multiple', checkboxOnly: true };
    this.pageSettings = { pageSizes: true, pageSize: 10 };
    this.searchSettings = { fields: ['consecutive'], operator: 'contains', ignoreCase: true };
    this.filterSettings = { type: 'Menu' };
    this.formatoptions = { type: 'dateTime', format: 'dd/MM/y HH:mm' };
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

  changeStartDateFilter(event) {
    console.log("Prueba2",event)
    this.dateStartFilter = moment(event).format('MM/DD/YYYY 23:59');
    this.dateFilter.setValue(new Date(this.dateStartFilter));
  }

}
