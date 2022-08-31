import {
  Component,
  OnInit,
  Input,
  ViewChild,
  Output,
  EventEmitter
} from "@angular/core";
import { ComboBox } from "@syncfusion/ej2-dropdowns";

@Component({
  selector: "combobox",
  templateUrl: "./combobox.component.html",
  styleUrls: ["./combobox.component.css"]
})

export class ComboboxComponent implements OnInit {
  @ViewChild("combobox") combobox: ComboBox;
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
  @Input() text: any ;
  @Input() enabled: boolean;
  @Input() enableClear: boolean = true;
  @Input() value: any;
  @Input() description: any;
  @Input() defaultValue: any;  
  @Input() formControlName: string;
  @Output() valueChange = new EventEmitter();
  @Output() actionCompleteChange = new EventEmitter();
  @Output() mouseleaveEvent = new EventEmitter();
  @Output() mouseenterEvent = new EventEmitter();
  @Output() closeEvent = new EventEmitter();

  fields: Object;
  constructor() {
    this.enabled = true;
  }

  ngOnInit() {
    // // set mapping of value by default
    if(!this.value){
      this.value = 'id';
    }

    // set mapping of description by default
    if(!this.description){
      this.description = 'value';
    }
    
    // maps the local data column to fields property
    this.fields = { value: this.value, text: this.description };
  }

  ngOnChanges(changes) {
    if (changes["defaultValue"]!=undefined){
      if (changes["defaultValue"].currentValue!=undefined)
        this.defaultValue=changes["defaultValue"].currentValue
      else
        this.defaultValue=changes["defaultValue"].previousValue
    }
      
  }

  clean(){
    this.combobox.value=null;
  }

  changeData(data){
    this.data=null;
    this.combobox.dataSource=[];
  }
  change() {
    this.valueChange.emit(this.combobox);
  }

  actionCompleteEvent(event: any): void {
    this.actionCompleteChange.emit(event);
  }

  mouseleave() {
    this.mouseleaveEvent.emit();
  }

  mouseenter() {
    this.mouseenterEvent.emit();
  }

  close() {
    this.closeEvent.emit();
  }
}
