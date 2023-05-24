import {Component, EventEmitter, OnInit, Output, ViewChild} from '@angular/core';
import {DialogComponent} from '@syncfusion/ej2-angular-popups';
import {environment} from '../../../environments/environment';
import {GridModel, PageSettingsModel, SearchSettingsModel, ToolbarItems} from '@syncfusion/ej2-angular-grids';
import {ItemModel} from '@syncfusion/ej2-angular-navigations';
import {ModalEventsMastersComponent} from '@components/modal-events-masters/modal-events-masters.component';
import {ModalElementsMasterComponent} from '@components/modal-elements-master/modal-elements-master.component';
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
  public childGrid: GridModel;
  public dataElementMaster = [];
  public updateElementData = [];
  public dataEventsMaster = [];
  public deleteItemsData = [];
  showMessageErrorEvent = false;
  showMessageErrorElement = false;
  datePublic = new Date();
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

  @ViewChild('modalDialog') public $modalDialog: DialogComponent;
  @ViewChild('modalEventsMaster') public modalEventsmaster: ModalEventsMastersComponent;
  @ViewChild('modalElementsMaster') public modalElementMaster: ModalElementsMasterComponent;

  @Output() deleteItem = new EventEmitter<any>();

  detail = {
    actionObjectId: '',
    elementId: ''
  };

  constructor(
    private loadingService: LoadingScreenService,
    private followUpService: FollowUpService,
    private sioAlertService: SioAlertService,
    private elementControllerService: ElementControllerService,
    private elementsServiceEvent: ElementsServiceEvent) {
    this.sioAlert = new sioAlertMessage(sioAlertService);
  }

  ngOnInit(): void {
    this.setGridConf();
    this.getElements();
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

  public setGridConf() {
    this.filter = {type: 'Excel'};
    this.selectionSettings = {persistSelection: true, type: 'Multiple', checkboxOnly: true};
    this.pageSettings = {pageSize: 3};
    this.searchSettings = {fields: ['consecutive'], operator: 'contains', ignoreCase: true};
    this.filterSettings = {type: 'Menu'};
    this.toolbarEventMaster = [
      {text: 'Evento Maestro', tooltipText: 'Añadir Elemento', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewEventMaster'}
    ];
    this.toolbarElementMaster = [
      {text: 'Nuevos Activos Identificados', tooltipText: 'Añadir Elemento', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewElement'}
    ];
  }


  onChangeDate(event: any): void {
    this.datePublic = moment(event).toDate();
  }

  toolbarEventsClick(args: any): void {
    const {item: {id}} = args;
    if (id === 'btnNewElement') {
      this.modalElementMaster.showModal(
        [],
        this.allElements.filter(itemElement => itemElement.esquemaCalidad === environment.systemSTR ||
          itemElement.esquemaCalidad === environment.systemSTN));
    } else {
      this.modalEventsmaster.showModalEvent();
    }
  }

  saveEventMaster(): void {
    this.showMessageErrorElement = false;
    this.showMessageErrorElement = false;
    if (this.dataElementMaster.length === 0 || this.dataEventsMaster.length === 0) {
      if (this.dataEventsMaster.length === 0) {
        this.showMessageErrorEvent = true;
      }
      if (this.dataEventsMaster.length === 0) {
        this.showMessageErrorElement = true;
      }
      return;
    }
    const dataEvent = this.dataEventsMaster;
    const params = {
      datePublish: this.datePublic,
      eventMaster: dataEvent,
      elementsMaster: this.isCreated ? this.dataElementMaster : this.updateElementData
    };
    this.loadingService.startLoading();
    if (this.isCreated) {
      this.followUpService.createFollowUpCno(params).pipe(
        finalize(() => {
          this.loadingService.stopLoading();
        })
      ).subscribe(response => {
        if (response.length > 0) {
          this.showModalSucces();
        }
      });
    } else {
      this.followUpService.putFollowyCno(this.idParentSelected, params).pipe(
        finalize(() => {
          this.loadingService.stopLoading();
        })
      ).subscribe(response => {
        if (this.deleteItemsData.length > 0) {
          let idsDelete = [];
          this.deleteItemsData.map(d => {
            const {id} = d;
            idsDelete = [...idsDelete, id];
          });
          this.followUpService.deleteFolloUpCno(idsDelete).subscribe(res => {
            this.showModalSucces();
            this.deleteItemsData = [];
            this.updateElementData = [];

          });
        } else {
          this.updateElementData = [];
          this.showModalSucces();
        }
      });
    }
  }

  loadItems() {
    this.loadingService.startLoading();
    this.dataElementMaster = [];
    this.followUpService.getEventByParentId(this.idParentSelected).pipe(
      finalize(() => {
        this.loadingService.stopLoading();
      })
    ).subscribe(result => {
      const [{consecutiveEvent, datePublish}] = result;
      this.datePublic = moment(datePublish).toDate();
      this.modalEventsmaster.getEventByConsecutive(consecutiveEvent);
      result.forEach(a => {
        this.setElementsInGrid(result, 'elements', true);
      });

    });
  }

  showModal(eventSelected = null) {
    this.isCreated = true;
    if (eventSelected?.parentId) {
      this.idParentSelected = eventSelected?.parentId;
      this.isCreated = false;
      this.loadItems();
    }
    this.$modalDialog.show();
  }

  showModalSucces() {
    this.$modalDialog.hide();
    const successMessage = new SioAlertModel(
      {
        type: 'success',
        title: '',
        text: `El evento se ha ${this.isCreated ? 'creado' : 'editado'} de forma exitosa.`,
        showConfirmButton: false
      }
    );
    this.sioAlertService.alert(successMessage);
  }

  setElementsInGrid(event: any, typeElement: string, loadItem = false): void {
    const itemAdd = this.updateEventGrid(event, typeElement);
    if (typeElement === 'elements' && itemAdd.length > 0) {
      if (!this.isCreated && !loadItem) {
        this.updateElementData = event;
      }
      this.dataElementMaster = [...this.dataElementMaster, ...itemAdd];
      return;
    }
    this.dataEventsMaster = event.length > 0 ? [event[event.length - 1]] : null;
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
          name: e.elementName ?? e.name,
        };
        e = {...e, ...params};
        indexFind = this.dataElementMaster.findIndex(el => el.id === e.id);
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
    this.dataEventsMaster = [];
    this.dataElementMaster = [];
  }

  deleteitemElement(typeElement, selectItem) {
    if (typeElement === 'elements') {
      const indexObjEle = this.dataElementMaster.findIndex(item => item.elementId === selectItem.elementId);
      if (indexObjEle !== -1) {
        this.deleteItemsData = [...this.deleteItemsData, this.dataElementMaster[indexObjEle]];
        this.dataElementMaster.splice(indexObjEle, 1);
        this.dataElementMaster = [...this.dataElementMaster];
      }
      return;
    }
    const indexObj = this.dataEventsMaster.findIndex(item => item.elementId === selectItem.elementId);
    if (indexObj !== -1) {
      this.deleteItemsData = [...this.deleteItemsData, this.dataElementMaster[indexObj]];
      this.dataEventsMaster.splice(indexObj, 1);
      this.dataEventsMaster = [...this.dataEventsMaster];
    }
  }
}
