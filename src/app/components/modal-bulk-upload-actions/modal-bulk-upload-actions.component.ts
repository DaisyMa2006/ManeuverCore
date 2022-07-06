import { HttpClientModule } from '@angular/common/http';
import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { SioUploadFilesComponent } from '@components/sio-upload-files/sio-upload-files.component';
import { SioUploadService } from '@components/sio-upload-files/sio-upload.service';
import { environment } from '@environments/environment';
import { UploadingEventArgs } from '@syncfusion/ej2-angular-inputs';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';
import { getUniqueID, isNullOrUndefined, L10n } from '@syncfusion/ej2-base';

@Component({
  selector: 'modal-bulk-upload-actions',
  templateUrl: './modal-bulk-upload-actions.component.html',
  styleUrls: ['./modal-bulk-upload-actions.component.scss'],
  providers: [HttpClientModule]
})

export class ModalBulkUploadActionsComponent implements OnInit {
  // public buttons: Object = {
  //   browse: 'Buscar archivos',
  // };
  // public path: Object = {};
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
  @ViewChild('file') file: SioUploadFilesComponent;
  public fileName: string;
  public messageError: string = '';
  fileLoadData: any;
  data: any;
  urlDownLoadFile: any;
  uploadedFilesSuccess: any;
  fileNameReceive: boolean;
  constructor(private sioUploadService:SioUploadService) { }
  @Output() fileLoad = new EventEmitter();

  ngOnInit() {   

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
  }

    /**
   * Evento para eliminar archivo cargado
   * @param args
   */
    onFileRemove(): void {
      this.sioUploadService.removeFiles([this.fileName]).then((resp) => {
        if(resp){
          this.clearModal();
          this.file.clearAll();
        }
      });
  }

  loadSelectFile(){
    this.fileLoad.emit({dataId: this.data.id,file: this.fileLoadData});
    this.modalbulkUpdloadActions.hide();
    this.file.clearAll();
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
