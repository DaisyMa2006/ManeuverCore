import { Component, OnInit, Input, Output, EventEmitter, OnChanges, ViewChild, SimpleChange, SimpleChanges } from '@angular/core';
import { ActionsModel } from '../../../../model/Actions.model'
import Utils from '../../../../utils/utils'
import { DraggableContentBodyEditComponent } from '../body/body.component';
import { TypeValueModel } from 'src/app/model/TypeValue';
import { environment } from 'src/environments/environment';
import Utilities from 'src/app/utils/utilities';

@Component({
  selector: 'draggable-content-edit',
  templateUrl: './content.component.html',
  styleUrls: ['./content.component.css']
})
export class DraggableContentEditComponent implements OnInit, OnChanges {
  @Input() action: ActionsModel;
  @Input() flowStatus: any;
  @Input() elementsType: any;
  @Input() clone: any;
  @Input() elements: Array<any>;
  @Input() allElementsInDb: Array<any>;
  @Input() systemsInDb: Array<any>;
  @Input() validated: any;
  @Input() consignmentsList;
  @Input() typePanel;
  @Input() matrixActionCause;
  @Input() matrixDetailedCausesSystems;
  @Input() causesActivedByPanel;
  @Input() actions: Array<ActionsModel>;
  @Input() detailedCausesActived: Array<any>;
  @Input() detailedCauses: Array<TypeValueModel>;
  @Input() additionalFieldsArray;
  @Input() hiddenActionFilter: boolean;
  @Input() blockComponent;
  @Input() checkValidationTime: boolean;
  @Input() isEditing: boolean;
  @Input() isCreatedStatus: boolean;
  @Input() allAdditionalFields;
  @Input() dataEvent: any;
  @Output() actionLocked = new EventEmitter();
  @Output() changeStartDate = new EventEmitter();
  @Output() changeElement = new EventEmitter();
  @Output() changeTransition = new EventEmitter();
  @Output() onDeleteAction = new EventEmitter();
  @Output() onValidateAction = new EventEmitter();
  @Output() onEditAction = new EventEmitter();
  @Output() priorAuthorizationWasClickedContent = new EventEmitter();
  @Output() changeAssociatedTime = new EventEmitter();
  @Output() changeInstructionTime = new EventEmitter();
  @Output() changeOccurrenceTime = new EventEmitter();
  @Output() changeConfirmationTime = new EventEmitter();
  @Output() cloneAction = new EventEmitter();
  @Output() restoredAction = new EventEmitter();
  @Output() changeShowOptionButton = new EventEmitter();
  @Output() changeContentEmit = new EventEmitter();
  @Output() changeAvailability = new EventEmitter();
  @Output() openModalAdditionalFieldsConsignment = new EventEmitter();
  @Output() openModalVerificationNoteEvent = new EventEmitter();
  @Output() additionalFieldsEmit = new EventEmitter();
  @Output() updateCneZone = new EventEmitter();
  @Output() selectedOnAction = new EventEmitter();

  @ViewChild(DraggableContentBodyEditComponent) $body: DraggableContentBodyEditComponent;

  date = new Date();
  utils
  rol
  hideAction: boolean = false;
  actionOpacity: boolean = false;
  private createUtils;
  stylefilecss = false;
  stylefilecssValidated = false;
  utilities = new Utilities();

  constructor() {
    this.utils = new Utils();
  }

  ngOnInit() {
    if (this.action.hidden) {
      this.actionOpacity = true;
    }
    else {
      this.actionOpacity = false;
    }

    if(this.action.statusTypeId == environment.type_values.statusEnEjecucionAction){
      this.stylefilecss = true;
    }
    else if (this.action.statusTypeId == environment.type_values.statusValidatedAction){
      this.stylefilecssValidated = true;
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    let value: SimpleChange = changes.hiddenActionFilter;
    if (value != undefined) {
      if (value.currentValue) {
        this.hideAction = this.action.hidden
      }
      else {
        this.hideAction = false;
      }
    }
    if ((parseInt(this.action.position, 10) == this.actions.length - 1) || (!this.utilities.isNullOrUndefined(this.actions.find(item => item.selected)))) {
      this.changeContent();
    }
  }

  changeContent(){
    setTimeout(() => {
      this.changeContentEmit.emit();
    }, 500);
  }

  valueChangeStartDate(event) {
    this.changeStartDate.emit(event);
  }

  valueChangeElement(event) {
    this.changeElement.emit(event);
  }

  valueChangeTransition(event) {
    this.changeTransition.emit(event);
  }

  priorAuthorization(event) {
    this.action.withPriorAuthorization = event;
    this.priorAuthorizationWasClickedContent.emit();
  }

  restoredActionDeleted(event) {
    this.restoredAction.emit(event);
  }

  cloneActionDrag(event) {
    this.cloneAction.emit(event)
  }

  deleteAction(event) {
    this.onDeleteAction.emit(event);
  }

  validateAction(event) {
    this.onValidateAction.emit(event);
  }

  editAction(event) {
    this.onEditAction.emit(event);
  }

  agent(elementId) {
    let element = this.elements.find(item => item.elementId == elementId);
    return element != undefined ? element.company : '';
  }

  valueChangeAssociatedTime(event) {
    this.changeAssociatedTime.emit(event);
  }

  valueChangeInstructionTime(event) {
    this.changeInstructionTime.emit(event);
  }

  valueChangeOccurrenceTime(event) {
    this.changeOccurrenceTime.emit(event);
  }

  valueChangeConfirmationTime(event) {
    this.changeConfirmationTime.emit(event);
  }

  /* istanbul ignore next */
  valueChangeErrorTime(event) {
    this.$body.$error.onError(event);
  }

  /* istanbul ignore next */
  valueCleanErrorTime(event) {
    this.$body.$error.clean();
  }
  additionalFieldsDataEmit(event) {
    this.additionalFieldsEmit.emit(event);
  }

  actionLockedModal(event) {
    this.actionLocked.emit(event);
  }

  onChangeAvailability() {
    this.changeAvailability.emit();
  }

  openModalAdditionalFieldsConsignmentEvent(dataModal) {
    this.openModalAdditionalFieldsConsignment.emit(dataModal);
  }

  openModalVerificationNote(action) {
    this.openModalVerificationNoteEvent.emit(action);
  }

  updateCneZoneEvent(action) {
    this.updateCneZone.emit(action);
  }

  selectedOnActionEvent(action) {
    this.selectedOnAction.emit(action);
  }
}
