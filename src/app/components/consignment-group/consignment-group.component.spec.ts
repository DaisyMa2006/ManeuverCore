import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsignmentGroupComponent } from './consignment-group.component';

describe('ConsignmentGroupComponent', () => {
  let component: ConsignmentGroupComponent;
  let fixture: ComponentFixture<ConsignmentGroupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConsignmentGroupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConsignmentGroupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
