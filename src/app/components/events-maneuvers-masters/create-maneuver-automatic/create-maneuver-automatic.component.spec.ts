import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateManeuverAutomaticComponent } from './create-maneuver-automatic.component';

describe('CreateManeuverAutomaticComponent', () => {
  let component: CreateManeuverAutomaticComponent;
  let fixture: ComponentFixture<CreateManeuverAutomaticComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateManeuverAutomaticComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateManeuverAutomaticComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
