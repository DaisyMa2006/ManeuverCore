import { Component, Input, OnInit, ViewChild, Output, EventEmitter } from '@angular/core';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';
import * as moment from 'moment';
import { ErrorFileElementsModel } from 'src/app/model/error-file-elements.model';
import { environment } from 'src/environments/environment';
import Utilities from 'src/app/utils/utilities';
import { isNullOrUndefined } from '@syncfusion/ej2-base';

@Component({
  selector: 'modal-validate-elements',
  templateUrl: './modal-validate-elements.component.html',
  styleUrls: ['./modal-validate-elements.component.scss']
})
export class ModalValidateElementComponent implements OnInit {
  @Input() elementsList;
  @Output() message = new EventEmitter();

  /**Define propiedades en modal */
  @ViewChild('modalValidateElement') public modalValidateElement: DialogComponent;
  public widthModalValidateElements = '350px';
  public animationSettingsValidateElements = { effect: 'None' };
  public showCloseIconValidateElements = true;
  public position: object = { X: 'center', Y: 'top' };
  public isModalValidateElements: boolean = true;
  public titleModal = '';

  /**Variables Globales */
  messageError: string;
  dataElementError: Array<ErrorFileElementsModel> = [];
  utilities;
  public pageSettings: Object;
  
  constructor() { 
    this.utilities = new Utilities();
  }

  ngOnInit(): void {
    this.initGridComponent();
  }

  initGridComponent() {
    this.dataElementError = [];
    this.pageSettings = {pageSize: 5 };
  }

  showModal(elementsError,elementsAdded){
      this.setDataInGrid(elementsError);
      this.messageError = 'Fueron creados exitosamente '+ elementsAdded.toString() +' de '+elementsError.length.toString()+' elementos.Los siguientes elementos presentan error en la información cargada.';
      this.dataElementError = [...this.dataElementError];
      if(this.dataElementError.length == 0)
      {
        this.modalValidateElement.hide();
        this.message.emit(this.messageError);
      }
      else
      {
        this.modalValidateElement.width = '700px';
        this.modalValidateElement.show();
      }
  }

  setDataInGrid(elementsError) {
    this.dataElementError = [];
    elementsError.forEach(objectError => {
      if(objectError.name != 'OK')
      {
        var dataError = new ErrorFileElementsModel();
        dataError.elementName = objectError.elementName;
        dataError.elementError = objectError.name;
        this.dataElementError.push(dataError);
      }
      if(objectError.system != 'OK')
      {
        var dataError = new ErrorFileElementsModel();
        dataError.elementName = objectError.elementName;
        dataError.elementError = objectError.system;
        this.dataElementError.push(dataError);
      }
      if(objectError.encapsulated != 'OK')
      {
        var dataError = new ErrorFileElementsModel();
        dataError.elementName = objectError.elementName;
        dataError.elementError = objectError.encapsulated;
        this.dataElementError.push(dataError);
      }
      if(objectError.typeId != 'OK')
      {
        var dataError = new ErrorFileElementsModel();
        dataError.elementName = objectError.elementName;
        dataError.elementError = objectError.typeId;
        this.dataElementError.push(dataError);
      }
      if(objectError.companySName != 'OK')
      {
        var dataError = new ErrorFileElementsModel();
        dataError.elementName = objectError.elementName;
        dataError.elementError = objectError.companySName;
        this.dataElementError.push(dataError);
      }
      if(objectError.subarea != 'OK')
      {
        var dataError = new ErrorFileElementsModel();
        dataError.elementName = objectError.elementName;
        dataError.elementError = objectError.subarea;
        this.dataElementError.push(dataError);
      }
      if(objectError.TensionSE != 'OK')
      {
        var dataError = new ErrorFileElementsModel();
        dataError.elementName = objectError.elementName;
        dataError.elementError = objectError.TensionSE;
        this.dataElementError.push(dataError);
      }
      if(objectError.substation != 'OK')
      {
        var dataError = new ErrorFileElementsModel();
        dataError.elementName = objectError.elementName;
        dataError.elementError = objectError.substation;
        this.dataElementError.push(dataError);
      }
      if(isNullOrUndefined(objectError.sioSubsystemElements))
      {
        var dataError = new ErrorFileElementsModel();
        dataError.elementName = objectError.elementName;
        dataError.elementError = objectError.SubSystem;
        this.dataElementError.push(dataError);        
      }
    });
  }

  getPageRoute(elementError): any {
    let pageRoute = {};
    return pageRoute;
  }

  closeModal(){
    this.modalValidateElement.hide();
  }
}
