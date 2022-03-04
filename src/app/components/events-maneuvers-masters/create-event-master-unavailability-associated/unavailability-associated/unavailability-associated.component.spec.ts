import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnavailabilityAssociatedComponent } from './unavailability-associated.component';

describe('UnavailabilityAssociatedComponent', () => {
  let component: UnavailabilityAssociatedComponent;
  let fixture: ComponentFixture<UnavailabilityAssociatedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UnavailabilityAssociatedComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UnavailabilityAssociatedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
