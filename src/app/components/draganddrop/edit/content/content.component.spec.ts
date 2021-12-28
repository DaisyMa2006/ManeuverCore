import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { DraggableContentEditComponent } from './content.component';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA, SimpleChanges, SimpleChange } from '@angular/core';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpModule } from '@angular/http';
import { actionsMock } from '@mocks/actionsMock';
import { elementsMock } from '@mocks/elementsMock';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { environment } from '@environments/environment';

describe('ContentComponent', () => {
  let component: DraggableContentEditComponent;
  let fixture: ComponentFixture<DraggableContentEditComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        DraggableContentEditComponent 
      ],
      imports: [
        RouterTestingModule,
        HttpModule,
      ],
      providers: [
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DraggableContentEditComponent);
    component = fixture.componentInstance;
    component.action = actionsMock[0];
    component.elements = elementsMock;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call ngOnInit', () => {
    component.action = actionsMock[0];
    component.action.statusTypeId = environment.type_values.statusEnEjecucionAction;
    component.action.hidden = true;
    spyOn(component, 'ngOnInit').and.callThrough();
    component.ngOnInit();
    fixture.detectChanges();
    expect(component.ngOnInit).toHaveBeenCalled();
  });

  it('should call ngOnInit with state validated', () => {
    component.action = actionsMock[0];
    component.action.statusTypeId = environment.type_values.statusValidatedAction;
    component.action.hidden = true;
    spyOn(component, 'ngOnInit').and.callThrough();
    component.ngOnInit();
    fixture.detectChanges();
    expect(component.ngOnInit).toHaveBeenCalled();
  });

  it('should call ngOnChanges', () => {
    component.actions = actionsMock;
    component.actions[0].selected = true;
    spyOn(component, 'ngOnChanges').and.callThrough();
    component.ngOnChanges({
      hiddenActionFilter: new SimpleChange(null, null, true)
    });
    fixture.detectChanges();
    expect(component.ngOnChanges).toHaveBeenCalled();
  });

  it('should call ngOnChanges with value', () => {
    component.actions = actionsMock;
    component.actions[0].selected = true;
    spyOn(component, 'ngOnChanges').and.callThrough();
    component.ngOnChanges({
      hiddenActionFilter: new SimpleChange(null, 'any', true)
    });
    fixture.detectChanges();
    expect(component.ngOnChanges).toHaveBeenCalled();
  });

  it('should emit valueChangeStartDate', () => {
    spyOn(component.changeStartDate, 'emit');
    component.valueChangeStartDate({});
    expect(component.changeStartDate.emit).toHaveBeenCalledWith({});
  });

  it('should emit valueChangeElement', () => {
    spyOn(component.changeElement, 'emit');
    component.valueChangeElement({});
    expect(component.changeElement.emit).toHaveBeenCalledWith({});
  });

  it('should emit valueChangeTransition', () => {
    spyOn(component.changeTransition, 'emit');
    component.valueChangeTransition({});
    expect(component.changeTransition.emit).toHaveBeenCalledWith({});
  });

  it('should emit priorAuthorization', () => {
    spyOn(component.priorAuthorizationWasClickedContent, 'emit');
    component.priorAuthorization(false);
    expect(component.priorAuthorizationWasClickedContent.emit).toHaveBeenCalled();
  });

  it('should emit restoredActionDeleted', () => {
    spyOn(component.restoredAction, 'emit');
    component.restoredActionDeleted({});
    expect(component.restoredAction.emit).toHaveBeenCalledWith({});
  });

  it('should emit cloneActionDrag', () => {
    spyOn(component.cloneAction, 'emit');
    component.cloneActionDrag({});
    expect(component.cloneAction.emit).toHaveBeenCalledWith({});
  });

  it('should emit deleteAction', () => {
    spyOn(component.onDeleteAction, 'emit');
    component.deleteAction({});
    expect(component.onDeleteAction.emit).toHaveBeenCalledWith({});
  });

  it('should emit validateActio', () => {
    spyOn(component.onValidateAction, 'emit');
    component.validateAction({});
    expect(component.onValidateAction.emit).toHaveBeenCalled();
  });

  it('should emit editAction', () => {
    spyOn(component.onEditAction, 'emit');
    component.editAction({});
    expect(component.onEditAction.emit).toHaveBeenCalledWith({});
  });

  it('should return element when the element is in the array of elements', () => {
    component.elements = JSON.parse(JSON.stringify(elementsMock));
    let company = component.agent('Beq0376');
    expect(company).toEqual('INTERCOLOMBIA');
  });

  it('should emit valueChangeAssociatedTime', () => {
    spyOn(component.changeAssociatedTime, 'emit');
    component.valueChangeAssociatedTime({});
    expect(component.changeAssociatedTime.emit).toHaveBeenCalled();
  });

  it('should emit valueChangeInstructionTime', () => {
    spyOn(component.changeInstructionTime, 'emit');
    component.valueChangeInstructionTime({});
    expect(component.changeInstructionTime.emit).toHaveBeenCalledWith({});
  });

  it('should emit valueChangeOccurrenceTime', () => {
    spyOn(component.changeOccurrenceTime, 'emit');
    component.valueChangeOccurrenceTime({});
    expect(component.changeOccurrenceTime.emit).toHaveBeenCalledWith({});
  });

  it('should emit valueChangeConfirmationTime', () => {
    spyOn(component.changeConfirmationTime, 'emit');
    component.valueChangeConfirmationTime({});
    expect(component.changeConfirmationTime.emit).toHaveBeenCalledWith({});
  });

  it('should emit additionalFieldsDataEmit', () => {
    spyOn(component.additionalFieldsEmit, 'emit');
    component.additionalFieldsDataEmit({});
    expect(component.additionalFieldsEmit.emit).toHaveBeenCalledWith({});
  });

  it('should emit actionLockedModal', () => {
    spyOn(component.actionLocked, 'emit');
    component.actionLockedModal({});
    expect(component.actionLocked.emit).toHaveBeenCalledWith({});
  });

  it('should emit onChangeAvailability', () => {
    spyOn(component.changeAvailability, 'emit');
    component.onChangeAvailability();
    expect(component.changeAvailability.emit).toHaveBeenCalled();
  });

  it('should emit openModalAdditionalFieldsConsignmentEvent', () => {
    spyOn(component.openModalAdditionalFieldsConsignment, 'emit');
    component.openModalAdditionalFieldsConsignmentEvent({});
    expect(component.openModalAdditionalFieldsConsignment.emit).toHaveBeenCalledWith({});
  });

  it('should emit openModalVerificationNoteEvent', () => {
    spyOn(component.openModalVerificationNoteEvent, 'emit');
    component.openModalVerificationNote({});
    expect(component.openModalVerificationNoteEvent.emit).toHaveBeenCalledWith({});
  });

  it('should emit updateCneZone', () => {
    spyOn(component.updateCneZone, 'emit');
    component.updateCneZoneEvent({});
    expect(component.updateCneZone.emit).toHaveBeenCalled();
  });

  it('should emit selectedOnAction', () => {
    spyOn(component.selectedOnAction, 'emit');
    component.selectedOnActionEvent({});
    expect(component.selectedOnAction.emit).toHaveBeenCalled();
  });
});
