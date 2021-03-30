import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { OptionComponent } from './option.component';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { SessionStorageService } from '../../../../../api/services/session-storage.service';
import { DragManeuverServiceEvent } from 'src/app/events/drag-maneuver.service.Event';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { RouterModule } from '@angular/router';
import { ActionsModel } from 'src/app/model/Actions.model';
import { environment } from 'src/environments/environment';

describe('OptionComponent', () => {
  let component: OptionComponent;
  let fixture: ComponentFixture<OptionComponent>;
  let service: AuthenticationService;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        OptionComponent,
        AssetUrlPipe
      ],
      imports: [
        RouterModule.forRoot([]),
      ],
      providers: [
        SessionStorageService,
        AuthenticationService,
        DragManeuverServiceEvent
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OptionComponent);
    component = fixture.componentInstance;
    component.action = new ActionsModel();
    component.validated = [];
    service = TestBed.get(AuthenticationService);
    service.user = () => {      
      return { id: 1, name: "Pepito", roles: []};
    };
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit index action to delete', () => {
    component.index = 1;
    spyOn(component.onDeleteAction, "emit");
    component.deleteAction();
    expect(component.onDeleteAction.emit).toHaveBeenCalledWith(component.index);
  });

  it('should emit changes in associated time', () => {
    component.index = 1;
    spyOn(component.changeAssociatedTime, "emit");
    component.showModalAssociationTimes();
    expect(component.changeAssociatedTime.emit).toHaveBeenCalledWith(component.index);
  });
  
  it('should emit changes in action', () => {
    component.index = 1;
    spyOn(component.onEditAction, "emit");
    component.editAction();
    expect(component.onEditAction.emit).toHaveBeenCalledWith(component.index);
  });

  it('should emit index of the action clone', () => {
    component.index = 1;
    spyOn(component.cloneAction, "emit");
    component.clone();
    expect(component.cloneAction.emit).toHaveBeenCalledWith(component.index);
  });

  it('should get permission', () => {
    let permissions = component.permissions;
    expect(permissions).toBeDefined();
  });

  it('should validate permission', () => {
    spyOn(service, "hasUserPermissions").and.returnValue(true);
    component.hasPermission(environment.permissions.AGRUPAR_CONSIGNACIONES);
    expect(service.hasUserPermissions).toHaveBeenCalled();
  });

  it('should validate role', () => {
    spyOn(service, "hasUserRoles").and.returnValue(true);
    component.hasRole(environment.rolEditFlow);
    expect(service.hasUserRoles).toHaveBeenCalled();
  });
});
