import { Component, OnInit, Input, Output, EventEmitter, AfterViewInit, ViewChild } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { TooltipComponent } from '@syncfusion/ej2-angular-popups'
import { AuthenticationService } from 'src/app/auth/authentication.service';
import Utilities from 'src/app/utils/utilities';

declare var require: any;
var $ = require('jquery');
@Component({
  selector: 'draggable-option-edit',
  templateUrl: './option.component.html',
  styleUrls: ['./option.component.css']
})
export class DraggableFooterOptionEditComponent implements OnInit, AfterViewInit {
  @Input() validated: any;
  @Input() flowStatus: any;
  @Input() agent: string;
  @Input() elements: Array<any>;
  @Input() index: number;
  @Input() action;
  @Input() typePanel;
  @Output() actionLockedModal = new EventEmitter();
  @Output() onDeleteAction = new EventEmitter();
  @Output() onValidateAction = new EventEmitter();
  @Output() changeAssociatedTime = new EventEmitter();
  @Output() priorAuthorizationWasClicked = new EventEmitter<boolean>();
  @Output() cloneAction = new EventEmitter();
  showButtonHiddenAction: boolean = true;

  @ViewChild('tooltip')
  public tooltip: TooltipComponent;
  user: object;
  permissionCopany: boolean = true;
  statusFlowCompare: string;
  statusActionCompareStatus:string = environment.type_values.statusEjecutadaAction;
  utilities = new Utilities();

  constructor(private auth: AuthenticationService) { }

  ngOnInit() {
    this.statusFlowCompare = environment.created;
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
    if (this.utilities.isNullOrUndefined(this.action.parentTimeActionId)) {
      $(`#asociatedTimeEmpty${this.action.order}`).css("display", "none");
      $(`#asociatedTimeFull${this.action.order}`).css("display", "inline");
    }
    else {
      $(`#asociatedTimeEmpty${this.action.order}`).css("display", "inline");
      $(`#asociatedTimeFull${this.action.order}`).css("display", "none");
    }
  }

  deleteAction() {
    this.onDeleteAction.emit(this.action);
  }

  validateAction(){
    this.onValidateAction.emit(this.action);
  }

  showModalAssociationTimes() {
    this.changeAssociatedTime.emit(this.index);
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
    if (!this.utilities.isNullOrUndefined(element)) { 
      this.permissionCopany = (this.user['companies'].companiaID == element.companyId);
      return this.permissionCopany;
    }
  }
}
