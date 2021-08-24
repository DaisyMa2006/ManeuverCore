import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { DraggableElementsEditComponent } from 'src/app/components/draganddrop/edit/elements/elements.component';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpModule } from '@angular/http';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { DragManeuverServiceEvent } from 'src/app/events/drag-maneuver.service.Event';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { elementsMockClass } from '@mocks/elementsMock';
import { environment } from 'src/environments/environment';


describe('ElementsComponent', () => {
  let component: DraggableElementsEditComponent;
  let fixture: ComponentFixture<DraggableElementsEditComponent>;
  let elementsMock = new elementsMockClass();
  let service: AuthenticationService;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        DraggableElementsEditComponent 
      ],
      imports: [
        RouterTestingModule,
        HttpModule,
      ],
      providers: [
        DragManeuverServiceEvent,
        AuthenticationService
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
        return { id: 1, name: "Pepito", roles: []};
      };
    fixture = TestBed.createComponent(DraggableElementsEditComponent);
    component = fixture.componentInstance;
    component.element = elementsMock.loadElements()[0];
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should test branches in ngOnInit', () => {
    component.flowStatus = environment.approved;
    component.ngOnInit();
    expect(component.statusCompare).toBeTruthy();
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

  it('should test selected method', () => {
    spyOn(component.changeElementSelected, 'emit');
    component.element = {selected: true};
    component.selected(0);
    expect(component.changeElementSelected.emit).toHaveBeenCalledWith(0);
  });

  it('should emit historicalsElements', () => {
    spyOn(component.historicalsElements, 'emit');
    component.receiveHistoricalsElements({});
    expect(component.historicalsElements.emit).toHaveBeenCalledWith({});
  });

  it('should emit typicalsElements', () => {
    spyOn(component.typicalsElements, 'emit');
    component.receiveTypicalsElements({});
    expect(component.typicalsElements.emit).toHaveBeenCalledWith({});
  });

  it('should emit subsystemsElements', () => {
    spyOn(component.subsystemsElements, 'emit');
    component.receiveSubsystemsElements({});
    expect(component.subsystemsElements.emit).toHaveBeenCalledWith({});
  });

  it('should emit sendActionHistoricalsIndex', () => {
    spyOn(component.sendActionHistoricalsIndex, 'emit');
    component.receiveActionsHistoricalsIndex({});
    expect(component.sendActionHistoricalsIndex.emit).toHaveBeenCalledWith({});
  });

  it('should emit sendActionTypicalsIndex', () => {
    spyOn(component.sendActionTypicalsIndex, 'emit');
    component.receiveActionsTypicalsIndex({});
    expect(component.sendActionTypicalsIndex.emit).toHaveBeenCalledWith({});
  });

  it('should emit sendDisabledButtonSaveAddIndex', () => {
    spyOn(component.sendDisabledButtonSaveAddIndex, 'emit');
    component.disabledButtonSaveAddIndex({});
    expect(component.sendDisabledButtonSaveAddIndex.emit).toHaveBeenCalledWith({});
  });
});
