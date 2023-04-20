import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ErrorElementFileModel } from '@models/error-element-file.model';
import { elementsError, errorInFile } from '@utils/mocks/elementsInFileMock';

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

  it('call setDataInGrid function', () => {
    component.setDataInGrid(errorInFile);
    expect(component).toBeTruthy();
  });

  it('call showModal function', () => {
    component.modalValidateElement = jasmine.createSpyObj('modalValidateElement', ['show']);
    component.showModal(elementsError,1);
    expect(component).toBeTruthy();
  });

  it('call showModal function', () => {
    component.modalValidateElement = jasmine.createSpyObj('modalValidateElement', ['hide']);
    component.showModal([],1);
    expect(component).toBeTruthy();
  });

  it('should hide modal', () => {
    component.modalValidateElement = jasmine.createSpyObj('modalValidateElement', ['hide']);
    component.closeModal();
    expect(component.modalValidateElement.hide).toHaveBeenCalled();
  });

  it('should emit the message', () => {
    component.messageError = "Fueron cargados exitosamente 1 de 2 elementos registrados";
    spyOn(component.message, 'emit');
    component.modalValidateElement = jasmine.createSpyObj('modalValidateElement', ['hide']);
    component.showModal([],1);
    expect(component.message.emit).toHaveBeenCalled();
  });
});
