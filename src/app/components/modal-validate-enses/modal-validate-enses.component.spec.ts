import { ComponentFixture, TestBed } from '@angular/core/testing';
import { errorInFile, OneErrorInTheFile } from '@utils/mocks/eventsMastersInFileMock';
import { ModalValidateEnsesComponent } from './modal-validate-enses.component';


describe('ModalValidateEnsComponent', () => {
  let component: ModalValidateEnsesComponent;
  let fixture: ComponentFixture<ModalValidateEnsesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalValidateEnsesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalValidateEnsesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show the modal', () => {
    component.modalValidateEns = jasmine.createSpyObj('modalValidateEns', ['show']);
    component.showModal(errorInFile,1);
    component.showModal(OneErrorInTheFile,0);
    expect(component.modalValidateEns.show).toHaveBeenCalled();
  });

  it('should hide the modal', () => {
    component.modalValidateEns = jasmine.createSpyObj('modalValidateEns', ['hide']);
    component.closeModal();
    expect(component.modalValidateEns.hide).toHaveBeenCalled();
  });
  
});
