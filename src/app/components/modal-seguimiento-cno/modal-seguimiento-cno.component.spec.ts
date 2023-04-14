import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalSeguimientoCnoComponent } from './modal-seguimiento-cno.component';

describe('ModalSeguimientoCnoComponent', () => {
  let component: ModalSeguimientoCnoComponent;
  let fixture: ComponentFixture<ModalSeguimientoCnoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalSeguimientoCnoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalSeguimientoCnoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
