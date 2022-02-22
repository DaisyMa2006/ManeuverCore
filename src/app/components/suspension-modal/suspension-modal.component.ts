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
  constructor(private maneuversService: ManeuversService,
              private typeValuesService: TypeValuesService,
              private loadingScreenService: LoadingScreenService,
              private readonly sioAlertService: SioAlertService) {
                this.sioAlert = new sioAlertMessage(sioAlertService);
               }

  ngOnInit(): void {
    this.typeValuesService.getbytype(environment.type_values.causeChangeSuspension).then((data => {
      this.causesSuspension = data;
    }))
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    this.configGrid();
  }

  configGrid(): void{
    this.data = [
                  {"id":1,"startDate":moment('2013-02-08 09:30').format('YYYY-MM-DDTHH:mm'),"endDate":moment('2013-02-11 15:30').format('YYYY-MM-DDTHH:mm'),"causeId": 'd8494177-e770-4dc7-8ef3-9042a26a8ead', "causeValue": "Relativo al agente","observationSuspension":"Lluvias en la zona","modeEdition": false},
                  {"id":2,"startDate":moment('2018-02-08 10:30').format('YYYY-MM-DDTHH:mm'),"endDate":moment('2018-02-10 19:30').format('YYYY-MM-DDTHH:mm'),"causeId": 'd8494177-e770-4dc7-8ef3-9042a26a8ead', "causeValue": "Relativo al agente","observationSuspension":"Lluvias en la zona","modeEdition": false},
                  {"id":3,"startDate":moment('2013-05-08 18:30').format('YYYY-MM-DDTHH:mm'),"endDate":moment('2013-05-12 23:30').format('YYYY-MM-DDTHH:mm'),"causeId": 'd8494177-e770-4dc7-8ef3-9042a26a8ead', "causeValue": "Relativo al agente","observationSuspension":"Lluvias en la zona","modeEdition": false},
                  {"id":4,"startDate":moment('2020-02-08 16:30').format('YYYY-MM-DDTHH:mm'),"endDate":moment('2020-02-08 22:30').format('YYYY-MM-DDTHH:mm'),"causeId": 'd8494177-e770-4dc7-8ef3-9042a26a8ead', "causeValue": "Relativo al agente","observationSuspension":"Lluvias en la zona","modeEdition": false},
                  {"id":5,"startDate":moment('2021-11-08 11:30').format('YYYY-MM-DDTHH:mm'),"endDate":moment('2021-11-09 11:30').format('YYYY-MM-DDTHH:mm'),"causeId": 'd8494177-e770-4dc7-8ef3-9042a26a8ead', "causeValue": "Relativo al agente","observationSuspension":"Lluvias en la zona","modeEdition": false},
                  {"id":6,"startDate":moment('2022-02-21 09:30').format('YYYY-MM-DDTHH:mm'),"endDate":null,"causeId": 'd8494177-e770-4dc7-8ef3-9042a26a8ead', "causeValue": "Relativo al agente","observationSuspension":"Lluvias en la zona","modeEdition": false}
                ];
    this.editSettings = { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Normal', allowEditOnDblClick: false };
    this.pageSettings = {pageSizes: true ,pageSize: 5};
    this.sortOptions = { columns: [{ field: 'startDate', direction: 'Ascending' }] };
  }

  showModal(dataGridSelect, date){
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
    data.modeEdition = true;
    this.data[this.data.findIndex(s => s.id == data.id)] = {...data};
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

  changeCause(event){

  }

  changeObservation(){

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

