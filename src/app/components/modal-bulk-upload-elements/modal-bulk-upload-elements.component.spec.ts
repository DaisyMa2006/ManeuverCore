import { ComponentFixture, TestBed } from '@angular/core/testing';
import { fileData } from '@mocks/elementsInFileMock';

import { ModalBulkUploadElementsComponent } from './modal-bulk-upload-elements.component';

describe('ModalBulkUploadElementsComponent', () => {
  let component: ModalBulkUploadElementsComponent;
  let fixture: ComponentFixture<ModalBulkUploadElementsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalBulkUploadElementsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalBulkUploadElementsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show modal', () => {
    component.file = jasmine.createSpyObj('file', ['nativeElement']);
    component.modalbulkUploadElements = jasmine.createSpyObj('modalbulkUpdloadElements', ['show']);
    component.showModal();
    expect(component.modalbulkUploadElements.show).toHaveBeenCalled();
  });

  it('should unSelect File', () => {
    component.file = jasmine.createSpyObj('file', ['nativeElement']);
    component.unSelectFile();
    expect(component.file.nativeElement.value).toEqual('');
  });

  it('should decodify file', () => {
    component.dataFile = JSON.parse(JSON.stringify(fileData));
    spyOn(component.elementsFile, 'emit');
    component.decodifyFile();
    expect(component.elementsFile.emit).toHaveBeenCalled();
  });

  it('should hide modal', () => {
    component.modalbulkUploadElements = jasmine.createSpyObj('modalbulkUploadElements', ['hide']);
    component.closeModal();
    expect(component.modalbulkUploadElements.hide).toHaveBeenCalled();
  });
});
