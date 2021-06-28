import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalActionsOperativesComponent } from './modal-actions-operatives.component';

describe('ModalActionsOperativesComponent', () => {
  let component: ModalActionsOperativesComponent;
  let fixture: ComponentFixture<ModalActionsOperativesComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModalActionsOperativesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalActionsOperativesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
