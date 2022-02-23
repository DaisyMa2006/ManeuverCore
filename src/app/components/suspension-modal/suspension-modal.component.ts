import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { environment } from '@environments/environment';
import { OperativeImpactLevelModel } from '@models/operativeImpactLevel.model';
import { LoadingScreenService } from '@services/sio/loading-screen.service';
import { ManeuversService } from '@services/sio/maneuvers.service';
import { TypeValuesService } from '@services/sio/type-values.service';
import { SioAlertService } from '@shared/services/sio-alerts.service';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';
import sioAlertMessage from '@utils/template/sioAlertMessage';
import Utilities from 'src/app/utils/utilities';
import * as moment from 'moment';
import { isNullOrUndefined } from '@syncfusion/ej2-base';

@Component({
  selector: 'suspension-modal',
  templateUrl: './suspension-modal.component.html',
  styleUrls: ['./suspension-modal.component.scss']
})
export class SuspensionModalComponent implements OnInit {
  @Input() causesSuspension;
  /**Propiedades Grid */
  public data: any[];
  public editSettings: Object;
  public editparams: Object;
  public pageSettings: Object;
  public sortOptions: Object;
  /**Modal TS*/
  @ViewChild('suspensionModal') public $suspensionModal: DialogComponent;
  public widthModalCopyConsigment = '60%';
  public animationSettingsCopyConsigments = { effect: 'None' };
  public showCloseIconCopyConsigment = true;
  public position: object = { X: 'center', Y: 'top' };
  public isModalCopyConsigment: boolean = true;
  public titleModal = 'Suspensiones de la consignación';
  /**Global */
  utilities = new Utilities();
  causeList: any[] = [{"id": 1, "value": "Causa 1"},{"id": 2, "value": "Causa 2"}];
  dataGridSelect: any;
  date: any;
  sioAlert: any;
  saveSuspensionLocal: any = [];
  deleteSuspensionLocal: any = [];
  observation: any = '';
  startDate: any;
  endDate: any;
  causeIdSelect: any;
  causeValueSelect: any;
  errorStartDate: boolean = false;
  errorEndDate: boolean = false;
  dataGrid: any;
  constructor(private maneuversService: ManeuversService,
              private typeValuesService: TypeValuesService,
              private loadingScreenService: LoadingScreenService,
              private readonly sioAlertService: SioAlertService) {
                this.sioAlert = new sioAlertMessage(sioAlertService);
               }

  ngOnInit(): void {
    this.typeValuesService.getbytype(environment.type_values.causeChangeSuspension).then((data => {
      this.causeList = this.causesSuspension = data;
    }))
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    this.configGrid();
  }

  configGrid(): void{
    this.data = [
                  {"id":1,"startDate":moment('2013-02-08 09:30').format('YYYY-MM-DDTHH:mm'),"endDate":moment('2013-02-11 15:30').format('YYYY-MM-DDTHH:mm'),"causeId": 'd8494177-e770-4dc7-8ef3-9042a26a8ead', "causeValue": "Relativo al agente","observationSuspension":"Lluvias en la zona","modeEdition": false},
                  {"id":2,"startDate":moment('2018-02-08 10:30').format('YYYY-MM-DDTHH:mm'),"endDate":moment('2018-02-10 19:30').format('YYYY-MM-DDTHH:mm'),"causeId": 'b8c13d48-7057-4a2a-b211-b976f6e281a6', "causeValue": "Riesgo de vida humana","observationSuspension":"Lluvias en la zona","modeEdition": false},
                  {"id":3,"startDate":moment('2013-05-08 18:30').format('YYYY-MM-DDTHH:mm'),"endDate":moment('2013-05-12 23:30').format('YYYY-MM-DDTHH:mm'),"causeId": 'd8494177-e770-4dc7-8ef3-9042a26a8ead', "causeValue": "Relativo al agente","observationSuspension":"Lluvias en la zona","modeEdition": false},
                  {"id":4,"startDate":moment('2020-02-08 16:30').format('YYYY-MM-DDTHH:mm'),"endDate":moment('2020-02-08 22:30').format('YYYY-MM-DDTHH:mm'),"causeId": 'b8c13d48-7057-4a2a-b211-b976f6e281a6', "causeValue": "Riesgo de vida humana","observationSuspension":"Lluvias en la zona","modeEdition": false},
                  {"id":5,"startDate":moment('2021-11-08 11:30').format('YYYY-MM-DDTHH:mm'),"endDate":moment('2021-11-09 11:30').format('YYYY-MM-DDTHH:mm'),"causeId": 'd8494177-e770-4dc7-8ef3-9042a26a8ead', "causeValue": "Relativo al agente","observationSuspension":"Lluvias en la zona","modeEdition": false},
                  {"id":6,"startDate":moment('2022-02-21 09:30').format('YYYY-MM-DDTHH:mm'),"endDate":null,"causeId": 'd8494177-e770-4dc7-8ef3-9042a26a8ead', "causeValue": "Relativo al agente","observationSuspension":"Lluvias en la zona","modeEdition": false}
                ];
    this.editSettings = { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Normal', allowEditOnDblClick: false };
    this.pageSettings = {pageSizes: true ,pageSize: 5};
    this.sortOptions = { columns: [{ field: 'startDate', direction: 'Ascending' }] };
  }

  showModal(dataGrid, dataGridSelect, date){
    this.dataGrid = dataGrid;
    this.dataGridSelect = dataGridSelect;
    this.date = date;
    this.$suspensionModal.show();
  }

  closeModal(){
    this.$suspensionModal.hide();
  }

  clickedSave(data){
    this.saveSuspensionLocal.push(data);
    this.clickedCancel(data);
  }

  clickedEdit(data){
    this.clearForm();
    this.startDate = data.startDate;
    this.endDate = data.endDate;
    data.element
    this.causeList = this.dataGridSelect.element.system == environment.systemSTR ? [...this.causesSuspension.filter(e => e.id != environment.riesgoVidaHumana)] : [...this.causesSuspension];
    const indexData = this.data.findIndex(s => s.id == data.id);
    this.data.forEach(item => { item.id != this.data[indexData].id ? item.modeEdition = false : item.modeEdition = true; });
    this.data = [...this.data];
  }

  clickedDelete(data){
    this.deleteSuspensionLocal.push(data);
    this.data.splice(this.data.findIndex(s => s.id == data.id),1);
    this.data = [...this.data];
    this.clickedCancel(data);
  }

  clickedCancel(data){
    data.modeEdition = false;
    this.data[this.data.findIndex(s => s.id == data.id)] = {...data};
    this.data = [...this.data];
  }

  changeStartDate(event){
    if(!isNullOrUndefined(event))
      this.startDate = this.validateDates(this.endDate, event, 'start');
    else
      this.errorStartDate = true;
  }

  changeEndDate(event){
    this.endDate = this.validateDates(this.startDate, event, 'end');
  }

  validateDates(dateOld, dateNew, type){
    let dateReturn = null;
      if(type == 'start'){
        if(!isNullOrUndefined(dateOld)){
          if(moment(dateOld).toDate() > dateNew){
            dateReturn = dateNew;
            this.errorStartDate = false;
          }
          else{
            this.errorStartDate = true;
            return;
          }
        }
      }
      if(type == 'end'){
        if(!isNullOrUndefined(dateOld)){
          if(!isNullOrUndefined(dateNew)){
            if(moment(dateOld).toDate() < dateNew){
              dateReturn = dateNew;
              this.errorEndDate = false;
            }
            else{
              this.errorEndDate = true;
              return;
            }
          }else dateReturn = dateNew;
        }else {
          dateReturn = dateNew;
        }
      }
    return dateReturn;
  }

  changeCause(event){
    this.causeIdSelect = event.itemData.id;
    this.causeValueSelect = event.itemData.value;
  }

  changeObservation(event){
    this.observation = event.value;
  }

  clearForm(){
    this.startDate = this.endDate = this.causeIdSelect = this.causeValueSelect = null;
    this.errorStartDate = this.errorEndDate = false;
    this.observation = '';
  }

  saveSuspension(){
    this.loadingScreenService.startLoading();
    const updatedData = new OperativeImpactLevelModel();
    updatedData.consignmentId = this.dataGridSelect.id;
    updatedData.dna = this.dataGridSelect.consignmentImpact.dna;
    updatedData.suspencion = !this.dataGridSelect.consignmentImpact.suspencion;
    updatedData.npc = this.dataGridSelect.consignmentImpact.npc;
    updatedData.date = updatedData.date = moment(this.date).format('YYYY-MM-DD');
    this.maneuversService.updateFlags(updatedData).subscribe(() => {
      if(this.dataGrid.length > 0){
        let indexConsignment = this.dataGrid.findIndex(consignment => consignment.id == updatedData.consignmentId);
        if (indexConsignment != -1) {
          this.dataGrid[indexConsignment].consignmentImpact.dna = updatedData.dna;
          this.dataGrid[indexConsignment].consignmentImpact.suspencion = updatedData.suspencion;
          this.dataGrid[indexConsignment].consignmentImpact.hasSuspencion = updatedData.suspencion ? 'Si':'No';
          this.dataGrid[indexConsignment].consignmentImpact.npc = updatedData.npc;
          this.dataGrid[indexConsignment].consignmentImpact.hasNPC = updatedData.npc ? 'Si':'No';
        }
      }
      this.closeModal();
      this.sioAlert.userMessages('success', 'Consignación: ' + updatedData.consignmentId + ' actualizada.');
      this.loadingScreenService.stopLoading();
    },
    () => {
      this.sioAlert.userMessages('error', "Se ha producido un error al actualizar la consignación " + updatedData.consignmentId);
      this.loadingScreenService.stopLoading();
    });
  }
}

