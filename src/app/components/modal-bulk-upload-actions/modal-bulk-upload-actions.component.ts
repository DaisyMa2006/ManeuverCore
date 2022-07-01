import { Component, ElementRef, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';
import { isNullOrUndefined } from '@syncfusion/ej2-base';

@Component({
  selector: 'modal-bulk-upload-actions',
  templateUrl: './modal-bulk-upload-actions.component.html',
  styleUrls: ['./modal-bulk-upload-actions.component.scss']
})

export class ModalBulkUploadActionsComponent implements OnInit {

  /*Define propiedades en modal */
  @ViewChild('modalbulkUpdloadActions', { static: false }) public modalbulkUpdloadActions: DialogComponent;
  public widthModalbulkUpdloadActions = '40%';
  public animationSettingsOpenAffectations = { effect: 'None' };
  public position: object = { X: 'center', Y: 'center' };
  public titleModal = 'Soporte Riesgo de Vida Humana';
  @ViewChild('file') file: ElementRef;
  public fileName: string;
  public messageError: string = '';
  fileLoadData: any;
  data: any;
  urlDownLoadFile = 'https://mvmxmsiostoragedev.blob.core.windows.net/siofilesdev/2903_Plantilla%20mantenimientos%20-%20Prueba.xlsx'
  constructor() { }
  @Output() fileLoad = new EventEmitter();
  ngOnInit() {       
    
  }

  showModal(data){
    this.data = data;
    if(!isNullOrUndefined(data.fileName)){
      this.fileName = data.fileName;
    }else{
      this.clearModal();
    }
    this.modalbulkUpdloadActions.show();
  }  

  clearModal(){
    this.onFileRemove();
    this.messageError = '';
    this.fileName = '';
  }

    /**
   * Evento para eliminar archivo cargado
   * @param args
   */
     onFileRemove(): void {
      this.file.nativeElement.value = "";
    }

  unSelectFile(){
    this.fileLoadData = null;
    this.clearModal();
  }

  loadSelectFile(){
    this.fileLoad.emit({dataId: this.data.id,file: this.fileLoadData});
    this.modalbulkUpdloadActions.hide();
  }

  onSuccess(args: any) {
    if (args.length > 0) {
      if(args[0].type != 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' && args[0].type != 'application/pdf'){
        this.messageError = 'El formato del archivo seleccionado no es válido';
        return;
      }
      else
        this.messageError = '';

      this.fileLoadData = args;
      this.fileName = args[0].name;
    }else{
      this.unSelectFile();
    }
  }
  
}
