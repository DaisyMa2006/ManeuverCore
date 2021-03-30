import { Component, OnInit, ViewChild, Input } from '@angular/core';
import { GridComponent, PageSettingsModel } from '@syncfusion/ej2-angular-grids';
import { FormGroup, FormBuilder } from '@angular/forms';
import { RecomendedActionForVoltageControlService } from 'src/app/api/services/sio/recomended-action-for-voltage-control.service';
import { RecomendedActionForVoltageControlModel } from 'src/app/model/recomended-action-for-voltage-control.model';
import Utils from 'src/app/utils/utils';
import { VoltageServiceEvent } from '../../../../events/voltage.service.Event';
import { TooltipComponent } from '@syncfusion/ej2-angular-popups';
import Utilities from 'src/app/utils/utilities';
import { SioNotification } from 'src/app/shared/interface/notification.interface';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import { isNullOrUndefined } from 'util';
@Component({
  // tslint:disable-next-line:component-selector
  selector: 'recommended-voltaje',
  templateUrl: './recommended.component.html',
  styleUrls: ['./recommended.component.css']
})
export class RecommendedVoltageComponent implements OnInit {
  @Input() validated: Array<any>;
  recomendedActionModel = new RecomendedActionForVoltageControlModel();
  utilities = new Utilities();
  // Variables para el manejo del html
  formFilters: FormGroup;
  formatOptions: any;

  // Variables para manejo de ejecución cada 10 min
  interval: any;

  // variables para limitar los días sobre el calendario, para que el usuario no pueda selección una fecha posterior
  month: number = new Date().getMonth();
  fullYear: number = new Date().getFullYear();
  day: number = new Date().getDate();
  maxDate: Date = new Date(this.fullYear, this.month, this.day);

  // Variables para manejo de fecha
  utils = new Utils();
  newDate: any;
  finishDateBefore: any;
  sevenDaysMiliSecond = 604800000;
  resultDateMiliSecond: any;
  dateResult: Date;
  dateString: string;
  dateActualMiliSecond = Date.now();
  dateName: string;
  @ViewChild("tooltip") public tooltip: TooltipComponent;
  // Carga datos grid
  @ViewChild('gridactcv') gridactcv: GridComponent;

  constructor(private recomendedActionForVoltageControlService: RecomendedActionForVoltageControlService,
    private sioAlertService: SioAlertService,
    private formBuilder: FormBuilder,
    private voltageServiceEvent: VoltageServiceEvent) {
  }

  pageSettings: PageSettingsModel;

  ngOnInit() {
    this.dateBefore();
    // Ejecución del servicio cada 10 minutos
    setInterval(() => { this.dateBefore(); }, 600000);
    // Manejo de paginación
    this.pageSettings = { pageSizes: true, pageSize: 10 };
  }

  // Muestra los datos en la grilla de 7 días atrás
  dateBefore() {
    // Manejo de fecha
    this.resultDateMiliSecond = this.dateActualMiliSecond - this.sevenDaysMiliSecond;
    this.dateResult = new Date(this.resultDateMiliSecond);
    this.dateString = this.dateResult.toDateString();
    this.finishDateBefore = this.utils.setYearMonthDayInDate(this.dateString);
    this.newDate = this.finishDateBefore;
    // Manejo de los campos del formulario html
    this.formFilters = this.formBuilder.group({ filterDate: [] });
    this.formFilters.get('filterDate').setValue(this.dateResult);
    this.formatOptions = { type: 'date', format: 'dd/MM/yyyy HH:mm' };

    // llamado al servicio
    this.recomendedActionForVoltageControlService.GetRecommendedActionsbyDate(this.finishDateBefore)
      .then((data) => {
        this.recomendedActionModel = data;
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  // Se ejecuta el evento de fecha
  searchByDate(event: any) {
    this.recomendedActionModel.dateTime = event;
    this.newDate = this.utils.setYearMonthDayInDate(this.recomendedActionModel.dateTime);
    this.dateModify();
  }

  // Acciones dentro de la grid
  dateModify() {
    if (this.newDate !== null) {
      this.setVoltajeControl();
    }
    if(!isNullOrUndefined(this.gridactcv.renderModule)) {this.gridactcv.refresh()}
  }

  // Ejecución del servicio
  setVoltajeControl() {
    this.formatOptions = { type: 'date', format: 'dd/MM/yyyy HH:mm' };
    this.recomendedActionForVoltageControlService.GetRecommendedActionsbyDate(this.newDate)
      .then((data) => {
        this.recomendedActionModel = data;
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  doubleclick(arg: any) {
    this.voltageServiceEvent.createNextActionRecommended(arg.rowData)
  }

  /**
   * muestra tooltip segun tipo de elemento in grid
   * @param args obtiene evento mouseover in grid
   */
  mouseover(args) {
    if (args.target.classList.contains('icono-in-grid')) {
      let tooltipString = args.target.innerHTML.split('-');
      tooltipString = tooltipString[6].split('"');
      this.tooltip.content = tooltipString[0];
    }
  }

  userMessages(type, message) {
    let notifications: SioNotification = new SioNotification();
    notifications.Message = message;
    notifications.Type = type;
    this.sioAlertService.notifications(notifications);
  }
}

