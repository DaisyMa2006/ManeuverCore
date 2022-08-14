import { Component, OnInit, Output, ViewChild, EventEmitter, ElementRef } from '@angular/core';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';

@Component({
  selector: 'modal-bulk-upload-elements',
  templateUrl: './modal-bulk-upload-elements.component.html',
  styleUrls: ['./modal-bulk-upload-elements.component.scss']
})

export class ModalbulkUploadElementsComponent implements OnInit {

  @Output() flowsFile = new EventEmitter();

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
  disableLoadFile: boolean = true;
  constructor() { 
    // This is intentional 
  }

  ngOnInit() {       
    // This is intentional
  }

  showModal(){
    this.clearModal();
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
      if(args[0].type != 'text/csv' && args[0].type != 'text/plain'){
        this.messageError = 'El formato del archivo seleccionado no es válido';
        return;
      }
      this.fileName = args[0].name;

      const reader = new FileReader();
      reader.onload = (e) => {
        this.dataFile = (<any>e.target).result;
        this.disableLoadFile = false;
      }
      reader.readAsText(args[0]);
    }
  }

  decodifyFile() {
    let flowsInString: string[] = this.dataFile.split("\r\n");
    let flows = flowsInString.map(itemFlow => {
      return itemFlow.split(";");
    });

    this.disableLoadFile = true;
    this.flowsFile.emit(flows);
  }
}
