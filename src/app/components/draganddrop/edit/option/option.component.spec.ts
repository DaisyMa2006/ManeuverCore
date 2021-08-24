import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { DraggableFooterOptionEditComponent } from './option.component';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpModule } from '@angular/http';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { actionsMock } from '@mocks/actionsMock';
import { environment } from 'src/environments/environment';
import { elementsMock } from '@mocks/elementsMock';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';

describe('OptionComponent', () => {
  let component: DraggableFooterOptionEditComponent;
  let fixture: ComponentFixture<DraggableFooterOptionEditComponent>;
  let service: AuthenticationService;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        DraggableFooterOptionEditComponent,
        AssetUrlPipe 
      ],
      imports: [
        RouterTestingModule,
        HttpModule,
      ],
      providers: [
        AuthenticationService,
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
    service = TestBed.get(AuthenticationService);
    service.user = () => {      
      return { id: 1, name: "Pepito", roles: [], companies: []};
    };
    fixture = TestBed.createComponent(DraggableFooterOptionEditComponent);
    component = fixture.componentInstance;
    component.action = actionsMock[0];
    component.validated = []
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should get permission', () => {
    let permissions = component.permissions;
    expect(permissions).toBeDefined();
  });

  it('should test hasPermission method', () => {
    spyOn(service, "hasUserPermissions").and.returnValue(true);
    component.hasPermission(environment.permissions.AGRUPAR_CONSIGNACIONES);
    expect(service.hasUserPermissions).toHaveBeenCalled();
  });

  it('should validate role', () => {
    spyOn(service, "hasUserRoles").and.returnValue(true);
    component.hasRole(environment.rolEditFlow);
    expect(service.hasUserRoles).toHaveBeenCalled();
  });

  it('should test setAsociatedTimeButton method', () => {
    component.action = JSON.parse(JSON.stringify(actionsMock[0]));
    component.action.parentTimeActionId = '';
    component.setAsociatedTimeButton();
    expect(component).toBeTruthy();
  });

  it('should emit data action when delete action', () => {
    spyOn(component.onDeleteAction, 'emit');
    component.tooltip.close = function() {};
    component.deleteAction();
    expect(component.onDeleteAction.emit).toHaveBeenCalledWith(component.action);
  });

  it('should emit data when showModalAssociationTimes', () => {
    spyOn(component.changeAssociatedTime, 'emit');
    component.showModalAssociationTimes();
    expect(component.changeAssociatedTime.emit).toHaveBeenCalledWith(component.index);
  });

  it('should emit data when edit action', () => {
    spyOn(component.onEditAction, 'emit');
    component.validateCompany = function() { return true; };
    component.editAction();
    expect(component.onEditAction.emit).toHaveBeenCalledWith(component.index);
  });

  it('should emit data when edit action', () => {
    spyOn(component.onEditAction, 'emit');
    component.validateCompany = function() { return false; };
    component.hasPermission = function() { return true; };
    component.editAction();
    expect(component.onEditAction.emit).toHaveBeenCalledWith(component.index);
  });

  it('should emit data when clone action', () => {
    spyOn(component.cloneAction, 'emit');
    component.clone();
    expect(component.cloneAction.emit).toHaveBeenCalledWith(component.index);
  });

  it('should hidden action', () => {
    component.hiddenAction(true);
    expect(component.action.hidden).toBeTruthy();
  });

  it('should emit data when priorAuthorization is false', () => {
    spyOn(component.priorAuthorizationWasClicked, 'emit');
    component.priorAuthorization();
    expect(component.priorAuthorizationWasClicked.emit).toHaveBeenCalledWith(false);
  });

  it('should emit data when showLockActionModal', () => {
    spyOn(component.actionLockedModal, 'emit');
    component.showLockActionModal();
    expect(component.actionLockedModal.emit).toHaveBeenCalledWith(component.index);
  });

  it('should validate company', () => {
    component.elements = JSON.parse(JSON.stringify(elementsMock));
    component.action = JSON.parse(JSON.stringify(actionsMock[0]));
    component.action.elementId = 'Beq0376';
    let permissionCopany = component.validateCompany();
    expect(permissionCopany).toBeFalsy();
  });
});
