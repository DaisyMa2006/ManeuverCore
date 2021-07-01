import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { FlowService } from 'src/app/api/services/sio/flow.service';

import { ModalCreateManeuversComponent } from './modal-create-maneuvers.component';

describe('ModalCreateManeuversComponent', () => {
  let component: ModalCreateManeuversComponent;
  let fixture: ComponentFixture<ModalCreateManeuversComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        ModalCreateManeuversComponent 
      ],
      imports: [
        HttpModule,
        HttpClientTestingModule
      ],
      providers: [
        FlowService
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalCreateManeuversComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
