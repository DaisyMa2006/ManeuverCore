import { Component,
        OnInit,
        Input,
        ViewChild,
        ComponentFactoryResolver,
        ViewContainerRef } from '@angular/core';

@Component({
  selector: 'container',
  templateUrl: './container.component.html',
  styleUrls: ['./container.component.css']
})
export class ContainerComponent implements OnInit {

  @Input() component:any
  @ViewChild('container',{read:ViewContainerRef}) container;

  constructor(private resolver:ComponentFactoryResolver) { }

  ngOnInit() {
 
      this.container.createComponent(this.resolver.
        resolveComponentFactory(this.component.component)); 
  }

}
