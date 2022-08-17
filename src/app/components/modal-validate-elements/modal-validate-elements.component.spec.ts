import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalValidateElementComponent } from './modal-validate-elements.component';

describe('ModalValidateElementsComponent', () => {
  let component: ModalValidateElementComponent;
  let fixture: ComponentFixture<ModalValidateElementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalValidateElementComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalValidateElementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
