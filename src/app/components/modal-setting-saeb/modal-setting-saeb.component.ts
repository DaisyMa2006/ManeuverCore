import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { AuthenticationService } from '@auth/authentication.service';
import { DatetimeComponent } from '@components/datetime/datetime.component';
import { ElementModel } from '@models/element.model';
import { SettingSAEB } from '@models/setting-saeb.model';
import { LoadingScreenService } from '@services/sio/loading-screen.service';
import { SettingSAEBService } from '@services/sio/setting-saeb.service';
import { SioAlertModel } from '@shared/model/sio-alert.model';
import { SioAlertService } from '@shared/services/sio-alerts.service';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';

@Component({
  selector: 'modal-setting-saeb',
  templateUrl: './modal-setting-saeb.component.html',
  styleUrls: ['./modal-setting-saeb.component.scss']
})
export class ModalSettingSAEBComponent{
  @Input() elementSettingSaeb: SettingSAEB;
  @Output() settingSaebEdited = new EventEmitter();
  
  /** Modal properties */
  public widthModalResult = '40%';
  public animationSettingsResult = { effect: 'None' };
  public showCloseIconResult = true;
  public positionResult: object = { X: 'center', Y: 'top' };
  public isModalResult: boolean = true;
  public titleModal = 'Configuración general SAEB';

  @ViewChild('settingSaebModal') settingSaebModal: DialogComponent;
  @ViewChild('compensationDate') public compensationDateSelector: DatetimeComponent;

  /** Modal data */
  public selectedElement: ElementModel;
  public selectedElementName: string = "";
  public mode: string = "Add";
  public isEditingDate: boolean = false; 
  public encapsulatedCheck?: boolean = false;
  public compensationCheck?: boolean = false;
  public compensationDate: Date = null;
  public compensationDatHasValue: boolean = false;
  public someValueHasChanged: boolean = false;   
  public userNAme :string;

  constructor( private auth: AuthenticationService,
              private loadingScreenService: LoadingScreenService,
              private settingSAEBService: SettingSAEBService, 
              private sioAlertService: SioAlertService,) {
          const user = this.auth.user() as any;
          this.userNAme = user.name;
        }
 
  showModal(){
    this.cleanFormData();
    this.selectedElementName = this.selectedElement.name;
    if(this.mode != "Add"){
      this.setSettingSaebData();
    }
    this.settingSaebModal.show();    
  }

  closeModal(){
    this.cleanFormData();
    this.settingSaebModal.hide();
  }

  saveSetting(){
    if(this.mode == 'Add'){
      this.addSettingSaeb();
    }
    else{
      this.editSettingSaeb();
    }
  }

  addSettingSaeb(){
    this.loadingScreenService.startLoading();
    const requestData = this.getSettingSaebObject();
    this.settingSAEBService.create(requestData).subscribe(
      (settingSAEB: SettingSAEB) => {         
        this.loadingScreenService.stopLoading();
        this.userMessages("La información ha sido guardada exitosamente.", "success", "", "text");
        this.settingSaebEdited.emit(settingSAEB);
        this.closeModal();
      },
       (error) => {
        this.userMessages(error, "error", "Error", "text");
        this.loadingScreenService.stopLoading();
      });  
  }

  editSettingSaeb(){
    this.loadingScreenService.startLoading();
    const requestData = this.getSettingSaebObject();
    this.settingSAEBService.update(requestData).subscribe(
      (settingSAEB: SettingSAEB) => {         
        this.loadingScreenService.stopLoading();
        this.userMessages("La información ha sido guardada exitosamente.", "success", "", "text"); 
        this.settingSaebEdited.emit(settingSAEB);
        this.closeModal();       
      },
       (error) => {
        this.userMessages(error, "error", "Error", "text");
        this.loadingScreenService.stopLoading();
      });  
  }

  getSettingSaebObject(): SettingSAEB{
    let objectToReturn = new SettingSAEB();
    objectToReturn.id = this.mode == 'Add' ?  null : this.elementSettingSaeb.id;
    objectToReturn.compensation = this.compensationCheck;
    objectToReturn.dateCompensation = this.compensationDate;
    objectToReturn.elementId = this.selectedElement.id;
    objectToReturn.elementName = this.selectedElement.name;
    objectToReturn.encapsulated = this.encapsulatedCheck;
    objectToReturn.userName = this.userNAme;
    objectToReturn.maneuverTime = 10;
    return objectToReturn;
  }

  cleanFormData(){
    this.isEditingDate = false; 
    this.encapsulatedCheck = false;
    this.compensationCheck = false; 
    this.compensationDate = null;
    this.compensationDateSelector.setValue(null);
    this.compensationDatHasValue = false;
    this.someValueHasChanged = false;  
  }

  setSettingSaebData(){
    this.encapsulatedCheck = this.elementSettingSaeb.encapsulated;
    this.compensationCheck = this.elementSettingSaeb.compensation; 
    this.compensationDate = this.elementSettingSaeb.dateCompensation;
    this.compensationDatHasValue = this.compensationDate != null;

    if(this.compensationDatHasValue){
      this.compensationDateSelector.setValue(this.compensationDate);
    }
  }

  onChangeEncapsulated(event){
    this.encapsulatedCheck = !this.encapsulatedCheck;
    this.someValueHasChanged = this.encapsulatedCheck != this.elementSettingSaeb.encapsulated;
  }

  onChangeCompensation(event){
    this.compensationCheck = !this.compensationCheck;
    this.someValueHasChanged = this.compensationCheck != this.elementSettingSaeb.compensation;
  }

  onChangeCompensationDate(event){
    this.someValueHasChanged = new Date(this.compensationDate).getTime() != new Date(event).getTime();
    this.compensationDate = event;
    this.compensationDatHasValue = this.compensationDate != null;    
  }

  onChangeEditingDate(event){
    this.isEditingDate = !this.isEditingDate;
  }

  userMessages(message: string, typeAlert: string, titleAlert: string, ModeMessageAlert: string) {
    const alertModel = new SioAlertModel(
      {
        type: typeAlert,
        title: titleAlert,
        text: ModeMessageAlert == 'text' ? message : undefined,
        html: ModeMessageAlert == 'html' ? message : undefined
      }
    );
    this.sioAlertService.alert(alertModel);
  }

}
