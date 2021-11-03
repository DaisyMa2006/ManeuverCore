import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { ComboBox } from '@syncfusion/ej2-dropdowns';
import { ComboboxComponent } from './combobox.component';
import { ComboBoxModule, MultiSelectModule } from '@syncfusion/ej2-angular-dropdowns';

describe('ComboboxComponent', () => {
  let component: ComboboxComponent;
  let fixture: ComponentFixture<ComboboxComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ComboboxComponent ], 
      imports: [ComboBoxModule]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComboboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should trigger the ngOnchanges method when method have changes', () => {
    let changes = {defaultValue: {currentValue: {'id': '123esd'}, previousValue: {'id': 'dfer233'}}};
    component.ngOnChanges(changes);
    expect(component.defaultValue).toEqual(changes["defaultValue"].currentValue);
  });

  it('should trigger the ngOnchanges', () => {
    let changes = {defaultValue: {currentValue: undefined, previousValue: {'id': 'dfer233'}}};
    component.ngOnChanges(changes);
    expect(component.defaultValue).toEqual(changes["defaultValue"].previousValue);
  });

  it('should clean combobox value', () => {
    component.clean();
    expect(component.combobox.value).toBeNull();
  });

  it('should clean combobox dataSource and data', () => {
    component.changeData([]);
    expect(component.data).toBeNull();
    expect(component.combobox.dataSource).toEqual([]);
  });

  it('should emit change in combobox', () => {
    spyOn(component.valueChange, "emit");
    component.change();
    expect(component.valueChange.emit).toHaveBeenCalledWith(component.combobox);
  });

  it('should emit data in the method actionCompleteEvent', () => {
    spyOn(component.actionCompleteChange, "emit");
    component.actionCompleteEvent([]);
    expect(component.actionCompleteChange.emit).toHaveBeenCalledWith([]);
  });

  it('should emit when mouseleave', () => {
    spyOn(component.mouseleaveEvent, "emit");
    component.mouseleave();
    expect(component.mouseleaveEvent.emit).toHaveBeenCalled();
  });

  it('should emit when mouseenter', () => {
    spyOn(component.mouseenterEvent, "emit");
    component.mouseenter();
    expect(component.mouseenterEvent.emit).toHaveBeenCalled();
  });

  it('should emit when close', () => {
    spyOn(component.closeEvent, "emit");
    component.close();
    expect(component.closeEvent.emit).toHaveBeenCalled();
  });
});
