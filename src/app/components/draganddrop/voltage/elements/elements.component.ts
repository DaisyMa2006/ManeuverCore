import { Component, OnInit, AfterViewInit, Input, ViewChild } from '@angular/core';
import {PageService, PageSettingsModel, GridComponent,SelectionSettingsModel, EditService, ToolbarItems,ToolbarService, SaveEventArgs, SelectionService} from '@syncfusion/ej2-angular-grids';
import { TooltipComponent } from '@syncfusion/ej2-angular-popups';
import { VoltageControlElementService } from 'src/app/api/services/sio/voltage-control-element.service';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
import { VoltageServiceEvent } from 'src/app/events/voltage.service.Event';
import { SignalRService } from 'src/app/events/signalr.service';
import { VoltageControlElementModel } from 'src/app/model/voltage-control-element.model';
import { ClickEventArgs } from '@syncfusion/ej2-angular-navigations';
import 'jquery-ui-dist/jquery-ui';
import { isNullOrUndefined } from 'util';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { environment } from 'src/environments/environment';
import Utilities from 'src/app/utils/utilities';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';

require('jquery-ui-dist/jquery-ui');
declare var require: any;
const $ = require('jquery');
@Component({
  selector: 'elements-voltage',
  templateUrl: './elements.component.html',
  styleUrls: ['./elements.component.css'],
  providers: [ToolbarService, EditService, PageService, SelectionService],
})
export class ElementsVoltageComponent implements OnInit, AfterViewInit {
  @Input() elements: any;
  @Input() validated: Array<any>;
  @ViewChild('grid') public grid: GridComponent;
  @ViewChild("tooltip") public tooltip: TooltipComponent;
  private filter: any = { text: ' ' };
  filterSettings: { mode: string; immediateModeDelay: number; };
  disablecheckbox: { class: string; };
  utilities = new Utilities();
  private sioAlert: any
  constructor(
    private sioAlertService: SioAlertService,
    private voltageControlElementService: VoltageControlElementService,
    private elementControllerService: ElementControllerService,
    private voltageServiceEvent: VoltageServiceEvent,
    private auth: AuthenticationService,
    private signalRService: SignalRService) {
      this.sioAlert = new sioAlertMessage(sioAlertService);
     }

  pageSettings: PageSettingsModel;
  selectionSettings: SelectionSettingsModel;
  public sortOptions = { columns: [{ field: 'elementId', direction: 'ascending' }] };

  // Elementos del modal de eventos
  public toolbar: ToolbarItems[] | object;
  public editSettings: object;
  elementsEvents = [];
  selectedEvents: any;
  elementAsociated: Array<any> = [];

  // Formulario de registro de control elementos
  voltageControlElementsModel: VoltageControlElementModel = new VoltageControlElementModel();

  ngOnInit() {
    this.filterSettings = { mode: 'Immediate', immediateModeDelay: 500 };
    this.toolbar = [{ text: 'Agregar Elemento', tooltipText: 'Agregar Elemento', prefixIcon: 'sio-icon ico-agregar', id: 'btnAddElement' }, 'Delete'];
    this.editSettings = { allowAdding: true, allowDeleting: true, mode: 'Dialog', showDeleteConfirmDialog: true };
    this.selectionSettings = { persistSelection: true, type: 'Single', checkboxOnly: true, mode: 'Row' };
    this.pageSettings = { pageSizes: true, pageSize: 10 };
    $('#elementsModal').draggable({ handle: '.modal-header' }); // Acciona drag a modal
    this.disablecheckbox = this.auth.hasUserPermissions(environment.permissions.CV_SELECCIONAR_ELEMENTOS_GRID) ? { 'class': 'enablecheckbox' } : { 'class': 'disablecheckbox' };
  }

  ngAfterViewInit() {
    this.signalRService.broadCastListener(`AddVoltageControlElement`, this.createModeListenerElement, this);
    this.signalRService.broadCastListener(`DeleteVoltageControlElement`, this.deleteModeListenerElement, this);
    setTimeout(() => { this.disabledButtons(); }, 500);
  }

  createModeListenerElement(elements) {
    this.getAllElements();
  }

  deleteModeListenerElement() {
    this.getAllElements();
  }

  setVoltajeControl() {
    this.voltageControlElementService.getAllVoltageControlElements()
      .then((data) => {
        this.elements = data;
      })
      .catch((error) =>{
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  // Carga de todos lo elementos en indexDB
  getAllElements() {
    this.elementControllerService.index()
      .then((data: Array<any>) => {
        data[0].forEach(function (element) {
          if (element.substation == null) {
            element.substation = { name: '' };
          }
        });
        this.elementAsociated = [];
        this.elementsEvents = data[0].filter(x => !this.elements.some(y => y.elementId == x.id));
      })
      .catch((error) =>{
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  // elementChange(event: any) {
  //   this.voltageControlElementsModel.elementId = event.itemData.id;
  // }

  // Acciones dentro de la grid
  async actionBegin(args: SaveEventArgs) {

    if (args.requestType === 'save') {
      if (args.data !== null) {
        await this.peticionDateEvent(this.voltageControlElementsModel);
      }
      if(!isNullOrUndefined(this.grid.renderModule)) {this.grid.refresh()}
    }
    if (args.requestType === 'delete') {
      const service = this.voltageControlElementService;
      this.selectedEvents = this.grid.getSelectedRecords();
      const deleteGrid: Array<VoltageControlElementModel> = JSON.parse(JSON.stringify(this.selectedEvents));
      deleteGrid.forEach(item => {
        service.deleteVoltageControlElement(item.elementId);
      });
    }
  }

  /* istanbul ignore next */
  clickHandler(args: ClickEventArgs): void {
    if (args.item.id === 'btnAddElement') {
      this.fuctionAddElements();
    }
  }
  
  /* istanbul ignore next */
  fuctionAddElements() {
    this.getAllElements();
    $('#elementsModal').modal('show');
  }

  async changeAditionalElements(event) {
    const voltageControlElementService = this.voltageControlElementService;
    const voltageControlElementsModel = this.voltageControlElementsModel;
    const functionCreateVoltageControlElement = this.functionCreateVoltageControlElement;
    if (event !== null && event !== undefined) {
      await event.forEach(element => {
        voltageControlElementsModel.elementId = element.id;
        voltageControlElementsModel.elementName = element.value;
        voltageControlElementsModel.elementType = element.elementType;
        functionCreateVoltageControlElement(voltageControlElementService, voltageControlElementsModel);
      });
      setTimeout(() => {
        /* istanbul ignore next */
        if(!isNullOrUndefined(this.grid.renderModule)) {this.grid.refresh()}
        this.setVoltajeControl();
      }, 500);
    }
  }

  async functionCreateVoltageControlElement(voltageControlElementService, voltageControlElementsModel) {
    await voltageControlElementService.createVoltageControlElement(voltageControlElementsModel).then((data) => { });
  }

  async peticionDateEvent(data: any) {
    const rpt = await this.voltageControlElementService.createVoltageControlElement(data)
      .then((dataService) => { })
      .catch((error) =>{
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    return rpt;
  }

  rowSelected(arg: any) {
    this.voltageServiceEvent.changeElement(arg.data);
  }

  rowDeselected(arg: any) {
    this.voltageServiceEvent.rowDeselectAction(arg.data[0]);
    // this.voltageServiceEvent.rowDeselectAction(true);
  }

  doubleclick(arg: any) {
    if (this.auth.hasUserPermissions(environment.permissions.CV_CREAR_ACCION_DOBLECLICK_GRID)) { this.voltageServiceEvent.createNextAction(arg.rowData); }
  }

  searchByName(name: any) {
    this.grid.search(name);
  }

  /**
   * muestra tooltip segun tipo de elemento in grid
   * @param args obtiene evento mouseover in grid
   */
  mouseover(args) {
    if (args.target.classList.contains('icono-in-grid')) {
      let tooltipString = args.target.innerHTML.split('-');
      tooltipString = tooltipString[6].split('"');
      this.tooltip.content = tooltipString[0];
    }
  }
  /**
   * Agrega tipo de filtrado a compontente grid por columna
   * @param args captura eventos en grids
   */
  begin(args: any): void {
    if (args.requestType == "filtering" && !isNullOrUndefined(args.currentFilteringColumn)) {
      args.columns.forEach(col => { col.operator = 'contains'; });// set the “contains” operator for the columns  
    }
  }
  /**
   * deshabilita botones en la grid de elementos
   */
  
  disabledButtons() {
    if (!(this.auth.hasUserPermissions(environment.permissions.CV_AGREGAR_ELEMENTOS_GRID) && this.auth.hasUserPermissions(environment.permissions.CV_ELIMINAR_ELEMENTOS_GRID))) {
      this.grid.toolbarModule.enableItems(['btnAddElement'], false);
      this.grid.editSettings.allowDeleting = false;
    }
  }
}

