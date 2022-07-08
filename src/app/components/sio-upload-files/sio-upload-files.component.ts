import { Component, OnInit, Input, Output, EventEmitter, ViewChild, AfterViewChecked, ChangeDetectorRef } from '@angular/core';
import { EmitType, detach, L10n, isNullOrUndefined } from '@syncfusion/ej2-base';
import { environment } from '@environments/environment';
import { UploaderComponent, FileInfo, RemovingEventArgs, SelectedEventArgs } from '@syncfusion/ej2-angular-inputs';
import { AuthenticationService } from '@auth/authentication.service';

import * as _ from 'lodash'
import { SioUploadService } from './sio-upload.service';
import { HttpClientModule } from '@angular/common/http';
@Component({
  selector: 'sio-upload-files',
  templateUrl: './sio-upload-files.component.html',
  styleUrls: ['./sio-upload-files.component.scss'],
  providers: [HttpClientModule]
})
export class SioUploadFilesComponent implements OnInit, AfterViewChecked {
  public buttons: Object = {
    browse: 'Buscar archivos',
    clear: "Eliminar archivos", 
    upload: "Cargar archivos"
  };
  public path: Object = {};
  public uploadInputs: [] = [];
  @Input() configUpload: any = {
    allowedExtensions: '.jpg,.png,.jpeg,.svg,.tiff,.pdf,.docx,.doc,.xlsx,.ppt,.pptx',
    maxFileSize: 20971520, // 20MB,
    maximumFilesCount: 10,
    saveUrl: `${environment.base_host}api/Consignment/SaveFilesConsignments`,
    removeUrl: `${environment.base_host}api/Consignment/RemoveFilesConsignments`
  };
  @Input() filesLoaded: any = [];
  @Output() uploads = new EventEmitter<any>(); //Evento para enviar el total archivos exitosos
  @Output() uploadInput = new EventEmitter<any>(); //evento para enviar el valor del input de un formulario

  @Input() modeCopy = false; //Propiedad para saber si el componente se llama desde el form. copiar

  @Input() title: string = '';
  @ViewChild('defaultupload')
  public uploadObj: UploaderComponent;
  customClass: string = "customIcon";
  public dropElement: HTMLElement;
  @Input() enabled: boolean = true;

  constructor(private authenticationService: AuthenticationService, private cdRef:ChangeDetectorRef, private UploadService:SioUploadService) { }

  ngOnInit() {
    this.path = {
      saveUrl: this.configUpload.saveUrl,
      removeUrl: this.configUpload.removeUrl
    }
    L10n.load({
      "es-CH": {
        "uploader": {
          "dropFilesHint": "o arrastre el archivo aquí",
          "uploadSuccessMessage": "El archivo ha subido correctamente",
          "uploadFailedMessage": "El archivo no pudo ser cargado",
          "invalidFileType": (this.configUpload.invalidFileType) ? this.configUpload.invalidFileType : "El tipo de archivo no está permitido",
          "invalidMaxFileSize": "El tamaño del archivo supera el peso máximo",
          "remove": "Eliminar archivo",
          "delete": "Eliminar archivo"
        }
      }
    });
  }
  
  ngAfterViewChecked(){
    this.dropElement =  document.getElementsByClassName('customIcon')[0] as HTMLElement;
    const buttonFileSelect  = document.querySelector(".e-file-select-wrap > button");
    if(buttonFileSelect){
      buttonFileSelect.classList.remove('e-btn');
      buttonFileSelect.classList.add('btn', 'sio-btn-secondary');
    }
    this.cdRef.detectChanges();
  }

  // To add the header in save Url on every chunk upload 
  public onChunkUploading(args: any) {
    if(args.currentRequest){
      args.currentRequest.setRequestHeader('Authorization','Bearer '+ this.authenticationService.token() );
    }
  }

  public onFileSelect: EmitType<Object> = (args: any) => {
    args.filesData.forEach(element => {
      element._id = _.uniqueId('id-');
      element.name = Math.floor(1000 + Math.random() * 9000) + '_' + element.name;
      if(element.rawFile){
        element.rawFile = new File([element.rawFile], element.name);
      }
    });
    this.uploadInputs = args.filesData;
    this.uploadInput.emit(args.filesData[0]);
    args.filesData.splice(this.configUpload.maximumFilesCount);
    let filesData: FileInfo[] = this.uploadObj.getFilesData();
    if(filesData.length > 0){
      this.removeByName(filesData[0].name, false);
    }
    let allFiles: FileInfo[] = filesData.concat(args.filesData);

    for (let i: number = 0; i < args.filesData.length; i++) {
      for (let j: number = 0; j < allFiles.length; j++) {
        if (typeof args.filesData[i] != 'undefined' && args.filesData[i]) {
          if (allFiles[j].name == args.filesData[i].name) {
            args.filesData.splice(i, 1);
          }
        }
      }
    }
    allFiles = allFiles.concat(args.filesData);
    args.modifiedFilesData = allFiles;

    if (allFiles.length > this.configUpload.maximumFilesCount) {
      for (let i: number = 0; i < allFiles.length; i++) {
        if (allFiles.length > this.configUpload.maximumFilesCount) {
          allFiles[0]['delete'] = true;
          allFiles[0]['ShowNotMessageMaxCount'] = true;
          this.uploads.emit(allFiles[0]);
          allFiles.shift();
        }
      }
      args.filesData = allFiles;
      // set the modified custom data
      args.modifiedFilesData = args.filesData;
      this.uploadInputs = args.filesData;
    }

    args.isModified = true;
  }

  async onFileRemove(args: RemovingEventArgs, retry: boolean = false) {
    this.onChunkUploading(args);
    args.postRawFile = true;
    args.filesData[0]['delete'] = true;

    if( !retry ){
      args.cancel = true;
    }

    //Primero intenta realiza la logica de borrado manual por nombre de archivo
    if( !retry){
      this.removeByName(args.filesData[0].name, true);
      await this.UploadService.removeFiles([args.filesData[0].name]);
    }else{
      this.uploads.emit(args.filesData[0]);
      this.uploadInput.emit(args.filesData[0])
    }
  } 
  
  async removeByName(fileName, clearAll){
    if(!isNullOrUndefined(fileName) && fileName != ''){
      let error = false;
      await this.UploadService.removeFiles([fileName])
      .then((resp) => {
        if(resp && resp.status == '200'){
          this.uploads.emit(null);
          this.uploadInput.emit(null);
          if(clearAll)
            this.uploadObj.clearAll();          
  
        }else{
          error = true;
        }
      }).catch(function(e){
        error = true;
      });
    }
  }

  public onUploadSuccess: EmitType<Object> = (args: any) => {
    this.uploads.emit(args.file);
    this.uploadInput.emit(args.file);
    if (args.operation != 'upload') 
        args.file.delete = true;
  }

  clearAll() {
    this.uploadObj.clearAll();
  }
}
