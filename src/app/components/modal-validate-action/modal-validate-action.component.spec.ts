import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';

import { ModalValidateActionComponent } from './modal-validate-action.component';

describe('ModalValidateActionComponent', () => {
  let component: ModalValidateActionComponent;
  let fixture: ComponentFixture<ModalValidateActionComponent>;
  let router: Router;
  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        ModalValidateActionComponent,
        DialogComponent
      ],
      imports: [
        RouterTestingModule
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

  it('should redirect Zonas Excluidas', () => {
    let data = {
      panel: 'Zonas Excluidas',
      startDate: new Date(),
      consecutive: 'Z0000901'
    };
    let router: Router;
    router = TestBed.get(Router);
    spyOn(router, 'serializeUrl');
    spyOn(router, 'createUrlTree');

    component.redirect(data);

    expect(router.serializeUrl).toHaveBeenCalled();
    expect(router.createUrlTree).toHaveBeenCalled();
  });

  it('should redirect Sucesos', () => {
    let data = {
      panel: 'Sucesos',
      startDate: new Date(),
      consecutive: 'S0000901'
    };
    let router: Router;
    router = TestBed.get(Router);
    spyOn(router, 'serializeUrl');
    spyOn(router, 'createUrlTree');

    component.redirect(data);

    expect(router.serializeUrl).toHaveBeenCalled();
    expect(router.createUrlTree).toHaveBeenCalled();
  });
});
