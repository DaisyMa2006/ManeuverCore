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

  it('should emit change in date', () => {
    spyOn(component.valueChange, 'emit');
    component.change({});
    expect(component.valueChange.emit).toHaveBeenCalledWith({});
  });

  it('should ngOninit test', () => {
    component.date = '2020-12-28T19:09';
    component.ngOnInit();
    expect(component.dateValue).toEqual(new Date('2020-12-28T19:09'));
  });

  it('should test ngOnChanges when changes = date and currentValue != undefined and null', () => {
    let changes = {date: {currentValue: '2020-12-28T19:09'}};
    component.ngOnChanges(changes);
    expect(component.dateValue).toEqual(new Date('2020-12-28T19:09'));
  });

  it('should test ngOnChanges when changes = date and previousValue != undefined and null', () => {
    let changes = {date: {previousValue: '2020-12-28T19:09'}};
    component.ngOnChanges(changes);
    expect(component.dateValue).toEqual(new Date('2020-12-28T19:09'));
  });

  it('should test ngOnChanges when changes = date and previousValue and currentValue = undefined', () => {
    let changes = {date: {previousValue: null, currentValue: null}};
    component.ngOnChanges(changes);
    expect(component.dateValue).toEqual(null);
  });

  it('should test ngOnChanges when changes = format', () => {
    let changes = {format: {currentValue: 'DDMMAAAA'}};
    component.ngOnChanges(changes);
    expect(component.format).toEqual(changes.format.currentValue);
  });

  it('should test ngOnChanges when changes = min', () => {
    let changes = {min: ''};
    component.min = '2020-12-28T19:09'
    component.ngOnChanges(changes);
    expect(component.minDate).toEqual(new Date('2020-12-28T19:09'));
  });

  it('should test ngOnChanges when changes = max', () => {
    let changes = {max: ''};
    component.max = '2020-12-29T19:09'
    component.ngOnChanges(changes);
    expect(component.minDate).toEqual(new Date('2020-12-29T19:09'));
  });
});
