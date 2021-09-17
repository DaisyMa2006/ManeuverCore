import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { GridComponent } from '@syncfusion/ej2-angular-grids';
import { DialogComponent, TooltipComponent } from '@syncfusion/ej2-angular-popups';
import { SelectionSettingsModel } from '@syncfusion/ej2-grids';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'modal-validate-action',
  templateUrl: './modal-validate-action.component.html',
  styleUrls: ['./modal-validate-action.component.scss']
})
export class ModalValidateActionComponent implements OnInit {

  @Input() links: Array<any> = [];


  filterSettings: any;
  selectionSettings: SelectionSettingsModel;
  pageSettings: any;
  formatoptions: Object;

  messageModal = 'No es posible editar o eliminar la(s) accion(es) debido a que se encuentra asociada a las siguientes afectaciones:';
  titleModal = 'Editar o eliminar acción';
  animationSettingsModalAddOpening = { effect: 'None' };
  showCloseIconModalAddOpening = true;
  position: object = { X: 'center', Y: 'center' };
  widthModalAddOpening = '80%';

  @ViewChild('gridactionsLinks', { static: true }) gridactionsLinks: GridComponent;
  @ViewChild('modalValidateLinks', { static: true }) modalValidateLinks: DialogComponent;

  constructor(private router: Router) { }

  ngOnInit() {
    this.filterSettings = { type: 'Excel' };
    this.selectionSettings = { persistSelection: true, type: 'Single', checkboxOnly: false };
    this.pageSettings = { pageSizes: false, pageSize: 3 };
    this.formatoptions = { type: 'dateTime', format: 'dd/MM/y HH:mm' };
  }

  open() {
    this.modalValidateLinks.show();
  }

  close() {
    this.modalValidateLinks.hide();
  }

  redirect(data) {
    debugger
    let urlTmp = "";

    switch (data.panel) {
      case 'Zonas Excluidas':
        urlTmp += '/zonasExcluidas/zonasExcluidas-panel/';
        break;
      case 'Sucesos':
        urlTmp += '/sucesos/app-sucesos/';
        break;
    }
    debugger
    const url = this.router.serializeUrl(this.router.createUrlTree([urlTmp], {
      queryParams: { consecutive: data.consecutive, date: data.startDate }
    }));
    window.open(url, '_blank');
  }

}
