import {
  Component,
  Input,
  ViewChild,
  ComponentFactoryResolver,
  ViewContainerRef
} from '@angular/core';



declare var require: any;
const $ = require('jquery');

@Component({
  selector: 'panel',
  templateUrl: './panel.component.html',
  styleUrls: ['./panel.component.css']
})
export class PanelComponent {

  @Input() options: Array<any>
  @ViewChild('container', { read: ViewContainerRef }) container;

  index
  constructor(private resolver: ComponentFactoryResolver) { }


  getParentComponent(index) {
    this.index = index;
    if (this.options[index].component != undefined) {
      this.container.clear();
      this.container.createComponent(this.resolver.
        resolveComponentFactory(this.options[index].component)
      );
    }
  }

  ngOnInit() {

    $('.btn-toggle-panel').click(function () {
      $('#btn-rigth').toggleClass('active');
      $('#btn-left').toggleClass('active');
      $('.panel-link a').toggleClass('panel-text');
      $('#panel').toggleClass('active-hiden');
      $('#wrapper-panel').toggleClass('active-hiden');

    });

  }
}
