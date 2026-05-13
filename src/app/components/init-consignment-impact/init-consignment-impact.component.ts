import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { environment } from '@environments/environment';
import { SioAlertModel } from '@shared/model/sio-alert.model';
import { SioAlertService } from '@shared/services/sio-alerts.service';
import Utilities from 'src/app/utils/utilities';
import * as moment from 'moment';
import { LoadingScreenService } from '@services/sio/loading-screen.service';
import { ManeuversService } from '@services/sio/maneuvers.service';
import sioAlertMessage from '@utils/template/sioAlertMessage';

@Component({
  selector: 'init-consignment-impact',
  templateUrl: './init-consignment-impact.component.html',
  styleUrls: ['./init-consignment-impact.component.scss']
})
export class InitConsignmentImpactComponent implements OnInit {
  @Input() validated;
  @Output() emitSuccessAutomatic = new EventEmitter();
  utilities = new Utilities();
  public date: string;
  public dataConsignments: any;
  public dataConsignmentsFiltered: any;
  public dataAffetationsFiltered: any = [];
  public manageTask: boolean = false;
  public titleNotification = '';
  public userConst: any;
  sioAlert: any;
  dateService: string;
  constructor(private readonly sioAlertService: SioAlertService,
              private loadingScreenService: LoadingScreenService,
              private maneuversService: ManeuversService) {
                this.sioAlert = new sioAlertMessage(sioAlertService);
               }

  ngOnInit(): void {
    const dataUser: any = JSON.parse(localStorage.getItem('userInfo'));
    this.userConst = {'userId': dataUser.unique_name, 'userName': dataUser.name};
  }

  ngOnDestroy(): void {
    this.sioAlertService.closeAlert();
  }
  /**
   * Visualiza notificación de confirmación para iniciar consignaciones
   * @param task 
   * @param data 
   * @param date 
   */
  showNotification(task,data,date){
    this.manageTask = task;
    this.date = moment(date).format("DD/MM/YYYY");
    this.dateService = moment(date).format("MM-DD-YYYY");
    this.dataConsignments = [...data];
    this.titleNotification = task ? 'iniciar consignaciones con impacto' : 'gestionar consignaciones sin impacto';
    const taskText = task ? 'iniciar' : 'gestionar';
    this.validate();
    const consignmentText = this.dataConsignmentsFiltered.length > 1 ? 'las consignaciones' : 'la consignación';
    const consignmentTitle = this.dataConsignmentsFiltered.length > 1 ? 'consignaciones' : 'consignación';
    const textAlert = this.dataConsignmentsFiltered.length > 0 ? 
        ` Hay ${this.dataConsignmentsFiltered.length} ${consignmentTitle} por ${taskText} el ${this.date}. ¿Desea ${taskText} ${consignmentText}?`
      : 'No hay consignaciones por ' + taskText;
    
    const impactNotification = new SioAlertModel(
      {
        type: this.dataConsignmentsFiltered.length > 0 ? 'question' : 'error',
        title: '',
        text: textAlert,
        showConfirmButton: this.dataConsignmentsFiltered.length > 0 ?  true : false
      }
    );
    this.sioAlertService.alert(impactNotification).then(result => {
        if (result.value) {
          this.executeUpdateConsignments();
        }
      }
    );
  }
  /**
   * Valida si se debe tener en cuenta el impacto operativo
   */
  validate() {
    this.dataAffetationsFiltered = [];
    this.dataConsignmentsFiltered = [];
    this.dataConsignmentsFiltered = this.dataConsignments.map(c => {
      const scheduledStartDate = moment(c.scheduledStartDate).format("DD/MM/YYYY");
      const scheduledEndDate = moment(c.scheduledEndDate).format("DD/MM/YYYY");
      if (c.actualStatusId == environment.type_values.statusConsignmentApproved || c.actualStatusId == environment.type_values.statusConsignmentInaction) {
        if (this.manageTask) {
          if (c.consignmentImpact.operativeImpact &&
            this.utilities.isNullOrUndefined(c.realStartDate) &&
            scheduledStartDate == this.date) {
            this.defineObjectAffectation(c);
            return this.defineObjectConsignmetWithImpact(c, scheduledStartDate, scheduledEndDate);
          }
        } else {
          if (!c.consignmentImpact.operativeImpact) {
            const currentDateMoment = moment(this.date, "DD/MM/YYYY");
            const dayInRange = currentDateMoment.isBetween(
              moment(c.scheduledStartDate).startOf('day'),
              moment(c.scheduledEndDate).endOf('day'),
              'day',
              '[]'
            );
            const hasApplicableAffectation = (c.affectations || []).some(aff => {
              const affStart = moment(aff.scheduledStartDate).format("DD/MM/YYYY");
              const affEnd = moment(aff.scheduledEndDate).format("DD/MM/YYYY");
              const startApplies = affStart == this.date && this.utilities.isNullOrUndefined(aff.realStartDate);
              const endApplies = affEnd == this.date && this.utilities.isNullOrUndefined(aff.realEndDate);
              return startApplies || endApplies;
            });
            if (dayInRange && hasApplicableAffectation) {
              this.defineObjectAffectation(c);
              return this.defineObjectConsignmetWithImpact(c, scheduledStartDate, scheduledEndDate);
            }
          }
        }
      }
    }).filter(dm => !this.utilities.isNullOrUndefined(dm));
  }
  executeUpdateConsignments(){
    this.loadingScreenService.startLoading();
    this.updateConsigmentsAndAffectations();
  }
  /**
   * Crea un array de consignaciones para su actualización
   * @param consginment 
   * @param scheduledStartDate 
   * @param scheduledEndDate 
   * @returns 
   */
  defineObjectConsignmetWithImpact(consginment,scheduledStartDate,scheduledEndDate){
    const realStartDate = moment(consginment.scheduledStartDate).format("MM/DD/YYYY HH:mm")
    const realEndDate = moment(consginment.scheduledEndDate).format("MM/DD/YYYY HH:mm");
    if (consginment.actualStatusId !== environment.statusConsignmentWithRealEndDate) {
      let jsonObjectReturn = {
        "Id": consginment.id,
        "Consecutive": consginment.consecutive,
        "ActualStatusId": consginment.actualStatusId,
        "CauseStatusChangeId": environment.defaultCauseAffectation,
        "StatusChangeDate":moment().format("MM/DD/YYYY HH:mm"),
        "StatusChangeObservation": ""
      }
      if(this.utilities.isNullOrUndefined(consginment.realStartDate) && scheduledStartDate == this.date)
        jsonObjectReturn["RealStartDate"] = realStartDate;
      if(this.utilities.isNullOrUndefined(consginment.realEndDate) && !this.manageTask && scheduledEndDate == this.date) {
        jsonObjectReturn["RealStartDate"] = realStartDate;
        jsonObjectReturn["RealEndDate"] = realEndDate;
      }
      if(!this.utilities.isNullOrUndefined(jsonObjectReturn["RealStartDate"]) && this.utilities.isNullOrUndefined(jsonObjectReturn["RealEndDate"]))
        jsonObjectReturn[ "NewStatusId"] = environment.statusConsignmentWithRealStartDate;
      if(!this.utilities.isNullOrUndefined(jsonObjectReturn["RealEndDate"]))
        jsonObjectReturn[ "NewStatusId"] = environment.statusConsignmentWithRealEndDate;
      const hasAnyDateChange = !this.utilities.isNullOrUndefined(jsonObjectReturn["RealStartDate"])
        || !this.utilities.isNullOrUndefined(jsonObjectReturn["RealEndDate"]);
      const hasAffectationsForDay = this.dataAffetationsFiltered.some(
        (aff: any) => aff.consignmentId === consginment.id || aff.consignmentId === consginment.consecutive
      );
      if (!hasAnyDateChange && !hasAffectationsForDay)
        return;
      return jsonObjectReturn;
    }
  }
  /**
   * Crea un array de afectaciones para su actualización
   * @param consginment 
   */
  defineObjectAffectation(consginment){
    const consignmentElement = consginment.elementId;
    consginment.affectations.forEach(aff =>{
      const scheduledStartDateAff = moment(aff.scheduledStartDate).format("DD/MM/YYYY");
      const scheduledEndDateAff = moment(aff.scheduledEndDate).format("DD/MM/YYYY");
      if(scheduledStartDateAff == this.date || scheduledEndDateAff == this.date){
        const realStartDateAff = moment(aff.scheduledStartDate).format("MM/DD/YYYY HH:mm")
        const realEndDateAff = moment(aff.scheduledEndDate).format("MM/DD/YYYY HH:mm");
        let jsonObjectAffReturn = {
          "id": aff.id,
          "consignmentId": aff.consignmentId,
          "CauseRealStartDateChangeId": "ea4f8b43-32fa-4268-8d95-c5b4ea5c3b6e"
        }
        if(this.utilities.isNullOrUndefined(aff.realStartDate) && scheduledStartDateAff == this.date)
          jsonObjectAffReturn["RealStartDate"] = realStartDateAff;
        if(this.utilities.isNullOrUndefined(aff.realEndDate)  && !this.manageTask && scheduledEndDateAff == this.date) {
          jsonObjectAffReturn["RealStartDate"] = realStartDateAff;
          jsonObjectAffReturn["RealEndDate"] = realEndDateAff;
        }
        //Confirma si la afectación debe guardar cambios para el día
        if(this.utilities.isNullOrUndefined(aff.realStartDate) || (this.utilities.isNullOrUndefined(aff.realEndDate) && scheduledEndDateAff == this.date))
          this.dataAffetationsFiltered.push(jsonObjectAffReturn);
      }
    })
  }
  /**
   * Realiza petición de guardado para consignaciones y afectaciones
   */
  updateConsigmentsAndAffectations(){
    let message = '';
    let requestConsignments = [];
    let requestAffetations = [];
    let divide = 2;
    if(this.dataConsignmentsFiltered.length > 0){
      if(this.dataConsignmentsFiltered.length > 20){
        requestConsignments = this.dividirArray(this.dataConsignmentsFiltered);
        requestAffetations = this.dividirArray(this.dataAffetationsFiltered);
      }else{
        requestConsignments = [this.dataConsignmentsFiltered];
        requestAffetations = [this.dataAffetationsFiltered];
      }
      requestConsignments.forEach((request, index) => {
        this.maneuversService.updateConsignmentsAutomatic({'consignments': request,'affectations': requestAffetations[index]},this.dateService,this.userConst.userId, this.userConst.userName).subscribe(() =>{
          if(index == 1 || requestAffetations.length == 1)
            this.showNotificationConsignments(message);
        },
        error =>{
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
          this.loadingScreenService.stopLoading();
        })
      });
    }else{
      message = this.manageTask ? "No hay consignaciones con impacto." : "No hay consignaciones sin impacto."
      this.sioAlertService.alert(new SioAlertModel({ type: "error", title: "", text: message }));
      this.loadingScreenService.stopLoading();
    }
  }

  dividirArray<T>(arr: T[]): [T[], T[]] {
    const mitad = Math.floor(arr.length / 2);
    const primeraParte = arr.slice(0, mitad);
    const segundaParte = arr.slice(mitad);
    return [primeraParte, segundaParte];
  }

  showNotificationConsignments(message){
    let consignmentMessage = this.dataConsignmentsFiltered.length > 1 ? ' consignaciones' : ' consignación';
    let initMessage = this.dataConsignmentsFiltered.length > 1 ? ' iniciaron ' : ' inició ';
    let getstMessage = this.dataConsignmentsFiltered.length > 1 ? ' gestionaron ' : ' gestionó ';
    message = this.manageTask ? "Se" + initMessage + this.dataConsignmentsFiltered.length + consignmentMessage + " con impacto." : "Se" + getstMessage + this.dataConsignmentsFiltered.length + consignmentMessage + " sin impacto."
    this.sioAlertService.alert(new SioAlertModel({ type: "success", title: "", text: message }));
    this.loadingScreenService.stopLoading();
    this.emitSuccessAutomatic.emit(true);
  }
}
