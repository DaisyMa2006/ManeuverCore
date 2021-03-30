import { SwitchComponent } from '@syncfusion/ej2-angular-buttons';
import { Component, OnInit,Output,ViewChild,EventEmitter } from '@angular/core';

@Component({
  selector: 'switch-button',
  templateUrl: './switch-button.component.html',
  styleUrls: ['./switch-button.component.css']
})
export class SwitchButtonComponent implements OnInit {
  @ViewChild('switch')
    public switch: SwitchComponent;
  @Output() valueChange = new EventEmitter();

  constructor() { }

  ngOnInit() {
  }
  change(){
    this.valueChange.emit(this.switch);
  }

}
