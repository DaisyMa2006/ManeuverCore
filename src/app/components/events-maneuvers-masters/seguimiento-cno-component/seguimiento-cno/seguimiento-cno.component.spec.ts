import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeguimientoCnoComponent } from './seguimiento-cno.component';

describe('SeguimientoCnoComponent', () => {
  let component: SeguimientoCnoComponent;
  let fixture: ComponentFixture<SeguimientoCnoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SeguimientoCnoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SeguimientoCnoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
