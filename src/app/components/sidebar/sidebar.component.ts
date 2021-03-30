import { Component, OnInit } from '@angular/core';

declare var require: any
var $ = require('jquery');

@Component({
  selector: 'sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
  constructor() {
   
   }

  ngOnInit() {  
    $('.btn-toggle').click(function(){
      $('#sidebar').toggleClass('active');
      $('#wrapper').toggleClass('active');
      $('#wrapper-panel').toggleClass('active-expand');
      $('#sidebar ul a' ).toggleClass('menu-text-none');
    });

    $('#sidebarCollapse').click(function(){
      $( '.collapse' ).toggle(200); 
    });
  }
}
