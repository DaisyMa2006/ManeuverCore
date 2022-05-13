import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalNotificationValidatedComponent } from './modal-notification-validated.component';

describe('ModalNotificationValidatedComponent', () => {
  let component: ModalNotificationValidatedComponent;
  let fixture: ComponentFixture<ModalNotificationValidatedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalNotificationValidatedComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalNotificationValidatedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
