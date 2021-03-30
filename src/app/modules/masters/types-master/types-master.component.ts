import { Component, OnInit, ViewChild, Input, EventEmitter, Output } from '@angular/core';
import { GridComponent, SaveEventArgs, SelectionSettingsModel, ToolbarItems } from '@syncfusion/ej2-angular-grids';
import { TypeValuesService } from '../../../api/services/sio/type-values.service';
import { TypeValuesModel } from 'src/app/model/type-values.model';
import { TypesModel } from 'src/app/model/types.model';
import { FormBuilder, FormGroup } from '@angular/forms';
import { isNullOrUndefined } from 'util';
import Utilities from 'src/app/utils/utilities';
import { SioNotification } from 'src/app/shared/interface/notification.interface';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
@Component({
  selector: 'app-types-master',
  templateUrl: './types-master.component.html',
  styleUrls: ['./types-master.component.css']
})
export class TypesMasterComponent implements OnInit {
  City: any;
  cityName: any;
  ocultColumn: any;
  filterSettings: { mode: string; immediateModeDelay: number; };
  utilities = new Utilities();
  formDescriptionEvent: FormGroup;
  @Input() nameVar: any;
  @Input() idType: any;
  varService;
  @Input() nameType: any;
  @Output() callfUnctionDeleteFather = new EventEmitter<any>();
  @Output() callfUnctionAddFather = new EventEmitter<any>();
  @ViewChild('gridTypeValues')
  grid: GridComponent;
  sortOptions = { columns: [{ field: 'order', direction: 'Ascending' }] };
  typeValues: TypeValuesModel[];
  selectionSettings: SelectionSettingsModel;
  typesModel = TypesModel;
  dataMessage = {
    message: '',
    class: '',
    visibility: false
  };
  // Elementos del modal de eventos
  toolbar: ToolbarItems[] | Object;
  selectedEvents: any;
  editSettings: object;
  typeValuesModel: TypeValuesModel = new TypeValuesModel();
  public editparams: Object;

  constructor(
    private typeValuesService: TypeValuesService,
    private sioAlertService: SioAlertService,
    private formBuider: FormBuilder) { }

  ngOnInit() {
    this.formDescriptionEvent = this.formBuider.group({
      eventValue: [''],
      eventDescription: [''],
      eventOrder: [''],
    });

    this.filterSettings = { mode: 'Immediate', immediateModeDelay: 500 };
    this.editSettings = { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Dialog', showDeleteConfirmDialog: true, AddFormTitle: 'añadir matriz' };
    this.toolbar = ['Add', 'Delete'];
    this.selectionSettings = { persistSelection: true, type: 'Multiple', checkboxOnly: true };
    this.getAllTypeValues();
    this.editparams = { params: { popupHeight: '300px' } };
  }
  actionComplete(args) {
    if(!isNullOrUndefined(args.dialog)){args.dialog.width = '400px'}
    if (this.nameVar != undefined) {
      if ((args.requestType === 'beginEdit' || args.requestType === 'add')) {
        let dialog = args.dialog;
        // change the header of the dialog
        dialog.header = args.requestType === 'beginEdit' ? 'Editar Matriz' : 'Crear Matriz';
      }
    }
  }

  // Ejecuta el servicio getAll Type values Tipos de Maniobras típicas
  getAllTypeValues() {
    if (this.nameVar != undefined) {
      this.varService = this.nameVar;
      this.ocultColumn = true;
    } else {
      this.varService = this.nameType;
      this.ocultColumn = false;
    }
    this.typeValuesService.getbytype(this.varService)
      .then((data) => {
        this.typeValues = data;
        this.idType = this.typeValues[0].typeId;
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  // Choose city using select dropdown
  changeCity(e) {
    this.cityName.setValue(e.target.value, {
      onlySelf: true
    })
  }

  async actionBegin(args: SaveEventArgs) {
    if (args.requestType === 'save') {
      if (this.typeValuesModel.id !== null && args.action === 'add') {
        this.typeValuesModel.value = this.formDescriptionEvent.get('eventValue').value;
        this.typeValuesModel.order = 0;
        this.typeValuesModel.description = this.formDescriptionEvent.get('eventDescription').value;
        this.typeValuesModel.typeId = this.idType;
        await this.peticionDateEvent();
      } else if (this.typeValuesModel.id !== null && args.action === 'edit') {
        let propertiesUpdate = JSON.parse(JSON.stringify(args.rowData));
        this.typeValuesModel.id = propertiesUpdate.id;
        this.typeValuesModel.value = this.formDescriptionEvent.get('eventValue').value;
        this.typeValuesModel.order = propertiesUpdate.order;
        this.typeValuesModel.description = this.formDescriptionEvent.get('eventDescription').value;
        this.typeValuesModel.typeId = this.idType;
        await this.peticionUpdateType();
      }
      this.formDescriptionEvent = this.formBuider.group({
        eventValue: [''],
        eventDescription: [''],
        eventOrder: [''],
      });
      if(!isNullOrUndefined(this.grid.renderModule)) {this.grid.refresh()}
      this.getAllTypeValues();
    }
    if (args.requestType === 'delete') {
      const service = this.typeValuesService;
      this.selectedEvents = this.grid.getSelectedRecords();
      const deleteGrid: Array<TypeValuesModel> = JSON.parse(JSON.stringify(this.selectedEvents));
      let callfUnctionFather = this.callfUnctionDeleteFather;
      let notificationMessageError = this.userMessages;
      deleteGrid.forEach(function (item) {
        service.deleteTypeDependency(item.id).then(() => {
          callfUnctionFather.emit(item.id);
        })
          .catch((error) => {
            notificationMessageError('error', this.utilities.parseMessageServerInMessageUser(error));
          });
      });
    }
    if (args.requestType === 'beginEdit') {
      let propertiesUpdate = JSON.parse(JSON.stringify(args.rowData));
      this.formDescriptionEvent.controls['eventValue'].setValue(propertiesUpdate.value);
      this.formDescriptionEvent.controls['eventDescription'].setValue(propertiesUpdate.description);
    }
    if (args.requestType === 'add') {
      this.formDescriptionEvent.controls['eventValue'].setValue('');
      this.formDescriptionEvent.controls['eventDescription'].setValue('');
    }
  }

  async peticionDateEvent() {
    let callfUnctionAddFather = this.callfUnctionAddFather;
    const rpt = await this.typeValuesService.createTypeValue(this.typeValuesModel)
      .then((data) => {
        callfUnctionAddFather.emit();
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    return rpt;
  }

  async peticionUpdateType() {
    let callfUnctionAddFather = this.callfUnctionAddFather;
    const updateType = await this.typeValuesService.updateTypeValue(this.typeValuesModel, this.typeValuesModel.id)
      .then(() => {
        callfUnctionAddFather.emit();
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    return updateType;
  }
  /**
   * Agrega tipo de filtrado a compontente grid por columna
   * @param args captura eventos en grids
   */
  begin(args: any): void {
    if (args.requestType == "filtering" && !isNullOrUndefined(args.currentFilteringColumn)) {
      args.columns.forEach(col => { col.operator = 'contains'; });// set the “contains” operator for the columns  
    }
  }

  userMessages(type, message) {
    let notifications: SioNotification = new SioNotification();
    notifications.Message = message;
    notifications.Type = type;
    this.sioAlertService.notifications(notifications);
  }
}
