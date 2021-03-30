import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { actionAdditionalFieldMock, actionCambioDisponibilidadMock, actionMock, numberFieldConfigurationMock, numberFieldMock, numberFieldResultMock, textFieldsListMock, textFieldsMock, suplementarySchemes, additionalFieldsData } from '@mocks/additionalFieldsMock';
import { DbServiceMock } from '@mocks/servicesMock/DbServiceMock';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { AditionalFieldControllerService } from 'src/app/db/controller/aditionalfield.controller.service';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
import { DbService } from 'src/app/db/indexeddb.service';
import { removeAccentPipe, ReplacePipe, ReplaceCharacteresPipe } from 'src/app/pipe/consignments.pipe';
import additionalFieldsUtils from 'src/app/utils/template/additionalFieldsUtils';
import convertString from 'src/app/utils/utilities';
import Utils from 'src/app/utils/utils';
import { ActionsServiceEvent } from 'src/app/events/actions.service.Event';
import { AdditionalFieldsActionsComponent } from './additional-fields-actions.component';
import { elementsIndexDbMock } from '@mocks/elementsMock';
import { ElementsService } from 'src/app/api/services/sio/elements.service';
import { environment } from 'src/environments/environment';
import { NumericTextBox } from '@syncfusion/ej2-inputs';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';

describe('AdditionalFieldsActionsComponent', () => {
  let component: AdditionalFieldsActionsComponent;
  let fixture: ComponentFixture<AdditionalFieldsActionsComponent>;
  let elementsService: ElementsService;
  let typeValuesService: TypeValuesService;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AdditionalFieldsActionsComponent,removeAccentPipe,AssetUrlPipe,ReplacePipe,ReplaceCharacteresPipe ],
      imports: [
        HttpModule,
        HttpClientTestingModule,
        RouterTestingModule,
      ],
      providers: [
        AditionalFieldControllerService,
        TypeValuesService,
        ElementControllerService,
        ElementsService,
        {provide: DbService, useClass:DbServiceMock},
        {provide:ActionsServiceEvent, useClass:ActionsServiceEvent},
        {provide:ExceptionLogBitacoraService, useClass:BitacoraControllerServiceMock},
        additionalFieldsUtils,
        convertString,
        Utils
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AdditionalFieldsActionsComponent);
    elementsService = TestBed.get(ElementsService);
    typeValuesService = TestBed.get(TypeValuesService);
    component = fixture.componentInstance;
    component.action = actionAdditionalFieldMock
    component.allElements = elementsIndexDbMock
    // component.setAdditionalFields = ()=>{}
    component.allAdditionalFields = additionalFieldsData;
    fixture.detectChanges();
  });

  it('should set textList values',() => {
    component.textFields = textFieldsMock;
    component.setTextField(actionMock);
    expect(component.textFieldsList.length).toBeGreaterThan(0);
  });

  it('should set number fields', () => {
    component.numberFields = []
    component.action = actionAdditionalFieldMock
    component.number = numberFieldMock;
    component.numberFieldProperties = numberFieldConfigurationMock;
    component.setNumberField(actionCambioDisponibilidadMock);
    expect(component.numberFields).toEqual(numberFieldResultMock)
  });

  it('should load suplementarySchemes', () => {
    component.copyActionList = additionalFieldsData;
    spyOn(elementsService ,'getSuplementarySchemes').and.returnValue(Promise.resolve(suplementarySchemes));
    component.loadSuplementarySchemes("Aso003");
    expect(elementsService.getSuplementarySchemes).toHaveBeenCalled();
  });

  it('should set value in item action', () => {
    component.action = actionMock;
    component.text = additionalFieldsData.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.setValueText("Radicado", "label");
    expect(component.action).toBeDefined();
  });

  it('should load and set text fields', () => {
    component.action = actionMock;
    component.text = additionalFieldsData.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.loadAndSetTextFields();
    expect(component.textFields.length).toBeGreaterThan(0);
  });

  it('should set list field when description = Consignación Asociada', () => {
    component.action = actionMock;
    component.list = additionalFieldsData.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    spyOn(typeValuesService ,'getbytype').and.returnValue(Promise.resolve([{"id": 1}]));
    component.setListField(component.action);
    expect(component.listFields.length).toBeGreaterThan(0);
  });

  it('should set list field when description = Equipo Causante', () => {
    component.action = actionMock;
    component.action.actionTypeId = 'a60d8e88-feda-4bee-b7a3-a7e212ec40ad';
    component.equiposCausantes = [{id: "Beq0376", description: "BARRA CHIVOR 230 KV", value: "BARRA CHIVOR 230 KV"}];
    component.list = additionalFieldsData.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    spyOn(typeValuesService ,'getbytype').and.returnValue(Promise.resolve([{"id": 1}]));
    component.setListField(component.action);
    expect(component.listFields.length).toBeGreaterThan(0);
  });

  it('should set list field when description = Valor Esquema Suplementario del elemento afectado', () => {
    component.action = actionMock;
    component.action.espName = "ESP CENTRO (BARRANQUILLA) - OASIS 1 110 kV";
    component.list = additionalFieldsData.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list[0].description = environment.type_values.esquemaSuplementario.label;
    spyOn(typeValuesService ,'getbytype').and.returnValue(Promise.resolve([{"id": 1}]));
    component.setListField(component.action);
    expect(component.listFields.length).toBeGreaterThan(0);
  });

  it('should set list field when description = Causa Cambio Disponibilidad', () => {
    component.action = actionMock;
    component.action.actionTypeId = 'c706edba-da80-4e40-ba77-977e47143e4a';
    component.list = additionalFieldsData.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    spyOn(typeValuesService ,'getbytype').and.returnValue(Promise.resolve([{"id": 1}]));
    component.setListField(component.action);
    expect(component.listFields.length).toBeGreaterThan(0);
  });

  it('should get origin value for consignment when consecutive is undefined', () => {
    component.action = actionMock;
    component.text = additionalFieldsData.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.getOriginValueFromConsignment(undefined);
    expect(component.action["causeOrigin"]).toBeNull();
  });

  it('should get origin value for consignment when consecutive is " " ', () => {
    component.action = actionMock;
    component.text = additionalFieldsData.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.getOriginValueFromConsignment("");
    expect(component.action["causeOrigin"]).toBeNull();
  });

  it('should get origin value for consignment', () => {
    component.action = actionMock;
    component.text = additionalFieldsData.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.GroupConsignmentList = [{id: "C0097843", description: "C0097843", value: "C0097843", element: "Beq0376", maintenanceOrigin: "Normal"}]
    component.getOriginValueFromConsignment("C0097843");
    expect(component.action["causeOrigin"]).toEqual(component.GroupConsignmentList[0].maintenanceOrigin);
  });

  it('should test trackList and return null', () => {
    let trackList = component.trackList(0, false);
    expect(trackList).toBeNull();
  });

  it('should test trackList and return {}', () => {
    let trackList = component.trackList(0, [{},{}]);
    expect(trackList).toBeDefined();
  });

  it('should test trackDate and return null', () => {
    let trackDate = component.trackDate(0, false);
    expect(trackDate).toBeNull();
  });

  it('should test trackDate and return description', () => {
    let trackDate = component.trackDate(0, {description: "Radicado"});
    expect(trackDate).toEqual("Radicado");
  });

  it('should test trackNumber and return null', () => {
    let trackDate = component.trackNumber(0, false);
    expect(trackDate).toBeNull();
  });

  it('should test trackNumber and return label', () => {
    let trackDate = component.trackNumber(0, [{label: "Radicado"}]);
    expect(trackDate).toEqual("Radicado");
  });

  it('should test trackText and return null', () => {
    let trackDate = component.trackText(0, false);
    expect(trackDate).toBeNull();
  });

  it('should test trackText and return label', () => {
    let trackDate = component.trackText(0, [{description: "Radicado"}]);
    expect(trackDate).toEqual("Radicado");
  });

  it('should set additionalFields', () => {
    component.allAdditionalFields = additionalFieldsData;
    component.action = actionMock;
    component.setAdditionalFields(component.action);
    expect((component.dateFields.length && component.number.length && component.textFields.length && component.list.length && component.text.length)).toBeGreaterThanOrEqual(0);
  });

  it('should update additionalFields', () => {
    component.allAdditionalFields = additionalFieldsData;
    component.action = actionMock;
    component.dateFields = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    component.actionList[3].push([[], environment.type_values.detailedCause.label, "hide"]);
    component.copyActionList = JSON.parse(JSON.stringify(component.actionList));
    component.updateData(['']);
    expect(component.actionList).toEqual(component.copyActionList);
  });

  it('should load and set list fields', () => {
    component.list = additionalFieldsData;
    component.action = actionMock;
    spyOn(typeValuesService ,'getbytype').and.returnValue(Promise.resolve([{"id": 1}]));
    component.loadAndSetListFields(component.action);
    expect(component.listFields.length).toBeGreaterThan(0);
  });

  it('should set numberFields', () => {
    component.allAdditionalFields = additionalFieldsData;
    component.number = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.loadAndSetNumberFields();
    expect(component.numberFields.length).toBeGreaterThan(0);
  });

  it('should filter data of additionalFields', () => {
    component.action = actionMock;
    component.action.actionTypeId = 'c706edba-da80-4e40-ba77-977e47143e4a';
    component.filterAdditionalFieldsByAction(additionalFieldsData, actionMock);
    expect((component.dateFields.length && component.number.length && component.text.length && component.list.length)).toBeGreaterThanOrEqual(0);
  });

  it('should load additionalFields', () => {
    component.action = actionMock;
    component.action.actionTypeId = 'c706edba-da80-4e40-ba77-977e47143e4a';
    component.dateFields = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.loadAditionalFields(component.action);
    expect(component.actionList.length).toBeGreaterThanOrEqual(0);
  });

  it('should set equipo causante', () => {
    component.allAdditionalFields = additionalFieldsData;
    component.action = actionMock;
    component.dateFields = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    component.actionList[3].push([[], environment.type_values.equipoCausante.label, "hide"]);
    component.equipoCausante([]);
    let indexActionList = component.actionList[3].findIndex(list => list[1] == environment.type_values.equipoCausante.label);
    expect(component.actionList[3][indexActionList][0][0]).toEqual(['']);
  });

  it('should change value number in propertie action', () => {
    let event = {value: 1};
    let item = {label: "label", fieldName: 'newAvailability'};
    component.action = actionMock;
    component.$numericTextBox = new NumericTextBox();
    component.valueChangeNumber(event, item);
    expect(component.action[item.fieldName]).toEqual(1);
  });

  it('should change value of date in field of action', () => {
    let event = {srcElement: {value: 1}};
    let label = "Nueva Disponibilidad";
    component.allAdditionalFields = additionalFieldsData;
    component.action = actionMock;
    component.dateFields = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.valueChangeDate(event, label);
    expect(component.action["NewAvailability"]).toEqual(event.srcElement.value);
  });

  it('should change text in field of action', () => {
    let event = {srcElement: {value: '1'}};
    let label = "Radicado de documento";
    component.allAdditionalFields = additionalFieldsData;
    component.action = actionMock;
    component.text = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.valueChangeText(event, label);
    expect(component.action["fileDocumentNumber"]).toEqual(event.srcElement.value)
  });

  it('should test method valueChangeList when label = Consignación', () => {
    let event = {isInteracted: true, itemData: {description: 'descripcion prueba'}};
    let label = "Consignación";
    component.action = actionMock;
    component.action.consignmentId = 'C0097843';
    component.GroupConsignmentList = [{id: "C0097843", description: "C0097843", value: "C0097843", element: "Beq0376", maintenanceOrigin: "Normal"}]
    component.list = additionalFieldsData.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.valueChangeList(event, label);
    expect(component.actionList).toEqual(component.copyActionList);
  });

  it('should test method valueChangeList when label = Causa detallada and itemData.value = Riesgo de la Vida Humana', () => {
    let event = {isInteracted: true, itemData: {description: 'Actuación ESP', value: 'Riesgo de la Vida Humana'}};
    let label = "Causa detallada";
    component.action = actionMock;
    component.action.consignmentId = 'C0097843';
    component.GroupConsignmentList = [{id: "C0097843", description: "C0097843", value: "C0097843", element: "Beq0376", maintenanceOrigin: "Normal"}]
    component.dateFields = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    component.copyActionList = component.originalActionList = component.actionList;
    component.valueChangeList(event, label);
    expect(component.actionList).toEqual(component.copyActionList);
  });

  it('should test method valueChangeList when label = Causa detallada and itemData.value = Catástrofe Natural', () => {
    let event = {isInteracted: true, itemData: {description: 'Actuación ESP', value: 'Catástrofe Natural'}};
    let label = "Causa detallada";
    component.action = actionMock;
    component.action.consignmentId = 'C0097843';
    component.GroupConsignmentList = [{id: "C0097843", description: "C0097843", value: "C0097843", element: "Beq0376", maintenanceOrigin: "Normal"}]
    component.dateFields = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    component.copyActionList = component.originalActionList = component.actionList;
    component.valueChangeList(event, label);
    expect(component.actionList).toEqual(component.copyActionList);
  });

  it('should test method valueChangeList when label = Causa detallada and itemData.value = other', () => {
    let event = {isInteracted: true, itemData: {description: 'other', value: 'other'}};
    let label = "Causa detallada";
    component.action = actionMock;
    component.action.consignmentId = 'C0097843';
    component.GroupConsignmentList = [{id: "C0097843", description: "C0097843", value: "C0097843", element: "Beq0376", maintenanceOrigin: "Normal"}]
    component.dateFields = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    component.copyActionList = component.originalActionList = component.actionList;
    component.valueChangeList(event, label);
    expect(component.actionList).toEqual(component.copyActionList);
  });

  it('should test method valueChangeList when label = ESP', () => {
    let event = {isInteracted: true, itemData: {id: '1', description: 'other', value: 'other'}};
    let label = "ESP";
    component.action = actionMock;
    component.action.consignmentId = 'C0097843';
    component.GroupConsignmentList = [{id: "C0097843", description: "C0097843", value: "C0097843", element: "Beq0376", maintenanceOrigin: "Normal"}]
    component.list = additionalFieldsData.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list[component.list.length -1].label = "ESP";
    component.valueChangeList(event, label);
    expect(component.actionList).toEqual(component.copyActionList);
  });

  it('should test method valueChangeList when label = Causa', () => {
    let event = {isInteracted: true, itemData: {id: '1', description: 'other', value: 'other'}};
    let label = "Causa";
    component.action = actionMock;
    component.action.consignmentId = 'C0097843';
    component.GroupConsignmentList = [{id: "C0097843", description: "C0097843", value: "C0097843", element: "Beq0376", maintenanceOrigin: "Normal"}]
    component.dateFields = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list[component.list.length -1].label = "Causa";
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    component.copyActionList = component.originalActionList = component.actionList;
    component.valueChangeList(event, label);
    expect(component.actionList).toEqual(component.copyActionList);
  });

  it('should load additionalFields by cause when cause = idmaneuver', () => {
    let cause = environment.maneuver;
    let clearAction = true;
    component.action = actionMock;
    component.action.consignmentId = 'C0097843';
    component.GroupConsignmentList = [{id: "C0097843", description: "C0097843", value: "C0097843", element: "Beq0376", maintenanceOrigin: "Normal"}]
    component.dateFields = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list[component.list.length -1].label = "Causa";
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    component.copyActionList = component.originalActionList = component.actionList;
    component.loadAdditionalFieldByCause(cause, clearAction);
    expect(component.copyActionList.length).toBeGreaterThan(0);
  });

  it('should validate when fields are empty', () => {
    component.action = actionMock;
    component.action.consignmentId = 'C0097843';
    component.GroupConsignmentList = [{id: "C0097843", description: "C0097843", value: "C0097843", element: "Beq0376", maintenanceOrigin: "Normal"}]
    component.dateFields = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list[component.list.length -1].label = "Causa";
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    component.copyActionList = component.originalActionList = component.actionList;
    let emptyFields = component.validateEmptyFields();
    expect(emptyFields).toBeFalsy();
  });

  it('should emit for open modal consignment', () => {
    spyOn(component.openModalAdditionalFieldsConsignment ,'emit');
    component.openModalConsignments(actionMock);
    expect(component.openModalAdditionalFieldsConsignment.emit).toHaveBeenCalledWith({'action': actionMock, 'panel': undefined});
  });

  it('should emit for open modal settled', () => {
    spyOn(component.openModalAdditionalFieldsSettled ,'emit');
    component.openModalSettled(actionMock);
    expect(component.openModalAdditionalFieldsSettled.emit).toHaveBeenCalledWith({'action': actionMock, 'panel': undefined});
  });

  it('should set consignment selected', () => {
    let consignmentSelected = {consignment: {id: 'C0097844', elementId: 'Beq0376', maintenanceOrigin: "Normal"}};
    component.GroupConsignmentList = [{id: "C0097843", description: "C0097843", value: "C0097843", element: "Beq0376", maintenanceOrigin: "Normal"}]
    component.dateFields = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = component.allAdditionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list[component.list.length -1].label = "Causa";
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    component.addConsignmentAdditionalFieldsEvent(consignmentSelected);
    expect(component.actionList[3][0][0][0]).toEqual(component.GroupConsignmentList);
  });

  it('should set settled number', () => {
    component.action = actionMock;
    let settledNumberSelected = {settledNumber: {number: '124572'}};
    component.setNewSettledNumber(settledNumberSelected);
    expect(component.action['fileDocumentNumber']).toEqual(settledNumberSelected.settledNumber.number);
  });
});
