import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ErrorComponent } from './error.component';
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpModule } from '@angular/http';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ActionsModel } from 'src/app/model/Actions.model';

describe('ErrorComponent', () => {
  let component: ErrorComponent;
  let fixture: ComponentFixture<ErrorComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        ErrorComponent,
        AssetUrlPipe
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
    fixture = TestBed.createComponent(ErrorComponent);
    component = fixture.componentInstance;
    component.action = new ActionsModel();
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should set error type when type is 1', () => {
    spyOn(component, "typeClass");
    component.onError(1);
    expect(component.typeClass).toHaveBeenCalledWith(1);
  });

  it('should set error type when type is 4', () => {
    spyOn(component, "typeClass");
    component.onError(4);
    expect(component.typeClass).toHaveBeenCalledWith(1);
  });

  it('should set error type when type is 5', () => {
    spyOn(component, "typeClass");
    component.onError(5);
    expect(component.typeClass).toHaveBeenCalledWith(1);
  });

  it('should clean error', () => {
    spyOn(component, "typeClass");
    component.clean();
    expect(component.show).toBeFalsy();
    expect(component.text).toEqual('');
    expect(component.typeClass).toHaveBeenCalledWith(0);
  });

  it('should set error and color error when type error is 0', () => {
    component.typeClass(0);
    expect(component.circleColor).toContain("default-color-circle");
  });

  it('should set error and color error when type error is 1', () => {
    component.typeClass(1);
    expect(component.circleColor).toContain("danger-color-circle");
  });

  it('should set error and color error when type error is 2', () => {
    component.typeClass(2);
    expect(component.circleColor).toContain("information-color-circle");
  });

  it('should set error and color error when type error is 3', () => {
    component.typeClass(3);
    expect(component.circleColor).toContain("alert-color-circle");
  });
});
