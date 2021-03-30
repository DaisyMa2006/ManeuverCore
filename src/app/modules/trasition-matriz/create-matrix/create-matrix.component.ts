import { Component, OnInit } from '@angular/core';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'create-matrix',
  templateUrl: './create-matrix.component.html',
  styleUrls: ['./create-matrix.component.css']
})
export class CreateMatrixComponent implements OnInit {

  nameVar: any = environment.type_values.transitionMatrices;

  constructor() { }

  ngOnInit() {
  }

}
