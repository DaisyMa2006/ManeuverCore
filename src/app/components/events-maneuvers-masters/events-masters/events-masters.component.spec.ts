import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EventsMastersComponent } from './events-masters.component';

describe('EventsMastersComponent', () => {
  let component: EventsMastersComponent;
  let fixture: ComponentFixture<EventsMastersComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EventsMastersComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EventsMastersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
