import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';

import { ModalValidateActionComponent } from './modal-validate-action.component';

describe('ModalValidateActionComponent', () => {
  let component: ModalValidateActionComponent;
  let fixture: ComponentFixture<ModalValidateActionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        ModalValidateActionComponent,
        DialogComponent
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalValidateActionComponent);
    component = fixture.componentInstance;

    component.modalValidateLinks = TestBed.createComponent(DialogComponent).componentInstance;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should open', () => {
    spyOn(component.modalValidateLinks, 'show');
    component.open();
    expect(component.modalValidateLinks.show).toHaveBeenCalled();

  });

  it('should close', () => {
    spyOn(component.modalValidateLinks, 'hide');
    component.close()
    expect(component.modalValidateLinks.hide).toHaveBeenCalled();
  });
});
