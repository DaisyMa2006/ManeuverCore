import { DatePipe } from '@angular/common';
import { Component, Input, OnInit, ViewChild } from '@angular/core';

import { GridComponent } from '@syncfusion/ej2-angular-grids';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { ConsignmentFilterModel } from 'src/app/model/ConsignmentFilter.model';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';
import Utils from 'src/app/utils/utils';
import { isNullOrUndefined } from 'util';
import Utilities from 'src/app/utils/utilities';
import { EventsService } from 'src/app/api/services/sio/events.service';
import { SioAlertModel } from 'src/app/shared/model/sio-alert.model';
import { DateInputComponent } from '@progress/kendo-angular-dateinputs';

declare var require: any
var $ = require('jquery');

@Component({
  selector: 'clone-maneuver',
  templateUrl: './clone-maneuver.component.html',
  styleUrls: ['./clone-maneuver.component.scss']
})
export class CloneManeuverComponent implements OnInit {

  @Input() consignmentId: string;
  @Input() dateFilter: any;
  @Input() eventId: string;

  modalShow = false;
  min: Date;
  max: Date;
  utils: any;
  event: any;
  consignment: any;
  maneuversToClone: Array<any> = [];
  flowsToClone: Array<any> = [];
  datesForClone: Array<any> = [];
  datesToShow: Array<any> = [];
  daysForWeek: Array<any> = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  public dateValue: Date;
  consigmentsFilter: ConsignmentFilterModel = new ConsignmentFilterModel();
  sioAlert;
  typePanel: string;
  startDate: string;
  utilities = new Utilities();
  height = {
    cloneGrid: 325
  };
  @ViewChild('gridClone') public grid: GridComponent;
  @ViewChild('calendar') public calendar: DateInputComponent;

  constructor(
    private datePipe: DatePipe,
    private maneuversService: ManeuversService,
    private eventManerversControllerService: EventsService,
    private loadingScreenService: LoadingScreenService,
    private readonly sioAlertService: SioAlertService,
  ) {
    this.utils = new Utils();
    this.sioAlert = new sioAlertMessage(sioAlertService);
  }

  ngOnInit() {
    this.consigmentsFilter.Consecutive = this.consignmentId;
    this.consigmentsFilter.ScheduledStartDate = this.dateFilter;
  }

  ngAfterViewInit() {
    this.min = new Date();
    this.max = new Date(2030, 12, 31);
  }

  show(typePanel, startDate) {
    this.loadingScreenService.startLoading();
    this.typePanel = typePanel;
    this.startDate = startDate;
    typePanel == 'event' ? this.getManeuversOfEvent() : this.getManeuversOfConsignment();
  }
  getManeuversOfConsignment() {
    this.maneuversService.get(this.consigmentsFilter)
      .then((data) => {
        if (!isNullOrUndefined(data) && data.length > 0) {
          if (!isNullOrUndefined(data[0].flows)) {
            this.consignment = data[0];
            if ((this.datePipe.transform(new Date(this.startDate), 'yyyy-MM-dd') >= this.datePipe.transform(new Date(this.consignment.scheduledStartDate), 'yyyy-MM-dd')) &&
              (this.datePipe.transform(new Date(this.startDate), 'yyyy-MM-dd') <= this.datePipe.transform(new Date(this.consignment.scheduledEndDate), 'yyyy-MM-dd'))) {
              this.maneuversToClone = this.consignment.flows;
              this.setDatesMinAndMax();
              $('#cloneManeuversId').modal('show');
              $('#cloneManeuversId').draggable({ handle: ".modalHeaderModify" });
              this.modalShow = true;
              this.loadingScreenService.stopLoading();
            } else {
              this.loadingScreenService.stopLoading();
              const alertModel = new SioAlertModel({ type: "info", title: "No es posible clonar la maniobra", text: 'La fecha de inicio programada se encuentra por fuera de los tiempos programados de la consignación asociada.' });
              this.sioAlertService.alert(alertModel);
            }
          } else {
            this.errorDataNullClone();
          }
        } else {
          this.errorDataNullClone();
        }
      })
      .catch((error) => {
        this.loadingScreenService.stopLoading();
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }
  errorDataNullClone() {
    this.loadingScreenService.stopLoading();
    const alertModel = new SioAlertModel({ type: "info", title: "No es posible clonar maniobras", text: 'No existen maniobras que clonar para el día de hoy.' });
    this.sioAlertService.alert(alertModel);
  }
  getManeuversOfEvent() {
    this.eventManerversControllerService.getLastEvents(this.eventId)
      .then((data) => {
        if (!isNullOrUndefined(data) && data.length > 0) {
          if (!isNullOrUndefined(data[0].flows)) {
            this.event = data[0];
            this.maneuversToClone = this.event.flows;
            this.setDatesMinAndMax();
            $('#cloneManeuversId').modal('show');
            $('#cloneManeuversId').draggable({ handle: ".modalHeaderModify" });
            this.modalShow = true;
            this.loadingScreenService.stopLoading();
          } else {
            this.errorDataNullClone();
          }
        } else {
          this.errorDataNullClone();
        }
      })
      .catch((error) => {
        this.loadingScreenService.stopLoading();
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  setDatesMinAndMax() {
    if (this.typePanel != 'event') {
      this.min = new Date(this.datePipe.transform(new Date(this.startDate), 'yyyy-M-d'));
      this.max = new Date(this.datePipe.transform(this.consignment.scheduledEndDate, 'yyyy-M-d'));
    } else {
      this.min = new Date(this.datePipe.transform(new Date(this.startDate), 'yyyy-M-d'));
      this.max = new Date("2099-12-31");
    }
  }

  valueChangeDate(event) {
    let dateSelectedTransform = this.datePipe.transform(event, 'dd/MM/yyyy');
    let dateIsPresentInArray = this.datesForClone.findIndex(dateIsPresentItem => dateIsPresentItem.dateSelectedWithFormat == dateSelectedTransform);
    if (dateIsPresentInArray == -1) {
      this.datesForClone.push({ 'dateSelectedWithFormat': dateSelectedTransform, 'dateSelected': event });
    } else {
      this.datesForClone.splice(dateIsPresentInArray, 1);
    }
    this.orderDatesToShow(this.datesForClone);
  }

  dateClick() {
    this.dateValue = null;
  }

  orderDatesToShow(datesToshow: Array<any>) {
    this.datesToShow = [];
    datesToshow.forEach(dateToShow => {
      if (this.datesToShow.length > 0) {
        let dateRightUndefinedIndex = this.datesToShow.findIndex(dateShowItem => dateShowItem.dateRight == undefined);
        dateRightUndefinedIndex != -1 ? this.datesToShow[dateRightUndefinedIndex].dateRight = dateToShow.dateSelectedWithFormat + ' ' + this.daysForWeek[new Date(dateToShow.dateSelected).getDay()] :
          this.datesToShow.push({ dateLeft: dateToShow.dateSelectedWithFormat + ' ' + this.daysForWeek[new Date(dateToShow.dateSelected).getDay()], dateRight: undefined });
      } else {
        this.datesToShow.push({ dateLeft: dateToShow.dateSelectedWithFormat + ' ' + this.daysForWeek[new Date(dateToShow.dateSelected).getDay()], dateRight: undefined });
      }
    });
  }

  onchangeCheckClone(maneuverCheck) {
    if (this.flowsToClone.length > 0) {
      let flowToCloneIndex = this.flowsToClone.findIndex(flowToClone => flowToClone.consecutive == maneuverCheck.consecutive);
      flowToCloneIndex == -1 ? this.flowsToClone.push(maneuverCheck) : this.flowsToClone.splice(flowToCloneIndex, 1);
    } else {
      this.flowsToClone.push(maneuverCheck);
    }
  }

  cloneManeversByDates() {
    this.clearForm();
  }

  clearForm() {
    this.flowsToClone = [];
    this.datesForClone = [];
    this.datesToShow = [];
    this.dateValue = null;
    this.maneuversToClone = [];
  }

  /**
   * Agrega tipo de filtrado a compontente grid por columna
   * @param args captura eventos en grids
   */
  begin(args: any): void {
    if (args.requestType == "filtering" && !isNullOrUndefined(args.currentFilteringColumn)) {
      args.columns.forEach(col => { col.operator = col.field != 'typeId' ? 'contains' : 'startswith'; });// set the “contains” operator for the columns
    }
  }
}
