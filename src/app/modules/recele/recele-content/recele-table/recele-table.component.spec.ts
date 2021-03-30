import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { ReceleMocks } from '@mocks/receleMock';

import { ReceleTableComponent } from './recele-table.component';

describe('ReceleTableComponent', () => {
  let component: ReceleTableComponent;
  let fixture: ComponentFixture<ReceleTableComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        ReceleTableComponent 
      ],
      imports: [
        HttpModule,
        HttpClientTestingModule,
        RouterTestingModule,
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReceleTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load list', () => {
    component.periodList();
    expect(component.list).toBeDefined();
  });

  it('should emitChangeEditTable', () => {
    let receles = new ReceleMocks();
    spyOn(component.emitChangeEdit, 'emit');
    component.emitChangeEditTable(receles.loadObjectREceleEmitMock());
    expect(component.emitChangeEdit.emit).toHaveBeenCalled();
  });
});
