import { ComponentFixture, TestBed } from '@angular/core/testing';
import { masterEventsInFile } from '@utils/mocks/eventsMastersInFileMock';
import { ModalBulkUploadEnsComponent } from './modal-bulk-upload-ens.component';


describe('ModalBulkUploadEnsComponent', () => {
  let component: ModalBulkUploadEnsComponent;
  let fixture: ComponentFixture<ModalBulkUploadEnsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalBulkUploadEnsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalBulkUploadEnsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show modal', () => {
    component.file = jasmine.createSpyObj('file', ['nativeElement']);
    component.modalbulkUploadEns = jasmine.createSpyObj('modalBulkUploadEnsComponent', ['show']);
    component.showModal();
    expect(component.modalbulkUploadEns.show).toHaveBeenCalled();
  });

  it('should unSelect File', () => {
    component.file = jasmine.createSpyObj('file', ['nativeElement']);
    component.unSelectFile();
    expect(component.file.nativeElement.value).toEqual('');
  });

  it('should decodify file', () => {
    component.dataFile = JSON.parse(JSON.stringify(masterEventsInFile));
    spyOn(component.ensFile, 'emit');
    component.decodifyFile();
    expect(component.ensFile.emit).toHaveBeenCalled();
  });

  it('should hide modal', () => {
    component.modalbulkUploadEns = jasmine.createSpyObj('modalbulkUploadEns', ['hide']);
    component.closeModal();
    expect(component.modalbulkUploadEns.hide).toHaveBeenCalled();
  });
});
