import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { DraggableContentBodyEditComponent } from './body.component';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA, SimpleChanges, SimpleChange } from '@angular/core';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpModule } from '@angular/http';
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { FormsModule } from '@angular/forms';
import { DragManeuverServiceEvent } from 'src/app/events/drag-maneuver.service.Event';
import { DatePipe } from '@angular/common';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { actionsMock, historicalActionsMock } from '@mocks/actionsMock';
import { FlowService } from 'src/app/api/services/sio/flow.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FlowsMocks } from '@mocks/flowMock';
import { environment } from 'src/environments/environment';
//import { AdditionalFieldsEditComponentMock } from '@mocks/additionalFieldsComponentMock';
import { detailedCausesMock } from '@mocks/eventsMock';
import { elementsType } from '@mocks/masterListMocks';
import { elementsIndexDbMock, elementsMock } from '@mocks/elementsMock';
import { ActionsModel } from 'src/app/model/Actions.model';
import { actionsHistoricals } from '@mocks/actionsHistoricalMock';
import { ElementsService } from 'src/app/api/services/sio/elements.service';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import { TypeDependency } from 'src/app/model/typeDependency.model';
import { FlowModel } from 'src/app/model/Flow.model';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';

require('jquery-ui-dist/jquery-ui');
const $ = require('jquery');

describe('BodyComponent', () => {
  let component: DraggableContentBodyEditComponent;
  let fixture: ComponentFixture<DraggableContentBodyEditComponent>;
  let flowMocks = new FlowsMocks();
  let elementsService: ElementsService;
  let service: AuthenticationService;
  let sioAlertService: SioAlertService;
  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [
        DraggableContentBodyEditComponent,
        AssetUrlPipe,
        //  AdditionalFieldsEditComponentMock
      ],
      imports: [
        RouterTestingModule,
        HttpClientTestingModule,
        HttpModule,
        FormsModule
      ],
      providers: [
        DragManeuverServiceEvent,
        DatePipe,
        SioAlertService,
        ElementsService,
        AuthenticationService,
        FlowService,
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock },

      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    service = TestBed.get(AuthenticationService);
    service.user = () => {
      return { id: 1, name: "Pepito", roles: [] };
    };
    fixture = TestBed.createComponent(DraggableContentBodyEditComponent);
    sioAlertService = TestBed.get(SioAlertService);
    component = fixture.componentInstance;
    elementsService = TestBed.get(ElementsService);
    component.action = actionsMock[1];
    component.actions = actionsMock;
    component.flow = flowMocks.loadFlowMock();
  });

  it('should get permission', () => {
    let permissions = component.permissions;
    expect(permissions).toBeDefined();
  });

  it('should test hasPermission method', () => {
    spyOn(service, "hasUserPermissions").and.returnValue(true);
    component.hasPermission(environment.permissions.AGRUPAR_CONSIGNACIONES);
    expect(service.hasUserPermissions).toHaveBeenCalled();
  });

  it('should validate role', () => {
    spyOn(service, "hasUserRoles").and.returnValue(true);
    component.hasRole(environment.rolEditFlow);
    expect(service.hasUserRoles).toHaveBeenCalled();
  });

  it('should change start date', () => {
    component.action = JSON.parse(JSON.stringify(actionsMock[0]));
    spyOn(component.changeStartDate, 'emit');
    component.valueChangeStartDate('2020-12-30T12:20:00');
    expect(component.changeStartDate.emit).toHaveBeenCalledWith(component.action);
  });

  it('should test activateComboActions activateComboAction true', () => {
    component.activateComboAction = true;
    spyOn(component, 'searchActionTypeId')
    component.activateComboActions()
    expect(component.searchActionTypeId).toHaveBeenCalled();
  });

  it('should test activateComboActions activateComboAction false', () => {
    component.activateComboAction = false;
    component.activateComboActions()
    expect(component.activateComboAction).toBeTruthy();
    expect(component.activateComboElement).toBeFalsy();
  });

  it('should test activateComboElements activateComboElement true', () => {
    component.activateComboElement = true;
    component.activateComboActions()
    expect(component.comboboxTransitions).not.toBeNull();
  });

  it('should test activateComboElements activateComboElement false', () => {
    component.activateComboElement = true;
    component.$comboboxTransitions = jasmine.createSpyObj('$comboboxTransitions', ['changeData', 'clean']);
    component.activateComboElements()
    expect(component.activateComboAction).toBeFalsy();
    expect(component.activateComboElement).toBeFalsy();
  });

  it('shoul set detailed causes from matrix', () => {
    let elementTypeId = 'Bahia';
    let elementId = 'Beq0801';
    component.detailedCausesActived = JSON.parse(JSON.stringify(detailedCausesMock));
    component.detailedCauses = [{ id: '6f2a0fbe-dd9d-4bb5-be40-ebcf6a015b09' }];
    component.elementsType = JSON.parse(JSON.stringify(elementsType));
    component.elements = JSON.parse(JSON.stringify(elementsIndexDbMock));
    component.systemsInDb = [{ description: 'dem' }];
    const childComponent = jasmine.createSpyObj('$additionalFieldsEdit', ['loadConsignmentAsociated', 'loadAditionalFields']);
    component.$additionalFieldsEdit = childComponent;
    component.matrixDetailedCausesSystems = [{ typeOriginId: '6f2a0fbe-dd9d-4bb5-be40-ebcf6a015b09', typeTargetId: '046d7955-fa94-4f60-9ec4-d9026c54929e' }];
    component.setDetailedCausesFromMatrix(elementTypeId, elementId);
    expect(component.detailedCausesByElementType.length).toBeGreaterThanOrEqual(0);
  });

  it('Should test setAgent', () => {
    component.action = new ActionsModel();
    component.action.elementId = 'Beq0376';
    component.elements = elementsMock;
    component.setAgent();
    expect(component.agentTooltip).toEqual('INTERCOLOMBIA')
  })

  it('Should test setAgent empty values', () => {
    component.action = new ActionsModel();
    component.action.elementId = '11';
    component.elements = elementsMock;
    component.setAgent();
    expect(component.agentTooltip).toEqual('')
  })

  it('Should test instructionTimeChecked', () => {
    component.instructionTimeChecked();
    expect(component.action.instructionTimeChecked).toBeTruthy();
  })

  it('Should test validateInstructionTimeVisible', () => {
    component.action.disabledInstructionTime = true;
    component.validateInstructionTimeVisible();
    expect(component.action.instructionTime).toBeNull();
  })

  it('Should test valueChangeConfirmationTime', () => {
    const event = '2020-12-30T12:20:00'
    component.valueChangeConfirmationTime(event)
    expect(component.confirmationTime).not.toBeNull()
  })

  it('Should test valueChangeOcurrenceTime', () => {
    const event = '2020-12-30T12:20:00'
    component.valueChangeOcurrenceTime(event)
    expect(component.occurrenceTime).not.toBeNull()
  })

  it('Should test valueChangeInstructionTime', () => {
    const event = '2020-12-30T12:20:00';
    component.valueChangeInstructionTime(event);
    expect(component.instructionTime).not.toBeNull()
  })

  it('Should test openModalVerificationNote', () => {
    spyOn(component.openModalVerificationNoteEvent, 'emit');
    component.openModalVerificationNote();
    expect(component.openModalVerificationNoteEvent.emit).toHaveBeenCalled();
  })

  it('Should test valueChangeStartDate', () => {
    const event = '2020-12-30T12:20:00';
    component.valueChangeStartDate(event);
    expect(component.action.scheduledStartDate).not.toBeNull()
  })

  it('Should test restoreAction', () => {
    component.action.deleted = true;
    component.restoreAction(true);
    expect(component.action.deleted).toBeFalsy()
  })

  it('Should restoreAction with event false', () => {
    component.action.selected = true;
    component.action.optionsAreVisible = false
    component.restoreAction(false);
    expect(component.action.optionsAreVisible).toBeTruthy()
  })

  it('Should test validateCompany permission false', () => {
    component.action.elementId = null;
    component.elements = elementsMock;
    const result = component.validateCompany();
    expect(result).toBeFalsy();
    expect(component.permissionCopany).toBeFalsy();
  })

  it('Should test validateCompany permission true', () => {
    component.action.elementId = 'Beq0376';
    component.user = { companies: [{ companiaID: '123' }, { companiaID: 'INTERCOLOMBIA' }] }
    component.elements = elementsMock;
    const result = component.validateCompany();
    expect(result).toBeFalsy();
  })

  it('Should test validateCompany permission true', () => {
    component.action.elementId = 'Beq0376';
    component.user = { companies: [{ companiaID: '123' }, { companiaID: 'xxx' }] }
    component.elements = elementsMock;
    const result = component.validateCompany();
    expect(result).toBeFalsy();
  })

  it('Should test validateCompanyInit', () => {
    component.user = { companies: [{ companiaID: '123' }, { companiaID: 'xxx' }] }
    component.actions = actionsMock
    component.actions[0].elementId = 'Beq0376';
    component.elements = elementsMock;
    component.validateCompanyInit()
    expect(component.actions[0].validationCompany).toBeFalsy();
  })

  it('Should test showOrHideOptions', () => {
    component.actions = actionsMock;
    $.fn.click = () => { }
    spyOn($.fn, 'click');
    component.showOrHideOptions(0, true)
    expect($.fn.click).toHaveBeenCalled();
  })

  it('Should test showOrHideOptions showOptions false', () => {
    component.actions = actionsMock;
    component.actions[1].aditionalFieldIsVisible = true
    $.fn.click = () => { }
    spyOn($.fn, 'click');
    component.showOrHideOptions(1, false)
    expect($.fn.click).toHaveBeenCalled();
  })

  it('Should test ocurrenceTimeChecked', () => {
    component.action.instructionTime = '2020-12-30T12:20:00';
    component.validated = {
      USUARIO_CND: true
    }
    component.ocurrenceTimeChecked();
    expect(component.instructionTime).toEqual('2020-12-30T12:20')
  })

  it('Should test ocurrenceTimeChecked with confirmation time different to null', () => {
    component.action.instructionTime = null;
    component.actions = actionsMock;
    component.actions[0].confirmationTime = '2020-12-30T12:30:00'
    component.validated = {
      USUARIO_CND: true
    }
    component.ocurrenceTimeChecked();
    expect(component.instructionTime).toEqual('0')
  })

  // it('Should test ocurrenceTimeChecked with confirmationTime null',() =>{
  //   component.action.index = 0;
  //   component.actions = actionsMock;
  //   component.ocurrenceTimeChecked();
  //   expect(component.instructionTimeActionBefore).toEqual('0')
  // })

  it('Should test occurrenceTimeChecked occurrenceTime =! null', () => {
    component.occurrenceTime = '2020-12-30T12:32:00';
    component.actions = actionsMock;
    component.validated = {
      USUARIO_CND: true
    }
    component.ocurrenceTimeChecked();
    expect(component.occurrenceTime).toEqual('2020-12-30T12:32')
  })

  it('Should test occurrenceTime > confirmationTime', () => {
    component.action.index = 1;
    component.occurrenceTime = '01/01/2021 12:00';
    component.confirmationTime = '01/01/2021 13:00';
    component.action.instructionTime = '01/01/2021 11:00';
    component.actions = actionsMock;
    component.actions[0].confirmationTime = '01/01/2021 11:00'
    component.validated = {
      USUARIO_CND: true
    }
    component.ocurrenceTimeChecked();
    expect(component.action.occurrenceTimeChecked).toBeTruthy();
  })

  it('Should test action.instructionTimeChecked false', () => {
    component.action.index = 1;
    component.occurrenceTime = '01/01/2021 12:00';
    component.instructionTimeActionBefore = '01/01/2021 13:00';
    component.action.instructionTime = null;
    component.action.instructionTimeChecked = false;
    component.actions = actionsMock;
    component.actions[0].confirmationTime = '01/01/2021 11:00'
    component.actions[0].instructionTime = '01/01/2021 11:00'
    component.validated = {
      USUARIO_CND: true
    }
    component.ocurrenceTimeChecked();
    expect(component.action.instructionTimeChecked).toBeTruthy();
  })

  it('Should set confirmationTime = occurrenceTime', () => {
    component.action.index = 1;
    component.action.actionType.typeId = '9303ce99-f32b-47e7-99b8-d233e17e21fb';
    component.occurrenceTime = '01/01/2021 12:00';
    component.confirmationTime = '01/01/2021 13:00';
    component.action.instructionTime = null;
    component.action.instructionTimeChecked = false;
    component.actions = actionsMock;
    component.actions[0].confirmationTime = '01/01/2021 11:00'
    component.validated = {
      USUARIO_CND: true
    }
    component.ocurrenceTimeChecked();
    expect(component.action.confirmationTime).toEqual('2021-01-01T12:00');
  })

  it('Should actionType.typeId == environment.co', () => {
    component.action.index = 1;
    component.action.actionType.typeId = 'e8416b20-b71b-4025-b67a-375188f48353';
    component.action.withPriorAuthorization = true;
    component.occurrenceTime = '01/01/2021 12:00';
    component.confirmationTime = '01/01/2021 13:00';
    component.action.instructionTime = null;
    component.action.instructionTimeChecked = false;
    component.actions = actionsMock;
    component.actions[0].confirmationTime = '01/01/2021 11:00'
    component.validated = {
      USUARIO_CND: true
    }
    component.ocurrenceTimeChecked();
    expect(component.action.statusTypeId).toEqual('2766276a-d6f7-473e-83ab-3116d7a96d3c');
  })

  it('should show message error when occurrenceTime is less than instructionTime', () => {
    component.occurrenceTime = '01/01/2021 12:00';
    component.action = actionsMock.slice()[0];
    component.action.instructionTime = '01/01/2021 13:00';
    spyOn(component.changeErrorTime, 'emit');
    component.ocurrenceTimeChecked();
    expect(component.changeErrorTime.emit).toHaveBeenCalled();
  });

  it('should emit date when checkValidationTime', () => {
    component.occurrenceTime = '01/01/2021 12:00';
    component.action = actionsMock.slice()[0];
    component.action.instructionTime = '01/01/2021 12:00';
    component.checkValidationTime = true;
    component.validated = {
      USUARIO_CND: true
    }
    spyOn(component.changeOccurrenceTime, 'emit');
    component.ocurrenceTimeChecked();
    expect(component.changeOccurrenceTime.emit).toHaveBeenCalled();
  });

  it('Should test disableInstructionTimeByCause', () => {
    component.actions = actionsMock;
    component.disableInstructionTimeByCause(true);
    expect(component.action.disabledInstructionTime).toBeTruthy();
  })

  it('Should test disableInstructionTimeByCause with typeTimeAssociated instructionTime', () => {
    component.actions = actionsMock;
    spyOn(component, 'colorButtonAssociatedTime');
    component.action.id = '400e9e51-951d-b290-70fe-b14f816b7c04'
    component.actions[0].typeTimeAssociatedId = '3C3B72C7-0688-4FCD-8C5B-71C9D6141F22'
    component.disableInstructionTimeByCause(true);
    expect(component.colorButtonAssociatedTime).toHaveBeenCalled()
  })

  it('Should test colorButtonAssociatedTime', () => {
    component.actions = actionsMock
    $.fn.css = () => { }
    spyOn($.fn, 'css');
    component.colorButtonAssociatedTime();
    expect($.fn.css).toHaveBeenCalled();
  })

  it('Should test colorButtonAssociatedTime parentTimeAction != null', () => {
    component.actions = actionsMock.slice();
    component.actions.forEach((item, index) => {
      item.parentTimeActionId = index.toString()
    })
    $.fn.css = () => { }
    spyOn($.fn, 'css');
    component.colorButtonAssociatedTime();
    expect($.fn.css).toHaveBeenCalled();
  })

  // it('Shold test instructionTimeEvent', () => {
  //   component.actions = actionsMock.slice();
  //   component.action.index = 1;
  //   component.actions[0].confirmationTime = '01/01/2021 11:00';
  //   component.actions[0].instructionTime = '01/01/2021 11:00';
  //   component.instructionTimeEvent();
  //   expect(component.instructionTimeActionBefore).toEqual('2021-01-01T11:00')
  // })

  // it('Shold test instructionTimeEvent confirmationTime = 0', () => {
  //   component.actions = actionsMock.slice();
  //   component.action.index = 1;
  //   component.actions[0].confirmationTime = null;
  //   component.actions[0].instructionTime = null;
  //   component.instructionTimeEvent();
  //   expect(component.instructionTimeActionBefore).toEqual('0')
  // }) 

  it('Shold test instructionTimeEvent an set instructionTime = action.instructionTime', () => {
    component.actions = actionsMock.slice();
    component.action.index = 0;
    component.instructionTime = '01/01/2021 11:00';
    component.actions[0].confirmationTime = null;
    component.validated = {
      USUARIO_CND: true
    }
    component.instructionTimeEvent();
    expect(component.action.instructionTime).toEqual('2021-01-01T11:00')
  })

  // it('should show error message when instructionTime is less than confirmationTime', () => {
  //   component.actions = actionsMock.slice();
  //   component.action = component.actions[1];
  //   component.action.index = 1;
  //   component.instructionTime = '01/01/2021 11:00';
  //   component.actions[0].confirmationTime = '01/01/2021 12:00';
  //   component.actions[0].instructionTime = '01/01/2021 12:00';
  //   spyOn(component.changeErrorTime, 'emit');
  //   component.instructionTimeEvent();
  //   expect(component.changeErrorTime.emit).toHaveBeenCalled();
  // });

  it('should emit data when checkValidationTime', () => {
    component.instructionTime = '01/01/2021 11:00';
    component.action = actionsMock.slice()[0];
    component.checkValidationTime = true;
    component.validated = {
      USUARIO_CND: true
    }
    spyOn(component.changeInstructionTime, 'emit');
    component.instructionTimeEvent();
    expect(component.changeInstructionTime.emit).toHaveBeenCalled();
  });

  it('should emit data in instructionTimeChecked method when checkValidationTime', () => {
    component.checkValidationTime = true;
    spyOn(component.changeInstructionTime, 'emit');
    component.instructionTimeChecked();
    expect(component.changeInstructionTime.emit).toHaveBeenCalled();
  });

  it('Should test confirmationTimeChecked', () => {
    component.confirmationTime = '2021-01-01T11:00';
    component.confirmationTimeChecked();
    expect(component.confirmationTime).toEqual('2021-01-01T11:00')
  })

  it('Should test confirmationTimeChecked with confirmationTime null', () => {
    component.confirmationTime = undefined;
    component.action.confirmationTime = '01/01/2021 11:00';
    component.confirmationTimeChecked();
    expect(component.confirmationTime).toEqual('01/01/2021 11:00')
  })

  it('Should set 0 instruction and occurrence time', () => {
    component.confirmationTime = undefined;
    component.action.instructionTime = null;
    component.action.occurrenceTime = null;
    component.validated = {
      USUARIO_CND: true
    }
    component.confirmationTimeChecked();
    expect(component.instructionTime).toEqual('0')
  });

  it('Should test action.confirmation time null', () => {
    component.confirmationTime = '01/01/2021 11:00';
    component.action.instructionTime = null;
    component.action.occurrenceTime = null;
    component.action.confirmationTime = null
    component.validated = {
      USUARIO_CND: true
    }
    component.confirmationTimeChecked();
    expect(component.action.confirmationTime).not.toBeNull();
  })

  it('Should test action.confirmation time != null', () => {
    component.confirmationTime = '01/01/2021 11:00';
    component.action.instructionTime = '01/01/2021 10:00';
    component.action.occurrenceTime = '01/01/2021 11:00';
    component.action.confirmationTime = '01/01/2021 12:00'
    component.validated = {
      USUARIO_CND: true
    }
    component.confirmationTimeChecked();
    expect(component.action.confirmationTime).toEqual('01/01/2021 12:00')
  })

  it('should emit date when checkValidationTime', () => {
    component.confirmationTime = '01/01/2021 11:00';
    component.action.instructionTime = '01/01/2021 10:00';
    component.action.occurrenceTime = '01/01/2021 11:00';
    component.action.confirmationTime = '01/01/2021 12:00'
    component.checkValidationTime = true;
    component.validated = {
      USUARIO_CND: true
    }
    spyOn(component.changeConfirmationTime, 'emit');
    component.confirmationTimeChecked();
    expect(component.changeConfirmationTime.emit).toHaveBeenCalled();
  });

  it('Should test onChangeAvailability', () => {
    spyOn(component.changeAvailability, 'emit');
    component.onChangeAvailability();
    expect(component.changeAvailability.emit).toHaveBeenCalledWith();
  })

  it('Should test additionalFieldsData', () => {
    spyOn(component.additionalFieldsDataEmit, 'emit');
    component.additionalFieldsData(true);
    expect(component.additionalFieldsDataEmit.emit).toHaveBeenCalledWith(true);
  })

  it('Should test openModalAdditionalFieldsConsignmentEvent', () => {
    spyOn(component.openModalAdditionalFieldsConsignment, 'emit');
    component.openModalAdditionalFieldsConsignmentEvent('test');
    expect(component.openModalAdditionalFieldsConsignment.emit).toHaveBeenCalledWith('test');
  })

  it('Should test valueChangeTransition', () => {
    const event = {
      itemData: {
        value: '1',
        id: '123asdf'
      }
    }
    component.typePanel = 'maneuvers';
    const childComponent = jasmine.createSpyObj('$additionalFieldsEdit', ['loadConsignmentAsociated', 'loadAditionalFields']);
    component.$additionalFieldsEdit = childComponent;
    component.$additionalFieldsEdit.loadConsignmentAsociated = () => { };
    // spyOn(component.$additionalFieldsEdit, "loadConsignmentAsociated").and.callFake(function() {return { }})
    component.valueChangeTransition(event)
    expect(component.selectedAction).toEqual('1')
  })

  it('Should test valuleChangeElement', () => {
    const event = {
      itemData: {
        value: '1',
        id: '123asdf'
      },
      item: { innerText: 'a' }
    }

    const childComponent = jasmine.createSpyObj('$additionalFieldsEdit', ['disableCauseOperational', 'loadSuplementarySchemes', 'updateDataConsignment', 'updateDataDetailedCauses']);
    component['editUtils'].elementExistInList = () => { return true }
    component.$additionalFieldsEdit = childComponent;
    const data = {
      typeId: '123',
      companyName: 'test',
      companyShortName: 'test2',
    }
    spyOn(elementsService, 'getElementById').and.returnValue(Promise.resolve([{ id: "1" }]))
    component.valueChangeElement(event);
    expect(elementsService.getElementById).toHaveBeenCalled();
  })

  it('Should test catch', () => {
    const event = {
      itemData: {
        value: '1',
        id: '123asdf'
      },
      item: { innerText: 'a' }
    }
    const childComponent = jasmine.createSpyObj('$additionalFieldsEdit', ['disableCauseOperational', 'loadSuplementarySchemes', 'updateDataConsignment', 'updateDataDetailedCauses']);
    component['editUtils'].elementExistInList = () => { return true }
    component.$additionalFieldsEdit = childComponent;
    spyOn(elementsService, 'getElementById').and.returnValue(Promise.reject({ status: 500 }))
    component.valueChangeElement(event);
    expect(elementsService.getElementById).toHaveBeenCalled();
  })

  it('Should test collapseAction', () => {
    component.validateCompany = () => { return true };
    component.actions = actionsMock;
    const childComponent = jasmine.createSpyObj('$additionalFieldsEdit', ['disableCauseOperational']);
    component.$additionalFieldsEdit = childComponent;
    component.$additionalFieldsEdit.actionList = [{ id: '1' }, { id: '2' }]
    $.fn.toggleClass = () => { }
    spyOn($.fn, 'toggleClass');
    component.collapseAction(1)
    expect($.fn.toggleClass).toHaveBeenCalled();
  })

  it('Should test setDetailedCausesFromMatrix', () => {
    component.detailedCauses = [{ id: '1' }];
    component.elementsType = [{ id: '1' }];
    component.detailedCausesActived = [new TypeDependency()];

    const childComponent = jasmine.createSpyObj('$additionalFieldsEdit', ['disableCauseOperational']);
    component.$additionalFieldsEdit = childComponent;
    component.$additionalFieldsEdit.actionList = [{ id: '1' }, { id: '2' }]
    component.setDetailedCausesFromMatrix(null, 'Beq0376');
    expect(component.detailedCausesByElementType).not.toBeNull()
  })

  it('should validate position scroll', () => {
    component.setDetailedCausesFromMatrix = function () { return false }
    component.action = actionsMock[0];
    component.actions = [actionsMock[0]];
    component.ngOnInit();
    component.ngAfterViewInit();
    component.validatePositionIndex(10);
    expect(component).toBeTruthy();
  });

  it('should validate position scroll (1)', () => {
    component.setDetailedCausesFromMatrix = function () { return false }
    component.action = actionsMock[0];
    component.actions = actionsMock;
    environment.valueIndexScroll = 1;
    component.flow = flowMocks.loadFlowMock();
    component.flow.statusTypeId = '82dd8017-f5cf-44da-af5a-bf5ea3a1decf';
    component.flow.actions[0].statusTypeId = '15c3b334-50d9-4add-bdea-ce5563814cf3';
    component.validatePositionScroll = (flow) => { };
    component.validatePositionIndex = (nu) => { };
    component.ngOnInit();
    component.ngAfterViewInit();
    expect(component).toBeTruthy();
  });

  // it('should validate position in scroll when the flow has not a action with status ejecutada', () => {
  //   let flow = flowMocks.loadFlowMock();
  //   flow.actions[0].statusTypeId = environment.type_values.statusEnEjecucionAction;
  //   component.validatePositionScroll(flow);
  //   expect(component).toBeTruthy();
  // });

  // it('should validate position in scroll when the flow has a action with status ejecutada', () => {
  //   let flow = flowMocks.loadFlowMock();
  //   flow.actions[0].statusTypeId = environment.type_values.statusEjecutadaAction;
  //   component.validatePositionScroll(flow);
  //   expect(component).toBeTruthy();
  // });

  it('should complete action when the combobox change', () => {
    let action = actionsMock.slice()[0];
    let event = { result: [{ id: '1', disabled: "false", description: 'Prueba unitaria' }] };
    component.actionCompleteChangeCombobox(event, action);
    expect(component).toBeTruthy();
  });

  it('should test actionCompleteChangeCombobox method', () => {
    let action = actionsMock.slice()[0];
    let event = { result: [{ id: action.elementId, disabled: "true", description: 'Prueba unitaria 1' }, { id: '2', disabled: "true", description: 'Prueba unitaria 2' }] };
    component.actionCompleteChangeCombobox(event, action);
    expect(component).toBeTruthy();
  });

  it('should open tooltip', () => {
    let event = { cancel: false };
    component.agent = '';
    component.openTooltip(event);
    expect(component).toBeTruthy();
  });

  it('should search actionTypeId', () => {
    component.actions = actionsMock.slice();
    component.action = actionsMock.slice()[0];
    component.action.actionTypeId = '1';
    component.$comboboxTransitions = jasmine.createSpyObj('$comboboxTransitions', ['changeData', 'clean']);
    component.searchActionTypeId();
    expect(component.comboboxTransitions.value).toBeNull();
  });

  it('should emit cneZone', () => {
    let action = actionsMock.slice()[0];
    spyOn(component.updateCneZone, 'emit');
    component.updateCneZoneEvent(action);
    expect(component.updateCneZone.emit).toHaveBeenCalled();
  });

  it('should emit data when edit action with company', () => {
    spyOn(component.onEditAction, 'emit');
    component.validateCompany = function () { return true; };
    component.editAction();
    expect(component.onEditAction.emit).toHaveBeenCalledWith(component.index);
  });

  it('should emit data when edit action with permision', () => {
    spyOn(component.onEditAction, 'emit');
    component.validateCompany = function () { return false; };
    component.validated = { 'MANEUVER_EDITAR_TIEMPOS': true };
    component.editAction();
    expect(component.onEditAction.emit).toHaveBeenCalledWith(component.index);
  });
});   