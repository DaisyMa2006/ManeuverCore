import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalEventsMastersComponent } from './modal-events-masters.component';

describe('ModalEventsMastersComponent', () => {
  let component: ModalEventsMastersComponent;
  let fixture: ComponentFixture<ModalEventsMastersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalEventsMastersComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalEventsMastersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
