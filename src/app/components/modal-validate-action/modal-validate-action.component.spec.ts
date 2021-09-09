import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalValidateActionComponent } from './modal-validate-action.component';

describe('ModalValidateActionComponent', () => {
  let component: ModalValidateActionComponent;
  let fixture: ComponentFixture<ModalValidateActionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModalValidateActionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalValidateActionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
