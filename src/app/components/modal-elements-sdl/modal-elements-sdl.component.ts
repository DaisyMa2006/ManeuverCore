import { Component, EventEmitter, Input, OnInit, Output, ViewChild, OnChanges, SimpleChanges } from '@angular/core';
import { FilterEventArgs, GridComponent, SelectionSettingsModel } from '@syncfusion/ej2-angular-grids';
import { LoadingScreenService } from '@services/sio/loading-screen.service';

import { DialogComponent, TooltipComponent } from '@syncfusion/ej2-angular-popups';
import convertString from '@utils/utilities';
import { FollowUpSdlService } from '../../api/services/sio/follow-up-sdl.service';
import { environment } from '@environments/environment';
import { element } from 'protractor';



@Component({
  selector: 'app-modal-elements-sdl',
  templateUrl: './modal-elements-sdl.component.html',
  styleUrls: ['./modal-elements-sdl.component.scss']
})
export class ModalElementsSdlComponent implements OnInit {

  public widthModalElements = '80%';
  public animationSettingElements = { effect: 'None' };
  public showCloseIconElements = true;
  public position: object = { X: 'center', Y: 'top' };
  public isModalElements = true;
  public titleModal = 'Agregar elementos del SDL manualmente';

  utilities = new convertString();

  @Input() callPage;
  @Input() agentList;
  @Output() addingElements = new EventEmitter();
  @Input() existingElements: any[] = [];

  @ViewChild('tooltip') public tooltip: TooltipComponent;
  @ViewChild('modalElementsSdl', { static: false }) public modalElements: DialogComponent;
  @ViewChild('gridElements') public grid: GridComponent;

  pageSettings;
  filterSettings;
  filterData;
  selectionSettings: SelectionSettingsModel;
  elementAsociated;
  allElementsInDB: Array<any>;
  elementsSelected: Array<any> = [];
  descriptionMessage: string = '';
  valueElementManual: string = '';
  agentMessage: string = '';
  elementMessage: string = '';
  agentId: string = null;
  agentShortName: string = '';
  isInsertDisabled: boolean = true;
  elementSdlId: string = null;
  lastSdlId: string = null;
  noResults: boolean = false;
  shouldShowColumn: boolean = false;
  shouldHideColumn: boolean = false;
  pendingColumnUpdate: boolean = false;
  agentListLocal: any[] = [];


  constructor(private followUpSdlService: FollowUpSdlService,
    private loadingService: LoadingScreenService) {

  }


  ngOnInit(): void {
    this.filterSettings = { mode: 'Immediate', immediateModeDelay: 500 };
    this.selectionSettings = { persistSelection: true, type: 'Multiple', checkboxOnly: true };
    this.agentId = this.agentList;
  }

ngOnChanges(changes: SimpleChanges): void {
  if (changes.agentList && Array.isArray(this.agentList)) {

    const listaLimpia = this.agentList
      // quitar null/undefined/vacíos
      .filter(a => a && (a.value || a.name))

      // normalizar estructura
      .map(a => ({
        id: a.id,
        value: a.value ?? a.name
      }))

    this.agentListLocal = [
      { id: 'Desconocido', value: 'Desconocido' },
      ...listaLimpia
    ];
  }
}

  clearGrid() {
    this.grid.pageSettings.currentPage = 1;
    this.grid.clearSelection();
    this.grid.clearFiltering();
  }

  showModalSdl() {
    this.allElementsInDB = localStorage.getItem('allElementsSdl') ? JSON.parse(localStorage.getItem('allElementsSdl')) : [];
    this.isInsertDisabled = true;
    this.modalElements.width = '900px';
    this.modalElements.show();
  }



  closeModal() {

    this.clearGrid();

    this.valueElementManual = '';
    this.agentId = '';
    this.agentShortName = '';
    this.elementsSelected = [];
    this.noResults = false;
    const col = this.grid.getColumnByField('elementCompanyShortName');

    if (col) {
      col.visible = this.noResults;
      this.grid.refreshColumns();
    }
    this.elementMessage = '';
    this.agentMessage = '';
    this.modalElements.hide();
  }

  actionComplete(args: FilterEventArgs): void {


    if (args.requestType === 'filtering' || args.requestType === 'paging') {
      this.filterData = this.grid.currentViewData;
    }

    if (args.requestType === 'filtering') {
      const filter = args.currentFilterObject;

      if (filter && filter.field === 'elementName') {
        const texto = filter.value;
        // Guarda el valor manual
        this.valueElementManual = String(texto ?? '');
        const resultados = this.grid?.currentViewData || [];
        const nuevoEstado = resultados.length === 0;
        if (this.noResults !== nuevoEstado) {
          this.noResults = nuevoEstado;
          this.pendingColumnUpdate = true;
        }
        this.validateData();
      }
    }
  }

  dataBound(): void {

    if (this.pendingColumnUpdate) {
      const col = this.grid.getColumnByField('elementCompanyShortName');

      if (col) {
        if (this.shouldHideColumn) {
          col.visible = false;
        }
        if (this.shouldShowColumn) {
          col.visible = true;
        }
        this.grid.refreshColumns();
      }
      this.pendingColumnUpdate = false;
    }
  }

  onChangeElementSdl(event) {
    this.valueElementManual = event.target.value;
    this.descriptionMessage = '';
    this.validateData();
  }

  onChangeAgent(event) {
    if (!this.utilities.isNullOrUndefined(event.itemData)) {
      this.agentId = event.itemData.id;
      this.agentShortName = event.itemData.value;
      this.agentMessage = '';
      this.validateData();
    } else {
      this.agentId = '';
    }
  }


  validateData() {
    this.agentMessage = '';
    this.elementMessage = '';
    this.isInsertDisabled = true;

    const existElementMaster = this.existingElements.some(el =>
      (el.elementName ?? el.name)?.toLowerCase() === this.valueElementManual?.toLowerCase()
    );

    this.shouldHideColumn = false;
    this.shouldShowColumn = false;

    if (existElementMaster) {
      this.shouldHideColumn = true;
      this.elementMessage = 'El elemento escrito ya existe en la lista de elementos asociados para guardar.';
      this.pendingColumnUpdate = true;
      return;
    }

    if (this.noResults && this.agentId.length === 0) {
      this.shouldShowColumn = true;
      this.agentMessage = 'El elemento escrito no existe en la lista. Debe seleccionar un agente para crearlo.';
      this.pendingColumnUpdate = true;
      return;
    }

    // Si es manual, debe tener agente
    if (this.agentId != null) {
      this.agentMessage = '';
      this.elementMessage = '';
    }

    // Caso válido
    this.isInsertDisabled = false;


  }

  async addElement() {
    let elementsToInsert: Array<any> = [];

    if (this.elementsSelected && this.elementsSelected.length > 0) {
      this.elementsSelected.forEach(element => {
        const normalized = this.normalizeElement(element);
        elementsToInsert.push(normalized);
      });
    }

    if (this.valueElementManual != '' && this.agentId != '') {

      const newElementRaw = {
        id: await this.generateIdSdl(),
        elementName: this.valueElementManual
      };

      const newElement = this.normalizeElement(newElementRaw);

      elementsToInsert.push(newElement);
    }

    this.closeModal();
    this.addingElements.emit(elementsToInsert);
  }

  async generateIdSdl(): Promise<string> {

    const lastBdId = await this.followUpSdlService.getSdlId();
    const sdlFormat = environment.ElementSDLFormat;
    let newId = '';

    const lastappSdl = this.lastSdlId ? parseInt(this.lastSdlId.replace('Sdl', ''), 10) : 0;
    const numberPart = lastBdId ? parseInt(lastBdId.replace('Sdl', ''), 10) : 0;
    let nextNumber: number;

    if (lastBdId === null && lastappSdl === 0) {
      nextNumber = 1;
    } else if (numberPart > lastappSdl) {
      nextNumber = numberPart + 1;
    } else {
      nextNumber = lastappSdl + 1;
    }

    newId = `${sdlFormat}${nextNumber.toString().padStart(4, '0')}`;
    this.lastSdlId = newId;
    this.updateTableSdl();
    return newId;
  }

  normalizeElement(element: any) {
    return {
      id: element.elementId ?? element.id,
      elementName: element.elementName ?? element.name,
      Name: element.elementName ?? element.name,
      system: element.system ?? 'SDL',
      typeId: element.typeId ?? 'SDL',
      companyName: element.companyName ?? this.agentShortName,
      elementCompanyShortName: element.elementCompanyShortName ?? this.agentShortName,
      CompanyShortName: element.elementCompanyShortName ?? this.agentShortName,
    };
  }

  deleteObject(element: string) {
    this.loadingService.startLoading();
    this.followUpSdlService.DeleteInformationSDL(element).then(() => {
      this.updateTableSdl();
    });
  }

  updateObject() {

  }

  updateTableSdl() {
    this.followUpSdlService.getAllSdl().subscribe(data => {
      localStorage.setItem('allElementsSdl', JSON.stringify(data?.length ? data : []));
      this.allElementsInDB = data;
      this.loadingService.stopLoading();
    });
  }

  begin(args: any): void {
    if (args.requestType === 'filtering' && !this.utilities.isNullOrUndefined(args.currentFilteringColumn)) {
      args.columns.forEach(col => {
        col.operator = col.field !== 'typeId' ? 'contains' : 'startswith';
      });
    }
  }

  headerCellInfoDesact(args: any) {
    if (!this.callPage) {
      // tslint:disable-next-line:no-unused-expression
      args.node.getElementsByClassName('e-checkbox-wrapper')[0] && args.node.getElementsByClassName('e-checkbox-wrapper')[0].remove();
    }


  }

  mouseover(args) {
    if (args.target.classList.contains('icono-in-grid')) {
      let tooltipString = args.target.innerHTML.split('-');
      tooltipString = tooltipString[6].split('"');
      this.tooltip.content = tooltipString[0];
    }
  }

  rowSelectedOrDeselected() {
    this.elementsSelected = this.grid.getSelectedRecords();
    this.validateData();
  }



}
