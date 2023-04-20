import { Component, OnInit, Output, ViewChild, EventEmitter, ElementRef, Input } from '@angular/core';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';
import { SioUploadFilesComponent } from '@components/sio-upload-files/sio-upload-files.component';
import { environment } from '@environments/environment';
import * as XLSX from 'xlsx';

@Component({
  selector: 'modal-bulk-upload-elements',
  templateUrl: './modal-bulk-upload-elements.component.html',
  styleUrls: ['./modal-bulk-upload-elements.component.scss']
})

export class ModalBulkUploadElementsComponent implements OnInit {

  @Output() elementsFile = new EventEmitter();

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

  /*Define propiedades en modal */
  @ViewChild('modalbulkUploadElements', { static: false }) public modalbulkUploadElements: DialogComponent;
  public widthModalbulkUploadElements = '30%';
  public animationSettingsOpenAffectations = { effect: 'None' };
  public position: object = { X: 'center', Y: 'center' };
  public titleModal = 'Ingreso elemento SIO';
  
  @ViewChild('file') file: ElementRef;
  public fileName: string;
  public messageError: string = '';
  dataFile: any;
  disableLoadFile: boolean = false;
  constructor() { 
    // This is intentional 
  }

  ngOnInit() {       
    // This is intentional
  }

  showModal(){
    this.clearModal();
    this.disableLoadFile = false;
    this.modalbulkUploadElements.show();
  }  

  clearModal(){
    this.messageError = '';
    this.fileName = '';
    this.onFileRemove();
  }

  unSelectFile(){
    this.fileName = '';
    this.onFileRemove();
  }

  closeModal() {
    this.modalbulkUploadElements.hide();
  }

  /**
   * Evento para eliminar archivo cargado
   * @param args
   */
   onFileRemove(): void {
    this.file.nativeElement.value = "";
  }

  /* istanbul ignore next */
  onSuccess(args: any) {
    if (args.length > 0) {
      this.messageError = '';
      var allowedExtensions = /(.xls|.xlsx|.xlsm)$/i;
      if(!allowedExtensions.exec(args[0].name)){
        this.messageError = 'El formato del archivo seleccionado no es válido';
        return;
      }
      this.fileName = args[0].name;
      const reader = new FileReader();
      reader.onload = async function (e) {
        let data = new Uint8Array(e.target.result);
        let workbook = XLSX.read(data, { type: "array" });
        let worksheet = workbook.Sheets[workbook.SheetNames[0]];
        let sheet = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

        let dataset = sheet;
        this.dataFile = { 
          dataset: dataset,
          fileLoaded: true,
          fileName: args[0].name,
          operationInProgress: false
        };
      }.bind(this);
      reader.readAsArrayBuffer(args[0]);
    }
  }

  decodifyFile() {
    this.disableLoadFile = true;
    this.elementsFile.emit(this.dataFile.dataset);
  }
}
