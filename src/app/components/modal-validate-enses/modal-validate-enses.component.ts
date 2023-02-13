import { Component, EventEmitter, Output, ViewChild } from '@angular/core';
import { environment } from '@environments/environment';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';

@Component({
  selector: 'modal-validate-enses',
  templateUrl: './modal-validate-enses.component.html',
  styleUrls: ['./modal-validate-enses.component.scss']
})
export class ModalValidateEnsesComponent{

  @Output() showModalUpload = new EventEmitter();
  
  messageError: string;
  messageSuccess: string;
  dataGenerationError: Array<any> = [];
  countErrors = 0;
  countEnses = 0;

  @ViewChild('modalValidateEns', { static: false }) public modalValidateEns: DialogComponent;
  
  public widthModalValidateEns = '35%';
  public heightModalValidateEns = '70%';
  public animationSettingsEns = { effect: 'None' };
  public position: object = { X: 'center', Y: 'center' };

  showModal(ensesError,enesesAdded){
    this.countErrors = 0;
    this.countEnses = Number(enesesAdded);
    this.messageSuccess = 'Se cargaron exitosamente '+ enesesAdded.toString() +' de '+ensesError.length.toString()+' registros.';
    let message = "";
    let messages = "";
    let posibleErrors = environment.errorsInFileByField.find(itemError => itemError.method == "general").errors;
    for(let i=0;i<ensesError.length;i++)
    {
      if(ensesError[i].Event != 'OK')
      {
        this.countErrors++;
        message = message + "</br>" + this.countErrors.toString() + ". " + posibleErrors[0] + (i+1).toString() + posibleErrors[1] + "# Evento.</br>";
        message = message + "&nbsp;&nbsp;" + this.countErrors.toString() + " .1. " + ensesError[i].Event + "</br>";
      }

      if(ensesError[i].MC != 'OK')
      {
        this.countErrors++;
        message = message + "</br>" + this.countErrors.toString() + ". " + posibleErrors[0] + (i+1).toString() + posibleErrors[1] + "MC.</br>";
        message = message + "&nbsp;&nbsp;" + this.countErrors.toString() + ".1. " + ensesError[i].MC + "</br>";
      }

      if(ensesError[i].Period != 'OK')
      {
        this.countErrors++;
        message = message + "</br>" + this.countErrors.toString() + ". " + posibleErrors[0] + (i+1).toString() + posibleErrors[1] + "period.</br>";
        message = message + "&nbsp;&nbsp;" + this.countErrors.toString() + ".1. " + ensesError[i].Period + "</br>";
      }

      if(ensesError[i].PENS != 'OK')
      {
        this.countErrors++;
        message = message + "</br>" + this.countErrors.toString() + ". " + posibleErrors[0] + (i+1).toString() + posibleErrors[1] + "PENS.</br>";
        message = message + "&nbsp;&nbsp;" + this.countErrors.toString() + ".1. " + ensesError[i].PENS + "</br>";
      }

      if(ensesError[i].ENS != 'OK')
      {
        this.countErrors++;
        message = message + "</br>" + this.countErrors.toString() + ". " + posibleErrors[0] + (i+1).toString() + posibleErrors[1] + "ENS.</br>";
        message = message + "&nbsp;&nbsp;" + this.countErrors.toString() + ".1. " + ensesError[i].ENS + "</br>";
      }

      if(ensesError[i]["Publication date"] != 'OK')
      {
        this.countErrors++;
        message = message + "</br>" + this.countErrors.toString() + ". " + posibleErrors[0] + (i+1).toString() + posibleErrors[1] + "fecha_registro.</br>";
        message = message + "&nbsp;&nbsp;" + this.countErrors.toString() + ".1. " + ensesError[i]["Publication date"] + "</br>";
      }
    }
    if(this.countErrors == 1)
      messages = "Se detectó " + this.countErrors.toString() + " error:</br>"
    else
      messages = "Se detectaron " + this.countErrors.toString() + " errores:</br>"  
    
    this.messageError = messages + message;
    this.modalValidateEns.show();
  }

  closeModal() {
    this.modalValidateEns.hide();
    this.showModalUpload.emit();
  }

}
