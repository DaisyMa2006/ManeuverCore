import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { DropdownlistComponent } from './dropdownlist.component';

describe('DropdownlistComponent', () => {
  let component: DropdownlistComponent;
  let fixture: ComponentFixture<DropdownlistComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ DropdownlistComponent ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DropdownlistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should test ngOnchanges when currentValue is defined', () => {
    let changes = {defaultValue: {currentValue: ""}};
    component.ngOnChanges(changes);
    expect(component.defaultValue).toBeNull();
  });

  it('should test ngOnchanges when currentValue is undefined', () => {
    let changes = {defaultValue: {currentValue: undefined, previousValue: '1'}};
    component.ngOnChanges(changes);
    expect(component.defaultValue).toEqual(changes.defaultValue.previousValue);
  });

  it('should clean', () => {
    component.clean();
    component.clean();
    expect(component.combobox.value).toBeNull();
  });

  it('should change data', () => {
    component.changeData({});
    expect(component.data).toBeNull();
  });

  it('should test change method', () => {
    spyOn(component.valueChange, 'emit');
    component.change();
    expect(component.valueChange.emit).toHaveBeenCalled();
  });

  it('should test actionCompleteEvent method', () => {
    spyOn(component.actionCompleteChange, 'emit');
    component.actionCompleteEvent({});
    expect(component.actionCompleteChange.emit).toHaveBeenCalled();
  });
});
