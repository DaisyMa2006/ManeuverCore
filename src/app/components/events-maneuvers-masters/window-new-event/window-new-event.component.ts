import {Component, Input, OnInit, QueryList, ViewChild, ViewChildren} from '@angular/core';
import {EventsService} from '@services/sio/events.service';
import {LoadingScreenService} from '@services/sio/loading-screen.service';
import {DialogComponent} from '@syncfusion/ej2-angular-popups';
import utils from '@utils/utils';
import Utilities from 'src/app/utils/utilities';
import {isNullOrUndefined} from '@syncfusion/ej2-base';
import {EventsModel} from '@models/events.model';
import * as moment from 'moment';
import {MultiSelectComponent, CheckBoxSelectionService} from '@syncfusion/ej2-angular-dropdowns';
import {environment} from '@environments/environment';
import {RadioButtonComponent} from '@syncfusion/ej2-angular-buttons';
import {TextBoxComponent} from '@syncfusion/ej2-angular-inputs';
import {Guid} from 'guid-typescript';
import {ActionsTemporaryModel} from '@models/ActionsTemporary.model';
import {ActionsTemporaryService} from '@services/sio/actionTemporary.service';
import sioAlertMessage from '@utils/template/sioAlertMessage';
import {SioAlertService} from '@shared/services/sio-alerts.service';
import {ElementControllerService} from 'src/app/db/controller/element.controller.service';
import {SioAlertModel} from '@shared/model/sio-alert.model';
import {DatetimeKendoComponent} from '@shared/components/datetimeKendo/datetime.component';
import {DropdownlistComponent} from '@components/dropdownlist/dropdownlist.component';
import {AuthenticationService} from '@auth/authentication.service';
import {ActivatedRoute} from '@angular/router';
import {SignalRService} from 'src/app/events/signalr.service';
import {DatetimeComponent} from '@components/datetime/datetime.component';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { ElementsService } from '@services/sio/elements.service';
import { TypeValuesControllerService } from 'src/app/db/controller/typevalues.controller.service';
import UtilsSecuences from '@utils/utilsSecuences';


@Component({
  selector: 'window-new-event',
  templateUrl: './window-new-event.component.html',
  styleUrls: ['./window-new-event.component.scss'],
  providers: [CheckBoxSelectionService],
})
export class WindowNewEvent implements OnInit {
  allElements: Array<any> = [];
  statusEvent: Array<any> = [];
  /**Modal TS*/
  @ViewChild('newEventModal') public $newEventModal: DialogComponent;
  public widthModalCopyConsigment = '55%';
  public animationSettingsCopyConsigments = {effect: 'None'};
  public showCloseIconCopyConsigment = true;
  public position: object = {X: 'center', Y: 'top'};
  public isModalCopyConsigment: boolean = true;
  public titleModal = 'Nuevo Evento';
  /**Configuration of multiselect */
  @ViewChild('elementsCheck') public elementsCheck: MultiSelectComponent;
  public fields: Object = {text: 'name', value: 'id'};
  public elementsSelected = new Array<string>();
  public popupWidth: string = '590px';
  /**Globals */
  @ViewChild('radioButtonOne') public radioButtonOne: RadioButtonComponent;
  @ViewChild('radioButtonTwo') public radioButtonTwo: RadioButtonComponent;
  @ViewChild('dateTime') public dateTime: DatetimeComponent;
  @ViewChild('textbox') public textbox: TextBoxComponent;
  private sioAlert: any;
  utils = new utils();
  utilities = new Utilities();
  eventsTypes = environment.typesNewEvent;
  event: EventsModel = new EventsModel();
  searchElementsEvent: any;
  searchElements: any;
  listFilteredElementsEvent: any[] = [];
  listFilteredElements: any[] = [];
  elementsFind: any[];
  elementsForEvent: any[] = [];
  elementsUnavailable: any[] = [];
  elementsShooting: any[] = [];
  elementsOpen: any[] = [];
  messageError: string;
  filter: string = '';
  optionOne: boolean = true;
  priorAuthorizationAll: boolean = false;
  massProcessingAllA: boolean = false;
  massProcessingAllC: boolean = false;
  lite: boolean = true;
  actionsTemporary: any[] = [];
//
  validated: any;
  user: any;
  message: string;
  actionsEvents: { id: string; typeId: string; value: string; description: string; }[];
  edition: boolean = false;
  changeErrorTime: boolean = false;
  saveActionsDefault: boolean = false;
  eventData: any [] = [];
  enableButtonsActions = false;
  /**
   * Viewchilds de componentes fecha
   */
  @ViewChild('instruction') public $instruction: DatetimeKendoComponent;
  @ViewChild('occurence') public $occurence: DatetimeKendoComponent;
  @ViewChild('confirmation') public $confirmation: DatetimeKendoComponent;
  @ViewChild('instructionTwo') public $instructionTwo: DatetimeKendoComponent;
  @ViewChild('occurenceTwo') public $occurenceTwo: DatetimeKendoComponent;
  @ViewChild('confirmationTwo') public $confirmationTwo: DatetimeKendoComponent;
  /**
   * Define formulario de acciones en eventos
   */
  @ViewChildren('listElements') public $listElements: QueryList<DropdownlistComponent>;
  @ViewChild('listActionsOne') public $listActionsOne: DropdownlistComponent;
  @ViewChild('listActionsTwo') public $listActionsTwo: DropdownlistComponent;
  eventUrlId: string;
  validatedTypeElement: boolean = false;
  countAcitons: number;
  editActionsAll: boolean = true;
  typeEventCheckOne: boolean = true;
  actionClone: string;
  countActionsForState: number;
  countActionsForStateFinalized: number;
  countActionsForCreate: number;
  actionsTemporaryOld: any[];
  actionsEdit: any[] = [];
  utilsSecuences = new UtilsSecuences();

  constructor(
    private loadingScreenService: LoadingScreenService,
    private signalRService: SignalRService,
    private route: ActivatedRoute,
    private elementsService: ElementsService,
    private elementControllerService: ElementControllerService,
    private sioAlertService: SioAlertService,
    private auth: AuthenticationService,
    private eventManerversControllerService: EventsService,
    private typeValuesControllerService: TypeValuesControllerService,
    private actionsTemporaryService: ActionsTemporaryService) {
    this.eventUrlId = this.route.snapshot.paramMap.get('id');
    this.actionClone = this.route.snapshot.paramMap.get('action');
    this.sioAlert = new sioAlertMessage(sioAlertService);
  }

  ngOnInit(): void {
    this.listFilteredElements = this.elementsSelected = this.elementsForEvent = this.elementsFind = [];
    this.getAllElements();
    this.getStatusEvent();
    this.loadEnableDeafult();
    this.loadEventForDB();
    this.user = this.auth.user();
    this.validated = this.auth.objectPermissions();
    this.enableButtonsActions = this.validated.BOTONES_EVENTOS_NO_PROGRAMADO_TEMPORALES;
  }
  /* istanbul ignore next */
  drop(event: CdkDragDrop<string[]>) {
    moveItemInArray(this.actionsTemporary, event.previousIndex, event.currentIndex);
  }

  selectionAction(event){
    this.actionsTemporary.forEach(actions => {
      actions[0].selected = actions[1].selected = false;
    });
    event[0].selected = event[1].selected = true;
  }

  orderTemporaryChange(){
    return new Promise((resolve) => {
      this.actionsTemporary.forEach((actions, index) =>{
        let indexResult = (index + 1);
        actions[0].orderTemporary =  actions[1].orderTemporary = indexResult;
        if(this.actionsTemporary.length == indexResult)
          resolve(true);
      });
    });
  }

  loadEventForDB() {
    this.eventManerversControllerService.getEventById(this.eventUrlId).then((data) => {
      if (!this.utilities.isNullOrUndefined(data)) {
        let element = null;
        if (!this.utilities.isNullOrUndefined(data.element)) {
          this.listFilteredElementsEvent = [...this.listFilteredElementsEvent, data.element];
          element = data.element;
        }
        if (this.utilities.isNullOrUndefined(data.element) && !this.utilities.isNullOrUndefined(data.elementId)) {
          this.listFilteredElementsEvent = [...this.listFilteredElementsEvent, {id: data.elementId, name: data.elementName}];
          element = {id: data.elementId, name: data.elementName};
        }
        this.definedValuesForDefault(data, element, false);
        this.loadObjectActionsTemporary(data);
      }
    }).catch(errorEvent => {
      if (errorEvent.status == '404') {
        const data = {
          id: this.eventUrlId,
          date: moment().format('MM/DD/YYYY HH:mm'),
          statusTypeId: environment.statusEventInCreated,
          eventTypeId: this.eventsTypes[0].id,
          hasDNA: false,
          description: ''
        };
        this.definedValuesForDefault(data, null, true);
        this.clickedAdd(2);
      }
    });
  }

  ngAfterViewInit() {
    this.signalRService.broadCastListener('actionsTemporary', this.updateActionsTemporaryModeListener, this);
    this.signalRService.broadCastListener('newActionsTemporary', this.newActionsTemporaryModeListener, this);
    this.signalRService.broadCastListener('deleteActionsTemporary', this.deleteActionsTemporaryModeListener, this);
    this.signalRService.broadCastListener('userActionsTemporary', this.updateUserAtionsTemporaryModeListener, this);
  }

  // Carga listado de acciones por defecto
  loadEnableDeafult() {
    this.actionsEvents = environment.type_values.actionsTemporary
      .filter(action => action.id != 'a60d8e88-feda-4bee-b7a3-a7e212ec40ad' && action.id != '322bd6a7-ac69-46e2-8fdd-720a187af3c6' && 
        action.id != '0d30900e-b6aa-4e9a-a242-2643ac29ca5e');
    this.actionsEvents.unshift(environment.type_values.actionShot);
  }

  // Obtiene el listado de estados de eventos
  getStatusEvent() {
    try{
      let data = this.typeValuesControllerService.typeValuesFilter(environment.type_values.statusEvent);
      data.forEach(itemStatus => {
        if (itemStatus.id == environment.statusForEventMaster.created && itemStatus.id != environment.statusForEventMaster.validated) {
          this.statusEvent.push(itemStatus);
        }
      });
    }
    catch (error) {
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    }
  }

  // Carga de todos lo elementos en indexDB
  getAllElements() {
    this.loadingScreenService.startLoading();
    let elementsVigCache: any = JSON.parse(localStorage.getItem('dateElementsVig'));
    if(this.utilities.isNullOrUndefined(elementsVigCache)){
      this.elementControllerService.index()
      .then((data) => {
        data[0].forEach((element) => {
          if (element.substations == null) {
            element.substations = '';
          }
        });
        this.allElements = data[0];
        this.loadingScreenService.stopLoading();
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    }else{
      this.elementsService.getAllElementsByRangeCurrent(elementsVigCache.dateStart, elementsVigCache.dateEnd).then((elements: any[]) => {
        elements.forEach((element) => {
          if (element.substations == null) {
            element.substations = '';
          }
        });
        this.allElements = [...elements];
        this.loadingScreenService.stopLoading();
      });
    }
  }

  // Define valores por defecto del evento
  definedValuesForDefault(data, element, isNew) {
    this.event.id = data.id;
    this.event.consecutive = data.consecutive;
    this.dateTime.date = moment(data.date).toDate();
    this.event.date = data.date;
    this.event.statusTypeId = data.statusTypeId;
    this.event.eventTypeId = data.eventTypeId;
    if(this.enableButtonsActions) {
      this.radioButtonOne.checked = (data.eventTypeId == this.eventsTypes[0].id);
      this.radioButtonTwo.checked = (data.eventTypeId == this.eventsTypes[1].id);
    }

    this.event.hasDNA = data.hasDNA;
    this.event.description = data.description;
    if (!this.utilities.isNullOrUndefined(element)) {
      this.event.elementId = element.id;
      this.event.elementName = element.name;
      this.elementsCheck.value = [element.id];
    }
    this.event.isNew = isNew;
  }

  // Carga data de las acciones temporales
  loadObjectActionsTemporary(data) {
    if (data.actionsTemporary.length != 0) {
      const actionsDetailsByEvent = [...data.actionsTemporary];
      this.actionsTemporary = [];
      actionsDetailsByEvent.forEach(action => {
        const dataForPush = actionsDetailsByEvent.filter(a => a.actionObjectId == action.actionObjectId);
        if (!isNullOrUndefined(dataForPush)) {
          dataForPush[0].compact = dataForPush[1].compact = true;
          if (this.actionClone == 'true' || this.utilities.isNullOrUndefined(dataForPush[0].userEditing) ||
            dataForPush[0].userEditing == this.user.name) {
            dataForPush[0].modeEdition = dataForPush[1].modeEdition = true;
          }
          if (this.actionsTemporary.length == 0) {
            this.actionsTemporary.push(dataForPush);
          } else {
            const index = this.actionsTemporary.findIndex(ap => ap[0].actionObjectId == dataForPush[0].actionObjectId);
            if (index == -1) {
              this.actionsTemporary.push(dataForPush);
            }
          }
        }
      });
      this.actionsTemporary = JSON.parse(JSON.stringify(this.actionsTemporary));
    } else {
      this.clickedAdd(2);
    }
  }

  /**
   * trigger event real time in new actionsTemporary
   * @param actionsTemporary
   */
  newActionsTemporaryModeListener(actionsTemporary) {
    this.loadActionsFromDB();
    if (this.event.id == actionsTemporary[0].eventId) {
      let indexAction = this.actionsTemporary.findIndex(action => action[0].actionObjectId == actionsTemporary[0].actionObjectId);
      if (indexAction == -1) {
        actionsTemporary.forEach(action => {
          action.modeEdition = ((action.userEditing == this.user.name) || (this.utilities.isNullOrUndefined(action.userEditing)));
        });
        this.actionsTemporary.push(actionsTemporary);
      } else {
        this.actionsTemporary[indexAction].forEach(action => {
          action.modeEdition = ((action.userEditing == this.user.name) || (this.utilities.isNullOrUndefined(action.userEditing)));
          action.massProcessing = false;
        });
      }
      this.orderActionsInrealtime();
    }
    this.utilsSecuences.refreshScreen();
  }

  orderActionsInrealtime() {
    let actionsTemporaryCompare = JSON.parse(JSON.stringify(this.actionsTemporary));
    let actionsUnchanged = [];
    this.actionsTemporary.forEach((actions) => {
      if (this.validateActionForDefault(actions)) {
        let indexDelete = actionsTemporaryCompare.findIndex(ad => ad[0].actionObjectId == actions[0].actionObjectId);
        actionsTemporaryCompare.splice(indexDelete, 1);
        actionsUnchanged.push(actions);
      }
    });
    if (actionsUnchanged.length > 0) {
      actionsUnchanged.forEach(actionsPar => {
        actionsTemporaryCompare.push(actionsPar);
      });
      this.actionsTemporary = [...actionsTemporaryCompare];
    }
    this.actionsTemporary = [...this.actionsTemporary];
  }

  validateActionForDefault(actions) {
    return ((isNullOrUndefined(actions[0].instructionTime) && isNullOrUndefined(actions[1].instructionTime)) && (isNullOrUndefined(actions[0].occurrenceTime) && isNullOrUndefined(actions[1].occurrenceTime)) && (isNullOrUndefined(actions[0].confirmationTime) && isNullOrUndefined(actions[1].confirmationTime)) &&
      (!actions[0].instructionTimeChecked && !actions[1].instructionTimeChecked) && (!actions[0].occurrenceTimeChecked && !actions[1].occurrenceTimeChecked) && (!actions[0].confirmationTimeChecked && !actions[1].confirmationTimeChecked) &&
      (isNullOrUndefined(actions[0].available) && isNullOrUndefined(actions[1].available)) && (isNullOrUndefined(actions[0].unavailable) && isNullOrUndefined(actions[1].unavailable)) && (isNullOrUndefined(actions[0].operative) && isNullOrUndefined(actions[1].operative)) &&
      (!actions[0].availableTimeChecked && !actions[1].availableTimeChecked) && (!actions[0].unavailableTimeChecked && !actions[1].unavailableTimeChecked) && (!actions[0].operativeTimeChecked && !actions[1].operativeTimeChecked) &&
      (isNullOrUndefined(actions[0].elementId) && isNullOrUndefined(actions[1].elementId)) && (isNullOrUndefined(actions[0].description) && isNullOrUndefined(actions[1].description)) &&
      (((actions[0].actionTypeId == environment.type_values.actionShot.id) || (actions[0].actionTypeId == environment.type_values.actionsTemporary[0].id)) && (actions[1].actionTypeId == environment.type_values.actionsTemporary[8].id)));
  }

  /**
   * trigger event real time in update actionsTemporary
   * @param actionsTemporary
   */
  updateActionsTemporaryModeListener(actionsTemporary) {
    this.loadActionsFromDB();
  }

  loadActionsFromDB() {
    this.eventManerversControllerService.getEventById(this.eventUrlId).then((data) => {
      if (!this.utilities.isNullOrUndefined(data)) {
        this.loadObjectActionsTemporary(data);
        this.validateCheckAllSelected();
      }
      this.utilsSecuences.refreshScreen();
    }).catch(errorEvent => {
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(errorEvent));
    });
  }

  /**
   * Valida los checkbox masivos seleccionados localmente
   */
  validateCheckAllSelected() {
    if (this.massProcessingAllA) {
      this.onChangeCheckHeader({checked: true}, 'massProcessingA');
    }
    if (this.massProcessingAllC) {
      this.onChangeCheckHeader({checked: true}, 'massProcessingC');
    }
  }

  /**
   * trigger event real time in delete actionsTemporary
   * @param actionsTemporary
   */
  deleteActionsTemporaryModeListener(actionsId) {
    let indexAction = this.actionsTemporary.findIndex(action => action[0].id == actionsId[0]);
    if (indexAction != -1) {
      this.actionsTemporary.splice(indexAction, 1);
    }
    this.utilsSecuences.refreshScreen();
  }

  /**
   * trigger event real time in update user in actionsTemporary
   * @param actionsTemporary
   */
  updateUserAtionsTemporaryModeListener(actionsTemporary) {
    actionsTemporary.forEach(action => {
      action.modeEdition = (action.userEditing == this.user.name);
    });
    let indexAction = this.actionsTemporary.findIndex(action => action[0].actionObjectId == actionsTemporary[0].actionObjectId);
    if (indexAction != -1) {
      if (!this.actionsTemporary[indexAction][0].isNew) {
        if ((this.actionsTemporary[indexAction][0].userEditing != actionsTemporary[0].userEditing) && (this.actionsTemporary[indexAction][0].userEditing == this.user.name) && (!isNullOrUndefined(this.actionsTemporary[indexAction][0].userEditing) && !isNullOrUndefined(actionsTemporary[0].userEditing))) {
          actionsTemporary[0].quitModeEdit = actionsTemporary[1].quitModeEdit = true;
          this.generateMessageSioNotification('error', '', 'El usuario ' + actionsTemporary[0].userEditing + ' te ha sacado del modo de edición.', true, true, false);
        }
        actionsTemporary[0].compact = actionsTemporary[1].compact = this.utilities.isNullOrUndefined(this.actionsTemporary[indexAction][0].compact) ? true : this.actionsTemporary[indexAction][0].compact;
        this.actionsTemporary[indexAction] = [...actionsTemporary];
      }
    }
    this.utilsSecuences.refreshScreen();
  }

  validateForm() {
    this.clearArrays();
    if (isNullOrUndefined(this.event.date) || this.event.date == 'aN/aN/NaN aN:aN') {
      this.messageError = 'El campo Fecha / Hora es obligatorio';
    } else {
      this.saveEvent(this.event);
    }
  }

  onChangeDate(event) {
    if (event != null) {
      this.dateTime.date = event;
      this.event.date = moment(event).format('MM/DD/YYYY HH:mm');
    } else {
      this.dateTime.date = this.event.date = null;
    }
  }

  onChangeEventType(event) {
    if (!isNullOrUndefined(event.value)) {
      this.event.eventTypeId = event.value;
      this.optionOne = (event.value == this.eventsTypes[0].id);
      this.actionsTemporary.forEach(act => {
        act[0].actionTypeId = this.getActionTypeId(act);
      });
    }
  }

  getActionTypeId(act) {
    if (this.event.eventTypeId == this.eventsTypes[0].id &&
      act[0].actionTypeId == environment.type_values.actionsTemporary[0].id) {
      return environment.type_values.actionShot.id;
    }
    return (this.event.eventTypeId == this.eventsTypes[1].id &&
      act[0].actionTypeId == environment.type_values.actionShot.id) ? environment.type_values.actionsTemporary[0].id : act[0].actionTypeId;
  }

  descriptionHandler(event) {
    this.event.description = event.value;
    this.event['infoAditional'] = {description: event.value};
  }

  // Cambios de listado multiselect del evento
  onChangeSelectElementEvent(event) {
    this.elementsForEvent = [];
    this.elementsFind = [];
    this.elementsSelected = [];
    event.value.forEach(selected => {
      let elementFind = this.listFilteredElementsEvent.find(e => e.id == selected);
      if (!isNullOrUndefined(elementFind)) {
        if (elementFind.typeId == 'Linea' || elementFind.typeId == 'Transformador') {
          this.elementsForEvent.push(elementFind);
        } else {
          this.elementsFind.push(elementFind);
        }
      }
    });
    this.elementsSelected = [...event.value];
  }

  //Obtiene el elemento a guardar para el evento
  viewElementForEvent() {
    if (this.elementsForEvent.length > 0) {
      this.elementsForEvent = [...this.functionOrderList(this.elementsForEvent)];
      this.setElementForEvent(this.elementsForEvent[0]);
      return;
    }
    if (this.elementsUnavailable.length > 0) {
      this.elementsUnavailable = [...this.functionOrderList(this.elementsUnavailable)];
      this.setElementForEvent(this.elementsUnavailable[0]);
      return;
    }
    if (this.elementsShooting.length > 0) {
      this.elementsShooting = [...this.functionOrderList(this.elementsShooting)];
      this.setElementForEvent(this.elementsShooting[0]);
      return;
    }
    if (this.elementsOpen.length > 0) {
      this.elementsOpen = [...this.functionOrderList(this.elementsOpen)];
      this.setElementForEvent(this.elementsOpen[0]);
      return;
    }
    if (this.elementsFind.length > 0) {
      this.elementsFind = [...this.functionOrderList(this.elementsFind)];
      this.setElementForEvent(this.elementsFind[0]);
    }
  }

  getElementsByActionsForEvent() {
    this.actionsTemporary.forEach(actionElement => {
      if (actionElement[0].actionTypeId == environment.type_values.actionShot.id) {
        this.elementsShooting.push(this.allElements.find(ae => ae.id == actionElement[0].elementId));
      }
      if (actionElement[0].actionTypeId == environment.type_values.actionsTemporary[3].id) {
        this.elementsUnavailable.push(this.allElements.find(ae => ae.id == actionElement[0].elementId));
      }
      if (actionElement[0].actionTypeId == environment.type_values.actionsTemporary[0].id) {
        this.elementsOpen.push(this.allElements.find(ae => ae.id == actionElement[0].elementId));
      }
    });
  }

  /**
   * Ordena la lista de acciones pares
   * @param arrayAction contiene acciones pares
   */
  functionOrderList(arrayAction: Array<any>) {
    [...arrayAction]?.sort(function(a, b) {
      if (a.name.toLowerCase() > b.name.toLowerCase()) {
        return 1;
      }
      if (a.name.toLowerCase() < b.name.toLowerCase()) {
        return -1;
      }
      // a must be equal to b
      return 0;
    });
    return arrayAction;
  }

  /**
   * Setea información del elemento para el evento
   * @param element
   */
  setElementForEvent(element) {
    this.event.elementId = element.id;
    this.event.elementName = element.name;
    this.event.elementSubareaName = element.subareaName;
    this.event.cano = !isNullOrUndefined(element.cano) && element.cano != '' ? true : false;
  }

  //Guardado de evento
  saveEvent(event) {
    this.getElementsByActionsForEvent();
    this.viewElementForEvent();
    this.loadingScreenService.startLoading();
    if (this.event.isNew) {
      //Creación de eventos
      this.eventManerversControllerService.createEvent(event).then((dataCreate) => {
        this.event.isNew = false;
        this.event.consecutive = dataCreate.consecutive;
        this.saveActionsTemporary();
      })
        .catch(errorEventCreate => {
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(errorEventCreate));
          this.loadingScreenService.stopLoading();
        });
    } else {
      //Edición de eventos
      this.eventManerversControllerService.updateEvent(event)
        .catch(errorEventEdit => {
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(errorEventEdit));
          this.loadingScreenService.stopLoading();
        });
    }
  }

  //Guardado de acciones tras crear o editar el evento
  saveActionsTemporary() {
    if (this.actionsTemporary.length == 0) {
      this.loadingScreenService.stopLoading();
    }

    this.countAcitons = 0;
    this.orderTemporaryChange().then(() => {
      this.actionsTemporary.forEach(actions => {
        this.clickedSave(actions, true);
      });
    })
  }

  //Actualiza los cambios de estado
  updateEvent(event) {
    this.eventManerversControllerService.updateEvent(event).catch(error => console.error(error));
  }

  insertActionsFromEvent() {
    let elements = [...this.functionOrderList(this.elementsForEvent.concat(this.elementsFind))];
    if (elements.length > 0) {
      elements.forEach(element => {
        this.addNewActionsInEventCreated(this.event, element);
      });
      let actionsTemporaryCompare = JSON.parse(JSON.stringify(this.actionsTemporary));
      this.actionsTemporary.forEach((actions) => {
        if (this.validateActionForDefault(actions)) {
          let indexDelete = actionsTemporaryCompare.findIndex(ad => ad[0].actionObjectId == actions[0].actionObjectId);
          if (!actionsTemporaryCompare[indexDelete][0].isNew) {
            this.actionsTemporaryService.deleteActionTemporary([actionsTemporaryCompare[indexDelete][0].id, actionsTemporaryCompare[indexDelete][1].id]).subscribe(deleteResp => {
              if (!deleteResp) {
                this.sioAlert.userMessages('error', 'Las acciones no se eliminaron.');
              }
            }, deteleteError => {
              this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(deteleteError));
            });
          }
          actionsTemporaryCompare.splice(indexDelete, 1);
        }
      });
      this.actionsTemporary = [...actionsTemporaryCompare];
    }
  }

  //Agrega acciones temporales desde creación de eventos
  addNewActionsInEventCreated(data, element) {
    let guidId = Guid.create().toString();
    this.editActionsAll = true;
    this.actionsTemporary.push([this.setModelActionsTemporaryEvent(data, guidId, 0, element), this.setModelActionsTemporaryEvent(data, guidId, 1, element)]);
  }

  //define tipos de acciones al momento de crear acciones
  defineActionsForEvent(element) {
    let actions = [];
    if (!element.typeId.toUpperCase().includes('BAHIA') && !element.typeId.toUpperCase().includes('DERIVACIÓN') && !element.typeId.toUpperCase().includes('BARRAEQUIVALENTE') && !element.typeId.toUpperCase().includes('SEGMENTOBARRA')) {
      actions.push({action: environment.type_values.actionsTemporary[3].id, validatedTypeElement: false});
      actions.push({action: environment.type_values.actionsTemporary[7].id, validatedTypeElement: false});
    } else {
      actions.push({
        action: (this.event.eventTypeId == this.eventsTypes[0].id ? environment.type_values.actionShot.id : environment.type_values.actionsTemporary[0].id),
        validatedTypeElement: true
      });
      actions.push({action: environment.type_values.actionsTemporary[8].id, validatedTypeElement: true});
    }
    return actions;
    
    
  }

  //setea informacion al modelo de acciones desde creacion de eventos
  setModelActionsTemporaryEvent(data, guidId, index, element) {
    let typeActions = this.defineActionsForEvent(element);
    let action = new ActionsTemporaryModel();
    action.id = Guid.create().toString();
    action.eventId = data.id;
    action.actionObjectId = guidId;
    action.actionTypeId = index == 0 ? typeActions[0].action : typeActions[1].action;
    action.elementId = element.id;
    action.elementName = element.name;
    action.elementTypeId = element.typeId;
    action.qualityScheme = element.esquemaCalidad;
    action.validatedTypeElement = index == 0 ? typeActions[0].validatedTypeElement : typeActions[1].validatedTypeElement;
    action.elementCompanyName = element.companyName;
    action.elementCompanyShortName = element.companyShortName;
    action.order = index == 0 ? 1 : 2;
    action.isNew = true;
    action.modeEdition = true;
    action.userEditing = this.event.isNew ? null : this.user.name;
    action.compact = true;
    return action;
  }

  //Campo de busqueda de elementos de eventos
  inputChangeEvent(event) {
    if (isNullOrUndefined(event.value) || event.value == '') {
      this.searchElementsEvent = event.value;
      return;
    }
    this.searchElementsEvent = event.value.toUpperCase();
  }

  //Busqueda de elementos de eventos
  searchContentElementEvent() {
    this.loadingScreenService.startLoading();

    if (this.utilities.isNullOrUndefined(this.searchElementsEvent) || this.searchElementsEvent == '') {
      this.listFilteredElementsEvent = [...this.allElements];
      setTimeout(() => {
        this.loadingScreenService.stopLoading();
      }, 1000);
      return;
    }
    const arraySearchStrings = this.searchElementsEvent.split('%');
    let elementsFilter = [...this.allElements];
    arraySearchStrings.forEach(stringSearch => {
      elementsFilter = elementsFilter.filter(ef => (!this.utilities.isNullOrUndefined(ef.name) && ef.name.includes(stringSearch)));
    });
    if (this.elementsSelected.length > 0){
      for (const elementSelect of this.elementsSelected) {
        if (elementsFilter.filter(x => x.id === elementSelect).length === 0){
          elementsFilter.push(this.allElements.find(x => x.id === elementSelect));
        }
      }
    }
    this.listFilteredElementsEvent = [...this.functionOrderList(elementsFilter)];
    this.replicateList();
    setTimeout(() => {
      this.loadingScreenService.stopLoading();
    }, 1000);
  }

  //Agrega acciones en evento seleccionado
  clickedAdd(cant) {
    for (let i = 0; i < cant; i++) {
      this.addNewActionsInEventSelected(this.event);
    }
    
  }

  //Agrega una accion temporal
  addNewActionsInEventSelected(data) {
    let guidId = Guid.create().toString();
    this.actionsTemporary.push([this.setModelActionsTemporary(data, guidId, 0), this.setModelActionsTemporary(data, guidId, 1)]);
  }

  //setera informacion en modelo de acciones para evento especifico
  setModelActionsTemporary(data, guidId, index) {
    const actionByEvent = this.event.eventTypeId == this.eventsTypes[0].id ? environment.type_values.actionShot.id : environment.type_values.actionsTemporary[0].id;
    let action = new ActionsTemporaryModel();
    action.id = Guid.create().toString();
    action.eventId = data.id;
    action.actionObjectId = guidId;
    action.actionTypeId = index == 0 ? actionByEvent : environment.type_values.actionsTemporary[8].id;
    action.order = index == 0 ? 1 : 2;
    action.validatedTypeElement = true;
    action.isNew = true;
    action.modeEdition = true;
    action.userEditing = this.event.isNew ? null : this.user.name;
    action.compact = true;
    return action;
  }

  clickedEditAndCancelAll(edition) {
    this.editActionsAll = edition;
    this.actionsTemporary.forEach(action => {
      if (edition) {
        if (action[0].userEditing == this.user.name || (isNullOrUndefined(action[0].userEditing))) {
          action[0].modeEdition = action[1].modeEdition = true;
          this.editionOfUser(action, this.user.name, true);
        }
      } else {
        if (action[0].userEditing == this.user.name || (isNullOrUndefined(action[0].userEditing))) {
          action[0].modeEdition = action[1].modeEdition = edition;
          this.editionOfUser(action, null, false);
        }
      }
    });
  }

  clickedEdit(arrayActions: Array<ActionsTemporaryModel>) {
    if (!arrayActions[0].isNew) {
      this.loadingScreenService.startLoading();
      this.actionsTemporaryService.getActionById(arrayActions[0].id).subscribe(action => {
          this.loadingScreenService.stopLoading();
          if (!isNullOrUndefined(action.userEditing)) {
            if (action.userEditing == this.user.name) {
              arrayActions[0].modeEdition = arrayActions[1].modeEdition = true;
            } else {
              const alertModel = new SioAlertModel(
                {
                  type: 'question',
                  text: 'Acción editada por ' + action.userEditing + ' ¿Desea editarla de todas formas?',
                  showConfirmButton: true
                });
              this.sioAlertService.alert(alertModel).then(result => {
                if (result.value) {
                  this.editionOfUser(arrayActions, this.user.name, true);
                }
              });
            }
          } else {
            this.editionOfUser(arrayActions, this.user.name, true);
          }
        },
        getActionError => {
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(getActionError));
          setTimeout(() => {
            this.loadingScreenService.stopLoading();
          }, 1000);
        });
    } else {
      arrayActions[0].modeEdition = arrayActions[1].modeEdition = true;
    }

  }

  clickedDelete(dataActions) {
    const alertModel = new SioAlertModel(
      {
        type: 'question',
        text: '¿Seguro que quieres eliminar el registro?',
        showConfirmButton: true
      });
    this.sioAlertService.alert(alertModel).then(result => {
      if (result.value) {
        this.loadingScreenService.startLoading();
        this.actionsTemporaryService.deleteActionTemporary([dataActions[0].id, dataActions[1].id]).subscribe(deleteResp => {
          deleteResp ? this.sioAlert.userMessages('success', 'Las acciones fueron eliminadas con exito.') : this.sioAlert.userMessages('error', 'Las acciones no se eliminaron.');
          this.setStatusEvent(this.event.id);
          setTimeout(() => { this.loadingScreenService.stopLoading(); }, 600);
        }, deteleteError => {
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(deteleteError));
          setTimeout(() => { this.loadingScreenService.stopLoading(); }, 600);
        });
      }
    });
  }

  setStatusEvent(eventId){
    this.eventManerversControllerService.setStatusEvent(Guid.parse(eventId)).subscribe(() =>{
      // This is intentional
    },
    errorSetStatusEvent => {
      this.sioAlert.userMessages('error', errorSetStatusEvent);
    });
  }

  clickedSaveAll() {
    this.loadingScreenService.startLoading();
    this.actionsEdit = [];
    this.validateForm();
    this.saveActionsServiceAll();
  }

  saveActionsServiceAll() {
    this.orderTemporaryChange().then(() => {
      if (this.validateFormBeforeSaveAll(this.actionsTemporary)) {
        this.setCheckTimeClickedSaveAll(this.actionsTemporary);
        let actionsCreate = this.actionsTemporary.filter(ac => ac[0].isNew);
        let actionsUpdate = this.actionsTemporary.filter(ac => !ac[0].isNew);
        actionsCreate = actionsCreate.map(ac => {
          ac[0].isNew = false;
          ac[1].isNew = false;
          return ac;
        });
        if(actionsCreate.length > 0){
            /* istanbul ignore next */
          this.actionsTemporaryService.createActionTemporaryAll(actionsCreate).subscribe(resp => {
              if (resp) {
                this.priorAuthorizationAll = false;
                this.sioAlert.userMessages('success', 'Las acciones se guardaron con exito.');
                this.loadingScreenService.stopLoading();
                this.setStatusEvent(this.event.id);
              }
            },
            error => {
              this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
              this.loadingScreenService.stopLoading();
            });
        }
        if(actionsUpdate.length > 0){
            actionsUpdate.forEach(actions => { this.editActionsServiceAll(actions, actions, actionsUpdate); });
        }
      } else {
        this.loadingScreenService.stopLoading();
      }
    });
    this.countAcitons = 0;
  }

  editActionsServiceAll(actionsData, actionsArray, actionsUpdate) {
    if (this.validateFormBeforeSave(actionsData)) {
      this.actionsTemporaryService.getActionById(actionsData[0].id).subscribe(action => {
        this.countAcitons++;
          action.userEditing = isNullOrUndefined(action.userEditing) ? this.user.name : action.userEditing;
          if (action.userEditing == this.user.name) {
            if (actionsData.length == 2) 
              actionsData[0].userEditing = actionsData[1].userEditing = this.user.name;
            else 
              actionsData[0].userEditing = this.user.name;

            this.setCheckTimeClickedSave(actionsData);
            this.actionsEdit = [...this.actionsEdit,actionsData];
            if (this.countAcitons == actionsUpdate.length) {
                /* istanbul ignore next */
              this.actionsTemporaryService.editActionTemporaryAll(this.actionsEdit).subscribe(resp => {
                if (resp) {
                  this.priorAuthorizationAll = false;
                  this.setStatusEvent(this.event.id);
                  this.loadingScreenService.stopLoading();
                  this.sioAlert.userMessages('success', 'Las acciones se editaron con exito.');
                  this.setStatusEvent(this.event.id);
                  if(this.actionsEdit.length != actionsUpdate.length){
                    this.generateMessageSioNotification('info', '', 'No es posible guardar. La acción esta siendo editada por el usuario ' + action.userEditing, true, true, false);
                  }
                }
              },
              error => {
                if (this.countAcitons == actionsUpdate.length)
                  this.loadingScreenService.stopLoading();
                this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
              });
            }
          } else {
              actionsArray.forEach(actionItem => { actionItem.modeEdition = false; });
              this.loadingScreenService.stopLoading();
          }
        },
        getActionError => {
          this.loadingScreenService.stopLoading();
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(getActionError));
        });
    } else {
      this.loadingScreenService.stopLoading();
    }
  }

  clickedSave(actionsData, multiple) {
    this.countAcitons = 0;
    this.loadingScreenService.startLoading();
    this.saveActionsDefault = true;
    this.changeErrorTime = false;
    this.orderTemporaryChange().then(() => {
      let actionFind = this.actionsTemporary.find(actions => (actions[0].id == actionsData[0].id || actions[1].id == actionsData[0].id));
      if (actionFind[0].isNew) {
          this.saveActionsService(actionFind, multiple);
        } else {
          this.editActionsService(actionFind, actionFind, multiple);
        }
    });
  }

  editionOfUser(arrayActions, user, edition: boolean) {
    this.loadingScreenService.startLoading();
    arrayActions[0].userEditing = arrayActions[1].userEditing = user;
    this.actionsTemporaryService.editUserInActionTemporary(arrayActions).subscribe(() => {
        arrayActions[0].modeEdition = arrayActions[1].modeEdition = edition;
        this.loadingScreenService.stopLoading();
      },
      editionUserError => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(editionUserError));
        this.loadingScreenService.stopLoading();
      });
  }

  saveActionsService(actionsData, multiple) {
    if (this.validateFormBeforeSave(actionsData)) {
      this.setCheckTimeClickedSave(actionsData);
      actionsData[0].isNew = actionsData[1].isNew = false;
      this.actionsTemporaryService.createActionTemporary(actionsData).subscribe(resp => {
          if (resp) {
            this.priorAuthorizationAll = false;
            if (multiple) {
              this.countAcitons++;
              if (this.countAcitons == this.actionsTemporary.length) {
                this.sioAlert.userMessages('success', 'Las acciones se guardaron con exito.');
                this.loadingScreenService.stopLoading();
              }
            } else {
              this.loadingScreenService.stopLoading();
              this.sioAlert.userMessages('success', 'La acción fue guardada con exito.');
            }
            this.setStatusEvent(this.event.id);
          }
        },
        error => {
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
          this.loadingScreenService.stopLoading();
        });
    } else {
      this.loadingScreenService.stopLoading();
    }
  }

  editActionsService(actionsData, actionsArray, multiple) {
    if (this.validateFormBeforeSave(actionsData)) {
      this.actionsTemporaryService.getActionById(actionsData[0].id).subscribe(action => {
          action.userEditing = isNullOrUndefined(action.userEditing) ? this.user.name : action.userEditing;
          if (action.userEditing == this.user.name) {
            if (actionsData.length == 2) {
              actionsData[0].userEditing = actionsData[1].userEditing = this.user.name;
            } else {
              actionsData[0].userEditing = this.user.name;
            }

            this.setCheckTimeClickedSave(actionsData);
            this.actionsTemporaryService.editActionTemporary(actionsData).subscribe(resp => {
                if (resp) {
                  this.priorAuthorizationAll = false;
                  if (multiple) {
                    this.countAcitons++;
                    if (this.countAcitons == this.actionsTemporary.length) {
                      this.loadingScreenService.stopLoading();
                      this.sioAlert.userMessages('success', 'Las acciones se editaron con exito.');
                    }
                  } else {
                    setTimeout(() => {
                      this.loadingScreenService.stopLoading();
                    }, 1000);
                    this.sioAlert.userMessages('success', 'La acción fue editada con exito.');
                    if (this.saveActionsDefault) {
                      this.saveActionsDefault = false;
                    }
                  }
                  this.setStatusEvent(this.event.id);
                }
              },
              error => {
                this.loadingScreenService.stopLoading();
                this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
              });
          } else {
            this.generateMessageSioNotification('info', '', 'No es posible guardar. La acción esta siendo editada por el usuario ' + action.userEditing, true, true, false);
            actionsArray.forEach(actionItem => {
              actionItem.modeEdition = false;
            });
            this.loadingScreenService.stopLoading();
          }
        },
        getActionError => {
          this.loadingScreenService.stopLoading();
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(getActionError));
        });
    } else {
      this.loadingScreenService.stopLoading();
    }
  }

  validateFormBeforeSave(actionsData) {
    actionsData.forEach(action => {
      if (action.withPriorAuthorization) {
        action.instructionTime = action.occurrenceTime;
      }
      //Valida tiempos llenos para asignación de valores a nulos
      this.validateTimeNotNulls(action);
      //Validación de tiempos
      this.validateTimesOfaction(action);
    });
    return !this.changeErrorTime;
  }

  validateFormBeforeSaveAll(actionsData) {
    actionsData.forEach(actions => {
      actions.forEach(action => {
      if (action.withPriorAuthorization) {
        action.instructionTime = action.occurrenceTime;
      }
      //Valida tiempos llenos para asignación de valores a nulos
      this.validateTimeNotNulls(action);
      //Validación de tiempos
      this.validateTimesOfaction(action);
      });
    });
    return !this.changeErrorTime;
  }

  validateTimeNotNulls(action) {
    if (action.actionTypeId != '6adc442e-27ac-4ea0-9d50-c254a01c507f' && action.actionTypeId != 'c706edba-da80-4e40-ba77-977e47143e4a') {
      if (isNullOrUndefined(action.instructionTime) && isNullOrUndefined(action.occurrenceTime) && !isNullOrUndefined(action.confirmationTime)) {
        action.instructionTime = action.occurrenceTime = action.confirmationTime;
      }
      if (isNullOrUndefined(action.instructionTime) && !isNullOrUndefined(action.occurrenceTime)) {
        action.instructionTime = action.occurrenceTime;
      }
      if (isNullOrUndefined(action.occurrenceTime) && !isNullOrUndefined(action.confirmationTime)) {
        action.occurrenceTime = action.confirmationTime;
      }
    } else {
      action.instructionTime = action.confirmationTime = action.occurrenceTime;
    }
  }

  validateTimesOfaction(action) {
    if (!isNullOrUndefined(action.instructionTime) && !isNullOrUndefined(action.occurrenceTime) && !isNullOrUndefined(action.confirmationTime)) {
      if (moment(action.instructionTime).toDate() > moment(action.occurrenceTime).toDate() || moment(action.instructionTime).toDate() > moment(action.confirmationTime).toDate()) {
        this.generateMessageSioNotification('error', '', 'La hora de instrucción de la acción debe ser menor o igual a la hora de ocurrencia y ser menor o igual a la hora de confirmación.', true, true, false);
        this.changeErrorTime = true;
        return;
      }
      if (moment(action.occurrenceTime).toDate() < moment(action.instructionTime).toDate() || moment(action.occurrenceTime).toDate() > moment(action.confirmationTime).toDate()) {
        this.generateMessageSioNotification('error', '', 'La hora de ocurrencia de la acción debe ser mayor o igual a la hora de instrucción y menor o igual a la hora de confirmación.', true, true, false);
        this.changeErrorTime = true;
        return;
      }
      if (moment(action.confirmationTime).toDate() > moment(moment().format('MM/DD/YYYY HH:mm')).toDate()) {
        this.generateMessageSioNotification('error', '', 'La hora de confirmación de la acción debe ser menor o igual a la hora del sistema.', true, true, false);
        this.changeErrorTime = true;
        return;
      }
    } else {
      if (!isNullOrUndefined(action.instructionTime) && !isNullOrUndefined(action.occurrenceTime)) {
        if (moment(action.instructionTime).toDate() > moment(action.occurrenceTime).toDate()) {
          this.generateMessageSioNotification('error', '', 'La hora de instrucción de la acción debe ser menor o igual a la hora de ocurrencia.', true, true, false);
          this.changeErrorTime = true;
          return;
        }
        if (moment(action.occurrenceTime).toDate() < moment(action.instructionTime).toDate()) {
          this.generateMessageSioNotification('error', '', 'La hora de ocurrencia de la acción debe ser mayor a la hora de instrucción.', true, true, false);
          this.changeErrorTime = true;
          return;
        }
      }
    }
  }

  setCheckTimeClickedSave(actionsData) {
    actionsData.forEach((action) => {
      action.instructionTimeChecked = !isNullOrUndefined(action.instructionTime);
      action.occurrenceTimeChecked = !isNullOrUndefined(action.occurrenceTime);
      action.confirmationTimeChecked = !isNullOrUndefined(action.confirmationTime);
      action.availableTimeChecked = !isNullOrUndefined(action.available);
      action.unavailableTimeChecked = !isNullOrUndefined(action.unavailable);
      action.operativeTimeChecked = !isNullOrUndefined(action.operative);
    });
  }
  setCheckTimeClickedSaveAll(actionsData) {
    actionsData.forEach((actions) => {
      actions.forEach((action) => {
        action.instructionTimeChecked = !isNullOrUndefined(action.instructionTime);
        action.occurrenceTimeChecked = !isNullOrUndefined(action.occurrenceTime);
        action.confirmationTimeChecked = !isNullOrUndefined(action.confirmationTime);
        action.availableTimeChecked = !isNullOrUndefined(action.available);
        action.unavailableTimeChecked = !isNullOrUndefined(action.unavailable);
        action.operativeTimeChecked = !isNullOrUndefined(action.operative);
      });
    });
  }

  clickedCancel(arrayActions: Array<ActionsTemporaryModel>) {
    const eventId = arrayActions[0].eventId;
    arrayActions[0].modeEdition = arrayActions[1].modeEdition = false;
    if (!arrayActions[0].isNew) {
      this.editionOfUser(arrayActions, null, false);
      this.actionsTemporaryService.GetActionObjectId(arrayActions[0].actionObjectId).subscribe(actions => {
          let indexEvent = this.eventData.findIndex(action => action.id == actions[0].eventId);
          if (indexEvent != -1) {
            let indexActions = this.eventData[indexEvent].actionsTemporary.findIndex(action => action[0].actionObjectId == actions[0].actionObjectId);
            this.eventData[indexEvent].actionsTemporary[indexActions] = [...actions];
          }
        },
        errorActions => {
          this.utilities.parseMessageServerInMessageUser(errorActions);
        });
    } else {
      //Crea nuevo modelo de acciones para restaurar al modo inicial
      const id = Guid.create().toString();
      let actionsTemporaryForDefault = [this.setModelActionsTemporary({'id': eventId}, id, 0), this.setModelActionsTemporary({'id': eventId}, id, 1)];
      actionsTemporaryForDefault[0].modeEdition = actionsTemporaryForDefault[1].modeEdition = false;
      //Busqueda de posiciones de evento y acciones
      let indexEvent = this.eventData.findIndex(action => action.id == arrayActions[0].eventId);
      if (indexEvent != -1) {
        let indexActions = this.eventData[indexEvent].actionsTemporary.findIndex(action => action[0].actionObjectId == arrayActions[0].actionObjectId);
        this.eventData[indexEvent].actionsTemporary[indexActions] = [...actionsTemporaryForDefault];
      }
    }
  }

  //Sección de cambios en formulario
  onChangeTrafficLight(arrayActions: Array<ActionsTemporaryModel>) {
    if (this.utilities.isNullOrUndefined(arrayActions[0].operative)) {
      arrayActions[0].operative = arrayActions[1].operative = moment().format('MM/DD/YYYY HH:mm');
    } else {
      arrayActions[0].operative = arrayActions[1].operative = null;
      arrayActions[0].operativeTimeChecked = arrayActions[1].operativeTimeChecked = false;
    }
    if (!arrayActions[0].isNew) {
      this.editActionsService(arrayActions, arrayActions, false);
    }
  }

  onChangeSelectElement(event, arrayActions: Array<ActionsTemporaryModel>) {
    if (!event.isInteracted) {
      return;
    }
    arrayActions[0].elementId = arrayActions[1].elementId = event.itemData.id;
    arrayActions[0].elementName = arrayActions[1].elementName = event.itemData.name;
    arrayActions[0].elementTypeId = arrayActions[1].elementTypeId = event.itemData.typeId;
    arrayActions[0].elementCompanyName = arrayActions[1].elementCompanyName = event.itemData.companyName;
    arrayActions[0].elementCompanyShortName = arrayActions[1].elementCompanyShortName = event.itemData.companyShortName;
    arrayActions[0].qualityScheme = arrayActions[1].qualityScheme = event.itemData.esquemaCalidad;
    arrayActions[0].errorElement = arrayActions[1].errorElement = (isNullOrUndefined(arrayActions[0].elementId) && isNullOrUndefined(arrayActions[1].elementId));
    //Valida tipo de elemento para definir accion por defecto
    let validatedString = event.itemData.typeId.toUpperCase();
    if (!validatedString.includes('BAHIA') && (!validatedString.includes('DERIVACIÓN')) && (!validatedString.includes('BARRAEQUIVALENTE')) && (!validatedString.includes('SEGMENTOBARRA'))) {
      arrayActions[0].available = arrayActions[0].unavailable = arrayActions[0].operative = arrayActions[1].available = arrayActions[1].unavailable = arrayActions[1].operative = null;
      arrayActions[0].actionTypeId = environment.type_values.actionsTemporary[3].id;
      arrayActions[1].validatedTypeElement = arrayActions[0].validatedTypeElement = false;
      arrayActions[1].actionTypeId = environment.type_values.actionsTemporary[7].id;
    } else {
      arrayActions[0].actionTypeId = environment.type_values.actionShot.id;
      arrayActions[1].validatedTypeElement = arrayActions[0].validatedTypeElement = true;
      arrayActions[1].actionTypeId = environment.type_values.actionsTemporary[8].id;
    }
    if (!isNullOrUndefined(arrayActions[0].occurrenceTime)) {
      arrayActions[0].instructionTime = arrayActions[0].confirmationTime = arrayActions[0].occurrenceTime;
    }
    if (!isNullOrUndefined(arrayActions[1].occurrenceTime)) {
      arrayActions[1].instructionTime = arrayActions[1].confirmationTime = arrayActions[1].occurrenceTime;
    }
  }

  onChangeAvailable(event, arrayActions: Array<ActionsTemporaryModel>) {
    arrayActions[0].available = arrayActions[1].available = isNullOrUndefined(event) ? event : moment(event).format('MM/DD/YYYY HH:mm');
  }

  onChangeOperative(event, arrayActions: Array<ActionsTemporaryModel>) {
    arrayActions[0].operative = arrayActions[1].operative = isNullOrUndefined(event) ? event : moment(event).format('MM/DD/YYYY HH:mm');
  }

  onChangeUnavailable(event, arrayActions: Array<ActionsTemporaryModel>) {
    arrayActions[0].unavailable = arrayActions[1].unavailable = isNullOrUndefined(event) ? event : moment(event).format('MM/DD/YYYY HH:mm');
  }

  onChangeSelectAction(event, data: ActionsTemporaryModel, order) {
    if (!event.isInteracted) {
      return;
    }
    data.actionTypeId = event.value;
    if (isNullOrUndefined(data.actionTypeId)) {
      data.instructionTime = data.occurrenceTime = data.confirmationTime = null;
      data.instructionTimeChecked = data.occurrenceTimeChecked = data.confirmationTimeChecked = false;
      if (order == 1) {
        this.$instruction.dateValue = this.$occurence.dateValue = this.$confirmation.dateValue = null;
      }
      if (order == 2) {
        this.$instructionTwo.dateValue = this.$occurenceTwo.dateValue = this.$confirmationTwo.dateValue = null;
      }
    }
  }

  onChangePriorAuthorization(event, data) {
    data.withPriorAuthorization = event.checked;
  }

  onChangeMassProcessing(event, data) {
    data.massProcessing = event.checked;
  }

  onChangeCheckHeader(event, option) {
    this.actionsTemporary.forEach(actions => {
      let checkUserEditing = actions.some(action => action.userEditing == this.user.name || isNullOrUndefined(action.userEditing));
      if (checkUserEditing) {
        if (option == 'priorAuthorization') {
          this.priorAuthorizationAll = event.checked;
          actions[0].withPriorAuthorization = actions[1].withPriorAuthorization = event.checked;
        }
        if (option == 'massProcessingA') {
          this.massProcessingAllA = event.checked;
          actions[0].massProcessing = event.checked;
        }
        if (option == 'massProcessingC') {
          this.massProcessingAllC = event.checked;
          actions[1].massProcessing = event.checked;
        }
      }
    });
  }

  onChangeInstructionTime(event, data: ActionsTemporaryModel) {
    data.instructionTime = isNullOrUndefined(event) ? event : moment(event).format('MM/DD/YYYY HH:mm');
  }

  onChangeOcurrenceTime(event, data: ActionsTemporaryModel) {
    data.occurrenceTime = isNullOrUndefined(event) ? event : moment(event).format('MM/DD/YYYY HH:mm');
    if (((data.actionTypeId == environment.type_values.disponible || data.actionTypeId == environment.indisponible)
      || (!this.utilities.isNullOrUndefined(data.elementId) && !data.elementTypeId.toUpperCase().includes('BAHIA')))) {
      data.instructionTime = data.confirmationTime = data.occurrenceTime;
    }
    if (data.actionTypeId == environment.type_values.actionShot.id) {
      data.instructionTime = data.occurrenceTime;
    }
  }

  onChangeConfirmationTime(event, data: ActionsTemporaryModel) {
    data.confirmationTime = isNullOrUndefined(event) ? event : moment(event).format('MM/DD/YYYY HH:mm');
  }

  operativeTimeChecked(actionsArray, clickedOperative: boolean) {
    actionsArray = actionsArray.map(action => {
      action.operative = action.operative == undefined ? this.utils.convertDate(new Date()) : action.operative;
      return action;
    });
    if (!isNullOrUndefined(actionsArray[0].operative)) {
      if (Date.parse(actionsArray[0].operative) > Date.parse(this.utils.convertDate(new Date()))) {
        this.generateMessageSioNotification('error', '', 'La hora de Operación de esta acción debe ser menor o igual a la hora del sistema.', true, true, false);
      } else {
        if (clickedOperative && !actionsArray[0].isNew) {
          this.editActionsService(actionsArray, actionsArray, false);
        }
      }
    }
  }

  unavailableTimeChecked(actionsArray, clickedUnavailable: boolean) {
    actionsArray = actionsArray.map(action => {
      action.unavailable = action.unavailable == undefined ? this.utils.convertDate(new Date()) : action.unavailable;
      return action;
    });
    if (!isNullOrUndefined(actionsArray[0].unavailable)) {
      if (Date.parse(actionsArray[0].unavailable) > Date.parse(this.utils.convertDate(new Date()))) {
        this.generateMessageSioNotification('error', '', 'La hora de Indisponible de esta acción debe ser menor o igual a la hora del sistema.', true, true, false);
      } else {
        if (clickedUnavailable && !actionsArray[0].isNew) {
          this.editActionsService(actionsArray, actionsArray, false);
        }
      }
    }
  }

  availableTimeChecked(actionsArray, clickedAvailable: boolean) {
    actionsArray = actionsArray.map(action => {
      action.available = action.available == undefined ? this.utils.convertDate(new Date()) : action.available;
      return action;
    });
    if (!isNullOrUndefined(actionsArray[0].available)) {
      if (Date.parse(actionsArray[0].available) > Date.parse(this.utils.convertDate(new Date()))) {
        this.generateMessageSioNotification('error', '', 'La hora de Disponible de esta acción debe ser menor o igual a la hora del sistema.', true, true, false);
      } else {
        if (clickedAvailable && !actionsArray[0].isNew) {
          this.editActionsService(actionsArray, actionsArray, false);
        }
      }
    }
  }

  instructionTimeChecked(actionsArray, data: ActionsTemporaryModel, clickedInstruction: boolean) {
    this.changeErrorTime = this.saveActionsDefault = false;
    data.instructionTime = data.instructionTime == undefined ? this.utils.convertDate(new Date()) : data.instructionTime;
    data.instructionTime = this.utils.convertDateFormatServer(data.instructionTime);
    if (!data.massProcessing) {
      if (!isNullOrUndefined(data.instructionTime)) {
        if (Date.parse(data.instructionTime) > Date.parse(this.utils.convertDate(new Date()))) {
          this.generateMessageSioNotification('error', '', 'La hora de instrucción de esta acción debe ser menor o igual a la hora del sistema.', true, true, false);
        } else {
          if (clickedInstruction && !data.isNew) {
            this.editActionsService([data], actionsArray, false);
          }
        }
      }
    } else {
      this.replicateTimes(data.instructionTime, 'instructionTime');
    }
  }

  ocurrenceTimeChecked(actionsArray, data: ActionsTemporaryModel, clickedOcurrence: boolean) {
    this.changeErrorTime = this.saveActionsDefault = false;
    data.occurrenceTime = data.occurrenceTime == undefined ? this.utils.convertDate(new Date()) : this.utils.convertDateFormatServer(data.occurrenceTime);
    data.occurrenceTime = this.utils.convertDateFormatServer(data.occurrenceTime);
    if (!data.massProcessing) {
      data.instructionTime = isNullOrUndefined(data.instructionTime) ? data.occurrenceTime : this.utils.convertDateFormatServer(data.instructionTime);
      if (Date.parse(data.occurrenceTime) >= Date.parse(data.instructionTime)) {
        if (Date.parse(data.occurrenceTime) <= Date.parse(this.utils.convertDate(new Date()))) {
          if (clickedOcurrence && !data.isNew) {
            this.editActionsService([data], actionsArray, false);
          }
        } else {
          this.generateMessageSioNotification('error', '', 'La hora de ocurrencia de esta acción debe ser menor o igual a la hora del sistema.', true, true, false);
        }
      } else {
        this.generateMessageSioNotification('error', '', 'La hora de ocurrencia de esta acción debe ser mayor a la hora de instrucción.', true, true, false);
      }
    } else {
      this.replicateTimes(data.occurrenceTime, 'occurrenceTime');
    }
  }

  confirmationTimeChecked(actionsArray, data: ActionsTemporaryModel, clickedConfirmation: boolean) {
    this.changeErrorTime = this.saveActionsDefault = false;
    data.confirmationTime = data.confirmationTime == undefined ? this.utils.convertDate(new Date()) : this.utils.convertDateFormatServer(data.confirmationTime);
    data.confirmationTime = data.confirmationTime == null ? this.utils.convertDateFormatServer(data.confirmationTime) : data.confirmationTime;
    if (!data.massProcessing) {
      data.instructionTime = isNullOrUndefined(data.instructionTime) ? data.confirmationTime : data.instructionTime;
      data.occurrenceTime = isNullOrUndefined(data.occurrenceTime) ? data.confirmationTime : data.occurrenceTime;
      if (Date.parse(data.confirmationTime) >= Date.parse(data.occurrenceTime) && Date.parse(data.confirmationTime) >= Date.parse(data.instructionTime)) {
        if (Date.parse(data.confirmationTime) <= Date.parse(this.utils.convertDate(new Date()))) {
          if (clickedConfirmation && !data.isNew) {
            this.editActionsService([data], actionsArray, false);
          }
        } else {
          this.generateMessageSioNotification('error', '', 'La hora de confirmación de esta acción debe ser menor o igual a la hora del sistema.', true, true, false);
        }
      } else {
        this.generateMessageSioNotification('error', '', 'La hora de confirmación de esta acción debe ser mayor o igual a la de ocurrencia o de instruccíon.', true, true, false);
      }
    } else {
      this.replicateTimes(data.confirmationTime, 'confirmationTime');
    }
  }

  getActionsToReplicate() {
    let actionsForMassProcessing = [];
    this.actionsTemporary.forEach(actions => {
      let actionsWithMassProcessing = actions.filter(a => a.massProcessing);
      if (actionsWithMassProcessing.length > 0) {
        actionsForMassProcessing.push(actionsWithMassProcessing);
      }
    });
    return actionsForMassProcessing;
  }

  replicateTimes(time, option) {
    this.getActionsToReplicate().forEach(afm => {
      afm.forEach(a => {
        if (option == 'instructionTime') {
          if (isNullOrUndefined(a.instructionTime)) {
            a.instructionTime = time;
            a.instructionTimeChecked = true;
          }
        }
        if (option == 'occurrenceTime') {
          if (isNullOrUndefined(a.instructionTime)) {
            a.instructionTime = time;
            a.instructionTimeChecked = true;
          }
          if (isNullOrUndefined(a.occurrenceTime)) {
            a.occurrenceTime = time;
            a.occurrenceTimeChecked = true;
          }
        }
        if (option == 'confirmationTime') {
          if (isNullOrUndefined(a.instructionTime)) {
            a.instructionTime = time;
            a.instructionTimeChecked = true;
          }
          if (isNullOrUndefined(a.occurrenceTime)) {
            a.occurrenceTime = time;
            a.occurrenceTimeChecked = true;
          }
          if (isNullOrUndefined(a.confirmationTime)) {
            a.confirmationTime = time;
            a.confirmationTimeChecked = true;
          }
        }
      });
      if (!afm[0].isNew) {
        this.clickedSave(afm, false);
      }
    });
  }

  replicateTimesFromIcon(data) {
    if ((data.instructionTime > data.occurrenceTime || data.instructionTime > data.confirmationTime) || data.occurrenceTime > data.confirmationTime) {
      this.generateMessageSioNotification('error', '', 'Verificar los tiempos ingresados.', true, true, false);
      return;
    }
    this.getActionsToReplicate().forEach(afm => {
      afm.forEach(a => {
        a.instructionTime = data.instructionTime;
        a.occurrenceTime = data.occurrenceTime;
        a.confirmationTime = data.confirmationTime;
        a.instructionTimeChecked = !this.utilities.isNullOrUndefined(data.instructionTime);
        a.occurrenceTimeChecked = !this.utilities.isNullOrUndefined(data.occurrenceTime);
        a.confirmationTimeChecked = !this.utilities.isNullOrUndefined(data.confirmationTime);
      });
      this.clickedSave(afm, false);
    });
  }

  onChangeValueDNA() {
    this.event.hasDNA = !this.event.hasDNA;
  }

  onChangeDescription(event, arrayActions: Array<ActionsTemporaryModel>) {
    arrayActions[0].description = arrayActions[1].description = (isNullOrUndefined(event.value) || event.value == '') ? null : event.value;
  }

  //Campo de busqueda de elemntos en las acciones
  inputChange(event) {
    if (isNullOrUndefined(event.value) || event.value == '') {
      this.searchElements = event.value;
      return;
    }
    this.searchElements = event.value.toUpperCase();
  }

  //Busqueda de elementos en acciones
  searchContentElement(data, id) {
    this.loadingScreenService.startLoading();
    let idActionNextListElement = null;
    if (data.length > 1) {
      const indexNextListElement = data.findIndex(at => at.actionObjectId == id);
      if ((indexNextListElement + 1) < data.length) {
        idActionNextListElement = isNullOrUndefined(data[indexNextListElement + 1].elementId) ? data[indexNextListElement + 1].actionObjectId : null;
      }
    }
    if (isNullOrUndefined(this.searchElements) || this.searchElements == '') {
      this.$listElements.forEach((e) => {
        if (e.id == id || e.id == idActionNextListElement) {
          e.data = [...this.allElements];
        }
      });
      setTimeout(() => {
        this.loadingScreenService.stopLoading();
      }, 2000);
      return;
    }
    const arraySearchStrings = this.searchElements.split('%');
    let elementsFilter = [...this.allElements];
    arraySearchStrings.forEach(stringSearch => {
      elementsFilter = elementsFilter.filter(ef => ef.name.includes(stringSearch));
    });
    this.$listElements.forEach((e) => {
      if (e.id == id || e.id == idActionNextListElement) {
        e.data = elementsFilter;
      }
    });
    this.searchElements = null;
    setTimeout(() => {
      this.loadingScreenService.stopLoading();
    }, 2000);
  }

  replicateList() {
    this.actionsTemporary.forEach(at => {
      if (isNullOrUndefined(at[0].elementId)) {
        let dataListElement = this.$listElements.find(le => le.id == at[0].actionObjectId);
        if (!isNullOrUndefined(dataListElement)) {
          dataListElement.data = this.listFilteredElementsEvent;
        }
      }
    });
  }

  clearArrays() {
    this.elementsUnavailable = [];
    this.elementsShooting = [];
    this.elementsOpen = [];
    this.elementsOpen = [];
  }

  closeWindow() {
    window.close();
  }

  loadView(actionsData) {
    actionsData[0].compact = actionsData[1].compact = !actionsData[0].compact;
  }

  generateMessageSioNotification(typeNotification: string, titleNotification: string, message: string, closeButton: boolean, cancelButton: boolean, confirmButton: boolean) {
    const Notificationalert = new SioAlertModel(
      {
        type: typeNotification,
        title: titleNotification,
        text: message,
        showCloseButton: closeButton,
        showCancelButton: cancelButton,
        showConfirmButton: confirmButton
      }
    );
    this.sioAlertService.alert(Notificationalert).then();
  }

}
