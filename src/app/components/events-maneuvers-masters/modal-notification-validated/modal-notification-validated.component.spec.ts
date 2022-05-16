import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { AuthenticationService } from '@auth/authentication.service';
import { environment } from '@environments/environment';
import { ExceptionLogBitacoraService } from '@services/sio/exception-log-bitacora.service';
import { ManeuversService } from '@services/sio/maneuvers.service';
import { ConsignamentsMocks } from '@utils/mocks/consignmentsMocks';
import { actionsError } from '@utils/mocks/flowAutomaticMock';
import { BitacoraControllerServiceMock } from '@utils/mocks/servicesMock/bitacoraMockService';

import { ModalNotificationValidatedComponent } from './modal-notification-validated.component';

describe('ModalNotificationValidatedComponent', () => {
  let component: ModalNotificationValidatedComponent;
  let fixture: ComponentFixture<ModalNotificationValidatedComponent>;
  let maneuversService: ManeuversService;
  let consignamentsMocks = new ConsignamentsMocks();

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalNotificationValidatedComponent ],
      imports: [
        RouterTestingModule,
        HttpModule,
        HttpClientTestingModule,
      ],
      providers: [
        ManeuversService,
        AuthenticationService,
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalNotificationValidatedComponent);
    maneuversService = TestBed.get(ManeuversService);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show modal', () => {
    spyOn(component, 'setDataActionsError').and.returnValue(Promise.resolve());
    component.modalValidated = jasmine.createSpyObj('modalValidated', ['show']);
    component.showModal('Mensaje de prueba', actionsError);
    expect(component.setDataActionsError).toHaveBeenCalled();
  });

  it('should test setDataActionsError method when the panel is consignment', () => {
    spyOn(maneuversService, 'get').and.returnValue(Promise.resolve(consignamentsMocks.loadConsignamentMock().slice()))
    component.setDataActionsError(JSON.parse(JSON.stringify(actionsError)));
    expect(component).toBeTruthy();
  });

  it('should test setDataActionsError method when the panel is consignment 1', () => {
    spyOn(maneuversService, 'get').and.returnValue(Promise.resolve(consignamentsMocks.loadConsignamentMock().slice()))
    let actionsErrors = JSON.parse(JSON.stringify(actionsError));
    actionsErrors[0].flow = undefined;
    component.setDataActionsError(actionsErrors);
    expect(component).toBeTruthy();
  });

  it('should test setDataActionsError method when the panel is event', () => {
    let actionsErrors = JSON.parse(JSON.stringify(actionsError));
    actionsErrors[0].originPanel = environment.actionOriginPanelIdEvents;
    component.setDataActionsError(actionsErrors);
    expect(component).toBeTruthy();
  });
  
  it('should test setDataActionsError method when the panel is event 1', () => {
    let actionsErrors = JSON.parse(JSON.stringify(actionsError));
    actionsErrors[0].originPanel = environment.actionOriginPanelIdEvents;
    actionsErrors[0].flow = undefined;
    component.setDataActionsError(actionsErrors);
    expect(component).toBeTruthy();
  });

  it('should test setDataActionsError method when the panel is voltage', () => {
    let actionsErrors = JSON.parse(JSON.stringify(actionsError));
    actionsErrors[0].originPanel = environment.actionOriginPanelIdVoltageControl;
    actionsErrors[0].flow = undefined;
    component.setDataActionsError(actionsErrors);
    expect(component).toBeTruthy();
  });

  it('should test setDataActionsError method when the panel is voltage', () => {
    let actionsErrors = JSON.parse(JSON.stringify(actionsError));
    actionsErrors[0].originPanel = environment.actionOriginPanelIdHistorical;
    actionsErrors[0].flow = undefined;
    component.setDataActionsError(actionsErrors);
    expect(component).toBeTruthy();
  });

  it('should test setDataActionsError method when the panel is voltage', () => {
    let actionsErrors = JSON.parse(JSON.stringify(actionsError));
    actionsErrors[0].originPanel = environment.actionOriginPanelIdGeneration;
    actionsErrors[0].flow = undefined;
    component.setDataActionsError(actionsErrors);
    expect(component).toBeTruthy();
  });

  it('should close modal', () => {
    component.modalValidated = jasmine.createSpyObj('modalValidated', ['hide']);
    component.closeModal();
    expect(component.modalValidated.hide).toHaveBeenCalled();
  });
});
