import { Component, OnInit, ViewChild } from '@angular/core';
import { LoadingScreenService } from '@services/sio/loading-screen.service';
import { ReceleService } from '@services/sio/recele.service';
import { SioAlertModel } from '@shared/model/sio-alert.model';
import { SioAlertService } from '@shared/services/sio-alerts.service';
import { FilterSettingsModel, GridComponent, PageSettingsModel, SelectionService, SelectionSettingsModel } from '@syncfusion/ej2-angular-grids';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';
import sioAlertMessage from '@utils/template/sioAlertMessage';
import { Guid } from 'guid-typescript';
import * as moment from 'moment';
import Utilities from 'src/app/utils/utilities';
@Component({
  selector: 'modal-files-recele',
  templateUrl: './modal-files-recele.component.html',
  providers: [SelectionService],
  styleUrls: ['./modal-files-recele.component.scss']
})
export class ModalFilesReceleComponent implements OnInit {
  //Modal TS
  @ViewChild('receleModal') public $receleModal: DialogComponent;
  public widthModalCopyConsigment = '35%';
  public animationSettingsCopyConsigments = { effect: 'None' };
  public showCloseIconCopyConsigment = true;
  public position: object = { X: 'center', Y: 'top' };
  public isModalCopyConsigment: boolean = true;
  public titleModal = 'Carga de Recele';
  //Configuración Grid
  @ViewChild('gridFiles') public $gridFiles: GridComponent;
  dataFilesRecele: any = [];
  public pageSettings: PageSettingsModel;
  public selectionOptions: SelectionSettingsModel;
  public filterSettings: FilterSettingsModel;
  public sortOptions: Object;
  public fileSelected: any;
  //Globals
  sioAlert: any;
  utilities = new Utilities();
  objectDate: { year: number; week: number; dayOfWeek: string, formatServer: string };
  date: any;
  firstModal: boolean = true;
  constructor(private receleService: ReceleService,
              private readonly sioAlertService: SioAlertService,
              private loadingScreenService: LoadingScreenService) {
                this.sioAlert = new sioAlertMessage(sioAlertService); 
              }

  ngOnInit(): void {
    this.configGridForDefault();
  }

  showModal(date) {
    this.$gridFiles.goToPage(1);
    this.dataFilesRecele = [];
    this.getYearAndWeek(date);
    this.loadFilesReceleData();
    this.$receleModal.show();
  }

  closeModal() {
    this.$receleModal.hide();
  }

  getYearAndWeek(date){
    this.date = date;
    const DayWeek = new Array('monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday','sunday');
    const dateFilter = moment(date);
    this.objectDate = {
      year: dateFilter.year(),
      week: dateFilter.week(),
      dayOfWeek: DayWeek[dateFilter.weekday()],
      formatServer: dateFilter.format('YYYY-MM-DD')
    }
  }

  configGridForDefault() {
    this.selectionOptions = {checkboxOnly: true, persistSelection: true};
    let pageItems = ['Todos', 5, 10, 12, 20, 50, 100]
    this.pageSettings = {pageSizes: pageItems, pageSize: 5 };
    this.filterSettings = { type: 'Excel' };
  }

  loadFilesReceleData(){
    this.loadingScreenService.startLoading();
    this.receleService.getListReportsByDate(this.objectDate.year,this.objectDate.week).subscribe(resp =>{
      this.dataFilesRecele = [...this.utilities.sortingByMaxDate(resp,'publicationDate')];
      this.dataFilesRecele = [...resp.map(file =>{
        file.publicationDate = moment(file.publicationDate).format('DD/MM/YYYY HH:mm');
        return file;
      })];
      this.loadingScreenService.stopLoading();
    },
    errorDataFiles =>{
      this.loadingScreenService.stopLoading();
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(errorDataFiles));
    })
  }

  loadReportsById(){
    const idRecele:any = this.$gridFiles.getSelectedRecords();
    if(idRecele.length == 0){
      this.sioAlertService.alert(new SioAlertModel({type: "info",title: "", text: 'Debe seleccionar un RECELE.'}));
      return
    }
    this.loadingScreenService.startLoading();
    this.receleService.loadReportsById(Guid.parse(idRecele[0].id),this.objectDate.dayOfWeek,this.objectDate.formatServer).subscribe(() =>{
      this.closeModal();
      this.loadingScreenService.stopLoading();
      let datemessage =moment(this.date).format('DD/MM/YYYY');
      this.sioAlertService.alert(new SioAlertModel( { type: "success", title: "", text: 'El RECELE para el ' + datemessage + ' fue cargado de forma exitosa.'}));
    },
    errorLoadFiles =>{
      this.loadingScreenService.stopLoading();
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(errorLoadFiles));
    })
  }

  rowSelecting() {
    if(this.$gridFiles.getSelectedRecords().length){  
      this.$gridFiles.clearSelection();  
    }  
  }

  actionComplete(e){
    if(e.requestType == "refresh" && !this.utilities.isNullOrUndefined(e.rows)){
      this.$gridFiles.selectRow(0);
    }
    if(e.requestType == "paging" && !this.utilities.isNullOrUndefined(e.rows)){
      e.currentPage == 1 ? this.$gridFiles.selectRow(0) : this.$gridFiles.clearSelection();
    }
  }

  /* istanbul ignore next */
  headerCellInfo(args) { 
    args.node.getElementsByClassName("e-checkbox-wrapper")[0] && args.node.getElementsByClassName("e-checkbox-wrapper")[0].remove(); 
  } 
}
