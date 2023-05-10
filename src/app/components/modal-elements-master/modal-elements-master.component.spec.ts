import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalElementsMasterComponent } from './modal-elements-master.component';

describe('ModalElementsMasterComponent', () => {
  let component: ModalElementsMasterComponent;
  let fixture: ComponentFixture<ModalElementsMasterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalElementsMasterComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalElementsMasterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
