import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { DraggableFooterErrorsEditComponent } from './error.component';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpModule } from '@angular/http';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { ActionsModel } from 'src/app/model/Actions.model';

describe('ErrorComponent', () => {
  let component: DraggableFooterErrorsEditComponent;
  let fixture: ComponentFixture<DraggableFooterErrorsEditComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        DraggableFooterErrorsEditComponent,
        AssetUrlPipe 
      ],
      imports: [
        RouterTestingModule,
        HttpModule,
      ],
      providers:[

      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DraggableFooterErrorsEditComponent);
    component = fixture.componentInstance;
    component.action = new ActionsModel();
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should clean error', () => {
    spyOn(component, "typeClass");
    component.clean();
    expect(component.show).toBeFalsy();
    expect(component.typeError).toEqual(0);
    expect(component.typeClass).toHaveBeenCalledWith(0);
  });

  it('should set error', () => {
    spyOn(component, "typeClass");
    component.onError(1);
    expect(component.typeClass).toHaveBeenCalledWith(1);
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
