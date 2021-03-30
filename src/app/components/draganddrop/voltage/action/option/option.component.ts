import { Component, Input, Output, EventEmitter } from '@angular/core';
import { SessionStorageService } from '../../../../../api/services/session-storage.service'
import { DragManeuverServiceEvent } from '../../../../../events/drag-maneuver.service.Event'
import { environment } from '../../../../../../environments/environment'
import { AuthenticationService } from './../../../../../auth/authentication.service';
import { ActionsModel } from 'src/app/model/Actions.model';

@Component({
  selector: 'option-action-voltage',
  templateUrl: './option.component.html',
  styleUrls: ['./option.component.css']
})
export class OptionComponent {
  @Input() validated: Array<any>;
  @Input() action: ActionsModel;
  @Input() agent: string;
  @Input() elements: Array<any>;
  @Input() index: number;
  @Output() cloneAction = new EventEmitter();
  @Output() onDeleteAction = new EventEmitter();
  @Output() onEditAction = new EventEmitter();
  @Output() changeAssociatedTime = new EventEmitter();

  constructor(private sessionStorageService: SessionStorageService,
    private dragManeuverServiceEvent: DragManeuverServiceEvent,
    private auth: AuthenticationService
  ) { }

  deleteAction() {
    this.onDeleteAction.emit(this.index);
  }

  showModalAssociationTimes() {
    this.changeAssociatedTime.emit(this.index);
  }
  editAction() {
    this.onEditAction.emit(this.index);
  }
  clone() {
    this.cloneAction.emit(this.index);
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
}
