import { Component, OnInit, ViewChild, Output, EventEmitter, Input } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import Utils from 'src/app/utils/utils';
import { ActionsModel } from 'src/app/model/Actions.model';
import { DragManeuverServiceEvent } from 'src/app/events/drag-maneuver.service.Event';
import { DatePipe } from '@angular/common';
import { environment } from 'src/environments/environment';
import { DatetimeComponent } from '../../datetime/datetime.component';
import { FlowModel } from 'src/app/model/Flow.model';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import * as moment from 'moment';
import Utilities from 'src/app/utils/utilities';
import { ConsignacionesModel } from '@models/consignaciones.model';

declare var require: any
var $ = require('jquery');
@Component({
  selector: 'section-times',
  templateUrl: './section-times.component.html',
  styleUrls: ['./section-times.component.css', "../../../../../node_modules/@sio/utility-styleguide/sass/components/_cards.scss"]
})
export class SectionTimesComponent implements OnInit{
  statusTemplate = environment.initialStatusTemplate;
  flow = new FlowModel();
  maneuverStatus = [];
  actualstatus: string;
  startDateManeuver: Date;
  endDateManeuver: Date = null;
  flowDescription: string;
  typePanel: string;
  panelDash: string;
  realStartDateManeuver: Date = null;
  realEndDateManeuver: Date = null;
  realStartDateManeuverTemp: Date = null;
  realEndDateManeuverTemp: Date = null;
  flagDateColorStart: string = '';
  flagDateColorEnd: string = '';
  formPlantillaManiobras: FormGroup;
  public cardFiltersCollapsed: boolean = false;
  realStartDateIsOk: boolean;
  realEndDateIsOk: boolean;
  dateConsignment: any;
  realStartDateTooltip: any;
  realEndDateTooltip: any;
  utils: any;
  alertDate: any;
  utilities = new Utilities();

  buttonsEnabledSecuencia = true;
  @Input() validated: any;
  @Input() actions: Array<ActionsModel>;
  @Output() sendDatesInitials = new EventEmitter();
  @Output() sendChangeDates = new EventEmitter();
  @Output() changeEndDateTemplateEmit = new EventEmitter();
  @Output() valueChangeStartDate = new EventEmitter();
  @Output() valueChangeStartDateFlow = new EventEmitter();
  @Output() realStartDateManeuverEmit = new EventEmitter();
  @Output() realEndDateManeuverEmit = new EventEmitter();
  @Output() descriptionEmit = new EventEmitter();
  @Output() actualstatusEmit = new EventEmitter();
  @ViewChild('dateRealStart') public dateRealStart: DatetimeComponent;
  @ViewChild('dateRealEnd') public dateRealEnd: DatetimeComponent;
  @Input() consignmentList: Array<ConsignacionesModel>;

  @ViewChild('startDateDateTimePicker') public startDateDateTimePicker: DatetimeComponent;
  @ViewChild('endDateDateTimePicker') public endDateDateTimePicker: DatetimeComponent;

  statusByOperator: string;
  statusvalidate: string;
  lastStatus: string;
  notChangeStatus: boolean = true;


  constructor(private formBuider: FormBuilder,
    private dragManeuverServiceEvent: DragManeuverServiceEvent,
    private auth: AuthenticationService,
    private datePipe: DatePipe
  ) {
    this.utils = new Utils();


  }

  ngOnInit() {
    this.onChangeScheduledStartDate();
    this.onChangeScheduledEndDate();
    this.formPlantillaManiobras = this.formBuider.group({
      description: [''],
    });
    this.functionflagDate();
    this.statusByOperator = environment.created;
    this.buttonsEnabledSecuencia = !this.validated.PESTANA_SECUENCIA_PANEL_EVENTOS;
  }

  /**
   * Asignación de valores iniciales
   * @param event contiene fecha inicial para los campos Inicial y Final
   */
  setStartDates(event) {
    this.startDateManeuver = this.endDateManeuver = event;
    this.startDateDateTimePicker.setValue(this.startDateManeuver);
    this.sendDatesInitials.emit(this.startDateManeuver);
  }
  /**
   * Asignación de valores iniciales
   * @param event contiene fecha inicial para los campos Inicial y Final
   */
  setStartDatesInEdit(event) {
    this.startDateManeuver = moment(event.startDateManeuver).toDate();
    this.endDateManeuver = moment(event.endDateManeuver).toDate();  
    this.startDateDateTimePicker.setValue(this.startDateManeuver);
    this.endDateDateTimePicker.setValue(this.endDateManeuver);
    this.realStartDateManeuver = event.realStartDate;
    this.realEndDateManeuver = event.realEndDate;
    this.functionflagDate();
  }
  /**
   * Asignación de fecha final tras cambio en acciones
   * @param event contiene fecha final real
   */
  setChangeEndDate(event) {
    this.endDateManeuver = moment(event).toDate();
    let dates = { "startDateManeuver": this.startDateManeuver, "endDateManeuver": this.endDateManeuver }
    this.dragManeuverServiceEvent.dateChangeScheduleEnd(event);
    this.sendChangeDates.emit(dates);
  }
  openCalendarStartRealDate() {
    this.dateRealStart.date = this.realStartDateManeuver;
    this.dateRealStart.ngOnInit();
  }

  openCalendarEndRealDate() {
    this.dateRealEnd.date = this.realEndDateManeuver;
    this.dateRealEnd.ngOnInit();
  }

  onChangeScheduledStartDate() {
    this.dragManeuverServiceEvent.onDateChangeScheduleStart.subscribe({
      next: (date: any) => {
        this.startDateManeuver = moment(date).toDate();
        this.endDateManeuver = moment(this.endDateManeuver).diff(this.startDateManeuver, 'm') < 5 ? moment(this.startDateManeuver).add(5, 'm').toDate() : moment(this.endDateManeuver).toDate();
        this.startDateDateTimePicker.setValue(this.startDateManeuver);
        this.endDateDateTimePicker.setValue(this.endDateManeuver);
      }
    });
  }

  onChangeScheduledEndDate() {
    this.dragManeuverServiceEvent.onDateChangeScheduleEnd.subscribe({
      next: (date: any) => {
        this.endDateManeuver = moment(date).toDate();
        this.endDateDateTimePicker.setValue(this.endDateManeuver);
      }
    });
  }

  changeStartDateManeuver(event) {
    let date = this.utils.convertDate(event);
    this.formPlantillaManiobras.value.ScheduledStartDate = date;
    this.startDateManeuver = event;
    this.endDateManeuver = this.equalsChangeDates(event, this.endDateManeuver) ? moment(this.startDateManeuver).add(5, 'm').toDate() : moment(this.endDateManeuver).toDate();
    this.functionflagDate();
    let dates = { "startDateManeuver": date, "endDateManeuver": this.endDateManeuver }
    this.sendChangeDates.emit(dates);
    if (this.actions != undefined && this.actions.length > 0) {
      this.actions[0].scheduledStartDate = date;
      this.valueChangeStartDate.emit(this.actions[0]);
    } else {
      this.valueChangeStartDateFlow.emit(date);
    }
    this.dateConsignment = date;
  }

  changeEndDateManeuver(event) {
    let endDate = this.utils.convertDateToNumber(event)
    let startDate = this.utils.convertDateToNumber(this.startDateManeuver)
    this.alertDate = endDate < startDate;
    let dates = { "startDateManeuver": this.startDateManeuver, "endDateManeuver": event }
    this.sendChangeDates.emit(dates);
    this.changeEndDateTemplateEmit.emit();
    this.functionflagDate();
  }
  /**
   * evalua dos fechas para definir si la inicial es mayor
   * @param startDate fecha inicial
   * @param endDate fecha final
   */
  equalsChangeDates(startDate, endDate) {
    return this.utils.convertDateToNumber(startDate) > this.utils.convertDateToNumber(endDate)
  }
  
  changeRealStartDateManeuver(event) {
    this.realStartDateManeuver = event;
  }

  changeRealEndDateManeuver(event) {
    this.realEndDateManeuver = event;
  }

  clearRealEndDate() {
    this.realEndDateManeuver = this.realEndDateManeuverTemp;
  }

  clearRealStartDate() {
    this.realStartDateManeuver = this.realStartDateManeuverTemp;
  }

  updateRealStartDate() {
    this.functionflagDate();
    this.realStartDateManeuverEmit.emit(this.realStartDateManeuver);
    $("#startRealDateModal").modal('hide');
  }

  updateRealEndDate() {
    this.functionflagDate();
    this.realEndDateManeuverEmit.emit(this.realEndDateManeuver);
    $("#endRealDateModal").modal('hide');
  }

  functionflagDate() {
    this.realStartDateManeuverTemp = this.realStartDateManeuver;
    this.realEndDateManeuverTemp = this.realEndDateManeuver;
    let dateNow = new Date().getTime();
    let StartDateManeuver = new Date(this.startDateManeuver).getTime();
    let EndDateManeuver = new Date(this.endDateManeuver).getTime();
    this.realStartDateTooltip = this.getRealStartDateTooltip();

    this.realEndDateTooltip = this.getRealEndDateTooltip();

    this.flagDateColorStart = this.getColorFlagStartDate(dateNow, StartDateManeuver)

    this.flagDateColorEnd = this.getColorFlagEndDate(dateNow, EndDateManeuver);
  }

  getRealStartDateTooltip(){
    let startDateTooltip = 'Ingrese fecha inicio real';
    if(this.realStartDateManeuver !== null && this.realStartDateManeuver !== undefined){
      startDateTooltip = this.datePipe.transform(this.realStartDateManeuver, 'dd-MM-yyyy HH:mm');
    }
    return startDateTooltip;
  }
  getRealEndDateTooltip(){
    let endDateTooltip = 'Ingrese fecha fin real';
    if(this.realEndDateManeuver !== null && this.realStartDateManeuver !== undefined){
      endDateTooltip = this.datePipe.transform(this.realEndDateManeuver, 'dd-MM-yyyy HH:mm');
    }
    return endDateTooltip;
  }
  getColorFlagStartDate(dateNow, StartDateManeuver){
    let colorStartDate = '';
    if(dateNow > StartDateManeuver && this.realStartDateManeuver == null){
      colorStartDate = 'blue';
    }else if(this.realStartDateManeuver !== null && this.realStartDateManeuver !== undefined){
      colorStartDate = 'gray';
    }
    return colorStartDate;
  }
  getColorFlagEndDate(dateNow, EndDateManeuver){
    let colorEndDate = '';
    if(dateNow > EndDateManeuver && this.realEndDateManeuver == null){
      colorEndDate = 'blue';
    }else if(this.realEndDateManeuver !== null && this.realEndDateManeuver !== undefined ){
      colorEndDate = 'gray';
    }
    return colorEndDate;
  }

  mouseOverCalendarStartRealDate() {
    let statusReal = this.maneuverStatus.filter(item => item.id == this.actualstatus);
    if (statusReal[0].value !== 'Cancelada' && statusReal[0].value !== 'Finalizada' && statusReal[0].value !== 'Validada') {
      this.realStartDateIsOk = true;
    } else {
      this.realStartDateIsOk = false;
    }
  }

  mouseOverCalendarEndRealDate() {
    let statusReal = this.maneuverStatus.filter(item => item.id == this.actualstatus);
    if ((this.realStartDateManeuver !== null) && (statusReal[0].value !== 'Cancelada' && statusReal[0].value !== 'Finalizada'
      && statusReal[0].value !== 'Validada')) {
      this.realEndDateIsOk = true;
    } else {
      this.realEndDateIsOk = false;
    }
  }

  onChangeTemplateStatus(event) {
    if (event.itemData != null) {
      this.actualstatus = event.itemData.id;
      if(this.notChangeStatus){
        this.statusvalidate = this.actualstatus;
        this.notChangeStatus = false;
      }
      this.actualstatusEmit.emit(this.actualstatus);
    }
  }

  onChangeTemplateStatusEdit(event) {
    this.maneuverStatus = event.typeStatus;
    this.statusvalidate = this.actualstatus = event.statusTypeId;
    this.lastStatus = this.actualstatus;
    this.actualstatusEmit.emit(this.actualstatus);
  }

  changeValueDescription(event) {
    if (!this.utilities.isNullOrUndefined(event)) {
      this.flowDescription = event;
      this.descriptionEmit.emit(!this.utilities.isNullOrUndefined(event.value) ? event.value : event);
      this.flowDescription = !this.utilities.isNullOrUndefined(event.value) ? event.value : event;
    }
  }
  /**
   * obtiene información adicional flow, typePanel y panelDash
   * @param event objeto que contiene data del flow, y panel origen
   */
  consecutive(event) {
    this.flow = event.flow;
    this.panelDash = event.panelDash;
    this.typePanel = event.typePanel;
  }
  /**
 * collapsa el card de filtros de busqueda
 */
  collapseCardFilter(): void {
    this.cardFiltersCollapsed = !this.cardFiltersCollapsed;

    if (!this.cardFiltersCollapsed) {
      setTimeout(() => {
        this.startDateDateTimePicker.setValue(this.startDateManeuver);
        this.endDateDateTimePicker.setValue(this.endDateManeuver);
      }, 100);
    }
  }
 

  //Valida roles, permisos y obtiene los permisos logeados
  get permissions() {
    return environment.permissions
  }
  hasPermission(permission): boolean {
    return this.auth.hasUserPermissions(permission);
  }
  hasRole(role): boolean {
    return this.auth.hasUserRoles(role);
  }
  //Fin de roles,permisos
}
