import { Component, OnInit, Input, ViewChild, Output, EventEmitter, forwardRef} from '@angular/core';
import { ComboBox } from '@syncfusion/ej2-dropdowns';
import { ControlContainer, FormGroupDirective, ControlValueAccessor,NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'rcombobox',
  templateUrl: './combobox.reactive.component.html',
  providers:[
    { 
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ReactiveComboboxComponent),
      multi: true
    }
  ],
  viewProviders: [
    {
      provide: ControlContainer,
      useExisting: FormGroupDirective
    }
  ]
})

export class ReactiveComboboxComponent implements OnInit, ControlValueAccessor   {
  @ViewChild('rcombobox')rcombobox: ComboBox;
  writeValue(value: any) {
    this.value=value;
  }
  propagateChange = (_: any) => {};

  registerOnChange(fn) {
    this.propagateChange = fn;
  }

  registerOnTouched() {}
  @Input() data: Array<any>;
  @Input() text: any;
  @Input() enabled: boolean;
  @Input() value: any;
  @Input() description: any;
  @Input() defaultValue: any;
  @Input() formControlName: string;
  @Output() valueChange = new EventEmitter();
  @Output() click = new EventEmitter();
  fields: Object;
  constructor() {
    this.enabled = true;
  }

  ngOnInit() {
    this.fields = {value: this.value, text: this.description};
  }

  ngOnChanges() {
    if(this.defaultValue != null && this.data != null){
      let c = this.data.findIndex(x => x.id === this.defaultValue);
      if(c !== -1){
        this.rcombobox.index = c;
      }
    }
  }
  onChange(event) {
    // update the form
    this.valueChange.emit(event);
  }
  onClick(event) {
    // update the form
    this.click.emit(event);
  }
  change(event){
    this.valueChange.emit(event);
  }
}