import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TypeValuesServiceMock } from '@mocks/servicesMock/typeValuesServiceMock';
import { CreateActionHistoricalComponent } from './create-action-historical.component';
import {elementActionTypeMock, elementsIndexDbMock, elementsMock} from '@mocks/elementsMock'
import {DatetimeComponent } from '../datetime/datetime.component';
import { ComboboxComponent } from '../combobox/combobox.component';
import { CheckBoxComponent } from '@syncfusion/ej2-angular-buttons';
import { AdditionalFieldsActionsComponent } from '../additional-fields-actions/additional-fields-actions.component'; 
import { DateInputsModule } from '@progress/kendo-angular-dateinputs';
import { ComboBoxModule } from '@syncfusion/ej2-angular-dropdowns';
import { removeAccentPipe, ReplacePipe, ReplaceCharacteresPipe} from '../../pipe/consignments.pipe'
import { DropdownlistComponent } from '../dropdownlist/dropdownlist.component';
import { TooltipComponent } from '@syncfusion/ej2-angular-popups';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { HttpModule } from '@angular/http';
import { HttpClientModule } from '@angular/common/http'
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA, SimpleChanges } from '@angular/core';
import { actionDatesAfterChangeMock, actionDatesMock } from '@mocks/actionsHistoricalMock';
import { ActionsModel } from 'src/app/model/Actions.model';
import { ElementActionTypeService } from '@mocks/servicesMock/elementActionTypeServiceMock';
import { ElementActionTypeControllerService } from 'src/app/db/controller/elementactiontype.controller.service';
import { ElementActionTypeControllerServiceMock } from '@mocks/servicesMock/elementActionTypeControllerServiceMock';
import { DbService } from 'src/app/db/indexeddb.service';
import { DbServiceMock } from '@mocks/servicesMock/DbServiceMock';
import { ActionService } from 'src/app/api/services/sio/action.service';
import { ActionServiceMock } from '@mocks/servicesMock/actionServiceMock';
import { RouterTestingModule } from '@angular/router/testing';
import { ActionsServiceEvent } from 'src/app/events/actions.service.Event';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { detailedCausesMock } from '@mocks/eventsMock';
import { elementsType } from '@mocks/masterListMocks';
import { of } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ElementsService } from 'src/app/api/services/sio/elements.service';
import { suplementarySchemes } from '@mocks/additionalFieldsMock';
import { isUndefined } from 'util';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import { SioAlertModel } from 'src/app/shared/model/sio-alert.model';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';

describe('CreateActionHistoricalComponent', () => {
  let component: CreateActionHistoricalComponent;
  let fixture: ComponentFixture<CreateActionHistoricalComponent>;
  let componentAdditionalFields: AdditionalFieldsActionsComponent;
  let fixtureAdditionalFields : ComponentFixture<AdditionalFieldsActionsComponent>;
  let elementsService: ElementsService;
  let actionService: ActionService;
  let sioAlertService: SioAlertService;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CreateActionHistoricalComponent, 
        DatetimeComponent, 
        ComboboxComponent,
        CheckBoxComponent,
        AdditionalFieldsActionsComponent,
        removeAccentPipe,
        ReplacePipe,
        ReplaceCharacteresPipe,
        DropdownlistComponent,
        TooltipComponent,
        ],
        imports: [
          DateInputsModule,
          ComboBoxModule,
          HttpModule,
          HttpClientModule,
          RouterTestingModule,
        ],
        providers:[
          AuthenticationService,
          ActionService,
          ElementsService,
          SioAlertService,
          {provide: TypeValuesService,useClass:TypeValuesServiceMock},
          {provide:ActionsServiceEvent, useClass:ActionsServiceEvent},
          {provide: ElementActionTypeControllerService, useClass: ElementActionTypeControllerServiceMock },
          {provide: DbService, useClass:DbServiceMock},
          {provide:ElementActionTypeService, useClass:ElementActionTypeService },
          {provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
        ],
        schemas: [
          NO_ERRORS_SCHEMA,
          CUSTOM_ELEMENTS_SCHEMA
        ]

    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateActionHistoricalComponent);
    component = fixture.componentInstance;
    const service: AuthenticationService = TestBed.get(AuthenticationService);
      service.user = () => {      
        return { id: 1, name: "Pepito", roles: []};
      };
    fixtureAdditionalFields = TestBed.createComponent(AdditionalFieldsActionsComponent);
    elementsService = TestBed.get(ElementsService);
    actionService = TestBed.get(ActionService);
    sioAlertService = TestBed.get(SioAlertService);
    componentAdditionalFields = fixtureAdditionalFields.componentInstance;
    component.getAllTransitions = function(){}
    component.getUnavailableElements = function(arg){}
    fixture.detectChanges();
  });

  it('should found the element not to be null',() =>{
    component.elements = elementsMock;
    let result = component.searchSubstationByElementId('Beq0376')
    expect(result).not.toBeNull()
  });

  it('should found the element to be null',() =>{
    component.elements = elementsMock;
    let result = component.searchSubstationByElementId('Beq')
    expect(result).toBeNull()
  });

  it('should set dates in newAction',() =>{
    component.actionData = actionDatesMock
    component.newAction = new ActionsModel;
    component.setDatesInNewAction();
    expect(component.newAction.instructionTime == actionDatesAfterChangeMock.instructionTime && 
      component.newAction.occurrenceTime == actionDatesAfterChangeMock.occurrenceTime && 
      component.newAction.confirmationTime == actionDatesAfterChangeMock.confirmationTime &&
      component.newAction.scheduledStartDate == actionDatesAfterChangeMock.scheduledStartDate).toBeTruthy()
  });

  it('should set instruction time',() =>{
    component.validateNullDates = function(arg){};
    component.validateDates = function(){}
    component.newAction = new ActionsModel;
    let event = actionDatesMock.instructionTime
    component.valueChangeInstructionTime(event)
    expect(component.newAction.instructionTime && component.newAction.scheduledStartDate).toEqual('10/08/2020 15:44')
  });

  it('shouldnt set instruction time',() =>{
    component.validateNullDates = function(arg){};
    component.validateDates = function(){}
    component.newAction = new ActionsModel;
    component.valueChangeInstructionTime(null)
    expect(component.newAction.instructionTime && component.newAction.scheduledStartDate).toBeUndefined()
  });

  it('should set occurrence time',() =>{
    component.validateNullDates = function(arg){};
    component.validateDates = function(){}
    component.newAction = new ActionsModel;
    let event = actionDatesMock.occurrenceTime
    component.valueChangeOcurrenceTime(event)
    expect(component.newAction.occurrenceTime).toEqual('10/08/2020 15:45')
  });

  it('shouldnt set occurrence time',() =>{
    component.validateNullDates = function(arg){};
    component.validateDates = function(){}
    component.newAction = new ActionsModel;
    component.valueChangeOcurrenceTime(null)
    expect(component.newAction.occurrenceTime).toBeUndefined()
  });

  it('should set confirmation time',() =>{
    component.validateNullDates = function(arg){};
    component.validateDates = function(){}
    component.newAction = new ActionsModel;
    component.valueChangeConfirmationTime(actionDatesMock.confirmationTime)
    expect(component.newAction.confirmationTime).toEqual('10/09/2020 15:45')
  });

  it('shouldnt set confirmation time',() =>{
    component.validateNullDates = function(arg){};
    component.validateDates = function(){}
    component.newAction = new ActionsModel;
    component.valueChangeConfirmationTime(null)
    expect(component.newAction.confirmationTime).toBeUndefined()
  });

  it('should validate message validation instruction and occurrence time', ()=>{
    component.newAction = new ActionsModel
    component.newAction.instructionTime = "2020-10-08T20:44:00.000Z"
    component.newAction.occurrenceTime = "2020-10-08T19:45:00.000Z"
    component.newAction.confirmationTime = "2020-10-08T20:45:00.000Z"
    component.validateDates();
    expect(component.errorMessage).toEqual("El tiempo de ocurrencia debe ser mayor o igual al tiempo de instrucción.")
  });

  it('should validate message validation occurrence and confirmation time', ()=>{
    component.newAction = new ActionsModel
    component.newAction.instructionTime = "2020-10-08T20:44:00.000Z"
    component.newAction.occurrenceTime = "2020-10-08T20:45:00.000Z"
    component.newAction.confirmationTime = "2020-10-08T20:44:00.000Z"
    component.validateDates();
    expect(component.errorMessage).toEqual("El tiempo de confirmación debe ser mayor o igual al tiempo de ocurrencia.")
  });

  it('should set error message null', ()=>{
    component.newAction = new ActionsModel
    component.newAction.instructionTime = "2020-10-08T20:44:00.000Z"
    component.newAction.occurrenceTime = "2020-10-08T20:45:00.000Z"
    component.newAction.confirmationTime = "2020-10-08T20:46:00.000Z"
    component.validateDates();
    expect(component.errorMessage).toBeNull()
  });

  it('should validate before save', ()=>{
    component.additionalFieldsComponent = componentAdditionalFields;
    component.additionalFieldsComponent.validateEmptyFields = function(){return false}
    component.newAction = actionDatesMock
    component.validateBeforeSave();
    expect(component.errorMessage).toBeNull();
  });

  it('should validate dates', ()=>{
    component.additionalFieldsComponent = componentAdditionalFields;
    component.additionalFieldsComponent.validateEmptyFields = function(){return false}
    component.newAction = actionDatesMock
    component.newAction.confirmationTime = null;
    component.validateBeforeSave();
    expect(component.errorMessage).toEqual('Los tiempos deben estar completamente diligenciados');
  });

  beforeEach(()=>{
    component.newAction = actionDatesMock
    component.newAction.confirmationTime = '2020-10-09T20:45:00.000Z'
  });

  it('should valiate element and actionType', ()=>{
    component.additionalFieldsComponent = componentAdditionalFields;
    component.additionalFieldsComponent.validateEmptyFields = function(){return false}
    component.newAction.elementId = null
    component.newAction.actionTypeId = null
    component.validateBeforeSave();
    expect(component.errorMessage).toEqual('Los campos acción y elemento son obligatorios');
  });

  beforeEach(()=>{
    component.newAction.elementId = 'Lin0742'
    component.newAction.actionTypeId = 'actionTypeId'
  });

  it('should valiate additionalFields', ()=>{
    component.additionalFieldsComponent = componentAdditionalFields;
    component.additionalFieldsComponent.validateEmptyFields = function(){return true}
    component.validateBeforeSave();
    expect(component.errorMessage).toEqual('La información de detalle de estar completamente diligenciada.');
  });

  it('should set new Action when click in actionClone button', () => {
    component.actionData = JSON.parse(JSON.stringify(actionDatesMock));
    component.actionData.elementId = 'Aso0334';
    component.detailedCauses = JSON.parse(JSON.stringify(detailedCausesMock));
    component.elementsType = JSON.parse(JSON.stringify(elementsType));
    component.elements = JSON.parse(JSON.stringify(elementsIndexDbMock));
    component.substation = [{name: 'SEDE ISA'}];
    component.agents = [{id: component.actionData.elementCompanyName}];
    component.detailedCausesActived = [];
    component.setNewActionFromCloneActionButton();
    expect(component.newAction).toEqual(component.actionData);
  });

  it('should set new action when click in newAction button', () => {
    spyOn(component, 'clearForm');
    component.elementsType = JSON.parse(JSON.stringify(elementsType));
    component.elements = JSON.parse(JSON.stringify(elementsIndexDbMock));
    component.substation = [{name: 'SEDE ISA'}];
    component.actionData = undefined;
    component.setNewActionFromNewActionButton();
    expect(component.newAction).toBeDefined();
    expect(component.clearForm).toHaveBeenCalled();
  });

  // it('should test service getUnavailableElements', () => {
  //   actionService = TestBed.get(ActionService);
  //   spyOn(actionService, 'getUnavailableActionsByAction').and.returnValue(of(JSON.parse(JSON.stringify(elementsMock))));
  //   component.getUnavailableElements({});
  //   expect(component.unavailableElementByAction.length).toBeGreaterThan(0);
  // });

  it('should clear fields of form', () => {
    spyOn(component.elementTypeCombobox, 'clean');
    spyOn(component.agentCombobox, 'clean');
    spyOn(component.substationCombobox, 'clean');
    spyOn(component.actionCombobox, 'clean');
    spyOn(component.elementsCombobox, 'clean');
    component.instructionTime = new DatetimeComponent();
    component.occurrenceTime = new DatetimeComponent();
    component.confirmationTime = new DatetimeComponent();
    component.actionData = JSON.parse(JSON.stringify(actionDatesMock));
    component.elementsType = JSON.parse(JSON.stringify(elementsType));
    component.elementType = JSON.parse(JSON.stringify(elementsType));
    component.elements = JSON.parse(JSON.stringify(elementsIndexDbMock));
    component.substation = [{name: 'SEDE ISA'}];
    component.agents = [{id: component.actionData.elementCompanyName}];
    component.detailedCausesActived = [];
    component.clearForm();
    expect(component.elementTypeCombobox.clean).toHaveBeenCalled();
    expect(component.agentCombobox.clean).toHaveBeenCalled();
    expect(component.substationCombobox.clean).toHaveBeenCalled();
    expect(component.actionCombobox.clean).toHaveBeenCalled();
    expect(component.elementsCombobox.clean).toHaveBeenCalled();
  });

  it('should validateNullDates', () => {
    spyOn(component.modalError, 'emit');
    component.validateNullDates('prueba');
    expect(component.modalError.emit).toHaveBeenCalledWith(component.errorMessage);
    expect(component.errorMessage).toContain('prueba');
  });

  it('should emit errorMessage when elementId != null', () => {
    spyOn(component.modalError, 'emit');
    component.newAction = JSON.parse(JSON.stringify(actionDatesMock));
    component.newAction.elementId = null;
    component.validateBeforeSave();
    expect(component.modalError.emit).toHaveBeenCalledWith(component.errorMessage);
  });

  it('should emit errorMessage when actionTypeId != null', () => {
    spyOn(component.modalError, 'emit');
    component.newAction = JSON.parse(JSON.stringify(actionDatesMock));
    component.newAction.actionTypeId = null;
    component.validateBeforeSave();
    expect(component.modalError.emit).toHaveBeenCalledWith(component.errorMessage);
  });

  it('should test priorAuthorization', () => {
    component.newAction = JSON.parse(JSON.stringify(actionDatesMock));
    component.newAction.withPriorAuthorization = false;
    component.priorAuthorization();
    expect(component.newAction.withPriorAuthorization).toBeTruthy();
  });

  it('should change agent when event.itemData is null', () => {
    let event = {itemData: null, isInteracted: true};
    component.substation = [{name: 'SEDE ISA'}];
    spyOn(component, 'ErrorMessageIsNull');
    component.valueChangeAgent(event);
    expect(component.substationFiltered).toEqual(component.substation);
    expect(component.ErrorMessageIsNull).toHaveBeenCalled();
  });

  it('should change agent when event.itemData is != null', () => {
    let event = {itemData: {}, isInteracted: true};
    component.substation = [{name: 'SEDE ISA'}];
    spyOn(component, 'setSubstations');
    spyOn(component, 'valueIsNull');
    spyOn(component, 'setElementTypes');
    spyOn(component, 'ErrorMessageIsNull');
    spyOn(component, 'validateElementExistInElementCombo');
    component.valueChangeAgent(event);
    expect(component.setSubstations).toHaveBeenCalledWith(component.elementsFiltered);
    expect(component.valueIsNull).toHaveBeenCalled();
    expect(component.setElementTypes).toHaveBeenCalledWith(component.elementsFiltered);
    expect(component.ErrorMessageIsNull).toHaveBeenCalled();
    expect(component.validateElementExistInElementCombo).toHaveBeenCalled();
  });

  it('should change substation when event.itemData is null', () => {
    let event = {itemData: null, isInteracted: true};
    component.elementType = JSON.parse(JSON.stringify(elementsType));
    component.actionData = JSON.parse(JSON.stringify(actionDatesMock));
    component.agents = [{id: component.actionData.elementCompanyName}];
    spyOn(component, 'ErrorMessageIsNull');
    component.agentCombobox.combobox.value = undefined;
    component.valueChangeSubestation(event);
    expect(component.agentsFiltered).toEqual(component.agents);
    expect(component.elementTypeFiltered ).toEqual(component.elementType);
    expect(component.ErrorMessageIsNull).toHaveBeenCalled();
  });

  it('should change substation when event.itemData is != null', () => {
    let event = {itemData: {}, isInteracted: true};
    spyOn(component, 'setAgents');
    spyOn(component, 'valueIsNull');
    spyOn(component, 'setElementTypes');
    spyOn(component, 'ErrorMessageIsNull');
    component.valueChangeSubestation(event);
    expect(component.setAgents).toHaveBeenCalledWith(component.elementsFiltered);
    expect(component.valueIsNull).toHaveBeenCalled();
    expect(component.setElementTypes).toHaveBeenCalledWith(component.elementsFiltered);
    expect(component.ErrorMessageIsNull).toHaveBeenCalled();
  });

  it('should change elementType when event.itemData is null', () => {
    let event = {itemData: null, isInteracted: true};
    component.elements = JSON.parse(JSON.stringify(elementsIndexDbMock));
    spyOn(component, 'valueIsNull');
    spyOn(component, 'setSubstations');
    spyOn(component, 'ErrorMessageIsNull');
    component.agentCombobox.combobox.value = 'EMPRESA DE ENERGIA DE CASANARE S.A. E.S.P. - DISTRIBUIDOR';
    component.valueChangeElementType(event);
    expect(component.valueIsNull).toHaveBeenCalled();
    expect(component.setSubstations).toHaveBeenCalled();
    expect(component.ErrorMessageIsNull).toHaveBeenCalled();
  });

  it('should change elementType when event.itemData is != null', () => {
    let event = {itemData: {}, isInteracted: true};
    component.elements = JSON.parse(JSON.stringify(elementsIndexDbMock));
    spyOn(component, 'setElements');
    spyOn(component, 'setAgents');
    spyOn(component, 'valueIsNull');
    spyOn(component, 'setSubstations');
    spyOn(component, 'ErrorMessageIsNull');
    spyOn(component, 'validateElementExistInElementCombo');
    component.valueChangeElementType(event);
    expect(component.setElements).toHaveBeenCalled();
    expect(component.setAgents).toHaveBeenCalledWith(component.elementsFiltered);
    expect(component.valueIsNull).toHaveBeenCalled();
    expect(component.setSubstations).toHaveBeenCalledWith(component.elementsFiltered);
    expect(component.ErrorMessageIsNull).toHaveBeenCalled();
    expect(component.validateElementExistInElementCombo).toHaveBeenCalled();
  });

  it('should test if value is null and return null', () => {
    let data = [];
    let returnData = component.valueIsNull(data);
    expect(returnData).toBeNull();
  });

  it('should test if value is null and return data', () => {
    let data = [{id: 1}];
    let returnData = component.valueIsNull(data);
    expect(returnData).toEqual(data);
  });

  it('should set detailedCausesByElement', () => {
    let elementTypeId = 'Bahia';
    component.detailedCauses = [{id: '6f2a0fbe-dd9d-4bb5-be40-ebcf6a015b09'}];
    component.elementsType = JSON.parse(JSON.stringify(elementsType));
    component.detailedCausesActived = [{typeOriginId: '046d7955-fa94-4f60-9ec4-d9026c54929d', typeTargetId: '6f2a0fbe-dd9d-4bb5-be40-ebcf6a015b09'}];
    component.setDetailedCausesByElement(elementTypeId);
    expect(component.detailedCausesByElementType.length).toBeGreaterThan(0);
  });

  it('should load suplementarySchemes', () => {
    spyOn(elementsService ,'getSuplementarySchemes').and.returnValue(Promise.resolve(suplementarySchemes));
    component.additionalFieldsComponent = componentAdditionalFields;
    component.loadSuplementarySchemes('Aso0034', true);
    expect(elementsService.getSuplementarySchemes).toHaveBeenCalled();
  });

  it('should set detailed causes from matrix', () => {
    let elementTypeId = 'Bahia';
    let elementId = 'Beq0801';
    component.detailedCauses = [{id: '6f2a0fbe-dd9d-4bb5-be40-ebcf6a015b09'}];
    component.detailedCausesActived = [{typeOriginId: '046d7955-fa94-4f60-9ec4-d9026c54929d', typeTargetId: '6f2a0fbe-dd9d-4bb5-be40-ebcf6a015b09'}];
    component.elementsType = JSON.parse(JSON.stringify(elementsType));
    component.elements = JSON.parse(JSON.stringify(elementsIndexDbMock));
    component.systemsInDb = [{description: 'dem'}];
    component.matrixDetailedCausesSystems = [{typeOriginId: '6f2a0fbe-dd9d-4bb5-be40-ebcf6a015b09', typeTargetId: '046d7955-fa94-4f60-9ec4-d9026c54929e'}];
    component.setDetailedCausesFromMatrix(elementTypeId, elementId);
    expect(component.detailedCausesByElementType.length).toBeGreaterThanOrEqual(0);
  });

  it('should test valueChangeElements method when event.itemData is null', () => {
    let event = {itemData: null, isInteracted: true};
    spyOn(component, 'clearForm');
    spyOn(component, 'ErrorMessageIsNull');
    component.valueChangeElements(event);
    expect(component.newAction.elementId).toBeNull();
    expect(component.newAction.actionTypeId).toBeNull();
    expect(component.clearForm).toHaveBeenCalled();
    expect(component.ErrorMessageIsNull).toHaveBeenCalled();
  });

  it('should test valueChangeElements method when event.itemData is != null', () => {
    let event = {
      itemData: {
        id: 'Aso0034', 
        companyName: 'CARIBEMAR DE LA COSTA S.A.S. E.S.P.', 
        substations: 'SEDE ISA', 
        typeId: '9689a5aa-5584-4b1e-9a9a-3aa60732a01c'
      }, 
      isInteracted: true
    };
    spyOn(component, 'loadSuplementarySchemes');
    spyOn(component, 'valueIsNull');
    spyOn(component, 'setElementsInNewAction');
    spyOn(component, 'setDetailedCausesFromMatrix');
    spyOn(component, 'getTransitionsByAction');
    spyOn(component, 'ErrorMessageIsNull');
    component.substation = [{name: 'SEDE ISA'}];
    component.agents = [{id: 'CARIBEMAR DE LA COSTA S.A.S. E.S.P.'}];
    component.elementType = JSON.parse(JSON.stringify(elementsType));
    component.valueChangeElements(event);
    expect(component.loadSuplementarySchemes).toHaveBeenCalled();
    expect(component.valueIsNull).toHaveBeenCalled();
    expect(component.setElementsInNewAction).toHaveBeenCalled();
    expect(component.setDetailedCausesFromMatrix).toHaveBeenCalled();
    expect(component.getTransitionsByAction).toHaveBeenCalled();
    expect(component.ErrorMessageIsNull).toHaveBeenCalled();
  });

  it('should set not origin panel in newAction', () =>{
    let event = {itemData: null, isInteracted: false};
    spyOn(component, 'ErrorMessageIsNull');
    component.valueChangeOrigin(event);
    expect(component.ErrorMessageIsNull).not.toHaveBeenCalled();
  });

  it('should set origin panel in newAction', () =>{
    let event = {itemData: {id: 'dsfdvg433fvg'}, isInteracted: true};
    spyOn(component, 'ErrorMessageIsNull');
    component.valueChangeOrigin(event);
    expect(component.newAction.originPanelId).toEqual(event.itemData.id);
    expect(component.ErrorMessageIsNull).toHaveBeenCalled();
  });

  it('should set agent', () => {
    component.agents = [{id: 'XM S.A E.S.P'}];
    component.elements = JSON.parse(JSON.stringify(elementsIndexDbMock));
    let agentsFiltered = component.setAgents(component.elements);
    expect(agentsFiltered.length).toBeGreaterThanOrEqual(0);
  });

  it('should set substations when substation is null', () => {
    let elementsFiltered = [{substationList: [{id: 'Sub0596', name: "AGAFANO"}]}]
    component.substation = null;
    let substations = component.setSubstations(elementsFiltered);
    expect(substations).toEqual([]);
  });

  it('should set substations when temp is != null', () => {
    let elementsFiltered = [{substationList: [{id: 'Sub0596', name: "AGAFANO"}]}]
    component.substation = [{id: 'Sub0596', name: "AGAFANO"}];
    let substations = component.setSubstations(elementsFiltered);
    expect(substations.length).toEqual(1);
  });

  it('should set elementTypes', () => {
    let elementsFiltered = JSON.parse(JSON.stringify(elementsIndexDbMock));
    component.elementType = [{id: 'BarraEquivalente'}];
    let elementTypeFiltered = component.setElementTypes(elementsFiltered);
    expect(elementTypeFiltered.length).toBeGreaterThanOrEqual(1);
  });

  it('should set default values for combos', () => {
    component.agents = [];
    component.substation = [];
    component.elementType = [];
    component.setDefaultValuesCombos();
    expect(component.agentsFiltered).toEqual(component.agents);
    expect(component.substationFiltered ).toEqual(component.substation);
    expect(component.elementTypeFiltered ).toEqual(component.elementType);
  });

  it('should set messageError in null', () => {
    component.errorMessage = '';
    spyOn(component.modalError, 'emit');
    component.ErrorMessageIsNull();
    expect(component.errorMessage).toBeNull();
    expect(component.modalError.emit).toHaveBeenCalled();
  });

  it('should set value when change action when itemData is null', () => {
    let event = {itemData: null, isInteracted: true};
    component.additionalFieldsComponent = componentAdditionalFields;
    spyOn(component.additionalFieldsComponent, 'equipoCausante');
    spyOn(component.additionalFieldsComponent, 'loadAditionalFields');
    component.valueChangeAction(event);
    expect(component.actionSelected).toBeFalsy();
    expect(component.additionalFieldsComponent.equiposCausantes).toEqual(component.unavailableElementByAction);
    expect(component.additionalFieldsComponent.equipoCausante).toHaveBeenCalledWith(component.unavailableElementByAction);
    expect(component.additionalFieldsComponent.suplementarySchemes).toEqual(component.suplementarySchemes);
    expect(component.additionalFieldsComponent.loadAditionalFields).toHaveBeenCalledWith(component.newAction);
    expect(component.additionalFieldsComponent.detailedCausesByElementType).toEqual(component.detailedCausesByElementType);
  });

  it('should set value when change action when itemData is != null', () => {
    let event = {itemData: {id: '1dsfsdf'}, isInteracted: true};
    component.additionalFieldsComponent = componentAdditionalFields;
    spyOn(component.additionalFieldsComponent, 'equipoCausante');
    spyOn(component.additionalFieldsComponent, 'loadAditionalFields');
    component.valueChangeAction(event);
    expect(component.actionSelected).toBeTruthy();
    expect(component.newAction.actionTypeId).toEqual(event.itemData.id);
    expect(component.additionalFieldsComponent.equiposCausantes).toEqual(component.unavailableElementByAction);
    expect(component.additionalFieldsComponent.equipoCausante).toHaveBeenCalledWith(component.unavailableElementByAction);
    expect(component.additionalFieldsComponent.suplementarySchemes).toEqual(component.suplementarySchemes);
    expect(component.additionalFieldsComponent.loadAditionalFields).toHaveBeenCalledWith(component.newAction);
    expect(component.additionalFieldsComponent.detailedCausesByElementType).toEqual(component.detailedCausesByElementType);
  });

  it('should set elements for combo', () => {
    component.elements = JSON.parse(JSON.stringify(elementsIndexDbMock));
    component.elements[0]['substationList'] = [{id: 'Sub0596'}];
    component.agentCombobox.combobox.value = '';
    component.agentCombobox.combobox.text = 'EMPRESA DE ENERGIA DE CASANARE S.A. E.S.P. - DISTRIBUIDOR';
    component.substationCombobox.combobox.value = 'Sub0596';
    component.elementTypeCombobox.combobox.value = 'BarraEquivalente';
    let elementsReturn = component.setElements();
    expect(elementsReturn.length).toBeGreaterThan(0);
  });

  it('should validate if the element exist in elementsCombobox', () => {
    component.elementsCombobox.combobox.text = 'ABONADO PUNTO A PUNTO  XM CARLOS LLERAS RPO';
    component.elementsFiltered = [{name: 'ABONADO PUNTO A PUNTO CND URRA'}];
    component.validateElementExistInElementCombo();
    expect(component.elementsCombobox.combobox.value).toBeNull();
    expect(component.enableActionCombo ).toBeFalsy();
  });

  it('should set default value origin', () => {
    component.originList = [{id: '87c93011-6247-4a16-862f-4f8fd4cad547', value: 'historical'}];
    component.originCombobox.combobox.value = undefined;
    component.setDefaultOriginValue();
    expect(component.originCombobox.combobox.value).toEqual('historical');
  });

  it('should test save action when the response is then', () => {
    spyOn(actionService, 'saveActions').and.returnValue(Promise.resolve([{​​​​​id:"1"}​​​​​]));
    spyOn(sioAlertService, 'alert');
    component.saveAction().then( () => {
      expect(actionService.saveActions).toHaveBeenCalled();
      expect(sioAlertService.alert).toHaveBeenCalled();
    });
  });

  it('should test save action when the response is catch', () => {
    spyOn(actionService, 'saveActions').and.returnValue(Promise.reject([{​​​​​id:"1"}​​​​​]));
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve({value:"1"}​​​​​));
    component.saveAction().catch( () => {
      expect(actionService.saveActions).toHaveBeenCalled();
      const alertModel = new SioAlertModel(
        {
          type: "error",
          title: "Secuencia de maniobra",
          text: 'error'
        }
      );
      sioAlertService.alert(alertModel).then(() => {});
    });
  });

  it('should get transitions by action when filter contain data', () => {
    component.allTransitions = JSON.parse(JSON.stringify(elementActionTypeMock));
    let transitions = component.getTransitionsByAction('Transformador');
    expect(transitions.length).toBeGreaterThan(0);
  });

  it('should get transitions by action when filter not contain data', () => {
    component.allTransitions = JSON.parse(JSON.stringify(elementActionTypeMock));
    let transitions = component.getTransitionsByAction('other');
    expect(transitions).toBeUndefined();
  });

  it('should set null in message error', () => {
    spyOn(component.modalError, 'emit');
    component.setNullErrorMessageEvent();
    expect(component.errorMessage).toBeNull();
    expect(component.modalError.emit).toHaveBeenCalledWith(component.errorMessage);
  });

  it('should emit data for show modal additionalFieldsConsignments', () => {
    spyOn(component.openModalAdditionalFieldsConsignment, 'emit');
    component.openModalAdditionalFieldsConsignmentEvent({});
    expect(component.openModalAdditionalFieldsConsignment.emit).toHaveBeenCalled();
  });

  it('should emit data for show modal additionalFieldsSettled', () => {
    spyOn(component.openModalAdditionalFieldsSettled, 'emit');
    component.openModalAdditionalFieldsSettledEvent({});
    expect(component.openModalAdditionalFieldsSettled.emit).toHaveBeenCalled();
  });

});
