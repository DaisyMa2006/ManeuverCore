import {Component, OnInit, ViewChild} from '@angular/core';
import * as moment from 'moment';
import {DateComponent} from '@components/date/date.component';
import {GridComponent, PageSettingsModel, RowSelectEventArgs, SearchSettingsModel, ToolbarItems} from '@syncfusion/ej2-angular-grids';
import {ItemModel} from '@syncfusion/ej2-angular-navigations';
import {ModalSeguimientoCnoComponent} from '@components/modal-seguimiento-cno/modal-seguimiento-cno.component';
import {FollowUpService} from '@services/sio/follow-up.service';
import {LoadingScreenService} from '@services/sio/loading-screen.service';
import {finalize} from 'rxjs/operators';
import {SioAlertModel} from '@shared/model/sio-alert.model';
import {SioAlertService} from '@shared/services/sio-alerts.service';
import sioAlertMessage from '@utils/template/sioAlertMessage';
import * as XLSX from 'xlsx';
import convertString from '@utils/utilities';
import {ManagementTimeEventComponent} from '@components/events-maneuvers-masters/management-time-event/management-time-event.component';
import { AuthenticationService } from '@auth/authentication.service';
import { ElementsService } from '@services/sio/elements.service';

@Component({
  selector: 'app-seguimiento-cno',
  templateUrl: './seguimiento-cno.component.html',
  styleUrls: ['./seguimiento-cno.component.scss']
})
export class SeguimientoCnoComponent implements OnInit {

  dataSourceSeguimiento = [];
  public formatoptions;
  public formatDatePublish;
  searchBool = false;
  filter: any;
  filterSettings: any;
  @ViewChild('gridSecuencial') public gridSecuencial: GridComponent;
  public height = {
    gridHeight: 500
  };

  sortOptions = {columns: [{field: 'date', direction: 'Ascending'}]};
  pageSettings: PageSettingsModel;
  searchSettings: SearchSettingsModel;
  protected readonly moment = moment;

  public selectedEvents = [];
  public selectionSettings: any;
  sioAlert;
  public toolbarOptions: (ToolbarItems | ItemModel)[];
  utilities = new convertString();
  validated: any;
  @ViewChild('initialDate') public initialDate: DateComponent;
  valueInitialDate = moment(Date.now()).date(1).subtract(1, 'month').set({hour: 0, minute: 0}).format('MM/DD/YYYY HH:mm');
  @ViewChild('endDate') public endDate: DateComponent;
  valueEndDate = moment(Date()).set({hour: 23, minute: 59}).format('MM/DD/YYYY HH:mm');
  @ViewChild('ModalSeguimientoCno') public $modalSeguimientoCno: ModalSeguimientoCnoComponent;
  @ViewChild(ManagementTimeEventComponent) public $managementTimeEvent: ManagementTimeEventComponent;
  allElementsVig: any[] = [];

  constructor(private followUpService: FollowUpService,
              private sioAlertService: SioAlertService,
              private elementsService: ElementsService,
              private loadingScreenService: LoadingScreenService,
              private auth: AuthenticationService) {
    this.sioAlert = new sioAlertMessage(sioAlertService);
  }

  ngOnInit(): void {
    localStorage.removeItem('dateElementsVigCNO');
    this.validated = this.auth.objectPermissions();
    this.setGridConf();
    this.endDate?.setValue(new Date(this.valueEndDate));
    localStorage.setItem('dateElementsVigCNO',JSON.stringify({dateStart: moment(this.valueInitialDate).format('YYYY-MM-DD'), dateEnd: moment(this.valueEndDate).format('YYYY-MM-DD')}));
  }

  clearSearch(): void {
    this.valueInitialDate = moment(Date.now()).date(1).subtract(1, 'month').set({hour: 0, minute: 0}).format('MM/DD/YYYY HH:mm');
    this.initialDate.setValue(new Date(this.valueInitialDate));
    this.valueEndDate = moment(Date()).set({hour: 23, minute: 59}).format('MM/DD/YYYY HH:mm');
    this.endDate.setValue(new Date(this.valueEndDate));
  }

  changeData(event, field: string): void {
    field === 'initialDate'? this.initialDate.setValue(event) : this.endDate.setValue(event);
    if(!this.utilities.isNullOrUndefined(this.initialDate.date) && !this.utilities.isNullOrUndefined(this.endDate.date)){
      localStorage.removeItem('dateElementsVigCNO');
      localStorage.setItem('dateElementsVigCNO',JSON.stringify({dateStart: moment(this.initialDate.date).format('YYYY-MM-DD'), dateEnd: moment(this.endDate.date).format('YYYY-MM-DD')}));
    }else{
      localStorage.removeItem('dateElementsVigCNO');
    }
  }

  hideOptionsInGrid(): void {
    let buttons = ['btnExcelExport', 'btnNewEventsCno', 'btnEditEvents', 'btnDeleteEvents'];
    let toolbar = [];
    toolbar = [
      {
        text: 'Exportar Excel',
        tooltipText: 'Exportar Excel',
        prefixIcon: 'sio-icon ico-exportar-excel',
        id: 'btnExcelExport',
        align: 'Right'
      },
      this.validated.AGREGAR_SEGUIMIENTO_CNO && {text: 'Añadir', tooltipText: 'Añadir', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewEventsCno', align: 'Left'},
      this.validated.EDITAR_SEGUIMIENTO_CNO && {text: 'Editar', tooltipText: 'Editar', prefixIcon: 'sio-icon ico-editar', id: 'btnEditEvents'},
      this.validated.VISUALIZAR_SEGUIMIENTO_CNO && {text: 'Visualizar', tooltipText: 'Visualizar', prefixIcon: 'sio-icon ico-editar', id: 'btnEditEvents'},
      this.validated.ELIMINAR_SEGUIMIENTO_CNO && {text: 'Eliminar', tooltipText: 'Eliminar', prefixIcon: 'sio-icon ico-eliminar', id: 'btnDeleteEvents'}
    ];
    if (this.selectedEvents.length === 1) {
      buttons = ['btnExcelExport', 'btnNewEventsCno', 'btnEditEvents', 'btnDeleteEvents'];
    }else if (this.selectedEvents.length > 1){
      buttons = ['btnExcelExport', 'btnNewEventsCno', 'btnEditEvents'];
      const differentParent = this.selectedEvents.some((obj, index, self) =>
        self.findIndex(innerObj => innerObj.parentId !== obj.parentId) !== -1);

      if (differentParent) {
        const findIdIndex = buttons.findIndex((t: any) => t === 'btnEditEvents');
        if (findIdIndex > 0) {
          buttons.splice(findIdIndex, 1);
        }
      }
    }else{
      buttons = ['btnExcelExport', 'btnNewEventsCno'];
    }
    this.toolbarOptions = toolbar.filter(item => buttons.some(a => a === item['id']));

  }

  handleDeleteElement(event, typeElement = 'elements') {
    const idsDelete = event.map(({id}) => id);
    const alertModel = new SioAlertModel(
      {
        type: 'question',
        text: `¿Seguro que quieres eliminar el evento?`,
        showConfirmButton: true
      });
    this.sioAlertService.alert(alertModel).then(result => {
      const {value} = result;
      if (value) {
        this.followUpService.deleteFolloUpCno(idsDelete).pipe(
          finalize(() => {
            this.onSearchCno();
          })
        ).subscribe(response => {
          if (response) {
            const alertModelDelete = new SioAlertModel(
              {
                type: 'success',
                text: `El nuevo activo en seguimiento se ha borrado de forma exitosa.`,
                showConfirmButton: false
              });
            this.sioAlertService.alert(alertModelDelete).then(() => {
              this.selectedEvents = [];
              this.hideOptionsInGrid();
            });

          }
        });
      }
    });
  }

  onSearchCno(): void {
    this.searchBool = true;
    const paramsSend = {
      StartDateEvent: moment(this.initialDate.date).format('YYYY-MM-DD HH:mm'),
      EndDateEvent: moment(this.endDate.date).format('YYYY-MM-DD HH:mm')
    };
    this.loadingScreenService.startLoading();
    this.followUpService.getFollowUpCno(paramsSend).pipe(
      finalize(() => {
        this.gridSecuencial.clearSelection();
        this.loadingScreenService.stopLoading();
      })
    ).subscribe(resp => {
      this.dataSourceSeguimiento = resp;
    });
  }

  rowSelected(event: RowSelectEventArgs): void {
    this.selectedEvents.push(event.data);
    this.hideOptionsInGrid();
  }

  rowSelectedOrDeselected(event: RowSelectEventArgs): void {
    const findIndex = this.selectedEvents.findIndex(x => x.id === event.data['id']);
    this.selectedEvents.splice(findIndex, 1);
    this.hideOptionsInGrid();
  }

  setGridConf() {
    this.filter = {type: 'Excel'};
    this.selectionSettings = {persistSelection: true, type: 'Multiple', checkboxOnly: true};
    this.pageSettings = {pageSizes: true, pageSize: 20};
    this.searchSettings = {fields: ['consecutive'], operator: 'contains', ignoreCase: true};
    this.filterSettings = {type: 'Menu'};
    this.formatoptions = {type: 'dateTime', format: 'dd/MM/y HH:mm'};
    this.formatDatePublish = {type: 'dateTime', format: 'dd/MM/y'};
    const buttons = ['btnEvent', 'btnExcelExport'];
    this.toolbarOptions = this.setToolbarGrid(buttons);
  }

  setToolbarGrid(arg: Array<string>) {
    let toolbar: (ToolbarItems | ItemModel)[];
    toolbar = [
      {
        text: 'Exportar Excel',
        tooltipText: 'Exportar Excel',
        prefixIcon: 'sio-icon ico-exportar-excel',
        id: 'btnExcelExport',
        align: 'Right'
      },
      this.validated.AGREGAR_SEGUIMIENTO_CNO && {text: 'Añadir', tooltipText: 'Añadir', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewEventsCno', align: 'Left'}
    ];
    return toolbar;
  }

  showModalManagementTime(data) {
    if (this.validated.GESTIONAR_TIEMPO_SEGUIMIENTO_CNO || this.validated.VISUALIZAR_GESTIONAR_TIEMPO_SEGUIMIENTO_CNO){
      this.$managementTimeEvent.showModal(data);
    }
  }

  toolbarClick(args: any): void {
    const {item: {id}} = args;
    switch (id) {
      case 'btnNewEvents':
        this.$modalSeguimientoCno.showModal();
        break;
      case 'btnDeleteEvents':
        this.handleDeleteElement(this.selectedEvents);
        break;
      case 'btnExcelExport':
        let dataExportExcel = this.dataSourceSeguimiento;
        if (this.gridSecuencial.getSelectedRecords().length > 0) {
          dataExportExcel = this.gridSecuencial.getSelectedRecords();
        }
        this.exportExcel(dataExportExcel);
        break;
      default:
        this.selectedEvents = this.gridSecuencial.getSelectedRecords();
        this.$modalSeguimientoCno.showModal(this.selectedEvents[0]);
        break;
    }
  }

  exportExcel(eventsData) {
    this.getDataToExcelExportEvents(eventsData)
      .then((dataExportEventObject: any) => {
        const yearName = moment(this.initialDate.date).format('YYYY').toString();
        const monthName = moment(this.initialDate.date).format('MM').toString();
        const wb = XLSX.utils.book_new();
        const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(dataExportEventObject.dataToExport);
        ws['!cols'] = dataExportEventObject.colsLength;
        XLSX.utils.book_append_sheet(wb, ws, 'Eventos_AplicaciónProcedimiento');
        XLSX.writeFile(wb, `Identificación_Modificación_Activo_Causante_${yearName}-${monthName}.xlsx`);
      })
      .catch((error) => {
        console.error('error in method getDataToExcelExportEvents', error);
      });
  }

  getDataToExcelExportEvents(dataEventExportSort) {
    return new Promise((resolve) => {
      const dataEventToExport: Array<any> = [];
      const colLength: Array<any> = [];
      const colWidth = {
        Consecutivo: {width: 0},
        'Fecha inicio/hora': {width: 0},
        'Fecha fin/hora': {width: 0},
        Agente: {width: 0},
        Descripción: {width: 0},
        'Nuevo activo identificado': {width: 0},
        'Agente operador nuevos activos identificados': {width: 0},
        'Representante comercial ante el LAC nuevos activos identificados': {width: 0},
        'Observación CND': {width: 0},
        'Fecha publicación informe': {width: 0},
        Estado: {width: 0},
      };

      dataEventExportSort.map((event: any) => {
        const observationCno = event.descriptionTypeId !== null ?
          event.descriptionType.value === 'Otro' ? event.descriptiontime : event.descriptionType.value :'';

        dataEventToExport.push({
          Consecutivo: this.setColumnWidthForHeaders(colWidth, 'Consecutivo', event.consecutiveEvent),
          'Fecha inicio/hora': this.setColumnWidthForHeaders(colWidth, 'Fecha inicio/hora',
            moment(event.startDateEvent).format('DD/MM/YYYY HH:mm')),
          'Fecha fin/hora': this.setColumnWidthForHeaders(colWidth, 'Fecha fin/hora',
            moment(event.endDateEvent).format('DD/MM/YYYY HH:mm')),
          Agente: this.setColumnWidthForHeaders(colWidth, 'Agente', event.companyEvent),
          Descripción: this.setColumnWidthForHeaders(colWidth, 'Descripción', event.descriptionEvent),
          'Nuevo activo identificado': this.setColumnWidthForHeaders(colWidth, 'Nuevo activo identificado', event.elementName),
          'Agente operador nuevos activos identificados': this.setColumnWidthForHeaders(colWidth,
            'Agente operador nuevos activos identificados', event.elementCompanyShortName),
          'Representante comercial ante el LAC nuevos activos identificados': this.setColumnWidthForHeaders(colWidth,
            'Representante comercial ante el LAC nuevos activos identificados', ''),
          'Observación CND': this.setColumnWidthForHeaders(colWidth, 'Observación CND', observationCno),
          'Fecha publicación informe': this.setColumnWidthForHeaders(colWidth, 'Fecha publicación informe',
            moment(event.datePublish).format('DD/MM/YYYY')),
          Estado: this.setColumnWidthForHeaders(colWidth, 'Estado', '')
        });
      });
      Object.keys(colWidth).forEach(key => {
        colLength.push({wch: colWidth[key].width + 2});
      });
      resolve({dataToExport: dataEventToExport, colsLength: colLength});
    });
  }

  showButtonIsSeguimiento(data) {
    const now = moment();

    const dates = [
      moment(data.timeProgrammingConsultAgent),
      moment(data.timeProgrammingModifications),
      moment(data.timeProgrammingReportModification),
      moment(data.timeProgrammingRequestAgent),
      moment(data.timeProgrammingUncomfortableAgent)
    ];

    const dateReal = [
      moment(data.timeConsultAgent),
      moment(data.timeModifications),
      moment(data.timeReportModification),
      moment(data.timeRequestAgent),
      moment(data.timeUncomfortableAgent)
    ];

    for (const [index, real] of dateReal.entries()) {
      const realTime: any = real;
      if (!realTime._isValid) {
        const days = dates[index].startOf('day').diff(now.startOf('day'), 'days');
        if (days >= 0 && days <= 1) {
          return dates[index];
        }
      }
    }
    return null;
  }

  setColumnWidthForHeaders(column: any, columnsId: string, valueEventToValidate: any) {
    column = this.utilities.isNullOrUndefined(column) ? {} : column;
    if (column[columnsId].width <= 0) {
      column[columnsId].width = columnsId.length;
    }
    if (!this.utilities.isNullOrUndefined(valueEventToValidate)) {
      if (valueEventToValidate.toString().length > column[columnsId].width) {
        column[columnsId].width = valueEventToValidate.toString().length;
      }
    }
    return valueEventToValidate;
  }

}
