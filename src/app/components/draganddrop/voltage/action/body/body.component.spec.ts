import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { BodyComponent } from './body.component';
import { FormsModule } from '@angular/forms';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA, SimpleChanges } from '@angular/core';
import { DragManeuverServiceEvent } from 'src/app/events/drag-maneuver.service.Event';
import { ClockServiceEvent } from 'src/app/events/clock.service.Event';
import { SessionStorageService } from 'src/app/api/services/session-storage.service';
import { VoltageServiceEvent } from 'src/app/events/voltage.service.Event';
import { VoltageServiceEventMock } from '@mocks/servicesMock/voltageServiceEventMock';
import { ElementActionTypeControllerService } from 'src/app/db/controller/elementactiontype.controller.service';
import { ElementActionTypeControllerServiceMock } from '@mocks/servicesMock/elementActionTypeControllerServiceMock';
import { DbService } from 'src/app/db/indexeddb.service';
import { DbServiceMock } from '@mocks/servicesMock/DbServiceMock';
import { HttpModule } from '@angular/http';
import { actionsMock, ErrorInDbActionsMock, historicalActionsMock} from '@mocks/actionsMock';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { RouterModule } from '@angular/router';
import { environment } from 'src/environments/environment';
import { elementsMockClass } from '@mocks/elementsMock';
import { ComboboxComponent } from 'src/app/components/combobox/combobox.component';
import { ElementsService } from 'src/app/api/services/sio/elements.service';
import Utils from 'src/app/utils/utils';
import ElementsRestrictionsUtil from 'src/app/utils/template/elements-restrictions';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { MatrixControllerServiceMock } from '@mocks/servicesMock/matrixControllerServiceMock';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('BodyComponent', () => {
  let component: BodyComponent;
  let fixture: ComponentFixture<BodyComponent>;
  let service: AuthenticationService;
  let elementsService: ElementsService;
  let sioAlertService: SioAlertService;
  let elementsMock = new elementsMockClass();
  let utils = new Utils();

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        BodyComponent,
        AssetUrlPipe
      ],
      imports: [
        FormsModule,
        HttpModule,
        RouterModule.forRoot([]),
        RouterTestingModule,
        HttpClientTestingModule,
      ],
      providers: [
        AuthenticationService,
        {provide: VoltageServiceEvent, useClass: VoltageServiceEventMock},
        {provide: DbService, useClass: DbServiceMock},
        DragManeuverServiceEvent,
        ClockServiceEvent,
        ElementsService,
        SessionStorageService,
        ElementActionTypeControllerService,
        SioAlertService,
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BodyComponent);
    component = fixture.componentInstance;
    component.validated = []
    service = TestBed.get(AuthenticationService);
    elementsService = TestBed.get(ElementsService);
    sioAlertService = TestBed.get(SioAlertService);
    service.user = () => {      
      return { id: 1, name: "Pepito", roles: [], companies: [{companiaID: "Ung0133"}]};
    };
    component.action = Object.assign({}, actionsMock[0]);
  });

  it('should create', () => {
    component.action.verificationNote = undefined;
    component.ngOnInit();
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should set value in additionalFieldValue > to 4 digits', () => {
    let value: any = {
      srcElement:{
        value: 0
      }
  };
    value.srcElement.value = "12345"; 
    component.keyup(value);
    expect(component.action.additionalFieldsValue).toEqual("1234")
  })

  it('should set value in additionalFieldValue < to 4 negative digits', () => {
    let value: any = {
      srcElement:{
        value: 0
      }
  };
    value.srcElement.value = "-12345"; 
    component.keyup(value);
    expect(component.action.additionalFieldsValue).toEqual("-1234")
  })

  it('should set value in additionalFieldValue', () => {
    let value: any = {
      value: "123"
    };
    component.valueChange(value);
    expect(component.action.additionalFieldsValue).toEqual("123")
  })

  it('should test ngOnchanges', () => {
    component.elements = elementsMock.loadElements();
    component.transitions = [{actionType: 'e8416b20-b71b-4025-b67a-375188f48353', transitions: Object.assign({}, actionsMock[0].transitions)}];
    component.action = Object.assign({}, actionsMock[0]);
    let changes: SimpleChanges = {elements: {previousValue: {}, currentValue: {}, firstChange: true, isFirstChange() {return true}}, transitions: {previousValue: {}, currentValue: {}, firstChange: true, isFirstChange() {return true}}, action: {previousValue: {}, currentValue: {}, firstChange: true, isFirstChange() {return true}}};
    spyOn(component, "validateCompanyInit");
    spyOn(component, "getElementByActionTypeId");
    spyOn(component, "setElementAndAction");
    spyOn(component, "disabledEnabledValueInput");
    component.ngOnChanges(changes);
    expect(component.validateCompanyInit).toHaveBeenCalled();
    expect(component.getElementByActionTypeId).toHaveBeenCalled();
    expect(component.setElementAndAction).toHaveBeenCalled();
    expect(component.disabledEnabledValueInput).toHaveBeenCalled();
  });

  it('should set element and action selected for combos', () => {
    component.transitions = [{actionType: 'e8416b20-b71b-4025-b67a-375188f48353', transitions: JSON.parse(JSON.stringify(ErrorInDbActionsMock[0].transitions))}];
    component.action = Object.assign({}, ErrorInDbActionsMock[0]);
    component.setElementAndAction();
    expect(component.selectedAction).not.toContain('Seleccione acción');
    expect(component.selectedElement).not.toContain('Seleccione elemento');
  });

  it('should enabled or disabled combobox action', () => {
    component.activateComboAction = true;
    component.activateComboActions();
    expect(component.activateComboAction && component.activateComboElement).toBeFalsy();
  });

  it('should enabled or disabled combobox element', () => {
    component.activateComboElement = true;
    component.activateComboElements();
    expect(component.activateComboAction && component.activateComboElement).toBeFalsy();
  });

  it('should change selected action for the combo of action', () => {
    let transitionSelected = {itemData: Object.assign({}, actionsMock[0].transitions[0])};
    spyOn(component.changeTransition, 'emit');
    component.valueChangeTransition(transitionSelected);
    expect(component.changeTransition.emit).toHaveBeenCalledWith(component.action);
    // expect(component.selectedAction).toContain(transitionSelected.itemData.value);
  });

  it('should not return index of element', () => {
    let indexElement = component.elementExistInList({});
    expect(indexElement).toBeFalsy();
  });

  it('should return index of element', () => {
    let dataElements = {dataSource: elementsMock.loadElements(), itemData: elementsMock.loadElements()[0]};
    let indexElement = component.elementExistInList(dataElements);
    expect(indexElement).toBeGreaterThanOrEqual(0);
  });

  it('should clear element of action', () => {
    component.action = Object.assign({}, ErrorInDbActionsMock[0]);
    component.clearElement();
    expect(component.action.elementCompanyName && component.action.elementCompanyShortName && component.action.elementId && component.action.elementTypeId).toBeNull();
    expect(component.action.elementType).toBeUndefined();
  });

  it('should clear element of the action', () => {
    let dataElements = {dataSource: elementsMock.loadElements(), itemData: elementsMock.loadElements()[0]};
    component.action = Object.assign({}, ErrorInDbActionsMock[0]);
    component.$comboboxElements = new ComboboxComponent();
    component.$comboboxElements.clean = function() {};
    component.valueChangeElement(dataElements);
    expect(component.action.elementCompanyName && component.action.elementCompanyShortName && component.action.elementId && component.action.elementTypeId).toBeNull();
    expect(component.action.elementType).toBeUndefined();
  });

  it('should change element of action', () => {
    let element = elementsMock.loadElements()[0]
    element.elementName = element.value;
    let dataElements = {dataSource: elementsMock.loadElements(), itemData: element};
    spyOn(elementsService ,'getElementById').and.returnValue(Promise.resolve(elementsMock.loadElementsIndexDbMock()[0]));
    spyOn(component.changeElement, 'emit');
    component.valueChangeElement(dataElements);
    expect(elementsService.getElementById).toHaveBeenCalled();
    expect(component.changeElement.emit).toHaveBeenCalledWith(component.action);
    expect(component.action.elementId).toEqual(dataElements.itemData.elementId);
  });

  it('should change userMessages', () => {
    let element = elementsMock.loadElements()[0]
    element.elementName = element.value;
    let dataElements = {dataSource: elementsMock.loadElements(), itemData: element};
    spyOn(elementsService ,'getElementById').and.returnValue(Promise.reject({status: 500}));
    component.valueChangeElement(dataElements);
    expect(elementsService.getElementById).toHaveBeenCalled();
  });

  it('should change instruction time', () => {
    let date = new Date();
    component.valueChangeInstructionTime(date);
    expect(component.instructionTime).toEqual(utils.convertDate(date));
    expect(component.action.error).toBeFalsy();
  });

  it('should change ocurrence time', () => {
    let date = new Date();
    component.valueChangeOcurrenceTime(date);
    expect(component.occurrenceTime ).toEqual(utils.convertDate(date));
    expect(component.action.error).toBeFalsy();
  });

  it('should change confirmation time', () => {
    let date = new Date();
    component.valueChangeConfirmationTime(date);
    expect(component.confirmationTime).toEqual(utils.convertDate(date));
    expect(component.action.error).toBeFalsy();
  });

  it('should emit error number 3 when instructionTime event trigger', () => {
    component.action = Object.assign({}, actionsMock[0]);
    component.action.elementId = undefined;
    spyOn(component.changeErrorTime, 'emit');
    component.instructionTimeEvent();
    expect(component.changeErrorTime.emit).toHaveBeenCalledWith(3);
  });

  it('should emit error number 1 when instructionTime event trigger', () => {
    component.action = Object.assign({}, ErrorInDbActionsMock[0]);
    spyOn(component.changeErrorTime, 'emit');
    component.instructionTimeEvent();
    expect(component.changeErrorTime.emit).toHaveBeenCalledWith(1);
  });

  it('should emit instruction time when instructionTime is undefined', () => {
    component.action = JSON.parse(JSON.stringify(ErrorInDbActionsMock[0]));
    component.action.error = false;
    component.instructionTime = undefined;
    spyOn(component.changeInstructionTime, 'emit');
    component.instructionTimeEvent();
    expect(component.changeInstructionTime.emit).toHaveBeenCalledWith(component.action);
    expect(component.action.instructionTime).toEqual(utils.convertDate(new Date()));
  });

  it('should emit instruction time when instructionTime is defined', () => {
    component.action = JSON.parse(JSON.stringify(ErrorInDbActionsMock[0]));
    component.action.error = false;
    component.instructionTime = utils.convertDate(new Date());
    spyOn(component.changeInstructionTime, 'emit');
    component.instructionTimeEvent();
    expect(component.changeInstructionTime.emit).toHaveBeenCalledWith(component.action);
    expect(component.action.instructionTime).toEqual(component.instructionTime);
  });

  it('should emit instructionTimeChecked', () => {
    component.action = JSON.parse(JSON.stringify(ErrorInDbActionsMock[0]));
    spyOn(component.changeInstructionTimeChecked, 'emit');
    component.instructionTimeChecked();
    expect(component.changeInstructionTimeChecked.emit).toHaveBeenCalledWith(component.action);
  });

  it('should emit error when ocurrenceTime is less than instructionTime', () => {
    component.action.instructionTime = "2020-12-14T16:44";
    component.occurrenceTime = "2020-12-13T16:44";
    spyOn(component.changeErrorTime, 'emit');
    component.occurrenceTimeChecked();
    expect(component.changeErrorTime.emit).toHaveBeenCalledWith(4);
  });

  it('should emit ocurrenceTimeChecked', () => {
    component.action = JSON.parse(JSON.stringify(historicalActionsMock[0]));
    component.action.instructionTime = null;
    component.action.occurrenceTime = undefined;
    spyOn(component.changeOccurrenceTime, 'emit');
    component.occurrenceTimeChecked();
    expect(component.action.occurrenceTime).toEqual(component.occurrenceTime);
    expect(component.changeOccurrenceTime.emit).toHaveBeenCalledWith(component.action);
  });

  it('should emit error when confirmationTime is less than occurrenceTime ', () => {
    component.action.instructionTime = "2020-12-14T16:44";
    component.action.occurrenceTime = "2020-12-14T16:44";
    component.confirmationTime = "2020-12-13T16:44";
    spyOn(component.changeErrorTime, 'emit');
    component.confirmationTimeChecked();
    expect(component.changeErrorTime.emit).toHaveBeenCalledWith(5);
  });

  it('should emit confirmationTimeChecked when ocurrenceTime and confirmationTime are null', () => {
    component.action = JSON.parse(JSON.stringify(actionsMock[0]));
    component.action.instructionTime = null;
    component.action.occurrenceTime = null;
    component.action.confirmationTime = null;
    spyOn(component.changeConfirmationTime, 'emit');
    spyOn(component.cleanErrorTime, 'emit');
    component.confirmationTimeChecked();
    expect(component.action.confirmationTime).toEqual(component.confirmationTime);
    expect(component.changeConfirmationTime.emit).toHaveBeenCalledWith(component.action);
    expect(component.cleanErrorTime.emit).toHaveBeenCalledWith(true);
  });

  it('should emit confirmationTimeChecked when ocurrenceTime and confirmationTime are defined', () => {
    component.action = JSON.parse(JSON.stringify(actionsMock[0]));
    component.action.instructionTime = "2020-12-14T16:44";
    component.action.occurrenceTime = "2020-12-14T16:44";
    component.confirmationTime = "2020-12-15T16:44";
    spyOn(component.changeConfirmationTime, 'emit');
    spyOn(component.cleanErrorTime, 'emit');
    component.confirmationTimeChecked();
    expect(component.action.confirmationTime).toEqual(component.confirmationTime);
    expect(component.changeConfirmationTime.emit).toHaveBeenCalledWith(component.action);
    expect(component.cleanErrorTime.emit).toHaveBeenCalledWith(true);
  });

  it('should get element by actionTypeId', () => {
    component.action = JSON.parse(JSON.stringify(actionsMock[1]));
    component.action.elementId = "Aso0334";
    component.elements = JSON.parse(JSON.stringify(elementsMock.loadElements()));
    spyOn(component.elementsRestrictionsUtils ,'getActionByElementTypeByActionTypeId').and.returnValue(Promise.resolve(elementsMock.loadElementsRestrictions()));
    component.getElementByActionTypeId();
    expect(component.elementsRestrictionsUtils.getActionByElementTypeByActionTypeId).toHaveBeenCalled();
    expect(component.action.elementType).toBeUndefined();
  });

  it('should call userMessage when the service have a error', () => {
    component.action = JSON.parse(JSON.stringify(actionsMock[0]));
    component.action.elementId = "Aso0334";
    component.elements = JSON.parse(JSON.stringify(elementsMock.loadElements()));
    spyOn(component.elementsRestrictionsUtils ,'getActionByElementTypeByActionTypeId').and.returnValue(Promise.reject({status: 500}));
    component.getElementByActionTypeId();
    expect(component.elementsRestrictionsUtils.getActionByElementTypeByActionTypeId).toHaveBeenCalled();
  });

  it('should validate the company of the element with the company of the user when those are equal', () => {
    component.action = JSON.parse(JSON.stringify(actionsMock[0]));
    component.action.elementId = "Aso0334";
    component.elements = JSON.parse(JSON.stringify(elementsMock.loadElements()));
    component.elements[2].companyId = "Ung0133";
    component.validateCompanyInit();
    expect(component.action.validationCompany).toBeTruthy();
  });

  it('should validate the company of the element with the company of the user when those are not equal', () => {
    component.action = JSON.parse(JSON.stringify(actionsMock[0]));
    component.action.elementId = "Aso0334";
    component.user = service.user();
    component.elements = JSON.parse(JSON.stringify(elementsMock.loadElements()));
    component.elements[2].companyId = "Ung01234";
    component.validateCompanyInit();
    expect(component.action.validationCompany).toBeFalsy();
  });

  it('should set message error', () => {
    const errorType = 'error';
    const message = 'Mensaje de prueba';
    spyOn(sioAlertService, 'notifications');
    component.userMessages(errorType, message);
    expect(sioAlertService.notifications).toHaveBeenCalled();
  });
});
