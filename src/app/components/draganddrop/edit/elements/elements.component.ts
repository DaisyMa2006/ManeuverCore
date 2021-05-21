import { Component, Input, Output, EventEmitter, ViewChild, AfterViewInit } from '@angular/core';
import { HistoricalComponent } from '../../../historical/historical.component';
import { TypicalComponent } from 'src/app/components/typical/typical.component';
import { SubsystemComponent } from 'src/app/components/subsystem/subsystem.component';
import { ConsignacionesModel } from 'src/app/model/consignaciones.model';
import { environment } from '../../../../../environments/environment'
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { ElementModel } from '../../../../model/element.model';

declare var require: any
var $ = require('jquery');
@Component({
  selector: 'draggable-elements-edit',
  templateUrl: './elements.component.html',
  styleUrls: ['./elements.component.css']
})
export class DraggableElementsEditComponent implements AfterViewInit {
  @Input() element: any;
  @Input() blockComponent;
  @Input() flowStatus;
  @Input() validated: any;
  @Input() consignment: Array<ConsignacionesModel>
  @Output() changeElementSelected = new EventEmitter();
  @Output() historicalsElements = new EventEmitter();
  @Output() typicalsElements = new EventEmitter();
  @Output() subsystemsElements = new EventEmitter();
  @Output() sendActionHistoricalsIndex = new EventEmitter();
  @Output() sendActionTypicalsIndex = new EventEmitter();
  @Output() sendDisabledButtonSaveAddIndex = new EventEmitter();
  @Input() elementsIndexDb: Array<ElementModel>;
  @ViewChild('historical', {static: false}) $historical: HistoricalComponent;
  @ViewChild('typical', {static: false}) $typical: TypicalComponent;
  @ViewChild('subsystem', {static: false}) $subsystem: SubsystemComponent;
  statusCompare: any;
  public dataMessage = {
    "message": '',
    "class": '',
    "visibility": false
  };

  activeCard: boolean = true;

  constructor(
    private auth: AuthenticationService) { }

  ngOnInit() {
    this.statusCompare = (this.flowStatus == environment.approved || this.flowStatus == environment.inaction) ? true : false;
  }

  ngAfterViewInit() {
  }

  hasPermission(permission): boolean {
    return this.auth.hasUserPermissions(permission);
  }

  hasRole(role): boolean {
    return this.auth.hasUserRoles(role);
  }

  selected(index) {
    this.element.selected = !this.element.selected;
    this.changeElementSelected.emit(index);
  }

  /* istanbul ignore next */
  showHistorical() {
    this.$historical.show(this.element.id);
  }

  receiveHistoricalsElements(event) {
    this.historicalsElements.emit(event);
  }

  /* istanbul ignore next */
  showTypical() {
    this.$typical.show(this.element.id);
  }

  receiveTypicalsElements(event) {
    this.typicalsElements.emit(event);
  }

  /* istanbul ignore next */
  showSubsystems() {
    this.$subsystem.show(this.element.id);
  }

  receiveSubsystemsElements(event) {
    this.subsystemsElements.emit(event);
  }

  receiveActionsHistoricalsIndex(event) {
    this.sendActionHistoricalsIndex.emit(event)
  }

  receiveActionsTypicalsIndex(event) {
    this.sendActionTypicalsIndex.emit(event)
  }

  disabledButtonSaveAddIndex(event) {
    this.sendDisabledButtonSaveAddIndex.emit(event)
  }
}
