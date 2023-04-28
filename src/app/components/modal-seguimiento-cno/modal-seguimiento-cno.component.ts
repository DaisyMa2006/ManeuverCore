import {Component, OnInit, ViewChild} from '@angular/core';
import {DialogComponent} from '@syncfusion/ej2-angular-popups';
import {environment} from '../../../environments/environment';
import {PageSettingsModel, GridModel, SearchSettingsModel, ToolbarItems} from '@syncfusion/ej2-angular-grids';
import {ItemModel} from '@syncfusion/ej2-angular-navigations';
import {ModalEventsMastersComponent} from '@components/modal-events-masters/modal-events-masters.component';
import {ModalElementsMasterComponent} from '@components/modal-elements-master/modal-elements-master.component';
import {ElementControllerService} from '../../db/controller/element.controller.service';
import convertString from '@utils/utilities';
import {Subscription} from 'rxjs';
import {ElementsServiceEvent} from '../../events/elements.service.event';
import {FollowUpService} from '@services/sio/follow-up.service';

@Component({
  selector: 'app-modal-seguimiento-cno',
  templateUrl: './modal-seguimiento-cno.component.html',
  styleUrls: ['./modal-seguimiento-cno.component.scss']
})
export class ModalSeguimientoCnoComponent implements OnInit {

  public animationModal = {effect: 'None'};
  public boolShowClose = true;
  DataEventMaster = [];
  public childGrid: GridModel;
  public dataElementMaster = [];
  public dataEventsMaster = [];
  datePublic = new Date();
  elementsServiceSuscribe: Subscription;
  public filterSettings: any;
  public filter: any;
  public pageSettings: PageSettingsModel;
  public position: object = {X: 'center', Y: 'top'};
  public searchSettings: SearchSettingsModel;
  public selectionSettings: any;
  public sortOptions = {columns: [{field: 'startDate', direction: 'Ascending'}]};
  public titleModal = 'Modificación activo causante';
  public toolbarEventMaster: (ToolbarItems | ItemModel)[];
  public toolbarElementMaster: (ToolbarItems | ItemModel)[];
  public widthModal = '35%';

  allElements: Array<any> = [];
  utilities = new convertString();

  @ViewChild('modalDialog') public $modalDialog: DialogComponent;
  @ViewChild('modalEventsMaster') public modalEventsmaster: ModalEventsMastersComponent;
  @ViewChild('modalElementsMaster') public modalElementMaster: ModalElementsMasterComponent;

  stateList = [];
  detail = {
    actionObjectId: '',
    elementId: ''
  };

  constructor(
    private followUpService: FollowUpService,
    private elementControllerService: ElementControllerService,
    private elementsServiceEvent: ElementsServiceEvent) {

  }

  ngOnInit(): void {
    this.setGridConf();
    this.getElements();
  }

  closeModal(): void{
    this.$modalDialog.hide();
  }
  getElements() {
    this.elementControllerService.index()
      .then((elements) => {
        this.allElements = [...elements[0]];
        if (!this.utilities.isNullOrUndefined(this.elementsServiceSuscribe)) {
          this.elementsServiceEvent.loadElements(true);
        }
      })
      .catch((error) => {
        // this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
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
      {text: 'Nuevos Activos identificados', tooltipText: 'Añadir', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewElement'}
    ];
  }

  showModal() {
    this.$modalDialog.show();
  }

  onChangeDate(event: any): void {
    throw new Error('Not implemented');
  }

  toolbarEventsClick(args: any): void {
    const {item: {id}} = args;
    if (id === 'btnNewElement') {
      this.modalElementMaster.showModal(
        [],
        this.allElements.filter(itemElement => itemElement.esquemaCalidad === environment.systemSTR || itemElement.esquemaCalidad === environment.systemSTN));
    } else {
      this.modalEventsmaster.showModalEvent();
    }
  }

  saveEventMaster() {
    const params = {
      datePublish: this.datePublic,
      eventMaster: this.dataEventsMaster,
      elementsMaster: this.dataElementMaster
    };
    this.followUpService.createFollowUpCno(params).subscribe(response => {
      console.info(response);
    });
  }

  setElementsInGrid(event: any, typeElement: string): void {
    if (typeElement === 'elements') {
      this.dataElementMaster = event.length > 0 ? event : null;
      return;
    }
    this.dataEventsMaster = event.length > 0 ? event : null;
    return;
  }

  deleteObject(selectItem, typeElement: string): void {
    if (typeElement === 'elements') {
      const indexObj = this.dataElementMaster.findIndex(item => item.elementId === selectItem.elementId);
      if (indexObj !== -1) {
        this.dataElementMaster.splice(indexObj, 1);
        this.dataElementMaster = [...this.dataElementMaster];
      }
      return;
    }
    const indexObj = this.dataEventsMaster.findIndex(item => item.elementId === selectItem.elementId);
    if (indexObj !== -1) {
      this.dataEventsMaster.splice(indexObj, 1);
      this.dataEventsMaster = [...this.dataEventsMaster];
    }
  }
}
