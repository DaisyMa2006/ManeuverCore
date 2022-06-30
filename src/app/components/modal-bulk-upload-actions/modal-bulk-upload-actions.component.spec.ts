import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalBulkUploadActionsComponent } from './modal-bulk-upload-actions.component';

describe('ModalBulkUploadActionsComponent', () => {
  let component: ModalBulkUploadActionsComponent;
  let fixture: ComponentFixture<ModalBulkUploadActionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalBulkUploadActionsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalBulkUploadActionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
