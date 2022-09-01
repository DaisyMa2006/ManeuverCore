import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { environment } from '@environments/environment';
import { OperativeImpactLevelModel } from '@models/operativeImpactLevel.model';
import { LoadingScreenService } from '@services/sio/loading-screen.service';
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
import { ElementsService } from '@services/sio/elements.service';
import { ModalBulkUploadActionsComponent } from '@components/modal-bulk-upload-actions/modal-bulk-upload-actions.component';
import { SioUploadService } from '@components/sio-upload-files/sio-upload.service';
import { TypeValuesControllerService } from 'src/app/db/controller/typevalues.controller.service';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';

@Component({
  selector: 'suspension-modal',
  templateUrl: './suspension-modal.component.html',
  styleUrls: ['./suspension-modal.component.scss']
})
export class SuspensionModalComponent implements OnInit {
  @Input() validated;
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
  @ViewChild('modalBulkUploadActions') public modalBulkUploadActions: ModalBulkUploadActionsComponent;
  /**Global */
  utilities = new Utilities();
  suspensionModel = new SuspensionsModel();
  causesSuspension = [];
  createSuspensions = [];
  updateSuspensions = [];
  deleteSuspensions = [];
  causeList = [];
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
  dataOld: any[];
  allElements: any;
  fileDataSelect: any;
  fileLoad: any;
  deleteFiles: string[] = [];
  constructor(private suspensionsService: SuspensionsService,
              private elementsService: ElementsService,
              private typeValuesService: TypeValuesService,
              private sioUploadService:SioUploadService,
              private loadingScreenService: LoadingScreenService,
              private readonly sioAlertService: SioAlertService,
              private typeValuesControllerService: TypeValuesControllerService,
              private elementControllerService: ElementControllerService,) {
                this.sioAlert = new sioAlertMessage(sioAlertService);
               }

  ngOnInit(): void {
    this.serviceInit();
    this.configGrid();
  }

  serviceInit(){
    this.elementControllerService.index()
      .then((elements) => {
        this.allElements = elements[0]; 
      })
      .catch((errorElements) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(errorElements));
      });

    try {
      let data = this.typeValuesControllerService.typeValuesFilter(environment.type_values.causeChangeSuspension);
      this.causeList = this.causesSuspension = data;
    } catch (error) {
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    }
  }

  configGrid(): void{
    this.editSettings = { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Normal', allowEditOnDblClick: false };
    this.pageSettings = {pageSizes: true ,pageSize: 5};
    this.sortOptions = { columns: [{ field: 'startDate', direction: 'Ascending' }] };
  }

  showModal(dataGrid, dataGridSelect, date){
    this.deleteFiles = [];
    this.clearForm();
    this.clearAfterSave();
    let elementConsignment = this.allElements.find(e => e.id == dataGridSelect.element.id);
    this.causeList = elementConsignment.esquemaCalidad != environment.systemSTR ? [...this.causesSuspension.filter(e => e.id != environment.riesgoVidaHumana)] : [...this.causesSuspension];
    this.loadingScreenService.startLoading();
    this.suspensionsService.getSuspensionsByConsignment(dataGridSelect.id).subscribe(resp =>{
      if(resp.length > 0){
        const newSuspension = resp.filter(suspension => isNullOrUndefined(suspension.endDate)).length;
        if(newSuspension == 0){
          this.data = [...resp];
          this.dataOld = [...resp];
          if(this.validated.CRUD_MODAL_SUSPENSIONES){
            this.data = [...this.data,this.definedModelSuspension(dataGridSelect)];
            this.createSuspensions = [...this.createSuspensions, this.suspensionModel];
          }
        }else{
          const suspensionIndex = resp.findIndex(s => isNullOrUndefined(s.endDate));
          if(suspensionIndex != -1){
            resp[suspensionIndex].endDate = moment().format('YYYY-MM-DDTHH:mm');
            this.updateSuspensions = [...this.updateSuspensions,resp[suspensionIndex]];
          }
          this.data = [...resp];
          this.dataOld = [...resp];
        }
      }else{
        if(this.validated.CRUD_MODAL_SUSPENSIONES){
          this.data = [...this.data,this.definedModelSuspension(dataGridSelect)];
          this.dataOld = [];
          this.createSuspensions = [...this.createSuspensions, this.suspensionModel];
        }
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
    this.suspensionModel.fileName = null;
    this.suspensionModel.isNew = true;
    this.suspensionModel.modeEdition = true;
    return this.suspensionModel;
  }

  closeModal(){
    this.deleteFiles = [];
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
      this.createSuspensions[indexSave].fileName = data.fileName;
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
    const indexData = this.data.findIndex(s => s.id == data.id);
    this.data.forEach(item => { item.id != this.data[indexData].id ? item.modeEdition = false : item.modeEdition = true; });
    this.data = [...this.data];
  }

  clickedDelete(data){
    if(isNullOrUndefined(data.isNew) || !data.isNew)
      this.deleteSuspensions.push(data);

    const indexCreation = this.createSuspensions.findIndex(s => s.id == data.id);
    if(indexCreation != -1)
      this.createSuspensions.splice(indexCreation,1);

    const indexUpdate = this.updateSuspensions.findIndex(s => s.id == data.id);
    if(indexUpdate != -1)
      this.updateSuspensions.splice(indexUpdate,1);

    const indexData = this.data.findIndex(s => s.id == data.id);
    if(indexData != -1)
      this.data.splice(indexData,1);

    this.clickedCancel(data);
  }

  clickedCancel(data){
    data.modeEdition = false;
    this.data[this.data.findIndex(s => s.id == data.id)] = {...data};
    this.data = [...this.data];
  }

  clickAddDocument(data){
    this.modalBulkUploadActions.showModal(data);
  }

  receivedFileLoad(event){
    let indexData = this.data.findIndex(ds => ds.id == event.dataId);

    if(!isNullOrUndefined(event.file))
      this.data[indexData].fileName = event.file.name;
    else
      this.data[indexData].fileName = null;

    if(!isNullOrUndefined(event.deleteFile))
      this.deleteFiles = [...this.deleteFiles,event.deleteFile];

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
    this.errorStartDate = false;
    this.errorEndDate = false;
      if(type == 'start'){
        if(!isNullOrUndefined(dateOld)){
          if(moment(dateOld).toDate() >= dateNew)
            this.errorStartDate = false;
          else
            this.errorStartDate = true;
        }else
          this.errorStartDate = false;
      }
      if(type == 'end'){
        if(!isNullOrUndefined(dateOld)){
          if(!isNullOrUndefined(dateNew)){
            if(moment(dateOld).toDate() <= dateNew)
              this.errorEndDate = false;
            else
              this.errorEndDate = true;
          }
        }
      }
    return dateNew;
  }

  changeCause(event, data){
    this.causeIdSelect = event.itemData.id;
    this.causeValueSelect = event.itemData.value;
    data.causeId = this.causeIdSelect;
    this.data[this.data.findIndex(s => s.id == data.id)] = {...data};
    this.data = [...this.data];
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
    var objectSaveSuspension = this.createObjectForsaveSuspensions();

    if(this.deleteFiles.length > 0){
      this.deleteFiles.forEach(itemRomove =>{
        this.sioUploadService.removeFiles([itemRomove]).then((resp) => {
          if(!resp)
            this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser({status:400}));
        },
        errorRemove =>{
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(errorRemove));
        });
      })
    }

    this.suspensionsService.managementSuspensions(objectSaveSuspension).subscribe(resp =>{
      if(resp){
          this.suspensionsService.updateFlagSuspension(this.createObjectForService(this.createObjectDataOldSuspension(this.data),this.createObjectDataOldSuspension(this.dataOld))).subscribe(() => {
            this.closeModal();
            this.sioAlert.userMessages('success', 'Las suspensiones fueron guardadas correctamente.');
            this.loadingScreenService.stopLoading();
          },
          () => {
            this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser("Error al actualizar las suspensiones de la cosignación."));
            this.loadingScreenService.stopLoading();
          });
      }else{
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser({status:400}));
        this.loadingScreenService.stopLoading();
      }
    },
    errorSuspensions =>{
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(errorSuspensions));
      this.loadingScreenService.stopLoading();
    });
  }

  createObjectForService(newData, oldData){
    oldData.forEach(nd => {
        let indexData = newData.findIndex(d => d.date == nd.date);
        if(indexData == -1){
          nd.suspencion = false;
          newData.push(nd)
        }
    });
    return newData;
  }

  createObjectFlagSuspension(data){
    const updatedSuspension = new OperativeImpactLevelModel();
    updatedSuspension.consignmentId = data.consignmentId;
    updatedSuspension.date = moment(data.startDate).format('YYYY-MM-DD');
    updatedSuspension.dna = this.dataGridSelect.consignmentImpact.dna;
    updatedSuspension.suspencion = true;
    updatedSuspension.npc = this.dataGridSelect.consignmentImpact.npc;
    return updatedSuspension;
  }

  createObjectDataOldSuspension(data){
    var returnOldObject = [];
    data.forEach(old => {
      returnOldObject.push(this.createObjectFlagSuspension(old));
    });
    return returnOldObject;
  }
}

