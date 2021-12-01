import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AffectationsViewComponent } from './affectations-view.component';

describe('AffectationsViewComponent', () => {
  let component: AffectationsViewComponent;
  let fixture: ComponentFixture<AffectationsViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AffectationsViewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AffectationsViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
