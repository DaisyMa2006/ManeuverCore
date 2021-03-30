import { Component, OnInit,Input } from '@angular/core';
import { ActionsModel } from 'src/app/model/Actions.model';

declare var $:any;
@Component({
  selector: 'error-action-voltage',
  templateUrl: './error.component.html',
  styleUrls: ['./error.component.css']
})
export class ErrorComponent implements OnInit {
  @Input() action:ActionsModel;
  show:boolean=false
  text:string
  type:string
  typeError:number
  circleColor:string
  constructor() { }

  ngOnInit() {
    this.circleColor='default-color-circle'
  }
  ngAfterViewInit(){
  }

  onError(type){
    this.show=true;
    this.typeError = type;
    if(type == 1 || type == 4 || type == 5){
      type = 1;
    }
    this.typeClass(type)
  }


  clean(){
    this.show=false;
    this.text=''
    this.typeClass(0)
  }


  typeClass(type){
    switch (type) {
      case 1:
        this.type='danger'
        this.circleColor='danger-color-circle'
        break;
      case 2:
        this.type='information'
        this.circleColor='information-color-circle'
       break;
      case 3:
        this.type='alert'
        this.circleColor='alert-color-circle'
        break;
    
      default:
        this.circleColor='default-color-circle'
        break;
    }
  }
}
