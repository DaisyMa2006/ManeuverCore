import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { SioUploadFilesComponent } from '@components/sio-upload-files/sio-upload-files.component';
import { environment } from '@environments/environment';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';
import { isNullOrUndefined } from '@syncfusion/ej2-base';

@Component({
  selector: 'modal-bulk-upload-actions',
  templateUrl: './modal-bulk-upload-actions.component.html',
  styleUrls: ['./modal-bulk-upload-actions.component.scss']
})

export class ModalBulkUploadActionsComponent implements OnInit {
  @ViewChild('uploadFile', { static: false }) public loadFile: SioUploadFilesComponent;
  configUpload = {
    allowedExtensions: '.pdf,.docx,.doc',
    maxFileSize: 20971520, // 20MB,
    maximumFilesCount: 1,
    saveUrl: `${environment.base_host}api/files/SaveFilesOperations`,
    removeUrl: `${environment.base_host}api/files/DeleteFilesOperations`,
    autoUpload: true,
    multiple: 'false'
  };
  @Input() filesLoaded = [];
  /*Define propiedades en modal */
  @ViewChild('modalbulkUpdloadActions', { static: false }) public modalbulkUpdloadActions: DialogComponent;
  public widthModalbulkUpdloadActions = '40%';
  public animationSettingsOpenAffectations = { effect: 'None' };
  public position: object = { X: 'center', Y: 'center' };
  public titleModal = 'Soporte Riesgo de Vida Humana';
  public fileName: string;
  public messageError: string = '';
  fileLoadData: any;
  data: any;
  urlDownLoadFile: any;
  uploadedFilesSuccess: any;
  fileNameReceive: boolean;
  deleteFile: string = null;
  constructor() { 
    // This is intentional
  }
  @Output() fileLoad = new EventEmitter();

  ngOnInit() {
    // This is intentional
  }

  showModal(data){
    this.data = data;
    if(!isNullOrUndefined(data.fileName)){
      this.fileNameReceive = true;
      this.fileName = data.fileName;
      this.urlDownLoadFile = environment.url_file_donwload + data.fileName;
    }else{
      this.clearModal();
    }
    this.modalbulkUpdloadActions.show();
  }  

  clearModal(){
    this.fileNameReceive = false;
    this.messageError = '';
    this.fileName = '';
    this.fileLoadData = null;
    this.loadFile.clearAll();
  }

  onCancel(): void {
    this.modalbulkUpdloadActions.hide();
    if (!this.fileNameReceive) {
      this.loadFile.clearAll();
      this.clearModal();
    }
    this.messageError = '';
  }

  loadSelectFile() {
    this.fileLoad.emit({ dataId: this.data.id, file: this.fileLoadData, deleteFile: this.deleteFile });
    this.modalbulkUpdloadActions.hide();
    if (!isNullOrUndefined(this.loadFile)) {
      this.loadFile.clearAll();
    }
  }

  onFileRemove(): void {
    this.deleteFile = this.fileName;
    this.clearModal();
  }

  eventUploadFiles(file) {
    if (isNullOrUndefined(file)) {
      this.clearModal();
      return;
    } 
    this.fileLoadData = file;
    this.fileName = file.name;
  }
  
}
