import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalCreateManeuversComponent } from './modal-create-maneuvers.component';

describe('ModalCreateManeuversComponent', () => {
  let component: ModalCreateManeuversComponent;
  let fixture: ComponentFixture<ModalCreateManeuversComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModalCreateManeuversComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalCreateManeuversComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
