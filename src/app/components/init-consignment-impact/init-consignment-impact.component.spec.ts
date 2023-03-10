import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InitConsignmentImpactComponent } from './init-consignment-impact.component';

describe('InitConsignmentImpactComponent', () => {
  let component: InitConsignmentImpactComponent;
  let fixture: ComponentFixture<InitConsignmentImpactComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InitConsignmentImpactComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InitConsignmentImpactComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
