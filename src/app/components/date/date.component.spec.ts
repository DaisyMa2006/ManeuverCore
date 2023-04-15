import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { DateComponent } from './date.component';

describe('DateComponent', () => {
  let component: DateComponent;
  let fixture: ComponentFixture<DateComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ DateComponent ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should ngOninit test', () => {
    component.date = '2020-12-28T19:09';
    component.ngOnInit();
    expect(component.dateValue).toEqual(new Date('2020-12-28T19:09'));
  });
  it('should not emit value when event is undefined', () => {
    spyOn(component.valueChange, 'emit');
    component.change(undefined);
    expect(component.valueChange.emit).not.toHaveBeenCalled();
  });
  it('should emit value when event is defined and not null', () => {
    const value = 'test value';
    const event = { value };
    spyOn(component.valueChange, 'emit');
    component.change(event);
    expect(component.valueChange.emit).toHaveBeenCalledWith(value);
  });
  it('should not emit value when event is null', () => {
    spyOn(component.valueChange, 'emit');
    component.change(null);
    expect(component.valueChange.emit).not.toHaveBeenCalled();
  });

});
