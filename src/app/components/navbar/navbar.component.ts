import { Component, OnInit } from '@angular/core';
import {SessionStorageService} from '../../api/services/session-storage.service'
import {DragManeuverServiceEvent} from '../../events/drag-maneuver.service.Event'
declare var require: any
var $ = require('jquery');

@Component({
  selector: 'navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {

  text
  constructor(private sessionStorageService:SessionStorageService,
              private dragManeuverServiceEvent:DragManeuverServiceEvent) { }

  ngOnInit() {
    this.setSessionStorage('operador');
  }

  setSessionStorage(text){
    this.text=text;
    
    this.sessionStorageService.setItem('user','usuario '+text);
    this.sessionStorageService.setItem('rol',text);
    this.dragManeuverServiceEvent.rol(text);
  }
}
