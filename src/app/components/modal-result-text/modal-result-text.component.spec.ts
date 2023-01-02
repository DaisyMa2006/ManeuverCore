import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalResultTextComponent } from './modal-result-text.component';

describe('ModalResultTextComponent', () => {
  let component: ModalResultTextComponent;
  let fixture: ComponentFixture<ModalResultTextComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalResultTextComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalResultTextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should showModalResultText', () => {
    component.modalNotificationResult.show = ()=>{};
    component.showModalResultText('info','Prueba');
    expect(component).toBeTruthy();
  });

  it('should closeModalResult', () => {
    component.modalNotificationResult.hide = ()=>{};
    component.closeModalResult();
  });
});
