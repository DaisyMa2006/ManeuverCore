import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'message',
  templateUrl: './message.component.html',
  styleUrls: ['./message.component.css']
})
export class MessageComponent implements OnInit {

  // la data para gestionar el componente
  @Input() data: any={
    message: '',
    class: '',
    visibility: false
  };

  @Output() dataChange = new EventEmitter<any>();

  constructor() {
    // This is intentional
  }

  ngOnInit() { 
    // This is intentional
  }

  closeAlert(): void{
    this.data.visibility = false;
    this.dataChange.emit(this.data);
  }
  
}