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
});
