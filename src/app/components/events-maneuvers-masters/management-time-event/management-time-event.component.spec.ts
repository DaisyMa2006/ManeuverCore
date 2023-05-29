import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManagementTimeEventComponent } from './management-time-event.component';

describe('ManagementTimeEventComponent', () => {
  let component: ManagementTimeEventComponent;
  let fixture: ComponentFixture<ManagementTimeEventComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ManagementTimeEventComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ManagementTimeEventComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
