import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsignmentSummaryComponent } from './consignment-summary.component';

describe('ConsignmentSummaryComponent', () => {
  let component: ConsignmentSummaryComponent;
  let fixture: ComponentFixture<ConsignmentSummaryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConsignmentSummaryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConsignmentSummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
