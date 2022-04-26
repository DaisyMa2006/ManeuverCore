import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { EventsService } from '@services/sio/events.service';
import { LoadingScreenService } from '@services/sio/loading-screen.service';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';
import utils from '@utils/utils';
import Utilities from 'src/app/utils/utilities';
import { isNullOrUndefined } from '@syncfusion/ej2-base';
import { EventsModel } from '@models/events.model';
import * as moment from 'moment';
import { MultiSelectComponent, CheckBoxSelectionService} from '@syncfusion/ej2-angular-dropdowns';
import { environment } from '@environments/environment';
import { RadioButtonComponent } from '@syncfusion/ej2-angular-buttons';
import { TextBoxComponent } from '@syncfusion/ej2-angular-inputs';
import { Guid } from 'guid-typescript';
import { ActionsTemporaryModel } from '@models/ActionsTemporary.model';
import { ActionsTemporaryService } from '@services/sio/actionTemporary.service';
import sioAlertMessage from '@utils/template/sioAlertMessage';
import { SioAlertService } from '@shared/services/sio-alerts.service';


@Component({
  selector: 'create-new-event',
  templateUrl: './create-new-event.component.html',
  styleUrls: ['./create-new-event.component.scss'],
  providers: [CheckBoxSelectionService],
})
export class CreateNewEventComponent implements OnInit {
  @Input() allElements: Array<any> = [];
  @Input() statusEvent: Array<any> = [];
	/**Modal TS*/
  @ViewChild('newEventModal') public $newEventModal: DialogComponent;
  public widthModalCopyConsigment = '55%';
  public animationSettingsCopyConsigments = { effect: 'None' };
  public showCloseIconCopyConsigment = true;
  public position: object = { X: 'center', Y: 'top' };
  public isModalCopyConsigment: boolean = true;
  public titleModal = 'Nuevo Evento';
  /**Configuration of multiselect */
  @ViewChild('checkbox') public checkbox: MultiSelectComponent;
  public fields: Object = { text: 'name', value: 'id' };
  public elementsSelected = new Array<string>();
  /**Globals */
  @ViewChild('radioButtonOne') public radioButtonOne: RadioButtonComponent;
  @ViewChild('radioButtonTwo') public radioButtonTwo: RadioButtonComponent;
  @ViewChild('textbox') public textbox: TextBoxComponent;
  private sioAlert: any
  utils = new utils();
  utilities = new Utilities();
  eventsTypes = environment.typesNewEvent;
  event: EventsModel = new EventsModel();
  searchElements: any;
  listFilteredElements: any[];
  elementsFind: any[];
  elementsForEvent: any[];
  messageError: string;
  filter: string = '';
  optionOne: boolean = true;
  actionsTemporary: any[];

  constructor(private loadingScreenService: LoadingScreenService,
              private sioAlertService: SioAlertService,
              private eventManerversControllerService: EventsService,
              private actionsTemporaryService: ActionsTemporaryService) {
                this.sioAlert = new sioAlertMessage(sioAlertService);
              }

  ngOnInit(): void {

  }

  showModal(){
    this.clearForm();
    this.definedValuesForDefault();
    this.$newEventModal.show();
  }

  definedValuesForDefault() {
    this.event.date = moment().format('MM/DD/YYYY HH:mm');
    this.event.statusTypeId = environment.statusEventInCreated;
    this.event.eventTypeId = this.eventsTypes[0].id;
  }

  closeModal(){
    this.$newEventModal.hide();
    this.clearForm();
  }

  validateForm(){
    if (isNullOrUndefined(this.event.date) || this.event.date == "aN/aN/NaN aN:aN") {
      this.messageError = 'El campo Fecha / Hora es obligatorio';
    }else{
      this.saveEvent(this.event);
    }
  }

  onChangeDate(event) {
    if (event != null) { this.event.date = moment(event).format('DD/MM/YYYY HH:mm') }
    else { this.event.date = null }
  }

  onChangeEventType(event){
    if(!isNullOrUndefined(event.value)){
      this.event.eventTypeId = event.value;
      this.optionOne = (event.value == this.eventsTypes[0].id); 
    }
  }

  descriptionHandler(event) {
    this.event.description = event.value;
    this.event['infoAditional']= { description:event.value }
  }

  onChangeSelectElement(event){
    this.elementsForEvent = [];
    this.elementsFind = [];
    this.elementsSelected = [];
    event.value.forEach(selected => {
      let elementFind = this.listFilteredElements.find(e => e.id == selected);
      if(!isNullOrUndefined(elementFind)){
        if(elementFind.typeId == 'Linea' || elementFind.typeId == 'Transformador')
          this.elementsForEvent.push(elementFind);
        else
          this.elementsFind.push(elementFind);
      }
    });
    this.elementsSelected = [...event.value];
  }

  viewElementForEvent(){
    if (this.elementsForEvent.length > 0){
      this.elementsForEvent = [...this.functionOrderList(this.elementsForEvent)];
      this.setElementForEvent(this.elementsForEvent[0]);
    } 
    else
      if(this.elementsFind.length > 0){
        this.elementsFind = [...this.functionOrderList(this.elementsFind)];
        this.setElementForEvent(this.elementsFind[0]);
      }
  }
    /**
   * Ordena la lista de acciones pares
   * @param arrayAction contiene acciones pares
   */
     functionOrderList(arrayAction: Array<any>) {
      arrayAction?.sort(function (a, b) {
        if (a.name.toLowerCase() > b.name.toLowerCase()) { return 1; }
        if (a.name.toLowerCase() < b.name.toLowerCase()) { return -1; }
        // a must be equal to b
        return 0;
      });
      return arrayAction;
    }

  setElementForEvent(element){
    this.event.elementId = element.id;
    this.event.elementName = element.name;
    this.event.elementSubareaName = element.subareaName;
    this.event.cano = !isNullOrUndefined(element.cano) && element.cano != '' ? true : false;
  }

  saveEvent(event) {
    this.actionsTemporary = [];
    this.viewElementForEvent();
    this.loadingScreenService.startLoading();
      this.eventManerversControllerService.createEvent(event).then(data => {
        let elements = [...this.functionOrderList(this.elementsForEvent.concat(this.elementsFind))];
        if(elements.length > 0){
          elements.forEach(element => { this.addNewActionsInEventCreated(data,element); });
          this.actionsTemporary.forEach((action, index) =>{
            this.actionsTemporaryService.createActionTemporary(action).subscribe(resp => {
              if (resp) {
                if(this.actionsTemporary.length == (index +1)){
                  this.loadingScreenService.stopLoading();
                  this.sioAlert.userMessages('success', 'Las acciones se guardaron con exito.');
                }
              }
            },
              error => {
                this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
                this.loadingScreenService.stopLoading();
              })
          });
          this.clearForm();
          this.closeModal();
        }
      })
      .catch(error => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        this.loadingScreenService.stopLoading();
      });
  }

  addNewActionsInEventCreated(data, element) {
    let guidId = Guid.create().toString();
    this.actionsTemporary.push([this.setModelActionsTemporary(data,guidId,0,element), this.setModelActionsTemporary(data,guidId,1,element)]);
  }

  setModelActionsTemporary(data,guidId,index, element){
    let action = new ActionsTemporaryModel();
    action.id = Guid.create().toString();
    action.eventId = data.id;
    action.actionObjectId = guidId;
    action.actionTypeId = index == 0 ? environment.type_values.actionsTypical[0].id : environment.type_values.actionsTypical[9].id;
    action.elementId = element.id;
    action.elementName = element.name;
    action.elementTypeId = element.typeId; 
    action.elementCompanyName = element.companyName; 
    action.elementCompanyShortName = element.companyShortName; 
    return action;
  }

  clearForm(){
    this.event = new EventsModel();
    this.radioButtonOne.checked = true;
    this.radioButtonTwo.checked = false;
    this.listFilteredElements = this.elementsSelected = this.elementsForEvent = this.elementsFind = [];
    this.textbox.value = '';
  }

  inputChange(event) {
    if (isNullOrUndefined(event.value) || event.value == '') {
      this.searchElements = event.value;
      return;
    }
    this.searchElements = event.value.toUpperCase();
  }

  searchContentElement() {
    this.loadingScreenService.startLoading();
    if (isNullOrUndefined(this.searchElements) || this.searchElements == ''){
      this.listFilteredElements = [...this.allElements];
      setTimeout(() => { this.loadingScreenService.stopLoading(); }, 1000);
      return
    }
    const arraySearchStrings = this.searchElements.split('%');
    let elementsFilter = [...this.allElements];
    arraySearchStrings.forEach(stringSearch => {elementsFilter = elementsFilter.filter(ef => ef.name.includes(stringSearch));});
    this.listFilteredElements = [...this.functionOrderList(elementsFilter)];
    setTimeout(() => { this.loadingScreenService.stopLoading(); }, 1000);
  }

}
