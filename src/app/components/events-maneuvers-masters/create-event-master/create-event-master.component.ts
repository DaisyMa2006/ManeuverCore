import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';
import { environment } from 'src/environments/environment';
import * as moment from 'moment';
import { GridComponent, PageSettingsModel, ToolbarItems } from '@syncfusion/ej2-angular-grids';
import { ItemModel } from '@syncfusion/ej2-angular-navigations';
import { DatetimeComponent } from '../../datetime/datetime.component';
import { EventsMastersService } from 'src/app/api/services/sio/events-masters.service';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';
import Utilities from 'src/app/utils/utilities';
import { EventsMastersModel } from 'src/app/model/event-master.model';
import { SioAlertModel } from 'src/app/shared/model/sio-alert.model';
import { MasterEventAditionalInfoModel } from 'src/app/model/events-masters-additionalInfo.model';
import { MarketService } from '@services/sio/market.service';
import { CreateEventMasterEnsRegistryModalComponent } from '../create-event-master-ens-registry-modal/create-event-master-ens-registry-modal/create-event-master-ens-registry-modal.component';
import { MasterEventsEnergyNotSupplied } from '@models/event-master-EnergyNotSupplied.model';
import { UnavailabilityAssociatedComponent } from '../create-event-master-unavailability-associated/unavailability-associated/unavailability-associated.component';
import { ActionService } from '@services/sio/action.service';
import { MasterEventsAction } from '@models/event-master-actions.model';
import { FiltersZoneModel } from '@models/filters-zone.model';
import { CneZoneService } from '@services/sio/cne-zone.service';
import { Guid } from 'guid-typescript';
import { TypeValuesControllerService } from 'src/app/db/controller/typevalues.controller.service';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
import Utils from '@utils/utils';

@Component({
  selector: 'create-event-master',
  templateUrl: './create-event-master.component.html',
  styleUrls: ['./create-event-master.component.scss']
})
export class CreateEventMasterComponent implements OnInit {
  @Input() agentList;
  @Input() classifications;
  @Input() statusEvent;
  @Input() causeList;
  @Input() validated;
  @Input() loginAgent;
  @Input() marketList;
  @Output() createOrEditEvent = new EventEmitter();
  
  /**Define propiedades en modal */
  @ViewChild('modalEventsMaster', { static: false }) public modalEventsMaster: DialogComponent;
  public widthModalEventsMaster = '50%';
  public animationSettingsEventsMaster = { effect: 'None' };
  public showCloseIconEventsMaster = true;
  public position: object = { X: 'center', Y: 'top' };
  public isModalEventsMaster: boolean = true;
  public titleModal = 'Evento Maestro';

  /**viewChilds y Configuración grid de elementos */
  @ViewChild('startDateCreateZone', { static: false }) public startDateCreateZone: DatetimeComponent;
  @ViewChild('endDateCreateZone', { static: false }) public endDateCreateZone: DatetimeComponent;
  @ViewChild('grid', { static: false }) public grid: GridComponent;
  @ViewChild('gridEns', { static: false }) public gridEns: GridComponent;
  @ViewChild('modalENS', { static: false }) public modalCreateOrEditEnsRegistry: CreateEventMasterEnsRegistryModalComponent;
  @ViewChild('modalUnavailability', { static: false }) public unavailabilityAssociatedComponent: UnavailabilityAssociatedComponent;
  
  pageSettings: PageSettingsModel;
  public toolbar: (ToolbarItems | ItemModel)[];
  public formatoptions: Object;

  /**variables globales */
  startDateEvent: string;
  endDateEvent: string ;
  defaultAgent: string = '';
  defaultStatus: string = '';
  valueDescription: string = '';
  descriptionCharCount: number = 0;
  defaultCause: string = '';
  classificationList: { id:string; value: string; }[];
  defaultClassification: string = '';
  checkDNA:boolean = false;
  checkENS:boolean = true;
  checkCNO:boolean = false;  
  startDateMessage: string = '';
  endDateMessage: string = '';
  agentMessage: string = '';
  descriptionMessage: string = '';
  causeMessage: string = '';
  classificationMessage: string = '';
  checksMessage: string = '';
  createOrEdit: boolean = true;
  utilities = new Utilities();
  defaultAgentShorName = '';
  private sioAlert: any;
  dataEditEvent: EventsMastersModel;

  /** ENS GRID */
  typeList: Array<any> = [];
  periodList: Array<any> = [];
  public ensToolbar: (ToolbarItems | ItemModel)[];
  ensAllRecords: Array<MasterEventsEnergyNotSupplied> = [];  
  showEnsGrid: boolean = false;  

  /**Actions GRID */
  allCneZones:  Array<any> = [];
  actionsEvent: Array <MasterEventsAction> = [];
  allElements:  Array<any> = [];
  masterEventBeforeEdit: EventsMastersModel;
  utils = new Utils();
  visualise: boolean = true;
  
  constructor(private eventsMastersService: EventsMastersService,
    private loadingScreenService: LoadingScreenService,
    private sioAlertService: SioAlertService,
    private marketService: MarketService,
    private elementControllerService: ElementControllerService,
    private actionService: ActionService,
    private cneZoneService: CneZoneService,
    private typeValuesControllerService: TypeValuesControllerService,) { 
      this.sioAlert = new sioAlertMessage(sioAlertService)
    }

  ngOnInit() {
    this.pageSettings = { pageSizes: false, pageSize: 3 }
    this.toolbar = [{ text: '', tooltipText: 'Añadir eventos', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewActions' }];
    this.formatoptions = { type: 'dateTime', format: 'dd/MM/y HH:mm' };
    this.ensToolbar = [{ text: '', tooltipText: 'Añadir ENS', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewENS' }];
    // this.getMarketList();
    this.getPeriodList();
    this.getTypeEnsList();
    this.getCneZoneList();
  }

  showModal(dataEditEvent?, visualise?: boolean) {
    this.clearForm();
    this.visualise = visualise;
    if(!this.visualise){
      this.toolbar = [];
      this.ensToolbar = [];
    }else{
      this.toolbar = [{ text: '', tooltipText: 'Añadir eventos', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewActions' }];
      this.ensToolbar = [{ text: '', tooltipText: 'Añadir ENS', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewENS' }];
    }
    if(!this.utilities.isNullOrUndefined(dataEditEvent)) {
      this.modalEventsMaster.width = '800px';     
      this.dataEditEvent = JSON.parse(JSON.stringify(dataEditEvent));
      this.setDataToEdit(dataEditEvent);
      this.modalEventsMaster.show();
    }else {
      this.modalEventsMaster.width = '800px';
      this.modalEventsMaster.show();
    }
  }
  setDataToEdit(dataEditEvent: any) {
    this.startDateCreateZone.setValue(moment(moment(dataEditEvent.date).format('MM/DD/YYYY HH:mm')).toDate());
    this.startDateEvent = moment(dataEditEvent.date).format('MM/DD/YYYY HH:mm');
    this.endDateCreateZone.setValue(moment(moment(dataEditEvent.masterEventAditionalInfo.endDate).format('MM/DD/YYYY HH:mm')).toDate());
    this.endDateEvent = dataEditEvent.masterEventAditionalInfo.endDate != null ? moment(dataEditEvent.masterEventAditionalInfo.endDate).format('MM/DD/YYYY HH:mm') : null;
    this.defaultAgent = this.agentList.find(itemAgent => itemAgent?.value == dataEditEvent.masterEventAditionalInfo.companyShortName)?.id;
    this.defaultStatus = dataEditEvent.statusTypeId;
    this.showEnsGrid = this.defaultStatus == environment.statusForEventMaster.validated;
    this.clearEnsRecords(this.showEnsGrid);
    this.valueDescription = dataEditEvent.description;
    this.descriptionCharCount = this.valueDescription ? this.valueDescription.length : 0;
    this.defaultCause = dataEditEvent.causeTypeId;
    this.defaultClassification = dataEditEvent.cndClassificationId;
    this.checkDNA = dataEditEvent.masterEventAditionalInfo.hasDNA;
    this.checkENS = dataEditEvent.masterEventAditionalInfo.hasENS;
    this.checkCNO = dataEditEvent.masterEventAditionalInfo.hasCNO;
    this.actionsEvent = JSON.parse(JSON.stringify(dataEditEvent.masterEventsActions));
    this.ensAllRecords = [...dataEditEvent.masterEventsEnergyNotSupplied];
    this.createOrEdit = false;
    this.calculateClassifications(this.defaultCause);
    this.masterEventBeforeEdit = JSON.parse(JSON.stringify(this.editEventMasterModel()));
    this.masterEventBeforeEdit.masterEventAditionalInfo.companyShortName = JSON.parse(JSON.stringify(dataEditEvent.masterEventAditionalInfo.companyShortName));
  }

  /* istanbul ignore next */
  dataBound() {
    if (!this.validated.EVM_CREAR_EVENTO_MAESTRO || this.utilities.isNullOrUndefined(this.defaultCause) || this.defaultCause == '') { 
      this.grid.toolbarModule.enableItems(['btnNewActions'], false);
    }else {
      this.grid.toolbarModule.enableItems(['btnNewActions'], this.defaultCause != environment.causeTypeElementMaster.eventInSdl);
    }
  }

  ensDataBound() {
    const showBtnNewEns = (this.validated.EVM_CREAR_EVENTO_MAESTRO || this.validated.EVENT_CARGAR_ENS_EVENTO_MAESTRO) ? true : false;
    this.gridEns.toolbarModule.enableItems(['btnNewENS'], showBtnNewEns);
  }

  onChangeStartDate(event) {
    if (!this.utilities.isNullOrUndefined(event)) {
      this.startDateCreateZone.setValue(event);
      this.startDateEvent = moment(event).format('MM/DD/YYYY HH:mm');
      if(moment(this.endDateEvent).isSameOrBefore(moment(this.startDateEvent))){
        this.endDateEvent = this.startDateEvent;
        this.endDateCreateZone.setValue(event);
      }
      this.startDateMessage = '';
    }else {
      this.startDateEvent = undefined;
    }
  }

  onChangeEndDate(event) { 
    if(!this.utilities.isNullOrUndefined(event)) {
      let endDate = moment(event).format('MM/DD/YYYY HH:mm');
      this.endDateMessage = '';
      if(this.startDateEvent > endDate) {
        this.endDateCreateZone.dateValue = new Date(this.startDateEvent);
        this.endDateEvent = this.startDateEvent
      }else {
        this.endDateEvent =  endDate;
      }
    }else {
      this.endDateEvent = undefined;
    }
  }

  onChangeAgent(event) {
    if(!this.utilities.isNullOrUndefined(event.itemData)) {
      this.defaultAgent = event.itemData.id;
      this.defaultAgentShorName = event.itemData.value;
      this.agentMessage = '';
    }
  }

  onChangeStatus(event) {
    this.defaultStatus = event.itemData.id;
  }

  private readonly WAF_FORBIDDEN_CHARS_REGEX = /[<>"'`;|]/;
  private readonly WAF_FORBIDDEN_CHARS_MESSAGE = "El campo Descripción contiene caracteres no permitidos. Evite el uso de: < > \" ' ; ` |";

  onChangeDescription(event) {
    this.valueDescription = event.target.value;
    this.descriptionMessage = this.WAF_FORBIDDEN_CHARS_REGEX.test(this.valueDescription)
      ? this.WAF_FORBIDDEN_CHARS_MESSAGE
      : '';
  }

  onInputDescription(event) {
    this.descriptionCharCount = event.target.value.length;
  }

  onChangeCause(event) {
    if(!this.utilities.isNullOrUndefined(event.itemData)) {
      this.defaultCause = event.itemData.id;
      this.grid.toolbarModule.enableItems(['btnNewActions'], (this.defaultCause != environment.causeTypeElementMaster.eventInSdl));
      this.causeMessage = '';
      this.calculateClassifications(event.itemData.id);
    }
  }

  calculateClassifications(causeTypeId) {
    switch (causeTypeId) {
      case environment.causeTypeElementMaster.eventInStn:
        this.setClassificationList(environment.classificationsForSTNEvent);
        break;
      case environment.causeTypeElementMaster.eventInStr:
        this.setClassificationList(environment.classificationsForSTREvent);
        break;
      default:
        if(causeTypeId == environment.causeTypeElementMaster.eventInSdl || causeTypeId == environment.causeTypeElementMaster.others) {
          this.setClassificationList(environment.classificationsForSDLAndOthers);
        }
        break;
    }
  }

  setClassificationList(classificationsIds:Array<any>) {
    this.classificationList = classificationsIds.map(classificationItem => {
      let classificationFind = this.classifications.find(itemClassification => itemClassification.id == classificationItem);
      return {id: classificationFind.id, value: classificationFind.value};
    });
  }

  onChangeClassification(event) {
    if(!this.utilities.isNullOrUndefined(event.itemData)) {
      this.defaultClassification = event.itemData.id;
      this.classificationMessage = '';
      this.checkCNO = !this.utilities.isNullOrUndefined(environment.classificationsForActiveCheckCNO.find(itemClassification => itemClassification == event.itemData.id));
      this.checkENS = !this.checkCNO;      
      this.checksMessage = '';
    }
  }

  onChangeDNA(event) {
    this.checkDNA = event.checked;
    this.checksMessage = '';
  }

  onChangeENS(event) {
    this.checkENS = event.checked;
    this.checkCNO = !this.checkENS;
    this.checksMessage = '';   
  }

  onChangeCNO(event) {
    this.checkCNO = event.checked;
    this.checkENS = !this.checkCNO;
    this.checksMessage = '';
  }

  clickHandler(args: any): void {
    if(args.item.id == 'btnNewActions') {
      this.showModalUnavailableActions();
    }
  }

  ensclickHandler(args: any): void {
    if(args.item.id == 'btnNewENS') {    
      this.modalCreateOrEditEnsRegistry.flagIsCreatingENS = true;  
      this.modalCreateOrEditEnsRegistry.showModal(this.marketList,this.typeList, this.periodList);
    }
  }

  validateForm() {
    this.startDateMessage = (this.utilities.isNullOrUndefined(this.startDateEvent)) ? 'La Fecha/Hora inicio es obligatoria.' : '';
    this.endDateMessage = this.endDateMessage != '' ? this.endDateMessage : '';
    this.agentMessage = (this.utilities.isNullOrUndefined(this.defaultAgent) || this.defaultAgent == '') ? 'El campo Agente es obligatorio.' : '';
    this.descriptionMessage = (this.utilities.isNullOrUndefined(this.valueDescription) || this.valueDescription == '')
      ? 'El campo Descripción es obligatorio.'
      : this.WAF_FORBIDDEN_CHARS_REGEX.test(this.valueDescription)
        ? this.WAF_FORBIDDEN_CHARS_MESSAGE
        : '';
    this.causeMessage = (this.utilities.isNullOrUndefined(this.defaultCause) || this.defaultCause == '') ? 'El campo Causa es obligatorio.' : '';
    this.classificationMessage = (this.utilities.isNullOrUndefined(this.defaultClassification) || this.defaultClassification == '') ? 'El campo Clasificación es obligatorio.' : '';
    this.checksMessage = !this.checkENS && !this.checkCNO ? 'Debe seleccionar alguna de las opciones anteriores.' : '';
    if (this.startDateMessage != '' || this.endDateMessage != '' || this.agentMessage != '' || this.descriptionMessage != '' ||
        this.causeMessage != '' || this.classificationMessage != '' || this.checksMessage != '') {
      return false;
    } else {
      return true;
    }
  }

  createEventMasterModel() {
    let eventMaster: EventsMastersModel = new EventsMastersModel();
    eventMaster.date = this.startDateEvent;
    eventMaster.statusTypeId = this.defaultStatus;
    eventMaster.description = this.valueDescription;
    eventMaster.causeTypeId = this.defaultCause;
    eventMaster.cndClassificationId = this.defaultClassification;
    eventMaster.masterEventAditionalInfo = new MasterEventAditionalInfoModel();
    eventMaster.masterEventAditionalInfo.endDate = this.endDateEvent;
    eventMaster.masterEventAditionalInfo.companyShortName = this.defaultAgentShorName;
    eventMaster.masterEventAditionalInfo.hasENS = this.checkENS;
    eventMaster.masterEventAditionalInfo.hasCNO = this.checkCNO;
    eventMaster.masterEventsEnergyNotSupplied = this.ensAllRecords;
    eventMaster.masterEventsActions = this.actionsEvent;
    return eventMaster;
  }

  editEventMasterModel() {
    this.dataEditEvent.date = this.startDateEvent;
    this.dataEditEvent.statusTypeId = this.defaultStatus;
    this.dataEditEvent.description = this.valueDescription;
    this.dataEditEvent.causeTypeId = this.defaultCause;
    this.dataEditEvent.cndClassificationId = this.defaultClassification;
    this.dataEditEvent.masterEventAditionalInfo.endDate = this.endDateEvent;
    this.dataEditEvent.masterEventAditionalInfo.companyShortName = JSON.parse(JSON.stringify(this.defaultAgentShorName));
    this.dataEditEvent.masterEventAditionalInfo.hasDNA = this.checkDNA;
    this.dataEditEvent.masterEventAditionalInfo.hasENS = this.checkENS;
    this.dataEditEvent.masterEventAditionalInfo.hasCNO = this.checkCNO;

    this.dataEditEvent.masterEventsEnergyNotSupplied = this.ensAllRecords;
    this.dataEditEvent.masterEventsActions = this.actionsEvent;
    return this.dataEditEvent;
  }

  createOrEditEventMaster() {
    if(this.validateForm()) {
      if(this.createOrEdit) {
        this.createEventMaster();
      }else {
        this.editEventMaster();
      }
    }
  }

  createEventMaster() {
    let eventMaster = this.createEventMasterModel();
    this.loadingScreenService.startLoading();
    this.eventsMastersService.createEvent(eventMaster)
      .then(() => {
        this.createOrEditThen('create');
      })
      .catch((error) => {
        this.loadingScreenService.stopLoading();
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  editEventMaster() {
    let eventMaster = JSON.parse(JSON.stringify(this.editEventMasterModel()));
    if(this.masterEventBeforeEdit?.statusTypeId == environment.statusForEventMaster.validated){
      if(!this.utils.compareObject(eventMaster, this.masterEventBeforeEdit, ["masterEventsEnergyNotSupplied"])){
        eventMaster.statusTypeId = environment.statusForEventMaster.created;
      }
    }
    if(eventMaster.masterEventsActions.length == 0 && eventMaster.masterEventAditionalInfo.hasENS && eventMaster.statusTypeId == environment.statusForEventMaster.validated){
      this.sioAlertService.alert(this.questionNotification('info', '', 'El evento maestro no puede ser validado porque no tiene acciones asociadas.', false));
      return false;
    }
    if(eventMaster.masterEventAditionalInfo.companyShortName == ''){
      eventMaster.masterEventAditionalInfo.companyShortName = this.masterEventBeforeEdit?.masterEventAditionalInfo.companyShortName;
    }
    this.loadingScreenService.startLoading();
    this.eventsMastersService.updateEvent(eventMaster).subscribe(() => {
      this.createOrEditThen('edit');
    },
    (error) => {
      this.loadingScreenService.stopLoading();
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    });
  }

  questionNotification(notification, textTittle, message, confirmation) {
    return new SioAlertModel(
      {
        type: notification,
        title: textTittle,
        text: message,
        showConfirmButton: confirmation
      }
    );
  } 

  createOrEditThen(callMethod) {
    this.loadingScreenService.stopLoading();
    this.closeModal()
    let messageNotification = callMethod == 'create' ? "El evento maestro se ha creado de forma exitosa." : "El evento maestro se ha editado de forma exitosa.";
    this.modalNotificationForZoneTemp(messageNotification, 'success', '', 'text', callMethod);
  }

  modalNotificationForZoneTemp(message, type, title, ModeMessageAlert, callMethod) {
    const alertModel = new SioAlertModel(
      {
        type: type,
        title: title,
        text: ModeMessageAlert == 'text' ? message : undefined,
        html: ModeMessageAlert == 'html' ? message : undefined
      }
    );
    this.sioAlertService.alert(alertModel).then(() => {
      if(type == 'success' && (callMethod == 'create' || callMethod == 'edit')) {
        this.createOrEditEvent.emit();
      }
    });
  }

  clearForm() {
    const actualDay = new Date();
    const dayMinusThree = moment(moment(actualDay).subtract(3, 'day'));

    this.startDateEvent = dayMinusThree.format('MM/DD/YYYY HH:mm');
    this.startDateCreateZone.setValue(dayMinusThree.toDate());

    this.endDateEvent = dayMinusThree.format('MM/DD/YYYY HH:mm');
    this.endDateCreateZone.setValue(dayMinusThree.toDate());

    this.defaultAgent = this.loginAgent;
    this.defaultStatus = environment.statusForEventMaster.created;
    this.valueDescription = '';
    this.descriptionCharCount = 0;
    this.defaultCause = '';
    this.classificationList = [];
    this.defaultClassification = '';
    this.checkDNA = null;
    this.checkENS = true;
    this.checkCNO = false;
    this.startDateMessage = '';
    this.endDateMessage = '';
    this.agentMessage = '';
    this.descriptionMessage = '';
    this.causeMessage = '';
    this.classificationMessage = '';
    this.checksMessage = '';
    this.createOrEdit = true;
    this.ensAllRecords = [];
    this.showEnsGrid = false;
    this.actionsEvent = [];
    this.visualise = true;
    this.dataEditEvent = null;
    this.defaultAgentShorName = '';
  }

  closeModal() {
    this.modalEventsMaster.hide();
  }

  getMarketList(){ 
    this.marketService.getAllMarketList()
      .then((data) => {        
        this.marketList = data;
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });      
  } 
  
  getPeriodList() {
    if (this.periodList.length == 0){  
      for (let i = 1; i < 25; i++) {
        this.periodList.push({ "id": i.toString(), "value": i.toString() });
      }
    }    
  }

  getCneZoneList() {  
    this.loadingScreenService.startLoading();  
    let filtersExcludedZones: FiltersZoneModel = new FiltersZoneModel();
    filtersExcludedZones.dateFrom = moment("2010/01/01").format('YYYY/MM/DD HH:mm');
    filtersExcludedZones.dateTo = moment(new Date()).format('YYYY/MM/DD HH:mm');    
    filtersExcludedZones.statusExclude = [environment.statusCreated];
    this.cneZoneService.filterZones(filtersExcludedZones)
      .then((data) => {
        this.allCneZones = data;
        this.loadingScreenService.stopLoading();
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        this.loadingScreenService.stopLoading();
      });
  }  

  getTypeEnsList(){
    try {
      this.typeList = this.typeValuesControllerService.typeValuesFilter(environment.type_values.ensTypes);
    } catch (error) {
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    }
  }

  setElements() {
    this.elementControllerService.index()
    .then((elements) => {
      this.allElements = elements[0]; 
    }).catch((error) => {
      console.log(error);
    });
  }

  addOrEditENSRegistryEvent(event){
    let index = this.ensAllRecords.findIndex(s => s.id== event.id);
    if (index != -1){
      this.ensAllRecords.splice(index,1,event);
    }
    else{
      this.ensAllRecords.push(event);      
    }   
    this.ensAllRecords = [...this.ensAllRecords];
  }

  deleteENSRegistry(data){   
    let index = this.ensAllRecords.findIndex(s => s.id== data.id);
    if (index != -1){
      this.ensAllRecords.splice(index,1);
      this.ensAllRecords = [...this.ensAllRecords];
    }         
  }

  editENSRegistry(data){    
    let index = this.ensAllRecords.findIndex(s => s.id== data.id);
    if (index != -1){
      this.modalCreateOrEditEnsRegistry.flagIsCreatingENS = false;
      this.modalCreateOrEditEnsRegistry.masterEnsToEditing = this.ensAllRecords[index];
      this.modalCreateOrEditEnsRegistry.showModal(this.marketList,this.typeList, this.periodList);    
    }    
  }

  clearEnsRecords(showEndGrid: boolean){
    if(!showEndGrid){
      this.ensAllRecords = [];
    }
  }

  showModalUnavailableActions() {
    const actualDay = new Date();
    const dayMinusThree = moment(moment(actualDay).subtract(3, 'day'));
    let startDate = dayMinusThree.toDate();

    const daySumThree = moment(moment(actualDay).subtract(3, 'day'));
    let endDate = daySumThree.toDate();    

    this.unavailabilityAssociatedComponent.showModal(startDate, endDate, this.defaultCause);
  }

  addActionUnavailableEvent(event) {

    if(!this.utilities.isNullOrUndefined(event[0].startDate)){
      let startDate = moment(event[0].startDate);      
      this.startDateCreateZone.setValue(startDate.toDate());
      this.startDateEvent = startDate.format('MM/DD/YYYY HH:mm');      
    }
    
    if(!this.utilities.isNullOrUndefined(event[0].endDate)){
      let endDate = moment(event[0].endDate);      
      this.endDateCreateZone.setValue(endDate.toDate());
      this.endDateEvent = endDate.format('MM/DD/YYYY HH:mm');      
    }
    /*
    this.mapElementsUnavailableFromEmit(event);
    const request = this.getActionRequestObject();
    this.getActionsByDates(request);
    */

    this.mapElementsUnavailableFromEmit(event);
    this.actionsEvent = [...this.actionsEvent];
  }

  getActionRequestObject(){
    return {
      'dateFrom': moment(this.startDateEvent).format('MM/DD/YYYY HH:mm'),
      'dateTo': moment(this.endDateEvent).format('MM/DD/YYYY HH:mm'),
      'actionTypeIds': [       
        environment.noOperativo,
        environment.operativo   
      ],
      'limitTo': 10000
    };
  }

  getActionsByDates(filtersToSearch) {
    this.loadingScreenService.startLoading();
    this.actionService.filterActions(filtersToSearch)
    .then((data) => {      
      this.actionsEvent = this.actionsEvent.concat(this.mapElementsUnavailable(data));
      this.loadingScreenService.stopLoading();
    })
    .catch((error) => {
      this.loadingScreenService.stopLoading();
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));      
    });
  }

  deleteActionOfZone(event){
    let index = this.actionsEvent.findIndex(s => s.id== event.id);
    if (index != -1){
      this.actionsEvent.splice(index,1);
      this.actionsEvent = [...this.actionsEvent];
    }    
  }

  mapElementsUnavailable(data) {    
    return data.map(action => {        
      let currentAction : MasterEventsAction = new MasterEventsAction ();
      currentAction.id = Guid.create().toString();
      currentAction.actionId = action.id;
      currentAction.actionTypeName= action.actionType.value;
      currentAction.causeOrigin = this.utilities.isNullOrUndefined (action.causeOrigin) ? action.causeOperational.description: action.causeOrigin;
      currentAction.occurrenceTime = action.occurrenceTime
      currentAction.elementId = action.elementId;
      currentAction.elementName = action.elementName;
      currentAction.companyShortName = action.elementCompanyShortName;     
      return currentAction;
    });
  }

  mapElementsUnavailableFromEmit(toMap){
    toMap.forEach(action => {
      let currentAction : MasterEventsAction = new MasterEventsAction ();
      currentAction.id = Guid.create().toString();
      currentAction.actionId = action.id;
      currentAction.actionTypeName= action.actionTypeName;
      currentAction.causeOrigin = action.detail;
      currentAction.occurrenceTime = action.occurrenceTime
      currentAction.elementId =  action.elementId;
      currentAction.elementName =  action.elementName;
      currentAction.companyShortName =  action.elementCompanyShortName;
      this.actionsEvent.push(currentAction); 
    }); 
  }
}
