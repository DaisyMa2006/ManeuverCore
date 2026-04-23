import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { DatePipe } from '@angular/common';
import { LoadingScreenService } from '@services/sio/loading-screen.service';
import { ReceleService } from '@services/sio/recele.service';
import { SioAlertModel } from '@shared/model/sio-alert.model';
import { SioAlertService } from '@shared/services/sio-alerts.service';
import { FilterSettingsModel, GridComponent, PageSettingsModel, SelectionService, SelectionSettingsModel } from '@syncfusion/ej2-angular-grids';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';
import sioAlertMessage from '@utils/template/sioAlertMessage';
import { Guid } from 'guid-typescript';
import * as moment from 'moment';
import * as XLSX from 'xlsx';
import Utilities from 'src/app/utils/utilities';

// tslint:disable-next-line:variable-name
const momentFn: (date?: any) => moment.Moment = (moment as any).default || moment;

@Component({
  selector: 'modal-files-recele',
  templateUrl: './modal-files-recele.component.html',
  providers: [SelectionService, DatePipe],
  styleUrls: ['./modal-files-recele.component.scss']
})
export class ModalFilesReceleComponent implements OnInit {
  //Modal TS
  @ViewChild('receleModal') public $receleModal!: DialogComponent;
  public widthModalCopyConsigment = '40%';
  public animationSettingsCopyConsigments = { effect: 'None' };
  public showCloseIconCopyConsigment = true;
  public position: object = { X: 'center', Y: 'top' };
  public isModalCopyConsigment: boolean = true;
  public titleModal = 'Carga de Recele';
  //Configuración Grid
  @ViewChild('gridFiles') public $gridFiles!: GridComponent;
  @ViewChild('fileInput') public fileInput!: ElementRef;
  dataFilesRecele: any = [];
  public pageSettings!: PageSettingsModel;
  public selectionOptions!: SelectionSettingsModel;
  public filterSettings!: FilterSettingsModel;
  public sortOptions!: Object;
  public fileSelected: any;
  // Estado del archivo Excel
  selectedFile: File | null = null;
  selectedFileName: string = '';
  //Globals
  sioAlert: any;
  utilities = new Utilities();
  objectDate!: { year: number; week: number; dayOfWeek: string, formatServer: string };
  date: any;

  constructor(private receleService: ReceleService,
              private readonly sioAlertService: SioAlertService,
              private loadingScreenService: LoadingScreenService,
              private datePipe: DatePipe) {
                this.sioAlert = new sioAlertMessage(sioAlertService);
              }

  ngOnInit(): void {
    this.configGridForDefault();
  }

  showModal(date: any) {
    this.$gridFiles.goToPage(1);
    this.dataFilesRecele = [];
    this.clearFile();
    this.getYearAndWeek(date);
    this.loadFilesReceleData();
    this.$receleModal.show();
  }

  closeModal() {
    this.$receleModal.hide();
  }

  getYearAndWeek(date: any) {
    this.date = date;
    const DayWeek = new Array('monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday','sunday');
    const dateFilter = momentFn(date);
    this.objectDate = {
      year: dateFilter.year(),
      week: dateFilter.week(),
      dayOfWeek: DayWeek[dateFilter.weekday()],
      formatServer: dateFilter.format('YYYY-MM-DD')
    };
  }

  configGridForDefault() {
    this.selectionOptions = {checkboxOnly: true, persistSelection: true};
    let pageItems = ['Todos', 5, 10, 12, 20, 50, 100];
    this.pageSettings = {pageSizes: pageItems, pageSize: 5 };
    this.filterSettings = { type: 'Excel' };
  }

  loadFilesReceleData() {
    this.loadingScreenService.startLoading();
    this.receleService.getListReportsByDate(this.objectDate.year, this.objectDate.week).subscribe(resp => {
      this.dataFilesRecele = [...this.utilities.sortingByMaxDate(resp, 'publicationDate')];
      this.dataFilesRecele = [...resp.map((file: any) => {
        file.publicationDate = momentFn(file.publicationDate).format('DD/MM/YYYY HH:mm');
        return file;
      })];
      this.loadingScreenService.stopLoading();
    },
    (errorDataFiles: any) => {
      this.loadingScreenService.stopLoading();
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(errorDataFiles));
    });
  }

  // ---- Getters de estado de selección ----

  get hasGridSelection(): boolean {
    return !!(this.$gridFiles && this.$gridFiles.getSelectedRecords && this.$gridFiles.getSelectedRecords().length > 0);
  }

  get hasFile(): boolean {
    return this.selectedFile != null;
  }

  /** Deshabilita el botón Cargar si se seleccionan ambas opciones o ninguna (CA3) */
  get isLoadDisabled(): boolean {
    return (this.hasFile && this.hasGridSelection) || (!this.hasFile && !this.hasGridSelection);
  }

  // ---- Manejo de archivo Excel ----

  triggerFileInput() {
    this.fileInput.nativeElement.click();
  }

  onFileSelected(files: FileList) {
    if (!files || files.length === 0) { return; }
    const file = files[0];
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (ext !== 'xls' && ext !== 'xlsx' && ext !== 'xlsm') {
      this.sioAlertService.alert(new SioAlertModel({
        type: 'error', title: '', text: 'Solo se permiten archivos Excel con extensión .xls, .xlsx o .xlsm.'
      }));
      this.clearFile();
      return;
    }
    this.selectedFile = file;
    this.selectedFileName = file.name;
  }

  clearFile() {
    this.selectedFile = null;
    this.selectedFileName = '';
    if (this.fileInput && this.fileInput.nativeElement) {
      this.fileInput.nativeElement.value = '';
    }
  }

  // ---- Carga de RECELE ----

  loadReportsById() {
    if (this.hasFile) {
      this.loadFromExcelFile();
    } else {
      this.loadFromMaintenance();
    }
  }

  private loadFromMaintenance() {
    const idRecele: any = this.$gridFiles.getSelectedRecords();
    if (idRecele.length === 0) {
      this.sioAlertService.alert(new SioAlertModel({ type: 'info', title: '', text: 'Debe seleccionar un RECELE.' }));
      return;
    }
    this.loadingScreenService.startLoading();
    this.receleService.loadReportsById(Guid.parse(idRecele[0].id), this.objectDate.dayOfWeek, this.objectDate.formatServer).subscribe(
      () => {
        this.closeModal();
        this.loadingScreenService.stopLoading();
        const datemessage = momentFn(this.date).format('DD/MM/YYYY');
        this.sioAlertService.alert(new SioAlertModel({ type: 'success', title: '', text: 'El RECELE para el ' + datemessage + ' fue cargado de forma exitosa.' }));
      },
      (errorLoadFiles: any) => {
        this.loadingScreenService.stopLoading();
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(errorLoadFiles));
      }
    );
  }

  /* istanbul ignore next */
  private loadFromExcelFile() {
    if (!this.selectedFile) { return; }
    this.loadingScreenService.startLoading();
    setTimeout(() => { this.parseAndUploadExcel(this.selectedFile as File); }, 1000);
  }

  /* istanbul ignore next */
  private parseAndUploadExcel(file: File) {
    const date = new Date(this.date);
    const latestDate = this.datePipe.transform(date, 'yyyy-MM-dd') || '';
    const DayWeek = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    const day = DayWeek[date.getDay()];
    const numbers = /(\d+)/g;
    const weekNow = date.getDay() !== 0 ? this.calcularSemana(date) : String(Number(this.calcularSemana(date)) - 1);
    const numberWeek = file.name.match(numbers);
    const reader = new FileReader();
    let fileSelect: string;

    reader.onload = (e: any) => {
      const data = e.target.result;
      const workbook = XLSX.read(data, { type: 'binary' });
      if (!this.utilities.isNullOrUndefined(workbook.Sheets[day]) && numberWeek && numberWeek[0] === weekNow) {
        fileSelect = JSON.stringify(XLSX.utils.sheet_to_json(workbook.Sheets[day], { blankrows: false }));
        if (!this.utilities.isNullOrUndefined(fileSelect)) {
          this.receleService.loadFromExcel(JSON.parse(fileSelect), latestDate).subscribe(
            (result: any) => {
              if (result) {
                this.clearFile();
                this.loadingScreenService.stopLoading();
                this.closeModal();
                const datemessage = momentFn(date).format('DD/MM/YYYY');
                this.sioAlertService.alert(new SioAlertModel({ type: 'success', title: '', text: 'El RECELE para el ' + datemessage + ' fue cargado de forma exitosa.' }));
              } else {
                this.handleExcelStructureError();
              }
            },
            (error: any) => {
              this.loadingScreenService.stopLoading();
              this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
            }
          );
        } else {
          this.loadingScreenService.stopLoading();
          this.sioAlertService.alert(new SioAlertModel({ type: 'error', title: '', text: 'Se produjo un error en la lectura del archivo.' }));
          this.clearFile();
        }
      } else {
        this.loadingScreenService.stopLoading();
        this.sioAlertService.alert(new SioAlertModel({ type: 'error', title: '', text: 'El archivo seleccionado no corresponde a la semana actual o al día actual.' }));
        this.clearFile();
      }
    };

    reader.onerror = () => {
      this.loadingScreenService.stopLoading();
      this.sioAlertService.alert(new SioAlertModel({ type: 'error', title: '', text: 'Se produjo un error al leer el archivo.' }));
      this.clearFile();
    };

    reader.readAsBinaryString(file);
  }

  private handleExcelStructureError() {
    this.clearFile();
    this.loadingScreenService.stopLoading();
    this.sioAlertService.alert(new SioAlertModel({ type: 'error', title: '', text: 'El archivo seleccionado no cumple con la estructura definida para RECELE.' }));
  }

  private calcularSemana(fecha: Date): string {
    const numberDay = fecha.getDay();
    let angularNumberWeek = this.datePipe.transform(fecha, 'ww') || '';
    if (numberDay === 0) {
      angularNumberWeek = String(Number(angularNumberWeek));
    }
    return angularNumberWeek;
  }

  rowSelecting() {
    if (this.$gridFiles.getSelectedRecords().length) {
      this.$gridFiles.clearSelection();
    }
  }

  actionComplete(e: any) {
    if (e.requestType === 'refresh' && !this.utilities.isNullOrUndefined(e.rows)) {
      this.$gridFiles.selectRow(0);
    }
    if (e.requestType === 'paging' && !this.utilities.isNullOrUndefined(e.rows)) {
      e.currentPage === 1 ? this.$gridFiles.selectRow(0) : this.$gridFiles.clearSelection();
    }
  }

  /* istanbul ignore next */
  headerCellInfo(args: any) {
    args.node.getElementsByClassName('e-checkbox-wrapper')[0] && args.node.getElementsByClassName('e-checkbox-wrapper')[0].remove();
  }
}
