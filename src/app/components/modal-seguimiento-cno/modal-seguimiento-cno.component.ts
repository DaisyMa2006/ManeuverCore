import {Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {DialogComponent} from '@syncfusion/ej2-angular-popups';
import {environment} from '../../../environments/environment';
import {GridModel, PageSettingsModel, SearchSettingsModel, ToolbarItems} from '@syncfusion/ej2-angular-grids';
import {ItemModel} from '@syncfusion/ej2-angular-navigations';
import {ModalEventsMastersComponent} from '@components/modal-events-masters/modal-events-masters.component';
import {ModalElementsMasterComponent} from '@components/modal-elements-master/modal-elements-master.component';
import {ModalElementsSdlComponent} from '@components/modal-elements-sdl/modal-elements-sdl.component';
import {ElementControllerService} from '../../db/controller/element.controller.service';
import convertString from '@utils/utilities';
import {Subscription} from 'rxjs';
import {ElementsServiceEvent} from '../../events/elements.service.event';
import {FollowUpService} from '@services/sio/follow-up.service';
import {finalize} from 'rxjs/operators';
import {LoadingScreenService} from '@services/sio/loading-screen.service';
import {SioAlertService} from '@shared/services/sio-alerts.service';
import * as moment from 'moment/moment';
import sioAlertMessage from '@utils/template/sioAlertMessage';
import {SioAlertModel} from '@shared/model/sio-alert.model';
import {DateComponent} from '@components/date/date.component';
import { AuthenticationService } from '@auth/authentication.service';
import { ElementsService } from '@services/sio/elements.service';
import { FollowUpSdlService } from '@services/sio/follow-up-sdl.service';

@Component({
  selector: 'app-modal-seguimiento-cno',
  templateUrl: './modal-seguimiento-cno.component.html',
  styleUrls: ['./modal-seguimiento-cno.component.scss']
})
export class ModalSeguimientoCnoComponent implements OnInit {

  public animationModal = {effect: 'None'};
  public boolShowClose = true;
  isCreated = true;
  idParentSelected = '';
  agents: Array<any> = [];
  user: any;
  loginAgent: string = '';
  public operadorList: Array<any> = [];
  public childGrid: GridModel;
  public dataElementMaster = [];
  public updateElementData = [];
  public dataEventsMaster = [];
  public deleteItemsData = [];
  showMessageErrorEvent = false;
  showMessageErrorElement = false;
  datePublic = null;
  elementsServiceSuscribe: Subscription;
  public filterSettings: any;
  public filter: any;
  public pageSettings: PageSettingsModel;
  public position: object = {X: 'center', Y: 'top'};
  public titleModal = 'Modificación activo causante';
  public selectionSettings: any;
  public sortOptions = {columns: [{field: 'startDate', direction: 'Ascending'}]};
  public searchSettings: SearchSettingsModel;
  public toolbarEventMaster: (ToolbarItems | ItemModel)[];
  public toolbarElementMaster: (ToolbarItems | ItemModel)[];
  public widthModal = '35%';
  public sioAlert: any;
  allElements: Array<any> = [];
  utilities = new convertString();
  validated: any;
  @ViewChild('datePubliccmp') public initialDate: DateComponent;
  @ViewChild('modalDialog') public $modalDialog: DialogComponent;
  @ViewChild('modalEventsMaster') public modalEventsmaster: ModalEventsMastersComponent;
  @ViewChild('modalElementsMaster') public modalElementMaster: ModalElementsMasterComponent;
  @ViewChild('modalElementsSdl') public modalElementSdl: ModalElementsSdlComponent;
  @Input() allElementsVig: any[];
  @Output() updateGridAction = new EventEmitter<any>();

  detail = {
    actionObjectId: '',
    elementId: ''
  };
  localStarDate: any;
  localEndDate: any;

  constructor(
    private loadingService: LoadingScreenService,
    private followUpService: FollowUpService,
    private sioAlertService: SioAlertService,
    private elementsService: ElementsService,
    private elementControllerService: ElementControllerService,
    private elementsServiceEvent: ElementsServiceEvent,
    private auth: AuthenticationService,
    private followUpSdlService: FollowUpSdlService) {
    this.sioAlert = new sioAlertMessage(sioAlertService);
  }

  ngOnInit(): void {
    this.user = this.auth.user();
    this.validated = this.auth.objectPermissions();
    this.setGridConf();
    this.getElements();
    this.getAgents();

  }

  closeModal(): void {
    this.$modalDialog.hide();
  }

  getElements() {
    this.loadingService.startLoading();
    this.elementControllerService.index()
      .then((elements) => {
        this.allElements = [...elements[0]];
        if (!this.utilities.isNullOrUndefined(this.elementsServiceSuscribe)) {
          this.elementsServiceEvent.loadElements(true);
        }
        this.loadingService.stopLoading();
      })
      .catch((error) => {
        this.loadingService.stopLoading();
      });
  }

   getAgents() {
    this.elementControllerService.index()
    .then((data) => {
      const uniqueItems = data[0].filter((item, index, self) => index === self.findIndex((t) => t.companyId === item.companyId));
      this.agents = uniqueItems.map(element => {
        if (element.companyShortName != '') {
          this.operadorList.push(element.companyShortName);
          return {id: element.companyId, value: element.companyShortName};
        }
      })
      this.operadorList.sort();
      let loginAgent = uniqueItems.find(itemAgent => itemAgent.companyName == this.user.companies.nombre);
      this.loginAgent = !this.utilities.isNullOrUndefined(loginAgent) ? loginAgent.companyId : '';
    })
    .catch((error) => {
      this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    });
  }


  public setGridConf() {
    this.filter = {type: 'Excel'};
    this.selectionSettings = {persistSelection: true, type: 'Multiple', checkboxOnly: true};
    this.pageSettings = {pageSize: 3};
    this.searchSettings = {fields: ['consecutive'], operator: 'contains', ignoreCase: true};
    this.filterSettings = {type: 'Menu'};
    this.toolbarEventMaster = [
      {text: 'Evento Maestro', tooltipText: 'Añadir Elemento', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewEventMaster', disabled: !this.canSave()}
    ];
    this.toolbarElementMaster = [
      { text: 'Nuevos Activos Identificados', tooltipText: 'Añadir Elemento', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewElement', disabled: !this.canSave() },
      { text: 'Otros', tooltipText: 'Añadir Elemento', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewElementSdl', align: 'Right', disabled: !this.canSave() }

    ];
  }

  public canSave(){
    return (this.validated.AGREGAR_SEGUIMIENTO_CNO || this.validated.EDITAR_SEGUIMIENTO_CNO);
  }

  onChangeDate(event: any): void {
    this.datePublic = moment(event).toDate();
  }

  toolbarEventsClick(args: any): void {
    const {item: {id}} = args;
    if (id === 'btnNewElement') {
      let dateElementsVigCNO = JSON.parse(localStorage.getItem('dateElementsVigCNO'));
      this.utilities.isNullOrUndefined(dateElementsVigCNO) ? this.modalElementMaster.showModal([],this.allElements) 
      : this.showModalElementos(dateElementsVigCNO);
    } 
    else if (id === 'btnNewElementSdl'){
    this.followUpSdlService.getAllSdl().subscribe(data => {
      localStorage.setItem('allElementsSdl', JSON.stringify(data?.length > 0 ? data : []));  
      this.showModalElementosSdl()  
    });
    } else {
      this.modalEventsmaster.showModalEvent();
    }
  }

  showModalElementosSdl(){
    this.modalElementSdl.showModalSdl();
  }

  showModalElementos(dateElementsVigCNO) {
    if(this.utilities.isNullOrUndefined(this.localStarDate) && this.utilities.isNullOrUndefined(this.localEndDate)){
      this.localStarDate = moment(dateElementsVigCNO.dateStart).format('YYYY-MM-DD');
      this.localEndDate =  moment(dateElementsVigCNO.dateEnd).format('YYYY-MM-DD');
      this.loadElementsVig();
    }else{
      if(this.localStarDate != moment(dateElementsVigCNO.dateStart).format('YYYY-MM-DD') || this.localEndDate != moment(dateElementsVigCNO.dateEnd).format('YYYY-MM-DD')){
        this.localStarDate = moment(dateElementsVigCNO.dateStart).format('YYYY-MM-DD');
        this.localEndDate =  moment(dateElementsVigCNO.dateEnd).format('YYYY-MM-DD');
        this.loadElementsVig();
      }else{
        this.modalElementMaster.showModal([],this.loadDataElements());
      }
    }
  }

  loadElementsVig(){
    this.loadingService.startLoading();
    this.elementsService.getAllElementsByRangeCurrent(this.localStarDate, this.localEndDate).then((elements: any[]) => {
      elements.forEach((element) => {
        if (element.substations == null) {
          element.substations = '';
        }
      });
      this.allElementsVig = [...elements];
      this.modalElementMaster.showModal([],this.loadDataElements());
      this.loadingService.stopLoading();
    });
  }

loadDataElements(): any[] {
  if (!this.allElementsVig) return [];

  return Array.from(
    new Map(
      this.allElementsVig.map(item => [`${item.id}_${item.typeId}`, item])
    ).values()
  );
}
  saveEventMaster(): void {
    if (this.dataEventsMaster.length === 0) {
      this.showMessageErrorEvent = true;
    }
    if (this.dataElementMaster.length === 0) {
      this.showMessageErrorElement = true;
    }
    if (this.showMessageErrorEvent || this.showMessageErrorElement) {
      return;
    }
    const dataEvent = this.dataEventsMaster;
    const params = {
      datePublish: this.datePublic,
      eventMaster: dataEvent,
      elementsMaster: this.isCreated ? this.dataElementMaster : this.updateElementData
    };
    this.loadingService.startLoading();
    let callApiService = this.followUpService.createFollowUpCno(params);
    if (!this.isCreated) {
      callApiService = this.followUpService.putFollowyCno(this.idParentSelected, params);
    }

    callApiService.pipe(finalize(() => {
      this.loadingService.stopLoading();
    })).subscribe(response => {
      if (this.deleteItemsData.length > 0) {
        this.deleteItemsService();
      }
      this.updateGridAction.emit();
      this.showModalSucces();

    });
  }

  deleteItemsService() {
    let idsDelete = [];
    this.deleteItemsData.forEach(d => {
      const {id} = d;
      idsDelete = [...idsDelete, id];
    });
    this.followUpService.deleteFolloUpCno(idsDelete).subscribe(res => {
      this.showModalSucces();
      this.updateGridAction.emit();
      this.deleteItemsData = [];
      this.updateElementData = [];
    });
  }
  showModal(eventSelected = null) {
    this.isCreated = true;
    this.datePublic = new Date();
    if (eventSelected?.parentId) {
      this.idParentSelected = eventSelected?.parentId;
      this.isCreated = false;
      this.loadItems();
      this.datePublic = moment(eventSelected.datePublish).toDate();
    }
    this.$modalDialog.show();
  }
  loadItems() {
    this.loadingService.startLoading();
    this.dataElementMaster = [];
    this.followUpService.getEventByParentId(this.idParentSelected).pipe(
      finalize(() => {
        this.loadingService.stopLoading();
      })
    ).subscribe(result => {
      const [{consecutiveEvent}] = result;
      this.modalEventsmaster.getEventByConsecutive(consecutiveEvent);
      result.forEach(a => {
        this.setElementsInGrid(result, 'elements', true);
      });

    });
  }
  showModalSucces() {
    this.$modalDialog.hide();
    let messageText = 'El evento maestro ha sido creado exitosamente para seguimiento.';
    if (!this.isCreated) {
      messageText = 'El evento maestro en seguimiento se ha editado de forma exitosa.';
    }
    const successMessage = new SioAlertModel(
      {
        type: 'success',
        title: '',
        text: messageText,
        showConfirmButton: false
      }
    );
    this.sioAlertService.alert(successMessage);
  }

  setElementsInGrid(event: any, typeElement: string, loadItem = false): void {
    const itemAdd = this.updateEventGrid(event, typeElement);
    if (typeElement === 'elements') {
      this.showMessageErrorElement = false;
      if (!this.isCreated && !loadItem) {
        this.updateElementData = event;
      }
      this.dataElementMaster = [...itemAdd, ...this.dataElementMaster];
    }else{
      this.showMessageErrorEvent = false;
      this.dataEventsMaster = event.length > 0 ? [event[event.length - 1]] : null;
    }
  }

  updateEventGrid(event, typeElement) {
    let itemAdd = [];
    event.map(e => {
      let params = {};
      let indexFind = this.dataEventsMaster.findIndex(el => el.id === e.id);
      if (typeElement === 'elements') {
        params = {
          id: e.id,
          companyShortName: e.elementCompanyShortName ?? e.companyShortName,
          name: e.elementName ?? e.name
        };
        e = {...e, ...params};
        indexFind = this.dataElementMaster.findIndex(el => el.id === e.id || el.elementId === e.id);
      }

      if (indexFind < 0) {
        itemAdd = [e, ...itemAdd];
      }
    });
    return itemAdd;
  }

  deleteObject(selectItem, typeElement: string): void {
    this.deleteitemElement(typeElement, selectItem);
  }

  onDialogClose() {
    this.datePublic = new Date();
    this.deleteItemsData = [];
    this.updateElementData = [];
    this.dataEventsMaster = [];
    this.dataElementMaster = [];
    this.showMessageErrorElement = false;
    this.showMessageErrorEvent = false;
  }

  deleteitemElement(typeElement, selectItem) {
    if (typeElement === 'elements') {
      const indexObjEle = this.dataElementMaster.findIndex(item => item.id === selectItem.id);

      if (indexObjEle !== -1) {
        this.deleteItemsData = [...this.deleteItemsData, this.dataElementMaster[indexObjEle]];
        this.dataElementMaster.splice(indexObjEle, 1);
        this.dataElementMaster = [...this.dataElementMaster];
      }
      return;
    }
    const indexObj = this.dataEventsMaster.findIndex(item => item.id === selectItem.id);

    if (indexObj !== -1) {
      this.dataEventsMaster.splice(indexObj, 1);
      this.dataEventsMaster = [...this.dataEventsMaster];
    }
  }
}
