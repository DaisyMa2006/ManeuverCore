import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManeuverInputModeComponent } from './maneuver-input-mode.component';

describe('ManeuverInputModeComponent', () => {
  let component: ManeuverInputModeComponent;
  let fixture: ComponentFixture<ManeuverInputModeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ManeuverInputModeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ManeuverInputModeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show modal', () => {
    component.modalManeuverInputMode = jasmine.createSpyObj('modalManeuverInputMode', ['show']);
    component.showModal({});
    expect(component.modalManeuverInputMode.show).toHaveBeenCalled();
  });

  it('should emit the input mode', () => {
    spyOn(component.maneuverInputMode, 'emit');
    component.entryMode(true);
    expect(component.maneuverInputMode.emit).toHaveBeenCalled();
  });

  it('should close modal', () => {
    component.modalManeuverInputMode = jasmine.createSpyObj('modalManeuverInputMode', ['hide']);
    component.closeModal();
    expect(component.modalManeuverInputMode.hide).toHaveBeenCalled();
  });
});
