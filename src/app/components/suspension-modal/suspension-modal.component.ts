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
import { SuspensionsService } from '@services/sio/suspensions.service';
import { SuspensionsModel } from '@models/Suspensions.model';
import { Guid } from 'guid-typescript';
import { create } from 'lodash';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';

@Component({
  selector: 'suspension-modal',
  templateUrl: './suspension-modal.component.html',
  styleUrls: ['./suspension-modal.component.scss']
})
export class SuspensionModalComponent implements OnInit {
  @Input() causesSuspension;
  /**Propiedades Grid */
  public data: any[] = [];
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
  suspensionModel = new SuspensionsModel();
  createSuspensions = [];
  updateSuspensions = [];
  deleteSuspensions = [];
  causeList: any[] = [{"id": 1, "value": "Causa 1"},{"id": 2, "value": "Causa 2"}];
  dataGridSelect: any;
  date: any;
  sioAlert: any;
  observation: any = '';
  startDate: any;
  endDate: any;
  causeIdSelect: any;
  causeValueSelect: any;
  errorStartDate: boolean = false;
  errorEndDate: boolean = false;
  dataGrid: any;
  constructor(private maneuversService: ManeuversService,
              private suspensionsService: SuspensionsService,
              private typeValuesService: TypeValuesService,
              private loadingScreenService: LoadingScreenService,
              private readonly sioAlertService: SioAlertService) {
                this.sioAlert = new sioAlertMessage(sioAlertService);
               }

  ngOnInit(): void {
    this.serviceInit();
    this.configGrid();
  }

  serviceInit(){
    this.typeValuesService.getbytype(environment.type_values.causeChangeSuspension).then(
    (data => { this.causeList = this.causesSuspension = data; }))
    .catch((error) => { this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error)); });
  }

  configGrid(): void{
    this.editSettings = { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Normal', allowEditOnDblClick: false };
    this.pageSettings = {pageSizes: true ,pageSize: 5};
    this.sortOptions = { columns: [{ field: 'startDate', direction: 'Ascending' }] };
  }

  showModal(dataGrid, dataGridSelect, date){
    this.clearForm();
    this.clearAfterSave();
    this.loadingScreenService.startLoading();
    this.suspensionsService.getSuspensionsByConsignment(dataGridSelect.id).subscribe(resp =>{
      if(resp.length > 0){
        const newSuspension = resp.filter(suspension => isNullOrUndefined(suspension.endDate)).length;
        if(newSuspension == 0){
          this.data = [...resp];
          this.data = [...this.data,this.definedModelSuspension(dataGridSelect)];
          this.createSuspensions = [...this.createSuspensions, this.suspensionModel];
        }else{
          this.data = [...resp];
        }
      }else{
        this.data = [...this.data,this.definedModelSuspension(dataGridSelect)];
        this.createSuspensions = [...this.createSuspensions, this.suspensionModel];
      }
      this.loadingScreenService.stopLoading();
    },
    errorGetSuspensions => {
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(errorGetSuspensions));
      this.loadingScreenService.stopLoading();
    })
    this.dataGrid = dataGrid;
    this.dataGridSelect = dataGridSelect;
    this.date = date;
    this.$suspensionModal.show();
  }

  definedModelSuspension(dataGridSelect): SuspensionsModel{
    this.suspensionModel.id = Guid.create().toString();
    this.suspensionModel.consignmentId = dataGridSelect.id;
    this.startDate = this.suspensionModel.startDate = moment().format('YYYY-MM-DDTHH:mm');
    this.suspensionModel.endDate = null;
    this.causeIdSelect = this.suspensionModel.causeId = environment.type_values.relativoAgente.id;
    this.causeValueSelect = this.suspensionModel.causeValue = environment.type_values.relativoAgente.value;
    this.observation = this.suspensionModel.observation = 'Lluvias en la zona';
    this.suspensionModel.isNew = true;
    this.suspensionModel.modeEdition = true;
    return this.suspensionModel;
  }

  closeModal(){
    this.clearForm();
    this.clearAfterSave();
    this.$suspensionModal.hide();
  }

  clickedSave(data){
    isNullOrUndefined(data.isNew) ? this.setDataBeforeUpdate(data) : this.setDataBeforeCreate(data);
    this.clickedCancel(data);
  }

  setDataBeforeCreate(data){
    const indexSave = this.createSuspensions.findIndex(s => s.id == data.id);
    if(indexSave != -1){
      data.startDate = this.createSuspensions[indexSave].startDate = moment(this.startDate).format('YYYY-MM-DDTHH:mm');
      data.endDate = this.createSuspensions[indexSave].endDate = isNullOrUndefined(this.endDate) ? this.endDate : moment(this.endDate).format('YYYY-MM-DDTHH:mm');
      data.causeId = this.createSuspensions[indexSave].causeId = this.causeIdSelect;
      data.causeValue = this.createSuspensions[indexSave].causeValue = this.causeValueSelect;
      data.observation = this.createSuspensions[indexSave].observation = this.observation;
      this.createSuspensions = [...this.createSuspensions];
    }
  }
  setDataBeforeUpdate(data){
    const indexEdit = this.updateSuspensions.findIndex(s => s.id == data.id);
    if(indexEdit != -1){
      data.startDate = this.updateSuspensions[indexEdit].startDate = moment(this.startDate).format('YYYY-MM-DDTHH:mm');
      data.endDate = this.updateSuspensions[indexEdit].endDate = isNullOrUndefined(this.endDate) ? this.endDate : moment(this.endDate).format('YYYY-MM-DDTHH:mm');
      data.causeId = this.updateSuspensions[indexEdit].causeId = this.causeIdSelect;
      data.causeValue = this.updateSuspensions[indexEdit].causeValue = this.causeValueSelect;
      data.observation = this.updateSuspensions[indexEdit].observation = this.observation;
      this.updateSuspensions = [...this.updateSuspensions];
    }else{
      data.startDate = moment(this.startDate).format('YYYY-MM-DDTHH:mm');
      data.endDate = isNullOrUndefined(this.endDate) ? this.endDate : moment(this.endDate).format('YYYY-MM-DDTHH:mm');
      data.causeId = this.causeIdSelect;
      data.causeValue = this.causeValueSelect;
      data.observation = this.observation;
      this.updateSuspensions = [...this.updateSuspensions, data];
    }
  }

  createObjectForsaveSuspensions(){
    var objectCrudSuspensions = {
      createSuspensions: this.createSuspensions,
      updateSuspensions: this.updateSuspensions,
      deleteSuspensions: this.deleteSuspensions
    }
    return objectCrudSuspensions;
  }

  clickedEdit(data){
    this.clearForm();
    this.startDate = data.startDate;
    this.endDate = data.endDate;
    this.causeIdSelect = data.causeId;
    this.causeValueSelect = data.causeValue;
    this.observation = data.observation;
    this.causeList = this.dataGridSelect.element.system == environment.systemSTR ? [...this.causesSuspension.filter(e => e.id != environment.riesgoVidaHumana)] : [...this.causesSuspension];
    const indexData = this.data.findIndex(s => s.id == data.id);
    this.data.forEach(item => { item.id != this.data[indexData].id ? item.modeEdition = false : item.modeEdition = true; });
    this.data = [...this.data];
  }

  clickedDelete(data){
    this.deleteSuspensions.push(data);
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
        }else{
          dateReturn = dateNew;
          this.errorStartDate = false;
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
    this.suspensionModel = new SuspensionsModel();
    this.startDate = this.endDate = this.causeIdSelect = this.causeValueSelect = null;
    this.errorStartDate = this.errorEndDate = false;
    this.observation = '';
  }
  clearAfterSave(){
    this.suspensionModel = new SuspensionsModel();
    this.data = [];
    this.createSuspensions = [];
    this.updateSuspensions = [];
    this.deleteSuspensions = [];
  }

  saveSuspension(){
    this.loadingScreenService.startLoading();
    this.suspensionsService.managementSuspensions(this.createObjectForsaveSuspensions()).subscribe(resp =>{
      if(resp){
        this.closeModal();
        this.sioAlert.userMessages('success', 'Las suspensiones fueron guardadas correctamente.');
        this.loadingScreenService.stopLoading();
      }
    },
    errorSuspensions =>{
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(errorSuspensions));
      this.loadingScreenService.stopLoading();
    })
  }

  // saveSuspension(){
  //   this.loadingScreenService.startLoading();
  //   const updatedData = new OperativeImpactLevelModel();
  //   updatedData.consignmentId = this.dataGridSelect.id;
  //   updatedData.dna = this.dataGridSelect.consignmentImpact.dna;
  //   updatedData.suspencion = !this.dataGridSelect.consignmentImpact.suspencion;
  //   updatedData.npc = this.dataGridSelect.consignmentImpact.npc;
  //   updatedData.date = updatedData.date = moment(this.date).format('YYYY-MM-DD');
  //   this.maneuversService.updateFlags(updatedData).subscribe(() => {
  //     if(this.dataGrid.length > 0){
  //       let indexConsignment = this.dataGrid.findIndex(consignment => consignment.id == updatedData.consignmentId);
  //       if (indexConsignment != -1) {
  //         this.dataGrid[indexConsignment].consignmentImpact.dna = updatedData.dna;
  //         this.dataGrid[indexConsignment].consignmentImpact.suspencion = updatedData.suspencion;
  //         this.dataGrid[indexConsignment].consignmentImpact.hasSuspencion = updatedData.suspencion ? 'Si':'No';
  //         this.dataGrid[indexConsignment].consignmentImpact.npc = updatedData.npc;
  //         this.dataGrid[indexConsignment].consignmentImpact.hasNPC = updatedData.npc ? 'Si':'No';
  //       }
  //     }
  //     this.closeModal();
  //     this.sioAlert.userMessages('success', 'Consignación: ' + updatedData.consignmentId + ' actualizada.');
  //     this.loadingScreenService.stopLoading();
  //   },
  //   () => {
  //     this.sioAlert.userMessages('error', "Se ha producido un error al actualizar la consignación " + updatedData.consignmentId);
  //     this.loadingScreenService.stopLoading();
  //   });
  // }
}

