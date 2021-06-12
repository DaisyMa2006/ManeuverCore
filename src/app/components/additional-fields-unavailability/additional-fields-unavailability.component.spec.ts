import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AdditionalFieldsUnavailabilityComponent } from './additional-fields-unavailability.component';

describe('AdditionalFieldsUnavailabilityComponent', () => {
  let component: AdditionalFieldsUnavailabilityComponent;
  let fixture: ComponentFixture<AdditionalFieldsUnavailabilityComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AdditionalFieldsUnavailabilityComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AdditionalFieldsUnavailabilityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
