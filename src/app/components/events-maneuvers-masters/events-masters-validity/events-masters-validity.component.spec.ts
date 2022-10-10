import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventsMastersValidityComponent } from './events-masters-validity.component';

describe('EventsMastersValidityComponent', () => {
  let component: EventsMastersValidityComponent;
  let fixture: ComponentFixture<EventsMastersValidityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EventsMastersValidityComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EventsMastersValidityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
