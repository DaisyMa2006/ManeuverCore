import { Component, OnInit, Input, Output, EventEmitter, ViewChild, ElementRef } from '@angular/core';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { ElementsService } from '../../api/services/sio/elements.service';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import Utilities from 'src/app/utils/utilities';
import { GridComponent } from '@syncfusion/ej2-angular-grids';
import { isNullOrUndefined } from '@syncfusion/ej2-base';

declare var require: any
var $ = require('jquery');
@Component({
  selector: 'subsystem',
  templateUrl: './subsystem.component.html',
  styleUrls: ['./subsystem.component.css']
})
export class SubsystemComponent implements OnInit {
  private sioAlert: any
  subsystems: Array<any> = [];
  selectedSubsystem: any = null;
  selectedElement: any;
  modalTitle: string;
  elements: Array<any> = [];
  validate: boolean = true;
  utilities = new Utilities();
  selectedGridElements:Array<any> = [];
  @Input() element: any;

  @Output() addSubsystemElement = new EventEmitter();

  @ViewChild('closeSubsystemModal') closeSubsystemModal: ElementRef;

  @ViewChild('grid')
  grid: GridComponent;

  public dataMessageSubsystems = {
    "message": '',
    "class": '',
    "visibility": false
  };

  constructor(private elementsService: ElementsService,
    private loadingScreenService: LoadingScreenService,
    private sioAlertService: SioAlertService,
    ) { 
      this.sioAlert = new sioAlertMessage(sioAlertService);
    }

  ngOnInit() {
    $('#partners').sortable({
      sort: true,
      pull: 'clone'
    })
    $('#elements').sortable({
      connectWith: '.partners',
      animation: 150,
      pull: 'clone',
      sort: true
    })
  }

  dragModal(elementId) {
    $('#subsystemsModal' + elementId).draggable({handle: ".modal-header"}); //Acciona drag a modal
  }

  show(elementId) {
    this.loadingScreenService.startLoading();
    $('#subsystemsModal'+ elementId).modal('show')
    this.getSubsystemsByElementId(this.element);
    this.validate = true;
    this.dragModal(elementId);
  }

  //#region Subsistemas
  getSubsystemsByElementId(element) {
    this.selectedSubsystem = null;
    this.modalTitle = "Subsistemas del elemento: " + element.description;
    this.selectedElement = element;
    this.elementsService.getSubsystems(element.id)
      .then((data) => {
        this.subsystems = data;
        if (this.subsystems.length == 1) {
          this.listSubsystemElements(this.subsystems[0]);
        }
        else if (this.subsystems.length == 0) {
          this.dataMessageSubsystems.visibility = true;
          this.dataMessageSubsystems.message = 'No se encontraron registros';
          this.dataMessageSubsystems.class = 'alert-warning';
        }
        this.loadingScreenService.stopLoading();
      })
      .catch((error) => {
        this.loadingScreenService.stopLoading();
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  listSubsystemElements(subsystem) {
    this.selectedSubsystem = subsystem;
    this.validate = false;
    this.selectedGridElements = [];
    if(!isNullOrUndefined(this.grid)){
      this.grid.clearSelection();
      this.grid.refresh();
    }    
  }

  insertSelectedElements() {
    this.loadingScreenService.startLoading(); // finaliza en el index
    this.selectedSubsystem.elements = this.selectedGridElements.length > 0 ? this.selectedGridElements : this.selectedSubsystem.elements;
    this.selectedSubsystem.elements.forEach(element => {
      if (!this.elements.some(e => e.elementId === element.id)) {
        this.elements.push({
          companyName: element.companyName,
          company: element.companyShortName,
          companyId: element.companyId,
          system: element.system,
          description: element.name,
          elementId: element.id,
          elementType: element.typeId,
          id: element.id,
          value: element.name
        });
      }
    });

    this.addSubsystemElement.emit(this.elements);
    this.closeSubsystemModal.nativeElement.click();
  }

  rowSelectOrDeselect() {
    this.selectedGridElements = this.grid.getSelectedRecords();
  }
}
