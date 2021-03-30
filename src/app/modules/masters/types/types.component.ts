import { Component, OnInit, ViewChild } from '@angular/core';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { TypesModel } from 'src/app/model/types.model';
import { TypesMasterComponent } from '..//types-master/types-master.component'
import { ComboBoxComponent } from '@syncfusion/ej2-angular-dropdowns'
import Utilities from 'src/app/utils/utilities';
import { SioNotification } from 'src/app/shared/interface/notification.interface';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
@Component({
  selector: 'app-types',
  templateUrl: './types.component.html',
  styleUrls: ['./types.component.css']
})
export class TypesComponent implements OnInit {
  typesModel = TypesModel;
  utilities = new Utilities();
  nameType;
  listElements: Array<any>;
  actionOperate: Array<any>;
  actionState: Array<any>;
  allAction: Array<any>;
  idType: any;

  public listCombo: Array<any>;
  public fields: Object = { text: 'name', value: 'Id' };
  public matrizWaterMark: string = 'Seleccione opcion';

  constructor(private typeValuesService: TypeValuesService,
    private sioAlertService: SioAlertService) { }

  @ViewChild(TypesMasterComponent) typesChild;

  @ViewChild('comboMatriz')
  public comboMatriz: ComboBoxComponent;


  ngOnInit() {
    this.getAllTypes();
  }

  onClick() {
    this.getAllTypes();
  }

  getAllTypes() {
    this.typeValuesService.getAllTypes()
      .then((data) => {
        this.typesModel = data;
        this.listCombo = data;
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  changeTypes(event) {
    this.nameType = event.itemData.name;
    this.typesChild.nameType = this.nameType;
    this.typesChild.getAllTypeValues();
  }

  userMessages(type, message) {
    let notifications: SioNotification = new SioNotification();
    notifications.Message = message;
    notifications.Type = type;
    this.sioAlertService.notifications(notifications);
  }
}
