import {
  Component,
  OnInit,
  Input,
  ViewChild,
  Output,
  EventEmitter
} from "@angular/core";
import { DropDownList } from '@syncfusion/ej2-angular-dropdowns';

@Component({
  selector: 'dropdownlist',
  templateUrl: './dropdownlist.component.html',
  styleUrls: ['./dropdownlist.component.css']
})
export class DropdownlistComponent implements OnInit {

  @ViewChild("combobox") combobox: DropDownList;
  writeValue(value: any) { 
    // This is intentional
  }
  propagateChange = (_: any) => { 
    // This is intentional
  };

  registerOnChange(fn) {
    this.propagateChange = fn;
  }

  registerOnTouched() { 
    // This is intentional
  }
  @Input() data: Array<any>;
  @Input() text: any;
  @Input() enabled: boolean;
  @Input() enableClear: boolean = true;
  @Input() value: any;
  @Input() valuePopupWidth: any;
  @Input() id: any;
  @Input() description: any;
  @Input() defaultValue: any;
  @Input() formControlName: string;
  @Output() valueChange = new EventEmitter();
  @Output() actionCompleteChange = new EventEmitter();

  fields: Object;
  constructor() {
    this.enabled = true;
  }

  ngOnInit() {
    // // set mapping of value by default
    if (!this.value) {
      this.value = 'id';
    }

    // set mapping of description by default
    if (!this.description) {
      this.description = 'value';
    }

    // maps the local data column to fields property
    this.fields = { value: this.value, text: this.description };
  }

  ngOnChanges(changes) {
    if (changes["defaultValue"] != undefined) {
      if (changes["defaultValue"].currentValue != undefined)
      {
        this.defaultValue = changes["defaultValue"].currentValue
        if (changes["defaultValue"].currentValue == "") this.defaultValue = null;
      }
      else
        this.defaultValue = changes["defaultValue"].previousValue
    } 
  }

  clean() {
    this.combobox.value = null;
  }

  changeData(data) {
    this.data = null;
    this.combobox.dataSource = [];
  }
  change() {
    this.valueChange.emit(this.combobox);
  }

  actionCompleteEvent(event: any): void {
    this.actionCompleteChange.emit(event);
  }

}
