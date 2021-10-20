import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ManeuversListComponent } from './maneuvers-list.component';

describe('ManeuversListComponent', () => {
  let component: ManeuversListComponent;
  let fixture: ComponentFixture<ManeuversListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ManeuversListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ManeuversListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
