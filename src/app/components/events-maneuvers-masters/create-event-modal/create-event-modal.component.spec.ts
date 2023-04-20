import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { CreateEventModalComponent } from './create-event-modal.component';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { environment } from 'src/environments/environment';
import { statusEventMock } from '@mocks/statusMock';
import { EventsModel } from 'src/app/model/events.model';
import { classificationListMock, detailedCausesMock, eventAllDataMock, eventNullParametersMock, eventWithData } from '@mocks/eventsMock';
import { ComboboxComponent } from '../../combobox/combobox.component';
import { EventsService } from 'src/app/api/services/sio/events.service';
import { HttpModule } from '@angular/http';
import { EventManeuverServiceEvent } from '../../../events/events-maneuver.service.Event';
import { TypeValuesModel } from 'src/app/model/type-values.model';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AuthenticationMock } from '@utils/mocks/authenticationMock';
import { UserServiceEvent } from 'src/app/events/user.service.Event';
import { UserModel } from 'src/app/model/user.model';
import { AuthenticationService } from '@auth/authentication.service';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { TextBoxComponent } from '@syncfusion/ej2-angular-inputs';

declare var require: any;
const $ = require('jquery');

describe('CreateEventModalComponent', () => {
  let component: CreateEventModalComponent;
  let fixture: ComponentFixture<CreateEventModalComponent>;
  let eventsService: EventsService;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [CreateEventModalComponent],
      schemas: [NO_ERRORS_SCHEMA],
      imports: [HttpModule,
        HttpClientTestingModule,
        RouterTestingModule,
        NgbModule],
      providers: [
        EventManeuverServiceEvent,
        UserServiceEvent,
        { provide: AuthenticationService, useClass: AuthenticationMock },
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock },
      ],
    })
      .compileComponents();
  }));

  beforeEach(() => {
    const service: AuthenticationService = TestBed.get(AuthenticationService);
    service.user = () => {
      return { id: 1, name: "Pepito", roles: [] };
    };
    fixture = TestBed.createComponent(CreateEventModalComponent);
    component = fixture.componentInstance;
    eventsService = TestBed.get(EventsService);
    fixture.detectChanges();
  });

  it('Should set types from a JSON', () => {
    environment.typesEvent.push({ id: 'test', value: 'test', description: 'test' });
    component.ngOnInit();
    expect(component.typesList.length).toEqual(2);
  })

  it('Should set CANO null', () => {
    component.ngOnInit();
    expect(component.dataCANO.length).toEqual(2);
  })

  it('Should set initial date', () => {
    expect(component.event.date).not.toBeNull();
  })

  it('Should set initial status', () => {
    component.statusEvent = statusEventMock;
    // component.stateCombo = new ComboboxComponent()
    component.stateCombo = jasmine.createSpyObj('ComboboxComponent', ['clean']);
    component.setStatus(null);
    let userConect = new UserModel();
    userConect.user = 'Admon';
    userConect.name = 'Administrador';
    userConect.roles = ["SIO_Administrador_XM"];
    userConect.company = 'XM';
    component.user = [userConect];
    component.user.roles = ["SIO_Administrador_XM"];
    expect(component.event.statusTypeId).toEqual('47c1e6db-6432-4f07-a415-933094b8fb25');
  })

  it('Should set status', () => {
    component.stateCombo = jasmine.createSpyObj('ComboboxComponent', ['clean']);
    component.statusEvent = statusEventMock;
    component.setStatus('eca63cb3-0f3d-43b8-a388-8851766ceef6');
    expect(component.eventStatusDescription.value).toEqual('En ejecución');
    expect(component.event.statusTypeId).toEqual('eca63cb3-0f3d-43b8-a388-8851766ceef6');
  })

  it('Should set all combobox', () => {
    component.elementsCombo = jasmine.createSpyObj('ComboboxComponent', ['clean']);
    component.classificationCombo = jasmine.createSpyObj('ComboboxComponent', ['clean']);
    component.typeCombo = jasmine.createSpyObj('ComboboxComponent', ['clean']);
    component.categoryCombo = jasmine.createSpyObj('ComboboxComponent', ['clean']);
    component.detailedCauseCombo = jasmine.createSpyObj('ComboboxComponent', ['clean']);
    component.setComboPrivateProperty = () => { }
    component.classificationList = classificationListMock.slice();
    component.detailedCauses = detailedCausesMock.slice();
    component.setAllCombobox(eventAllDataMock);
    expect(component.typeCombo.defaultValue).toEqual('Reporte DNA')
    expect(component.elementsCombo.defaultValue).toEqual('ABONADO PUNTO A PUNTO XM  EBSA SOGAMOSO')
    expect(component.classificationCombo.defaultValue).toEqual('17513abb-c58e-4004-a8f3-eb46b966b6bd')
    expect(component.categoryCombo.defaultValue).toEqual('Equipos, accesorios e instalaciones de potencia')
    expect(component.detailedCauseCombo.defaultValue).toEqual('Falla descargador de sobretensiones')
    expect(component.dataAnalysis).toEqual('Si')
  })

  it('Should set all combobox with cause null', () => {
    let event = eventAllDataMock;
    event.causeTypeId = null;
    event.cndClassificationId = null;
    component.elementsCombo = jasmine.createSpyObj('ComboboxComponent', ['clean']);
    component.classificationCombo = jasmine.createSpyObj('ComboboxComponent', ['clean']);
    component.typeCombo = jasmine.createSpyObj('ComboboxComponent', ['clean']);
    component.categoryCombo = jasmine.createSpyObj('ComboboxComponent', ['clean']);
    component.detailedCauseCombo = jasmine.createSpyObj('ComboboxComponent', ['clean']);
    component.setComboPrivateProperty = () => { }
    component.classificationList = classificationListMock.slice();
    component.detailedCauses = detailedCausesMock.slice();
    component.setAllCombobox(event);
    expect(component.typeCombo.defaultValue).toEqual('Reporte DNA')
    expect(component.elementsCombo.defaultValue).toEqual('ABONADO PUNTO A PUNTO XM  EBSA SOGAMOSO')
    expect(component.classificationCombo.defaultValue).toEqual('fa22e224-6ea3-4669-b668-5e1204d04b2c')
    expect(component.categoryCombo.defaultValue).toEqual('Otros')
    expect(component.detailedCauseCombo.defaultValue).toEqual('No establecida')
    expect(component.dataAnalysis).toEqual('No')
  })

  it('Should set element in event', () => {
    const element = {
      itemData: {
        id: "Aso0334",
        name: "ABONADO PUNTO A PUNTO CND URRA",
        system: "Otros Equipos",
        typeId: "AsociadoCND",
        subareaId: "Are0015",
        subareaName: "Antioquia",
        substations: "SEDE ISA",
        companyId: "Cia0296",
        companyName: "XM S.A E.S.P",
        companyShortName: "XM"
      },
      isInteracted: true
    }
    component.onChangeElement(element)
    expect(component.event.elementId).toEqual("Aso0334");
  })

  it('Should set element null in event', () => {
    const element = {
      itemData: null,
      isInteracted: true
    }
    //component.canoCombo.clean = () => {}
    // component.canoCombo.clean = () => {}
    component.onChangeElement(element)
    expect(component.event.elementId).toBeNull();
  });

  it('Should set element in event (not interacted)', () => {
    const element = {
      itemData: {
        id: "Aso0334",
        name: "ABONADO PUNTO A PUNTO CND URRA",
        system: "Otros Equipos",
        typeId: "AsociadoCND",
        subareaId: "Are0015",
        subareaName: "Antioquia",
        substations: "SEDE ISA",
        companyId: "Cia0296",
        companyName: "XM S.A E.S.P",
        companyShortName: "XM",
        value: "ABONADO PUNTO A PUNTO CND URRA"
      },
      isInteracted: false
    }
    component.allElements = [element.itemData]
    component.onChangeElement(element)
    expect(component.event.elementId).toEqual("Aso0334");
  })

  it('Should set null CANO if element is null', () => {
    let event: EventsModel = new EventsModel();
    event.elementId = 'idElement';
    const element = { itemData: null, isInteracted: true }
    component.event = event;
    component.onChangeElement(element);
    expect(component.dataCANO.length).toEqual(2);
  })

  beforeEach(() => {
    component.event.hasDNA = component.event.hasFrecuencyEvents = component.event.hasVoltageEvents = false;
  })

  it('Should set voltage in true', () => {
    const event = { value: 'voltage', checked: true };
    component.checkboxEvent(event, event.value);
    expect(component.event.hasVoltageEvents).toBeTruthy();
    expect(component.event.hasDNA).toBeFalsy();
    expect(component.event.hasFrecuencyEvents).toBeFalsy();
  })

  beforeEach(() => {
    component.event.hasDNA = component.event.hasFrecuencyEvents = component.event.hasVoltageEvents = false;
  })

  it('Should set DNA in true', () => {
    const event = { value: 'DNA', checked: true };
    component.checkboxEvent(event, event.value);
    expect(component.event.hasVoltageEvents).toBeFalsy();
    expect(component.event.hasDNA).toBeTruthy();
    expect(component.event.hasFrecuencyEvents).toBeFalsy();
  })

  beforeEach(() => {
    component.event.hasDNA = component.event.hasFrecuencyEvents = component.event.hasVoltageEvents = false;
  })

  it('Should set frequency in true', () => {
    const event = { value: 'frequency', checked: true };
    component.checkboxEvent(event, event.value);
    expect(component.event.hasVoltageEvents).toBeFalsy();
    expect(component.event.hasDNA).toBeFalsy();
    expect(component.event.hasFrecuencyEvents).toBeTruthy();
  })


  it('Should set description in event', () => {
    const event = { value: 'test description field' };
    component.descriptionHandler(event);
    expect(component.event.description).toEqual('test description field')
  })

  it('Should set type event in event', () => {
    const type = {
      itemData: { id: '856f1c06-97ab-4379-82a0-3548aefc0516', value: 'Reporte DNA', description: 'Reporte DNA' },
      isInteracted: true
    };
    component.onChangeType(type);
    expect(component.event.eventTypeId).toEqual('856f1c06-97ab-4379-82a0-3548aefc0516');
  })

  it('Should set type event null', () => {
    const type = { itemData: null, isInteracted: true }
    component.onChangeType(type);
    expect(component.event.eventTypeId).toBeNull();
  })

  it('Should set type event in event', () => {
    const type = {
      itemData: { id: 'eca63cb3-0f3d-43b8-a388-8851766ceef6', value: 'Creado', description: 'Creado' },
      isInteracted: true
    };
    component.onChangestatus(type);
    expect(component.event.statusTypeId).toEqual('eca63cb3-0f3d-43b8-a388-8851766ceef6');
  })

  it('Should set type event null', () => {
    const type = { itemData: null, isInteracted: true }
    component.onChangestatus(type);
    expect(component.event.statusTypeId).toBeNull();
  })

  it('Should validate obligatory fields', () => {
    component.event = new EventsModel()
    component.event.eventTypeId = "123"
    component.event.statusTypeId = "47c1e6db-6432-4f07-a415-933094b8fb25"
    component.event.date = "11/11/2020 11:11"
    component.event.causeTypeId = '123-234'
    component.callAfterThen = () => { };
    component.callAfterCatch = () => { };
    component.validateEvent();
    expect(component.messageError).toBe('')
  })

  it('Should show error message validate obligatory field type', () => {
    // component.elementsCombo =  jasmine.createSpyObj('elementsCombo', ['ngOnChanges']);
    // component.classificationCombo =  jasmine.createSpyObj('classificationCombo', ['ngOnChanges']);
    // component.causeCombo =  jasmine.createSpyObj('causeCombo', ['ngOnChanges']);
    // component.typeCombo =  jasmine.createSpyObj('typeCombo', ['ngOnChanges']);
    // component.categoryCombo =  jasmine.createSpyObj('categoryCombo', ['ngOnChanges']);
    // component.detailedCauseCombo =  jasmine.createSpyObj('detailedCauseCombo', ['ngOnChanges']);
    component.event = new EventsModel()
    component.event.eventTypeId = null;
    component.event.statusTypeId = "47c1e6db-6432-4f07-a415-933094b8fb25"
    component.event.date = "11/11/2020 11:11"
    component.validateEvent();
    expect(component.messageError).toBe('El campo Tipo es obligatorio')
  })

  it('Should show error message validate obligatory field date', () => {
    component.event = new EventsModel()
    component.event.eventTypeId = '123';
    component.event.statusTypeId = "47c1e6db-6432-4f07-a415-933094b8fb25"
    component.event.date = null

    component.validateEvent();
    expect(component.messageError).toBe('El campo Fecha / Hora es obligatorio')
  })

  it('Should set null in event', () => {
    const event = { itemData: null, isInteracted: true }
    component.causeCombo = new ComboboxComponent()
    component.causeCombo.clean = () => { }
    component.onChangeCategory(event);
    expect(component.detailedCausesByCategory).toEqual([''])
  })

  it('Should set a cause in event', () => {
    const event = { itemData: "Cableado secundario AC o DC", isInteracted: true }
    component.causeCombo = jasmine.createSpyObj('ComboboxComponent', ['clean']);
    component.detailedCauses = detailedCausesMock.slice();
    component.onChangeCategory(event);
    expect(component.detailedCausesByCategory.length).toEqual(8)
  })

  it('Should remove cause from event', () => {
    const event = { itemData: "Cableado secundario AC o DC", isInteracted: true };
    component.causeCombo = jasmine.createSpyObj('ComboboxComponent', ['clean']);
    component.detailedCauses = detailedCausesMock.slice();
    component.onChangeCategory(event);
    expect(component.causeCombo.defaultValue).toBeUndefined()
    expect(component.event.causeType).toBeUndefined()
  })

  it('Should set date correctly', () => {
    let event = '11/11/2020 00:00';
    component.onChangeDate(event);
    expect(component.event.date).not.toBeNaN();
  })

  it('Should set null date', () => {
    const event = null;
    component.onChangeDate(event);
    expect(component.event.date).toBeNull();
  })

  it('Should set cause null', () => {
    const cause = { itemData: null, isInteracted: true };
    component.onChangeCause(cause);
    expect(component.event.causeTypeId).toBeNull();
  })

  it('Should set cause ', () => {
    component.event.causeType = new TypeValuesModel();
    const cause = { itemData: { id: '123' }, isInteracted: true };
    component.onChangeCause(cause);
    expect(component.event.causeTypeId).toEqual('123');
  })

  it('Should doesnt set cause  ', () => {
    const cause = { itemData: { id: '123' } };
    component.onChangeCause(cause);
    expect(component.event.causeTypeId).not.toBeNull();
  })

  it('Should set element in combo', () => {
    let event = [{ value: 'test' }];
    component.elementsCombo = jasmine.createSpyObj('ComboboxComponent', ['clean']);
    component.onElementSelected(event);
    expect(component.elementsCombo.defaultValue).not.toBeNull();
  })

  it('Should set CND null', () => {
    const event = { itemData: null, isInteracted: true };
    component.onChangeClassification(event);
    expect(component.event.cndClassificationId).toBeNull();
    expect(component.dataAnalysis).toEqual('');
  })

  it('Should set CND different to null', () => {
    const event = { itemData: { id: 'e60b93c1-dd16-41bc-884f-183561e0d7f7', description: 'asdf[1]' }, isInteracted: true };
    component.onChangeClassification(event);
    expect(component.event.cndClassificationId).not.toBeNull();
    expect(component.dataAnalysis).toEqual('Si');
  })

  it('Should test if is not interacted (onChangeClassification)', () => {
    const event = { itemData: 'a', isInteracted: false }
    component.onChangeClassification(event)
    expect(component.dataAnalysis).toEqual('');
  })

  it('Should clear event', () => {
    component.descriptionTexBox = jasmine.createSpyObj('TextBoxComponent', ['ngOnInit']);
    component.DNAcombobox = jasmine.createSpyObj('CheckBoxComponent', ['ngOnInit']);
    component.frequencyCheckbox = jasmine.createSpyObj('CheckBoxComponent', ['ngOnInit']);
    component.voltageCheckbox = jasmine.createSpyObj('CheckBoxComponent', ['ngOnInit']);
    component.elementsCombo = jasmine.createSpyObj('ComboboxComponent', ['clean']);
    component.classificationCombo = jasmine.createSpyObj('ComboboxComponent', ['clean']);
    component.causeCombo = jasmine.createSpyObj('ComboboxComponent', ['clean']);
    component.typeCombo = jasmine.createSpyObj('ComboboxComponent', ['clean']);
    component.categoryCombo = jasmine.createSpyObj('ComboboxComponent', ['clean']);
    component.detailedCauseCombo = jasmine.createSpyObj('ComboboxComponent', ['clean']);
    component.event = eventWithData;
    component.resetCombobox = () => { };
    component.clearForm();
    expect(component.event.eventTypeId &&
      component.event.elementId &&
      component.event.cndClassificationId &&
      component.event.causeTypeId &&
      component.event.description &&
      component.event.cano).toBeUndefined();
  })

  it('Should test if is not interacted (onChangeType)', () => {
    const event = { itemData: 'a', isInteracted: false }
    component.onChangeType(event)
    expect(component).toBeTruthy();
  })

  it('Should test if is not interacted (onChangeCategory)', () => {
    component.causeCombo = jasmine.createSpyObj('ComboboxComponent', ['clean']);
    const event = { itemData: 'a', isInteracted: false }
    component.detailedCauses = detailedCausesMock.slice();
    component.onChangeCategory(event)
    expect(component).toBeTruthy();
  })

  it('Should call update service', () => {
    component.callAfterThen = () => { }
    component.callAfterCatch = () => { };
    component.createEventMode = false;
    spyOn(eventsService, 'updateEvent').and.returnValue(Promise.resolve([{ id: "1" }]))
    component.saveEvent({});
    expect(eventsService.updateEvent).toHaveBeenCalled();
  })

  it('Should call callAfterThen from service', () => {
    component.callAfterThen = () => { }
    component.callAfterCatch = () => { };
    component.createEventMode = false;
    spyOn(eventsService, 'updateEvent').and.returnValue(Promise.resolve());
    component.saveEvent({});
    expect(eventsService.updateEvent).toHaveBeenCalled();
  })

  it('Should call callAfterCatch from service', () => {
    component.callAfterThen = () => { };
    component.callAfterCatch = () => { };
    component.createEventMode = true;
    spyOn(eventsService, 'updateEvent').and.returnValue(Promise.reject({ status: 400 }));
    component.saveEvent({});
    expect(eventsService.updateEvent).toHaveBeenCalled();
  })

  it('Should call callAfterCatch', () => {
    component.descriptionTexBox = jasmine.createSpyObj(TextBoxComponent, ['ngOnInit']);
    component.clearForm = () => true;
    component.callAfterCatch({});
    expect(component.callAfterCatch).toBeTruthy()
  });

  it('Should call callAfterThen', () => {
    component.createEventModal = jasmine.createSpyObj('DialogComponent', ['hide']);
    component.descriptionTexBox = jasmine.createSpyObj(TextBoxComponent, ['ngOnInit']);
    component.clearForm = () => true;
    component.callAfterThen();
    expect(component.callAfterThen).toBeTruthy()
  })

  it('Should show edit event modal', () => {
    component.createEventModal = jasmine.createSpyObj('DialogComponent', ['hide', 'show']);
    component.typeCombo = jasmine.createSpyObj('typeCombo', ['ngOnChanges']);
    component.typeCombo.combobox = jasmine.createSpyObj('ComboBox', ['showSpinner']);
    component.dateTime = jasmine.createSpyObj('DatetimeComponent', ['ngOnInit']);
    component.setStatus = () => { }
    component.setAllCombobox = () => { }
    component.typeCombo.defaultValue = undefined;
    component.showModal('modalNewEvents', true, eventAllDataMock);
    expect(component.event.id).toEqual(eventAllDataMock.id)
  })

  it('Should set date form event object', () => {
    component.createEventModal = jasmine.createSpyObj('DialogComponent', ['hide', 'show']);
    component.typeCombo = jasmine.createSpyObj('typeCombo', ['ngOnChanges']);
    component.typeCombo.combobox = jasmine.createSpyObj('ComboBox', ['showSpinner']);
    component.dateTime = jasmine.createSpyObj('DatetimeComponent', ['ngOnInit']);
    component.setStatus = () => { }
    component.setAllCombobox = () => { }
    component.showModal('modalNewEvents', false, eventAllDataMock);
    expect(component.event.date).toEqual('2020-12-09T17:53:00')
  })

  it('Should return empty extractRequireAnalysis', () => {
    component.extractRequireAnalysis('asdf1[0]');
    expect(component.extractRequireAnalysis('asdf1[0]')).toEqual('No')
  })

});
