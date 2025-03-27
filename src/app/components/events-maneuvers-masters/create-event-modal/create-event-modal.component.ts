import { Component, Input, OnInit, Output, ViewChild, EventEmitter } from '@angular/core';
import { environment } from 'src/environments/environment';
import utils from '../../../utils/utils'
import { EventsModel } from 'src/app/model/events.model';
import { TypeValueModel } from 'src/app/model/TypeValue';
import { ComboboxComponent } from '../../combobox/combobox.component';
import Utilities from 'src/app/utils/utilities';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';
import { TypeValuesModel } from 'src/app/model/type-values.model';
import { TextBoxComponent } from '@syncfusion/ej2-angular-inputs';
import { EventsService } from 'src/app/api/services/sio/events.service';
import { EventManeuverServiceEvent } from '../../../events/events-maneuver.service.Event';
import { DatetimeComponent } from '../../datetime/datetime.component';
import { CheckBoxComponent } from '@syncfusion/ej2-angular-buttons';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { ElementsComponent } from '@components/elements/elements.component';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';
import * as moment from 'moment';
import { CneZoneService } from '@services/sio/cne-zone.service';
import { FiltersZoneModel } from '@models/filters-zone.model';
require('jquery-ui-dist/jquery-ui');
const $ = require('jquery');
@Component({
  selector: 'create-event-modal',
  templateUrl: './create-event-modal.component.html',
  styleUrls: ['./create-event-modal.component.scss']
})
export class CreateEventModalComponent implements OnInit {

  private sioAlert: any

  @Input() statusEvent: Array<TypeValueModel> = [];
  @Input() allElements: Array<any> = [];
  @Input() eventCategories: Array<any> = [];
  @Input() detailedCauses: Array<any> = [];
  @Input() classificationList: Array<TypeValuesModel> = [];
  @Input() user: any;

  @Output() modalClosed = new EventEmitter();
  @Output() refreshGrid = new EventEmitter();

  @ViewChild('elementsCombo') elementsCombo: ComboboxComponent;
  @ViewChild('classificationCombo') classificationCombo: ComboboxComponent;
  @ViewChild('causeCombo') causeCombo: ComboboxComponent;
  @ViewChild('typeCombo') typeCombo: ComboboxComponent;
  // @ViewChild('canoCombo') canoCombo: ComboboxComponent;
  @ViewChild('categoryCombo') categoryCombo: ComboboxComponent;
  @ViewChild('detailedCauseCombo') detailedCauseCombo: ComboboxComponent;
  @ViewChild('descriptionTexBox') descriptionTexBox: TextBoxComponent;
  @ViewChild('dateTime') dateTime: DatetimeComponent;
  @ViewChild('DNACheckbox') DNAcombobox: CheckBoxComponent;
  @ViewChild('frequencyCheckbox') frequencyCheckbox: CheckBoxComponent;
  @ViewChild('voltageCheckbox') voltageCheckbox: CheckBoxComponent;
  @ViewChild('stateCombo') stateCombo: ComboboxComponent;
  @ViewChild('modalElementos') public modalElementos: ElementsComponent;
  /**Modal */
  @ViewChild('createEventModal') public createEventModal: DialogComponent;
  public widthModalCopyConsigment = '40%';
  public animationSettingsCopyConsigments = { effect: 'None' };
  public showCloseIconCopyConsigment = true;
  public position: object = { X: 'center', Y: 'top' };
  public isModalCopyConsigment: boolean = true;
  public titleModal = 'Nuevo Evento';

  elementsAsociated = []
  typesList: Array<any> = [];
  detailedCausesByCategory: Array<any> = []
  dataAnalysis: string = '';
  dataCANO: Array<any> = [''];
  event: EventsModel = new EventsModel();
  eventStatusDescription: TypeValueModel = new TypeValueModel();
  utils = new utils();
  utilities = new Utilities();
  date = this.utils.convertDate(new Date());
  messageError: string = '';
  createEventMode: boolean = false;
  elementCano: any;
  blockButtonSave: boolean = false;
  stateList: Array<any> = [];
  rolesList: Array<any> = [];
  elementCanoText: any;
  expandlabel = 'col-md-2';
  validated = null;
  cneZones: any[] = [];
  constructor(private sioAlertService: SioAlertService,
    private loadingScreenService: LoadingScreenService,
    private eventManerversControllerService: EventsService,
    private eventManeuverServiceEvent: EventManeuverServiceEvent,
    private cneZoneService: CneZoneService,
    private auth: AuthenticationService) {
    this.sioAlert = new sioAlertMessage(sioAlertService);
    this.event.date = this.date;
    this.typesList = environment.typesNewEvent;
    this.event.hasVoltageEvents = this.event.hasFrecuencyEvents = this.event.hasDNA = false;
    this.validated = this.auth.objectPermissions();

  }

  ngOnInit() {
    $('#elementsModal').draggable({ handle: '.modal-header' });
    this.dataCANO = environment.yesNotList;
    this.getAllCne();
  }

  redirectLinkManeuvers() {
    let idurl = '0';
    if (this.event.hasDNA) {
      idurl = '1';
    } else if (this.event.hasFrecuencyEvents) {
      idurl = '2';
    } else if (this.event.hasVoltageEvents) {
      idurl = '3';
    }
    let newRelativeUrl = environment.base_hostweb;
    let ocurrenceUrl = 'sucesos/' + idurl;
    window.open(newRelativeUrl + ocurrenceUrl, '_blank');
  }

  clearForm() {
    this.event = new EventsModel();
    this.messageError = null
    this.descriptionTexBox.value = null;
    this.DNAcombobox.checked = false;
    this.frequencyCheckbox.checked = false;
    this.voltageCheckbox.checked = false;
    this.dataAnalysis = '';
    this.resetCombobox()
  }

  /* istanbul ignore next */
  resetCombobox() {
    if (this.elementsCombo.combobox != undefined) this.elementsCombo.combobox.value = null;
    if (this.classificationCombo.combobox != undefined) this.classificationCombo.combobox.value = null;
    if (this.causeCombo.combobox != undefined) this.causeCombo.combobox.value = null;
    if (this.typeCombo.combobox != undefined) this.typeCombo.combobox.value = null;
    if (this.categoryCombo.combobox != undefined) this.categoryCombo.combobox.value = null;
    if (this.detailedCauseCombo.combobox != undefined) this.detailedCauseCombo.combobox.value = null;
    this.elementCanoText = '';
  }

  showModal(modalId: string, createEvent: boolean, eventToEdit?: EventsModel) {
    if (modalId == 'modalNewEvents') {
      const idStatus = this.utilities.isNullOrUndefined(eventToEdit) ? null : eventToEdit.statusType.id;
      this.dateTime.date = eventToEdit.date;
      this.event.date = this.dateTime.date;
      this.dateTime.ngOnInit();
      if (!this.utilities.isNullOrUndefined(eventToEdit)) {
        this.event = JSON.parse(JSON.stringify(eventToEdit));
      }
      this.event.causeTypeId = eventToEdit.causeTypeId;
      this.setStatus(idStatus);
      if (this.typeCombo.defaultValue == undefined) {
        this.typeCombo.defaultValue = 'Evento red de transporte'
        if (this.typeCombo.combobox != undefined) this.typeCombo.combobox.value = this.event.eventTypeId = "cbd7008e-f86f-47fb-94ce-aa086b3b7f1e";
      }
      this.createEventModal.show();
    } else {
      this.showModalElementos();
    }
  }

  /* istanbul ignore next */
  closeModal() {
    if (this.typeCombo != undefined && this.typeCombo.combobox != undefined) {
      this.typeCombo.defaultValue = undefined;
      this.typeCombo.combobox.value = this.event.eventTypeId = "";
      this.modalClosed.emit(true);
    }
    this.createEventModal.hide();
  }

  setStatus(id: string) {
    const idStatus = this.utilities.isNullOrUndefined(id) ? environment.creado : id;
    const index = this.statusEvent.findIndex(item => item.id === idStatus);
    if (index != -1) {
      this.eventStatusDescription = this.statusEvent[index]
      this.event.statusTypeId = this.eventStatusDescription.id;
      this.stateCombo.defaultValue = this.eventStatusDescription.value;
      this.user = this.auth.user();
      this.rolesList = !Array.isArray(this.user.roles) ? this.user.roles.split(',') : this.user.roles;
      let rol = this.rolesList.filter(o => o == "SIO_Administrador_XM" || o == "SIO_Analista_XM");
      if (rol.length > 0) {
        if (idStatus == environment.creado) {
          this.stateCombo.enabled = true;
        } else {
          this.stateCombo.enabled = this.validated.MODAL_PANEL_EVENTOS_MANIOBRAS_EDICION;
        }
      } else {
        this.stateCombo.enabled = this.validated.MODAL_PANEL_EVENTOS_MANIOBRAS_EDICION;
      }
      // 
    }
  }

  setAllCombobox(event: EventsModel) {
    this.typeCombo.defaultValue = event.eventType.value;
    this.elementsCombo.defaultValue = event.elementName;
    this.elementCanoText = event.cano ? 'Si' : 'No';
    if (!this.utilities.isNullOrUndefined(event.element) && this.utilities.isNullOrUndefined(event.cndClassificationId)) {
      if (event.element.esquemaCalidad == 'Str')
        event.cndClassificationId = 'fa22e224-6ea3-4669-b668-5e1204d04b2c';
      if (event.element.esquemaCalidad == 'Stn')
        event.cndClassificationId = 'a6c41ee4-666c-42a5-b687-66903ca26f13';

      this.classificationCombo.defaultValue = event.cndClassificationId;
    } else {
      this.classificationCombo.defaultValue = event.cndClassificationId;
    }
    this.dataAnalysis = this.extractRequireAnalysis(event.cndClassificationId);
    this.detailedCauses.forEach(cause => {
      if (cause.data.some(data => data.id === event.causeTypeId)) {
        this.categoryCombo.defaultValue = cause.description;
        const detailedCause = cause.data.find(d => d.id === event.causeTypeId);
        this.detailedCauseCombo.defaultValue = this.utilities.isNullOrUndefined(detailedCause) ? null : detailedCause.description;
      }
    });

    if (this.utilities.isNullOrUndefined(this.detailedCauseCombo.defaultValue) || this.utilities.isNullOrUndefined(event.causeTypeId)) {
      this.categoryCombo.defaultValue = 'Otros';
      event.causeTypeId = '6f2a0fbe-dd9d-4bb5-be40-ebcf6a015b09'
      this.detailedCauseCombo.defaultValue = 'No establecida';
    }
    this.setComboPrivateProperty();
  }

  /* istanbul ignore next */
  setComboPrivateProperty() {
    this.elementsCombo.combobox.value = this.elementsCombo.defaultValue;
    this.typeCombo.combobox.value = this.typeCombo.defaultValue;
    this.classificationCombo.combobox.value = this.classificationCombo.defaultValue;
    this.categoryCombo.combobox.value = this.categoryCombo.defaultValue;
    this.causeCombo.combobox.value = this.causeCombo.defaultValue;
  }

  loadDetailedCauseByCategory(category: object) {
    let categorySelected = this.detailedCauses.find(item => item.description === category)
    if (this.utilities.isNullOrUndefined(categorySelected)) return ['']
    return categorySelected.data.length == 0 ? [''] : categorySelected.data
  }

  extractRequireAnalysis(id: string) {
    if (id == null) return ''
    return environment.eventClasificationCND.some(c => c.id == id) ? 'Si' : 'No'
  }

  onChangeClassification(event) {
    if (!event.isInteracted) { return }
    if (event.itemData == null) {
      this.event.cndClassificationId = null;
      this.dataAnalysis = '';
      return;
    }
    this.event.cndClassificationId = event.itemData.id;
    this.dataAnalysis = this.extractRequireAnalysis(event.itemData.id);
  }

  onChangeType(event) {
    if (!event.isInteracted) { return }
    if (event.itemData != null) {
      this.event.eventTypeId = event.itemData.id;
      const type = environment.typesEvent.find(item => item.id == event.itemData.id);
      if (this.event.eventType == undefined) this.event.eventType = new TypeValuesModel();
      this.event.eventType.description = type.description;
      this.event.eventType.value = type.value;
      this.event.eventType.id = type.id;
    }
    else { this.event.eventTypeId = null }
  }

  onChangestatus(event) {
    if (!event.isInteracted) {
      return;
    }
    if (event.itemData != null) {
      this.event.statusTypeId = event.itemData.id;
      let state = environment.typesEventManeuvers.find(item => item.id == event.itemData.id);
      if (this.event.statusType == undefined) {
        this.event.statusType = new TypeValuesModel();
      }
      this.event.statusType.description = state.description;
      this.event.statusType.value = state.value;
      this.event.statusType.id = state.id;
    } else {
      this.event.statusTypeId = null
    }
  }


  onElementSelected(event) {
    this.elementsCombo.defaultValue = event[0].value;
    this.elementsAsociated = []
  }

  onChangeCause(event) {
    if (!event.isInteracted) { return }
    if (event.itemData == null) { this.event.causeTypeId = null }
    else {
      this.event.causeTypeId = event.itemData.id;
      this.event.causeType.id = event.itemData.id;
      this.event.causeType.description = event.itemData.description;
      this.event.causeType.disabled = event.itemData.disabled;
      this.event.causeType.order = event.itemData.order;
      this.event.causeType.type = event.itemData.type;
      this.event.causeType.typeId = event.itemData.typeId;
      this.event.causeType.value = event.itemData.value;
    }
  }

  onChangeElement(event) {
    let element = event.itemData;
    if (element == null) {
      this.event.cano = this.event.elementId = this.event.elementName = this.event.elementSubareaName = null;
      this.elementCano = '';
      this.elementCanoText = '';
      return;
    }
    if (!event.isInteracted) {
      element = this.allElements.find(item => item.name == element.name);
    }
    if (element != null) {
      this.event.elementId = element.id;
      this.event.elementName = element.name;
      this.event.elementSubareaName = element.subareaName;
      // this.event.cano = !this.utilities.isNullOrUndefined(element.cano) && element.cano != '' ? true : false;
      this.event.cano = this.findElementCne(this.event);
      console.log("fecha del evento", this.event["scheduledStartDate"]);
      this.elementCano = this.event.cano ? 'si' : 'no';
      this.elementCanoText = this.event.cano ? 'Si' : 'No';
    }
  }

  onChangeDate(event) {
    if (event != null) { this.event.date = this.utils.convertDate(event) }
    else { this.event.date = null }
  }

  onChangeCategory(event) {
    if (event.isInteracted) this.causeCombo.clean();
    this.event.causeTypeId = null;
    if (event.itemData == null) {
      this.detailedCausesByCategory = JSON.parse(JSON.stringify(['']));
      return
    }
    this.detailedCausesByCategory = this.loadDetailedCauseByCategory(event.itemData);
  }

  checkboxEvent(event: any, type: string) {
    const checked = event.checked;
    switch (type) {
      case 'DNA':
        this.event.hasDNA = checked;
        this.event.hasFrecuencyEvents = false;
        this.event.hasVoltageEvents = false;
        break;

      case 'frequency':
        this.event.hasFrecuencyEvents = checked;
        this.event.hasDNA = false;
        this.event.hasVoltageEvents = false;
        break;

      case 'voltage':
        this.event.hasVoltageEvents = checked;
        this.event.hasDNA = false;
        this.event.hasFrecuencyEvents = false;
        break;
    }
  }

  descriptionHandler(event) {
    this.event.description = event.value;
    this.event['infoAditional'] = { description: event.value }
  }

  validateEvent() {
    this.messageError = '';
    if (this.event.date == null || this.event.date == "aN/aN/NaN aN:aN") {
      this.messageError = 'El campo Fecha / Hora es obligatorio';
    }
    else if (this.event.eventTypeId == null) {
      this.messageError = 'El campo Tipo es obligatorio';
    }
    else {
      this.saveEvent(this.event);
    }
  }

  callAfterThen() {
    this.clearForm();
    this.modalClosed.emit(true);
    this.blockButtonSave = false;
    this.createEventModal.hide();
    this.loadingScreenService.stopLoading();
  }

  callAfterCatch(error) {
    this.clearForm();
    this.modalClosed.emit(true);
    this.blockButtonSave = false;
    this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    this.loadingScreenService.stopLoading();
  }

  saveEvent(event) {
    this.loadingScreenService.startLoading();
    this.blockButtonSave = true;
    event.actionsTemporary = [];
    this.eventManerversControllerService.updateEvent(event)
      .then(() => {
        this.callAfterThen()
      })
      .catch(error => this.callAfterCatch(error));
  }

  showModalElementos() {
    this.modalElementos.showModalElementos();
  }

  getAllCne() {
    let date = moment().format('MM/DD/YYYY HH:mm');
    let filtersExcludedZones: FiltersZoneModel = new FiltersZoneModel();
    filtersExcludedZones.dateFrom = moment(date).format('YYYY/MM/DD HH:mm');
    filtersExcludedZones.dateTo = moment(date).format('YYYY/MM/DD HH:mm');
    filtersExcludedZones.rangeDateBetweenZone = true;
    filtersExcludedZones.statusExclude = [environment.statusCreated];

    this.cneZoneService.filterZones(filtersExcludedZones)
      .then((data) => {
        console.log("se consultan las cne: ", data);
        this.cneZones = data;
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  findElementCne(event) {
    let fecha = '';
    if (event["scheduledStartDate"]) {
      fecha = moment(event["scheduledStartDate"], "YYYY-MM-DD HH:mm:ss").format("YYYY-MM-DDTHH:mm:ss");
    } else {
      fecha = moment(event.date, "MM/DD/YYYY HH:mm").format("YYYY-MM-DDTHH:mm:ss");
    }
    let result = this.cneZones.find(obj =>
      obj.elements.some(element => {
        return element.elementId === event.elementId && fecha >= obj.startDate && (!obj.endDate || fecha <= obj.endDate)
      }));
    if (this.utilities.isNullOrUndefined(result)) { return false; } else { return true; }
  }
}
