import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateMatrixComponent } from './create-matrix.component';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpModule } from '@angular/http';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

describe('CreateMatrixComponent', () => {
  let component: CreateMatrixComponent;
  let fixture: ComponentFixture<CreateMatrixComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        CreateMatrixComponent 
      ],
      imports: [
        RouterTestingModule,
        HttpModule
      ],
      providers: [

      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateMatrixComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
