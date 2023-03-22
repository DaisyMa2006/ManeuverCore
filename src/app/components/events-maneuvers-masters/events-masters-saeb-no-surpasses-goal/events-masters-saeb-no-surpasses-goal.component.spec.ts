import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventsMastersSAEBNoSurpassesGoalComponent } from './events-masters-saeb-no-surpasses-goal.component';

describe('EventsMastersSAEBNoSurpassesGoalComponent', () => {
  let component: EventsMastersSAEBNoSurpassesGoalComponent;
  let fixture: ComponentFixture<EventsMastersSAEBNoSurpassesGoalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EventsMastersSAEBNoSurpassesGoalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EventsMastersSAEBNoSurpassesGoalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
