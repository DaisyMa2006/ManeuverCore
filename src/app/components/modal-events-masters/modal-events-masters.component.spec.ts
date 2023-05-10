import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalEventsMastersComponent } from './modal-events-masters.component';
import {HttpModule} from '@angular/http';
import {HttpClientTestingModule} from '@angular/common/http/testing';

describe('ModalEventsMastersComponent', () => {
  let component: ModalEventsMastersComponent;
  let fixture: ComponentFixture<ModalEventsMastersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        HttpModule,
        HttpClientTestingModule
      ],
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
