import { Component, OnInit, Input, Output, EventEmitter, AfterViewInit, ViewChild } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { TooltipComponent } from '@syncfusion/ej2-angular-popups'
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { isNullOrUndefined } from 'util';

declare var require: any;
var $ = require('jquery');
@Component({
  selector: 'draggable-option-edit',
  templateUrl: './option.component.html',
  styleUrls: ['./option.component.css']
})
export class DraggableFooterOptionEditComponent implements OnInit, AfterViewInit {
  @Input() validated: Array<any>;
  @Input() flowStatus: any;
  @Input() agent: string;
  @Input() elements: Array<any>;
  @Input() index: number;
  @Input() action;
  @Input() typePanel;
  @Output() actionLockedModal = new EventEmitter();
  @Output() onDeleteAction = new EventEmitter();
  @Output() onEditAction = new EventEmitter();
  @Output() changeAssociatedTime = new EventEmitter();
  @Output() priorAuthorizationWasClicked = new EventEmitter<boolean>();
  @Output() cloneAction = new EventEmitter();
  showButtonHiddenAction: boolean = true;

  @ViewChild('tooltip')
  public tooltip: TooltipComponent;
  user: object;
  permissionCopany: boolean = true;
  statusFlowCompare: string;
  statusActionCompare: { inaction: string; ejecutada: string; created: string; approved: string; cancelado: string; };

  constructor(private auth: AuthenticationService) { }

  ngOnInit() {
    this.statusFlowCompare = environment.created;
    this.statusActionCompare = { 
      'inaction': environment.type_values.statusEnEjecucionAction,
      'ejecutada': environment.type_values.statusEjecutadaAction,
      'created': environment.type_values.statusCreateAction,
      'approved': environment.type_values.statusApprovedAction,
      'cancelado': environment.type_values.statusCanceladoAction
      };
    this.user = this.auth.user();//obtiene la información de loggin del usuario
  }

  ngAfterViewInit() {
    this.setAsociatedTimeButton();
    $(`#withPriorAuthorization${this.action.index}`).prop('checked', this.action.withPriorAuthorization);
  }
  //Valida roles, permisos y obtiene los permisos logeados
  get permissions() {
    return environment.permissions
  }
  hasPermission(permission): boolean {
    return this.auth.hasUserPermissions(permission);
  }

  hasRole(role): boolean {
    return this.auth.hasUserRoles(role);
  }
  //Fin de roles,permisos
  setAsociatedTimeButton() {
    if (isNullOrUndefined(this.action.parentTimeActionId)) {
      $(`#asociatedTimeEmpty${this.action.order}`).css("display", "none");
      $(`#asociatedTimeFull${this.action.order}`).css("display", "inline");
    }
    else {
      $(`#asociatedTimeEmpty${this.action.order}`).css("display", "inline");
      $(`#asociatedTimeFull${this.action.order}`).css("display", "none");
    }
  }

  deleteAction() {
    this.tooltip.close();
    this.onDeleteAction.emit(this.action);
  }

  showModalAssociationTimes() {
    this.changeAssociatedTime.emit(this.index);
  }

  editAction() {
    if (this.validateCompany() || this.hasPermission(environment.permissions.MANEUVER_EDITAR_TIEMPOS)) { this.onEditAction.emit(this.index); }
  }

  clone() {
    this.cloneAction.emit(this.index);
  }

  hiddenAction(status) {
    this.action.hidden = status;
  }

  priorAuthorization() {
    if ($(`#withPriorAuthorization${this.index}`).is(":checked")) {
      this.priorAuthorizationWasClicked.emit(true);
    }
    else {
      this.priorAuthorizationWasClicked.emit(false);
    }
  }

  showLockActionModal() {
    this.actionLockedModal.emit(this.index);
  }
  //Valida si el elemento pertenece al agente logueado
  validateCompany() {
    let element = this.elements.find(item => item.id == this.action.elementId)
    if (!isNullOrUndefined(element)) {
      //validación de edición de tiempos solo si el agente del usuario logueado es igual al agente del elemento
      this.permissionCopany = !isNullOrUndefined(this.user['companies'].find(item => item.companiaID == element.companyId)) ? true : false;
      return this.permissionCopany;
    }
  }
}
