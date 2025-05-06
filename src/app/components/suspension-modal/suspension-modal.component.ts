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
import { DatetimeKendoComponent } from '@shared/components/datetimeKendo/datetime.component';

@Component({
  selector: 'suspension-modal',
  templateUrl: './suspension-modal.component.html',
  styleUrls: ['./suspension-modal.component.scss']
})
export class SuspensionModalComponent implements OnInit {
  @Input() validated;
  @ViewChild('startDate') public $startDate: DatetimeKendoComponent;
  @ViewChild('endDate') public $endDate: DatetimeKendoComponent;
  /**Propiedades Grid */
  public data: any[] = [];
  public editSettings: Object;
  public editparams: Object;
  public pageSettings: Object;
  public sortOptions: Object;
  /**Modal TS*/
  @ViewChild('suspensionModal') public $suspensionModal: DialogComponent;
  public widthModalCopyConsigment = '80%';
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
  singleCreateSuspensions = [];
  updateSuspensions = [];
  singleUpdateSuspensions = [];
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
  checkCloseModal: any;
  dateEditLast: any;
  editSome: boolean = false;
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
    const validateStr = elementConsignment.esquemaCalidad != environment.systemSTR;
    this.causeList = validateStr ? [...this.causesSuspension.filter(e => e.id != environment.riesgoVidaHumana)] : [...this.causesSuspension];
    this.loadingScreenService.startLoading();
    this.suspensionsService.getSuspensionsByConsignment(dataGridSelect.id).subscribe(resp =>{
      if(resp.length > 0){
        const newSuspension = resp.filter(suspension => isNullOrUndefined(suspension.endDate)).length;
        if(newSuspension == 0){
          this.data = [...resp];
          this.dataOld = [...resp];
          if(this.validated.CRUD_MODAL_SUSPENSIONES){
            this.data = [...this.data,this.definedModelSuspension(dataGridSelect, validateStr)];
          }
        }else{
          const suspensionIndex = resp.findIndex(s => isNullOrUndefined(s.endDate));
          if(suspensionIndex != -1){
            resp[suspensionIndex].isNew = false;
            resp[suspensionIndex].isEditingEndDate = true;
            resp[suspensionIndex].endDate = moment().format('YYYY-MM-DDTHH:mm');
            this.updateSuspensions = [...this.updateSuspensions,resp[suspensionIndex]];
          }
          this.data = [...resp];
          this.dataOld = [...resp];
        }
      }else{
        if(this.validated.CRUD_MODAL_SUSPENSIONES){
          this.data = [...this.data,this.definedModelSuspension(dataGridSelect, validateStr)];
          this.dataOld = [];
        }
      }
      this.definedPermissionLoadFile();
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

  definedModelSuspension(dataGridSelect, validateStr): SuspensionsModel{
    this.suspensionModel.id = Guid.create().toString();
    this.suspensionModel.consignmentId = dataGridSelect.id;
    this.startDate = this.suspensionModel.startDate = moment().format('YYYY-MM-DDTHH:mm');
    this.suspensionModel.endDate = null;
    if(!validateStr){
      this.causeIdSelect = this.suspensionModel.causeId = environment.riesgoVidaHumana;
      this.causeValueSelect = this.suspensionModel.causeValue = 'Riesgo de vida humana';
    }else{
      this.causeIdSelect = this.suspensionModel.causeId = environment.type_values.relativoAgente.id;
      this.causeValueSelect = this.suspensionModel.causeValue = environment.type_values.relativoAgente.value;
    }
    this.observation = this.suspensionModel.observation = 'Lluvias en la zona';
    this.suspensionModel.fileName = null;
    this.suspensionModel.isNew = true;
    this.suspensionModel.modeEdition = true;
    this.suspensionModel.isEditingStartDate = true;
    this.suspensionModel.isEditingEndDate = false;
    return this.suspensionModel;
  }

  definedPermissionLoadFile(){
    this.data.forEach((permission) => {
      if(this.validated.AGREGAR_ARCHIVO_SUSPENSION){
        permission.loadFile = true;
      }else{
        permission.loadFile = this.validated.AGREGAR_ARCHIVO_SUSPENSION_AGENTE && (moment().toDate() >=  moment(permission.startDate,'YYYY-MM-DD mm:ss').add(1,'d').toDate());
        this.errorStartDate = true;
        this.errorEndDate = true;
      }
    });
  }

  closeModal(){
    this.deleteFiles = [];
    this.clearForm();
    this.clearAfterSave();
    this.$suspensionModal.hide();
  }

  clickedSave(data){
    let dataResult = data;
    if(!this.utilities.isNullOrUndefined(data.isNew)){
      data.isNew ? this.setDataBeforeCreate(data) : this.setDataBeforeUpdate(data);
      if(this.checkCloseModal)
        data.isNew = false;
    }else{
      dataResult = this.setDataBeforeUpdate(data);
    }
    this.clickedClose(dataResult);
  }

  clickedClose(data){
    data.modeEdition = false;
    this.refreshDataGrid(data);
    this.dateEditLast = null;
    this.someEdit();
  }

  setDataBeforeCreate(data){
    if(this.checkCloseModal)
      this.singleCreateSuspensions = [...this.singleCreateSuspensions,data];
    else
      this.createSuspensions = [...this.createSuspensions,data];
  }
  setDataBeforeUpdate(data){
    const indexEdit = this.updateSuspensions.findIndex(s => s.id == data.id);
    if(indexEdit != -1){
      data.startDate = this.updateSuspensions[indexEdit].startDate = this.utilities.isNullOrUndefined(this.startDate) ? data.startDate :  moment(this.startDate).format('YYYY-MM-DDTHH:mm');
      data.endDate = this.updateSuspensions[indexEdit].endDate = this.utilities.isNullOrUndefined(this.endDate) ? this.endDate : moment(this.endDate).format('YYYY-MM-DDTHH:mm');
      data.causeId = this.updateSuspensions[indexEdit].causeId = this.utilities.isNullOrUndefined(this.causeIdSelect) ? data.causeId : this.causeIdSelect;
      data.causeValue = this.updateSuspensions[indexEdit].causeValue = this.utilities.isNullOrUndefined(this.causeValueSelect) ? data.causeValue : this.causeValueSelect;
      data.observation = this.updateSuspensions[indexEdit].observation = this.utilities.isNullOrUndefined(this.observation) ? data.observation : this.observation;
      if(!this.checkCloseModal)
        this.updateSuspensions = [...this.updateSuspensions];
    }else{
      data.startDate = moment(this.startDate).format('YYYY-MM-DDTHH:mm');
      data.endDate = isNullOrUndefined(this.endDate) ? this.endDate : moment(this.endDate).format('YYYY-MM-DDTHH:mm');
      data.causeId = this.causeIdSelect;
      data.causeValue = this.causeValueSelect;
      data.observation = this.utilities.isNullOrUndefined(this.observation) ? data.observation : this.observation;
      if(!this.checkCloseModal)
        this.updateSuspensions = [...this.updateSuspensions, data];
    }
    if(this.checkCloseModal)
      this.singleUpdateSuspensions = [...this.singleUpdateSuspensions,data];
    return data;
  }

  createObjectForsaveSuspensions(createSuspensions,updateSuspensions,deleteSuspensions){
    return {
      createSuspensions: createSuspensions,
      updateSuspensions: updateSuspensions,
      deleteSuspensions: deleteSuspensions
    }
  }

  clickedEdit(data){
    this.dateEditLast = {...data};
    this.clearForm();
    this.startDate = data.startDate;
    this.endDate = data.endDate;
    this.causeIdSelect = data.causeId;
    this.causeValueSelect = data.causeValue;
    this.observation = data.observation;
    const indexData = this.data.findIndex(s => s.id == data.id);
    this.data.forEach(item => { item.modeEdition = item.id == this.data[indexData].id });
    this.someEdit();
    this.data = [...this.data];
  }

  someEdit(){
    this.editSome = this.data.some(item => item.modeEdition);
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
    this.someEdit();
  }

  clickedCancel(data){
    data = {...this.dateEditLast};
    this.clickedClose(data);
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

    if(!this.data[indexData].modeEdition){
      this.clickedEdit(this.data[indexData]);
      this.clickedSave(this.data[indexData]);
    }
    this.data = [...this.data];
  }

  changeStartDate(event){
    if(!this.utilities.isNullOrUndefined(event)){
      this.startDate = this.validateDates(this.endDate, event, 'start');
      this.$startDate.date = this.startDate;
    }
    else
      this.errorStartDate = true;
  }

  changeEndDate(event, data){
    this.startDate = this.utilities.isNullOrUndefined(this.startDate) ? data.startDate : this.startDate;
    this.endDate = this.validateDates(this.startDate, event, 'end');
    this.$endDate.date = this.endDate;
    data.endDate = this.endDate;
    this.refreshDataGrid(data);
  }

  startDateEditChecked(data: SuspensionsModel ,check){
    this.checkCloseModal = check;
    if(this.utilities.isNullOrUndefined(this.startDate)){
      this.startDate = moment().toDate();
      this.$startDate.date = this.startDate;
    }
    // this.validateDates(this.endDate, event, 'start');
    data.startDate = moment(this.startDate).format('YYYY-MM-DDTHH:mm');
    data.isEditingEndDate = true;
    data.isEditingStartDate = false;
    data.modeEdition = false;
    this.clickedSave(data);
    this.saveSuspension();
    this.refreshDataGrid(data);
  }
  endDateEditChecked(data, check){
    this.checkCloseModal = check;
    if(this.utilities.isNullOrUndefined(this.endDate)){
      this.endDate = moment().toDate();
      this.$endDate.date = this.endDate;
      data.endDate = this.endDate;
    }
    this.validateDates(data.startDate, this.endDate, 'end');
    if(this.errorEndDate || this.errorStartDate)
    return;
    else{
      this.startDate = data.startDate;
      data.isEditingEndDate = false;
      data.isEditingStartDate = false;
      data.modeEdition = false;
      this.causeIdSelect = data.causeId;
      this.causeValueSelect = data.causeValue;
      this.observation = data.observation;
      this.clickedSave(data);
      this.saveSuspension();
      this.refreshDataGrid(data);
    }
  }

  refreshDataGrid(data){
    const indexData = this.data.findIndex(s => s.id == data.id);
    this.data[indexData] = {...data};
    this.data = [...this.data];
  }

  validateDates(dateOld, dateNew, type){
    this.errorStartDate = false;
    this.errorEndDate = false;
      if(type == 'start'){
        if(!this.utilities.isNullOrUndefined(dateOld)){
          if(moment(dateOld).toDate() >= dateNew)
            this.errorStartDate = false;
          else
            this.errorStartDate = true;
        }else
          this.errorStartDate = false;
      }
      if(type == 'end'){
        if(!this.utilities.isNullOrUndefined(dateOld)){
          if(!this.utilities.isNullOrUndefined(dateNew)){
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
    this.refreshDataGrid(data);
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
    let objectSaveSuspension: any = null;
    if(this.singleCreateSuspensions.length > 0 || this.singleUpdateSuspensions.length > 0)
      objectSaveSuspension = this.createObjectForsaveSuspensions(this.singleCreateSuspensions,this.singleUpdateSuspensions,[]);
    else
      objectSaveSuspension = this.createObjectForsaveSuspensions(this.createSuspensions,this.updateSuspensions,this.deleteSuspensions);
    this.removeFiles();
    if(objectSaveSuspension.createSuspensions.length > 0 || objectSaveSuspension.updateSuspensions.length > 0 || objectSaveSuspension.deleteSuspensions.length > 0){
      this.suspensionsService.managementSuspensions(objectSaveSuspension).subscribe(resp =>{
        if(resp){
          this.updateFlagSuspension(objectSaveSuspension);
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
    else{
      this.closeModal();
      this.loadingScreenService.stopLoading();
    }
  }
  
  removeFiles(){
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
  }
  updateFlagSuspension(objectSaveSuspension){
    this.suspensionsService.updateFlagSuspension(this.createObjectForService(this.createObjectDataOldSuspension(this.data),this.createObjectDataOldSuspension(this.dataOld))).subscribe(() => {
      if(this.checkCloseModal){
        this.data = [...this.data];
        objectSaveSuspension = null;
        this.singleCreateSuspensions = [];
        this.singleUpdateSuspensions = [];
        this.checkCloseModal = false;
      }else
        this.closeModal();
      this.sioAlert.userMessages('success', 'Las suspensiones fueron guardadas correctamente.');
      this.loadingScreenService.stopLoading();
    },
    () => {
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser("Error al actualizar las suspensiones de la cosignación."));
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
    if(newData.length == 0){
      newData.push({
        "consignmentId":this.dataGridSelect.consecutive,
        "date":moment(this.date).format('YYYY-MM-DD'),
        "dna":this.dataGridSelect.consignmentImpact.dna,
        "suspencion":false,
        "npc": this.dataGridSelect.consignmentImpact.npc
      })
    }
    return newData;
  }

  createObjectFlagSuspension(data){
    const updatedSuspension = new OperativeImpactLevelModel();
    updatedSuspension.consignmentId = data.consignmentId;
    updatedSuspension.date = moment(data.startDate).format('YYYY-MM-DD');
    updatedSuspension.dna = this.dataGridSelect.consignmentImpact.dna;
    updatedSuspension.suspencion = true;
    updatedSuspension.preAuthorization = true;
    updatedSuspension.npc = this.dataGridSelect.consignmentImpact.npc;
    return updatedSuspension;
  }

  createObjectDataOldSuspension(data){
    var returnOldObject = [];
    if(!this.utilities.isNullOrUndefined(data)){
    data.forEach(old => {
      if(this.utilities.isNullOrUndefined(old.isEditingStartDate) || !old.isEditingStartDate)
        returnOldObject.push(this.createObjectFlagSuspension(old));
    });}
    return returnOldObject;
  }
}

