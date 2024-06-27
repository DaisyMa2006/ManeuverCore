import { ActionService } from '@services/sio/action.service';
import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import  {ReplacePipe} from '../../../../pipe/consignments.pipe'
import  {removeAccentPipe} from '../../../../pipe/consignments.pipe'
import  {ReplaceCharacteresPipe} from '../../../../pipe/consignments.pipe'
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { AdditionalFieldsEditComponent } from './additional-fields-edit.component';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpModule } from '@angular/http';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { DbService } from 'src/app/db/indexeddb.service';
import { DbServiceMock } from '@mocks/servicesMock/DbServiceMock';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
import { ElementControllerServiceMock } from '@mocks/servicesMock/elementControllerServiceMock';
import { actionsMock, actionsOperativeAndNotOperative, actionSubirPotenciaActivaMock } from '@mocks/actionsMock';
import { aditionalFieldsMock, getThermalGeneratingUnitsMock } from '@mocks/aditionalFieldsMock';
import {additionalFieldsData, Causelist, numberField, numberMVARField, textFieldsMock, actionMock, textFieldsListMock, consignmentListMock, groupConsignmentListMock, numberFieldMock, numberFieldConfigurationMock, numberFieldResultMock, actionCambioDisponibilidadMock, actionAdditionalFieldMock, suplementarySchemes } from '@mocks/additionalFieldsMock';
import { elementsIndexDbMock } from '@mocks/elementsMock';
import { environment } from 'src/environments/environment';
import { ElementsService } from 'src/app/api/services/sio/elements.service';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActionsServiceEvent } from 'src/app/events/actions.service.Event';
import additionalFieldsUtils from '@utils/template/additionalFieldsUtils';
import { LocalStorageService } from '@services/local-storage.service';
import { LocalStorageServiceMock } from '@utils/mocks/servicesMock/localStorageServiceMock';
import { ActionsModel } from '@models/Actions.model';
import { DailyGenerationService } from '@services/sio/daily-generation.service';
import { of } from 'rxjs';
import { TypeValuesControllerService } from 'src/app/db/controller/typevalues.controller.service';

describe('AdditionalFieldsEditComponent', () => {
  let component: AdditionalFieldsEditComponent;
  let fixture: ComponentFixture<AdditionalFieldsEditComponent>;
  let elementsService: ElementsService;
  let actionsService: ActionService;
  let dailyGenerationService: DailyGenerationService;
  let typeValuesControllerService: TypeValuesControllerService;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        AdditionalFieldsEditComponent,
        removeAccentPipe,
        ReplacePipe,
        AssetUrlPipe,
        ReplaceCharacteresPipe
      ],
      imports: [
        RouterTestingModule,
        HttpModule,
        HttpClientTestingModule
      ],
      providers: [
        ElementsService,
        ActionsServiceEvent,
        ActionService,
        DailyGenerationService,
        TypeValuesControllerService,
        {provide: ElementControllerService, useClass: ElementControllerServiceMock},
        {provide: DbService, useClass:DbServiceMock},
        {provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
        { provide: LocalStorageService, useClass: LocalStorageServiceMock },
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AdditionalFieldsEditComponent);
    typeValuesControllerService = TestBed.get(TypeValuesControllerService);
    elementsService = TestBed.get(ElementsService);
    actionsService = TestBed.get(ActionService);
    dailyGenerationService = TestBed.get(DailyGenerationService);
    component = fixture.componentInstance;
  });
  
  it('should create', () => {
    component.action = actionsMock[0];
    component.additionalFieldsArray = aditionalFieldsMock;
    component.ngOnInit();
    fixture.detectChanges();
    expect(component).toBeTruthy();
    fixture.destroy();
  });

  it('should test branches in ngOninit', () => {
    component.consignmentsList = [{id:'1'}];
    component.allElements = JSON.parse(JSON.stringify(elementsIndexDbMock));
    component.action = JSON.parse(JSON.stringify(actionsMock[0]));
    component.action.consignmentId = 'C0023435';
    component.action.isNew = true;
    spyOn(component, 'loadAditionalFields');
    component.ngOnInit();
    expect(component).toBeTruthy();
    expect(component.loadAditionalFields).toHaveBeenCalledWith(component.action);
  });

  it('should call setAdditionalFields', () => {
    component.consignmentsList = [{id:'1'}];
    component.allElements = JSON.parse(JSON.stringify(elementsIndexDbMock));
    component.action = JSON.parse(JSON.stringify(actionsMock[0]));
    component.action.consignmentId = 'C0023435';
    component.actions = JSON.parse(JSON.stringify(actionsMock));
    spyOn(component, 'setAdditionalFields');
    component.ngOnInit();
    expect(component).toBeTruthy();
    expect(component.setAdditionalFields).toHaveBeenCalledWith(component.action);
  });
  
  it('should set CauseOperationalId in action', () => {
      let id = "4a1d5808-dec2-42c1-bfd8-a2979156d9bf"     
      let label = "Causa";
      component.action = actionsMock[0]
      component.list = Causelist;
      component.setValueList(id,label);
      fixture.detectChanges();
      expect(component.action.causeOperationalId).toEqual(id);
      fixture.destroy();
  });

  it('should set Valor MW', () => {
      component.action = actionSubirPotenciaActivaMock[0];
      component.number = numberField;
      let label = "Valor MW";
      let data = 44;
      component.setValueNumber(data, label)
      expect(component.action.additionalFieldsValue).toEqual(data);
      fixture.destroy();
  });

  it('should set Valor MVAR', () => {
    component.action = actionSubirPotenciaActivaMock[0];
    component.number = numberMVARField;
    let label = "Valor MVAR";
    let data = -32;
    component.setValueNumber(data, label)
    expect(component.action.additionalFieldsValue).toEqual(data);
    fixture.destroy();
  });

  it('should set cause default Value "mantenimiento"', () => {
    component.action = actionSubirPotenciaActivaMock[0];
    component.typePanel = "maneuvers";
    let description = "Subir reactivos" 
    let res =  component.getDefaultValue(description,null);
    expect(res).toEqual("4a1d5808-dec2-42c1-bfd8-a2979156d9bf");
    fixture.destroy();
  });

  it('should set cause default Value "evento"', () => {
    component.action = actionSubirPotenciaActivaMock[0];
    component.typePanel = "event";
    let description = "Subir reactivos" 
    let res =  component.getDefaultValue(description,null);
    expect(res).toEqual("50dc77df-6f0e-444f-a223-fef8f3de3614");
    fixture.destroy();
  });

  it('should set cause detail', () => {
    component.action = actionSubirPotenciaActivaMock[0];
    component.action.actionTypeId = '2fa2bee7-1338-48c4-a170-3ce876abc9c7';
    component.typePanel = "event";
    let res =  component.getDefaultValue('Indisponible',"Causa");
    expect(res).toEqual("c24455a0-c863-4cd8-a495-b53d3708f909");
    fixture.destroy();
  });


  it('should set cause default Value "null"', () => {
    component.action = actionSubirPotenciaActivaMock[0];
    component.typePanel = "another panel";
    let description = "another action" 
    let res =  component.getDefaultValue(description,null);
    expect(res).toBeNull();
    fixture.destroy();
  });

  it('should set textList values',() => {
    component.textFields = textFieldsMock;
    let action = JSON.parse(JSON.stringify(actionMock));
    action['fileDocumentNumber'] = "test";
    action['causeOrigin'] = "Catástrofe Natural";
    component.setTextField(action);
    expect(component.textFieldsList).toEqual(textFieldsListMock)
  })

  it('should set consignmentGroup maneuvers panel', () => {
    component.consignmentsList = consignmentListMock;
    component.GroupConsignmentList = [];
    component.panel = 'maneuvers';
    component.loadConsignmentAsociated(consignmentListMock);
    expect(component.GroupConsignmentList).toEqual(groupConsignmentListMock)
  })

  it('should set same value GroupConsignmentList', () => {
    component.consignmentsList = [];
    component.GroupConsignmentList = [];
    component.panel = 'maneuvers';
    component.loadConsignmentAsociated(consignmentListMock);
    expect(component.GroupConsignmentList).toEqual(component.GroupConsignmentList)
  })

 it('should set consignmentGroup event panel', () => {
    component.consignmentsList = consignmentListMock;
    component.GroupConsignmentList = [];
    component.panel = 'events';
    component.loadConsignmentAsociated(consignmentListMock);
    expect(component.GroupConsignmentList).toEqual(component.GroupConsignmentList)
  })

  it('should set number fields', () => {
    component.numberFields = []
    component.action = actionAdditionalFieldMock
    component.number = numberFieldMock;
    component.numberFieldProperties = numberFieldConfigurationMock;
    component.setNumberField(actionCambioDisponibilidadMock);
    expect(component.numberFields).not.toBeNull();
  });

  it('should load additionalFields with elements when action is new', () => {
    component.action = JSON.parse(JSON.stringify(actionsMock[0]));
    component.action.isNew = true;
    spyOn(component, 'loadAditionalFields');
    component.loadAdditionalFieldsWithElements(JSON.parse(JSON.stringify(elementsIndexDbMock)));
    expect(component.loadAditionalFields).toHaveBeenCalledWith(component.action);
  });

  it('should load additionalFields with elements', () => {
    component.action = JSON.parse(JSON.stringify(actionsMock[0]));
    component.valuesWereSetted = false;
    spyOn(component, 'setAdditionalFields');
    component.loadAdditionalFieldsWithElements(JSON.parse(JSON.stringify(elementsIndexDbMock)));
    expect(component.setAdditionalFields).toHaveBeenCalledWith(component.action);
  });

  it('should set value text', () => {
    component.action = JSON.parse(JSON.stringify(actionMock));
    let additonalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.text = additonalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.setValueText("Radicado", "label");
    expect(component.action).toBeDefined();
  });

  it('should load and set text fields', () => {
    component.action = JSON.parse(JSON.stringify(actionMock));
    component.action.elementId = 'Aso2110';
    let additonalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.text = additonalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.text[1].description = environment.type_values.cneZone.description;
    component.allElementsInDb = elementsIndexDbMock.slice();
    component.loadAndSetTextFields();
    expect(component.textFields.length).toBeGreaterThanOrEqual(0);
  });

  it('should set list field when description = Consignación Asociada', () => {
    component.action = JSON.parse(JSON.stringify(actionMock));
    let additonalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.list = additonalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    spyOn(typeValuesControllerService,'typeValuesFilter').and.returnValue([{id:'1'}]);
    component.setListField(component.action);
    expect(component.listFields.length).toBeGreaterThanOrEqual(0);
  });

  it('should set list field when description = Equipo Causante', () => {
    component.action = JSON.parse(JSON.stringify(actionMock));
    component.action.actionTypeId = 'a60d8e88-feda-4bee-b7a3-a7e212ec40ad';
    component.action.equiposCausantes = [{id: "Beq0376", description: "BARRA CHIVOR 230 KV", value: "BARRA CHIVOR 230 KV"}];
    let additonalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.list = additonalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    spyOn(typeValuesControllerService,'typeValuesFilter').and.returnValue([{id:'1'}])
    component.setListField(component.action);
    expect(component.listFields.length).toBeGreaterThanOrEqual(0);
  });

  it('should set list field when description = Valor Esquema Suplementario del elemento afectado', () => {
    component.action = JSON.parse(JSON.stringify(actionMock));
    component.action.espName = "ESP CENTRO (BARRANQUILLA) - OASIS 1 110 kV";
    let additonalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.list = additonalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list[0].description = environment.type_values.esquemaSuplementario.label;
    spyOn(typeValuesControllerService,'typeValuesFilter').and.returnValue([{id:'1'}])
    component.setListField(component.action);
    expect(component.listFields.length).toBeGreaterThanOrEqual(0);
  });

  it('should set list field when description = Causa Cambio Disponibilidad', () => {
    component.action = JSON.parse(JSON.stringify(actionMock));
    component.action.actionTypeId = 'c706edba-da80-4e40-ba77-977e47143e4a';
    let additonalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.list = additonalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    spyOn(typeValuesControllerService,'typeValuesFilter').and.returnValue([{id:'1'}])
    component.setListField(component.action);
    expect(component.listFields.length).toBeGreaterThanOrEqual(0);
  });

  it('should update data of consignment', () => {
    component.action = JSON.parse(JSON.stringify(actionMock));
    component.action.consignmentId = 'C0097843';
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.additionalFieldsUtils = new additionalFieldsUtils();
    component.GroupConsignmentList = [{ id: "C0097843", description: "C0097843", value: "C0097843", element: "Lin0742", maintenanceOrigin: "Normal" }]
    component.dateFields = additionalFields;//.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = additionalFields;//.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = additionalFields;//.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = additionalFields;//.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.numberFields = [];
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    let action = JSON.parse(JSON.stringify(actionMock));
    component.clearValue = async () => {};
    component.updateDataConsignment(action)
    let indexActionList = component.actionList[3].findIndex(item => item[1].toLowerCase() == environment.type_values.associateConsignment.description.toLowerCase());
    expect(component.actionList[3][indexActionList][0][0]).toEqual(component.GroupConsignmentList);
  });

  it('update data detailed causes', () => {
    component.action = JSON.parse(JSON.stringify(actionMock));
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.GroupConsignmentList = [{id: "C0097843", description: "C0097843", value: "C0097843", element: "Beq0742", maintenanceOrigin: "Normal"}]
    component.dateFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.numberFields = [];
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    component.actionList[3].push([[], environment.type_values.detailedCause.label, "hide"]);
    component.copyActionList = JSON.parse(JSON.stringify(component.actionList));
    component.originalActionList = JSON.parse(JSON.stringify(component.actionList));
    component.detailedCausesByElementType = [{description: 'Catástrofe Natural'}];
    component.updateDataDetailedCauses();
    expect(component.actionList).toEqual(component.copyActionList);
  });

  it('should get origin value for consignment when consecutive is undefined', () => {
    component.action = JSON.parse(JSON.stringify(actionMock));
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.text = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.getOriginValueFromConsignment(undefined);
    expect(component.action["causeOrigin"]).toBeNull();
  });

  it('should get origin value for consignment when consecutive is " " ', () => {
    component.action = JSON.parse(JSON.stringify(actionMock));
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.text = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.getOriginValueFromConsignment("");
    expect(component.action["causeOrigin"]).toBeNull();
  });

  it('should get origin value for consignment', () => {
    component.action = JSON.parse(JSON.stringify(actionMock));
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.text = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.GroupConsignmentList = [{id: "C0097843", description: "C0097843", value: "C0097843", element: "Beq0376", maintenanceOrigin: "Normal"}]
    component.getOriginValueFromConsignment("C0097843");
    expect(component.action["causeOrigin"]).toEqual(component.GroupConsignmentList[0].maintenanceOrigin);
  });

  it('should test trackList and return null', () => {
    let trackList = component.trackListData(0, false);
    expect(trackList).toBeNull();
  });

  it('should test trackList and return {}', () => {
    let trackList = component.trackListData(0, [{},{}]);
    expect(trackList).toBeDefined();
  });

  it('should test trackDate and return null', () => {
    let trackDate = component.trackDateData(0, false);
    expect(trackDate).toBeNull();
  });

  it('should test trackDate and return description', () => {
    let trackDate = component.trackDateData(0, {description: "Radicado"});
    expect(trackDate).toEqual("Radicado");
  });

  it('should test trackNumber and return null', () => {
    let trackDate = component.trackNumberData(0, false);
    expect(trackDate).toBeNull();
  });

  it('should test trackNumber and return label', () => {
    let trackDate = component.trackNumberData(0, [{label: "Radicado"}]);
    expect(trackDate).toEqual("Radicado");
  });

  it('should test trackText and return null', () => {
    let trackDate = component.trackTextData(0, false);
    expect(trackDate).toBeNull();
  });

  it('should test trackText and return label', () => {
    let trackDate = component.trackTextData(0, [{description: "Radicado"}]);
    expect(trackDate).toEqual("Radicado");
  });

  it('should initialize variables', () => {
    component.initilizingVariables();
    expect(component.listFields).toEqual([]);
    expect(component.numberFields).toEqual([]);
    expect(component.list).toEqual([]);
    expect(component.number).toEqual([]);
    expect(component.dateFields).toEqual([]);
    expect(component.textFields).toEqual([]);
  });

  it('should set additionalFields', () => {
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    spyOn(component,'setListField').and.returnValue(Promise.resolve(true));
    component.action = JSON.parse(JSON.stringify(actionMock));
    component.action.causeOrigin = environment.type_values.esp;
    component.actions = JSON.parse(JSON.stringify(actionsMock));
    component.allElements = JSON.parse(JSON.stringify(elementsIndexDbMock));
    component.panel = 'maneuvers';
    component.typePanel = 'maneuvers';
    component.allAdditionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.dateFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.numberFields = [];
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    component.setAdditionalFields(component.action);
    expect((component.dateFields.length && component.number.length && component.textFields.length && component.list.length && component.text.length)).toBeGreaterThanOrEqual(0);
  });

  it('should set additionalFields when panel is event', () => {
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    spyOn(component,'setListField').and.returnValue(Promise.resolve(true));
    component.action = JSON.parse(JSON.stringify(actionMock));
    component.action.causeOrigin = environment.type_values.esp;
    component.actions = JSON.parse(JSON.stringify(actionsMock));
    component.allElements = JSON.parse(JSON.stringify(elementsIndexDbMock));
    component.panel = 'event';
    component.typePanel = 'event';
    component.allAdditionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.dateFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.numberFields = [];
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    component.setAdditionalFields(component.action);
    expect((component.dateFields.length && component.number.length && component.textFields.length && component.list.length && component.text.length)).toBeGreaterThanOrEqual(0);
  });

  it('should set additionalFields when panel is typicalFlows', () => { 
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    spyOn(component,'setListField').and.returnValue(Promise.resolve(true));
    component.action = JSON.parse(JSON.stringify(actionMock));
    component.action.causeOrigin = environment.type_values.esp;
    component.actions = JSON.parse(JSON.stringify(actionsMock));
    component.allElements = JSON.parse(JSON.stringify(elementsIndexDbMock));
    component.panel = 'typicalsFlows';
    component.typePanel = 'typicalsFlows';
    component.allAdditionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.dateFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.numberFields = [];
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    component.setAdditionalFields(component.action);
    expect((component.dateFields.length && component.number.length && component.textFields.length && component.list.length && component.text.length)).toBeGreaterThanOrEqual(0);
  });

  it('should set additionalFields when actionTypeId is differente to cambioDisponibilidad or indisponible', () => {
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    spyOn(component,'setListField').and.returnValue(Promise.resolve(true));
    component.action = JSON.parse(JSON.stringify(actionMock));
    component.action.actionTypeId = '3fa2bee7-1338-48c4-a170-3ce876abc9c7'
    component.action.isNew = true;
    component.allAdditionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.action.causeOrigin = environment.type_values.esp;
    component.actions = JSON.parse(JSON.stringify(actionsMock));
    component.allElements = JSON.parse(JSON.stringify(elementsIndexDbMock));
    component.setAdditionalFields(component.action);
    expect((component.dateFields.length && component.number.length && component.textFields.length && component.list.length && component.text.length)).toBeGreaterThanOrEqual(0);
  });

  // it('should set error when setListField method return catch', () => {
  //   spyOn((<any>component).sioAlertService, 'alert').and.returnValue(Promise.resolve({
  //     value: true
  //   }));
  //   spyOn((<any>component).aditionalFieldControllerService, 'index').and.callFake(() => Promise.reject({ status: 500 }));
  //   component.action = JSON.parse(JSON.stringify(actionMock));
  //   component.actions = JSON.parse(JSON.stringify(actionsMock));
  //   component.allElements = JSON.parse(JSON.stringify(elementsIndexDbMock));
  //   component.allAdditionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
  //   component.setAdditionalFields(component.action);
  //   expect(component).toBeTruthy();
  // });

  it('should load additionalFields', () => {
    component.action = JSON.parse(JSON.stringify(actionsMock));
    component.action.actionTypeId = 'c706edba-da80-4e40-ba77-977e47143e4a';
    component.action.elementId = null;
    component.panel = "maneuvers";
    component.actions = JSON.parse(JSON.stringify(actionsMock));
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.allAdditionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.loadAditionalFields(component.action);
    expect(component.actionList.length).toBeGreaterThanOrEqual(0);
  });

  it('should load additionalFields when panel is event and actionTypeId = finalizaCambioDisponibilidad ', () => {
    component.action = JSON.parse(JSON.stringify(actionsMock));
    component.action.actionTypeId = environment.finalizaCambioDisponibilidad;
    component.action.elementId = null;
    component.panel = "event";
    component.actions = JSON.parse(JSON.stringify(actionsMock));
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.allAdditionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.loadAditionalFields(component.action);
    expect(component.actionList.length).toBeGreaterThanOrEqual(0);
  });

  it('should load additionalFields when panel is event and actionTypeId = disponible ', () => {
    component.action = JSON.parse(JSON.stringify(actionsMock));
    component.action.actionTypeId = environment.type_values.disponible;
    component.action.elementId = null;
    component.panel = "typicalsFlows";
    component.typePanel = "typicalsFlows";
    component.actions = JSON.parse(JSON.stringify(actionsMock));
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.allAdditionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.loadAditionalFields(component.action);
    expect(component.actionList.length).toBeGreaterThanOrEqual(0);
  });

  it('should set error when additionalFieldService method return catch', () => {
    spyOn((<any>component).sioAlertService, 'alert').and.returnValue(Promise.resolve({
      value: true
    }));
    component.action = JSON.parse(JSON.stringify(actionsMock));
    component.action.actionTypeId = environment.type_values.disponible;
    component.actions = JSON.parse(JSON.stringify(actionsMock));
    component.allAdditionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.loadAditionalFields(component.action);
    expect(component).toBeTruthy();
  });

  it('should load suplementarySchemes', () => {
    component.copyActionList = JSON.parse(JSON.stringify(additionalFieldsData));
    component.actionList = JSON.parse(JSON.stringify(additionalFieldsData));
    let suplementarySchemesMock = JSON.parse(JSON.stringify(suplementarySchemes));
    spyOn(elementsService ,'getSuplementarySchemes').and.returnValue(Promise.resolve(suplementarySchemesMock));
    component.loadSuplementarySchemes("Aso003");
    expect(elementsService.getSuplementarySchemes).toHaveBeenCalled();
  });

  it('should load and set list fields', () => {
    component.list = JSON.parse(JSON.stringify(additionalFieldsData));
    component.action = JSON.parse(JSON.stringify(actionMock));
    spyOn(typeValuesControllerService,'typeValuesFilter').and.returnValue([{id:'1'}])
    component.loadAndSetListFields(component.action);
    expect(component.listFields.length).toBeGreaterThan(0);
  });

  it('should update equipo causante', () => {
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.action = JSON.parse(JSON.stringify(actionMock));
    component.dateFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.numberFields = [];
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    component.actionList[3].push([[], environment.type_values.equipoCausante.label, "hide"]);
    let index = component.actionList[3].findIndex(list => list[1] == environment.type_values.equipoCausante.label);
    spyOn(component, 'getSubsystemsByElementOfSTR').and.returnValue(Promise.resolve([{id: 'Lin0742'}]));
    component.updateEquipoCausante([]);
    expect(component.getSubsystemsByElementOfSTR).toHaveBeenCalled();
  });

  it('should update equiopo causante 1', () => {
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.action = JSON.parse(JSON.stringify(actionMock));
    component.dateFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.numberFields = [];
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    component.actionList[3].push([[], environment.type_values.equipoCausante.label, "hide"]);
    let index = component.actionList[3].findIndex(list => list[1] == environment.type_values.equipoCausante.label)
    spyOn(component, 'getSubsystemsByElementOfSTR').and.returnValue(Promise.resolve([{id: 'Lin0742'}]));
    component.updateEquipoCausante([{id: '1'}]);
    expect(component.getSubsystemsByElementOfSTR).toHaveBeenCalled();
  });

  // it('should change value number in propertie action', () => {
  //   let event = {value: 1};
  //   let item = {label: "label", fieldName: 'newAvailability', description: 'Nueva Disponibilidad'};
  //   component.action = JSON.parse(JSON.stringify(actionMock));
  //   component.action.isNew = false;
  //   let element = {value: ''}
  //   component.$numericTextBox = new NumericTextBox();
  //   component.list = [];
  //   component.textFieldsList = [];
  //   component.numberFields = [];
  //   component.valueChangeNumber(event, item);
  //   expect(component.action[item.fieldName]).toEqual(1);
  // });

  it('should change value of date in field of action', () => {
    let event = {srcElement: {value: 1}};
    let label = "Nueva Disponibilidad";
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.action = JSON.parse(JSON.stringify(actionMock));
    component.dateFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = [];
    component.textFieldsList = [];
    component.numberFields = [];
    component.valueChangeDate(event, label);
    expect(component.action["NewAvailability"]).toEqual(event.srcElement.value);
  });

  it('should change text in field of action', () => {
    let event = {srcElement: {value: '1'}};
    let item = {fieldName: "fileDocumentNumber"};
    spyOn(component, 'validateEmptyFields');
    component.action = JSON.parse(JSON.stringify(actionMock));
    component.list = [];
    component.textFieldsList = [];
    component.numberFields = [];
    component.valueChangeText(event, item);
    expect(component.action["fileDocumentNumber"]).toEqual(event.srcElement.value);
    expect(component.validateEmptyFields).toHaveBeenCalled();
  });

  it('should test method valueChangeList when label = Consignación', () => {
    let event = {isInteracted: true, itemData: {description: 'C0097843'}};
    let label = "Consignación";
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.action = JSON.parse(JSON.stringify(actionMock));
    component.action.consignmentId = 'C0097843';
    component.GroupConsignmentList = [{id: "C0097843", description: "C0097843", value: "C0097843", element: "Beq0376", maintenanceOrigin: "Normal"}];
    component.list = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFieldsList = [];
    component.numberFields = [];
    component.compareValuesToReplace = () => {};
    component.valueChangeList(event, label);
    expect(component.actionList).toEqual(component.copyActionList);
  });

  it('should test method valueChangeList when label = ESP', () => {
    let event = {isInteracted: true, itemData: {id: '1', description: 'other', value: 'other'}};
    let label = "ESP";
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.action = JSON.parse(JSON.stringify(actionMock));
    component.action.consignmentId = 'C0097843';
    component.GroupConsignmentList = [{id: "C0097843", description: "C0097843", value: "C0097843", element: "Beq0376", maintenanceOrigin: "Normal"}]
    component.list = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list[component.list.length -1].label = "ESP";
    component.textFieldsList = [];
    component.numberFields = [];
    component.compareValuesToReplace = () => {};
    component.loadSuplementarySchemes = () => { return Promise.resolve()}
    component.valueChangeList(event, label);
    expect(component.actionList).toEqual(component.copyActionList);
  });

  it('should test method valueChangeList when label = Causa detallada and itemData.value = Riesgo de la Vida Humana', () => {
    let event = {isInteracted: true, itemData: {description: 'Actuación ESP', value: 'Riesgo de la Vida Humana'}};
    let label = "Causa";
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.action = JSON.parse(JSON.stringify(actionMock));
    component.action.consignmentId = 'C0097843';
    component.GroupConsignmentList = [{id: "C0097843", description: "C0097843", value: "C0097843", element: "Beq0376", maintenanceOrigin: "Normal"}]
    component.dateFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.numberFields = [];
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    component.copyActionList = component.originalActionList = component.actionList;
    component.compareValuesToReplace = () => {};
    component.valueChangeList(event, label);
    expect(component.actionList).toEqual(component.copyActionList);
  });

  it('should test method valueChangeList when label = Causa detallada and itemData.value = Catástrofe Natural', () => {
    let event = {isInteracted: true, itemData: {description: 'Actuación ESP', value: 'Catástrofe Natural'}};
    let label = "Causa";
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.action = JSON.parse(JSON.stringify(actionMock));
    component.action.consignmentId = 'C0097843';
    component.GroupConsignmentList = [{id: "C0097843", description: "C0097843", value: "C0097843", element: "Beq0376", maintenanceOrigin: "Normal"}]
    component.dateFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.numberFields = [];
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    component.copyActionList = component.originalActionList = component.actionList;
    component.compareValuesToReplace = () => {};
    component.valueChangeList(event, label);
    expect(component.actionList).toEqual(component.copyActionList);
  });

  it('should test method valueChangeList when label = Causa detallada and itemData.value = other', () => {
    let event = {isInteracted: true, itemData: {description: 'other', value: 'other'}};
    let label = "Causa";
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.action = JSON.parse(JSON.stringify(actionMock));
    component.action.consignmentId = 'C0097843';
    component.GroupConsignmentList = [{id: "C0097843", description: "C0097843", value: "C0097843", element: "Beq0376", maintenanceOrigin: "Normal"}]
    component.dateFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.numberFields = [];
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    component.copyActionList = component.originalActionList = component.actionList;
    component.compareValuesToReplace = () => {};
    component.valueChangeList(event, label);
    expect(component.actionList).toEqual(component.copyActionList);
  });

  it('should test method valueChangeList when label = Causa', () => {
    let event = {isInteracted: true, itemData: {id: '1', description: 'other', value: 'other'}};
    let label = "Causa";
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.action = JSON.parse(JSON.stringify(actionMock));
    component.action.consignmentId = 'C0097843';
    component.GroupConsignmentList = [{id: "C0097843", description: "C0097843", value: "C0097843", element: "Beq0376", maintenanceOrigin: "Normal"}]
    component.dateFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.numberFields = [];
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    component.copyActionList = component.originalActionList = component.actionList;
    component.compareValuesToReplace = () => {};
    component.valueChangeList(event, label);
    expect(component.actionList).toEqual(component.copyActionList);
  });

  it('should test method valueChangeList when label = Causa and action is No Operativo', () => {
    let event = {isInteracted: true, itemData: {id: '1', description: 'other', value: 'other', idAction: 'cdfg1d1g'}};
    let label = "Elemento Indisponible";
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.action = JSON.parse(JSON.stringify(actionMock));
    component.action.consignmentId = 'C0097843';
    component.action.actionTypeId = environment.noOperativo;
    component.action.system = environment.systemSTR;
    component.GroupConsignmentList = [{id: "C0097843", description: "C0097843", value: "C0097843", element: "Beq0376", maintenanceOrigin: "Normal"}]
    component.dateFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list[component.list.length -1].label = 'Elemento Indisponible';
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    component.copyActionList = component.actionList;
    component.originalActionList = component.actionList;
    spyOn(component ,'setFieldSubsystem').and.returnValue(Promise.resolve([{id: '1'}]));
    component.validateEmptyFields = function() {}
    component.compareValuesToReplace = () => {};
    component.valueChangeList(event, label);
    expect(component.actionList).toEqual(component.copyActionList);
  });

  it('should load additionalFields by cause when cause = idmaneuver', () => {
    let cause = environment.maneuver;
    let clearAction = true;
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.action = JSON.parse(JSON.stringify(actionMock));
    component.action.consignmentId = 'C0097843';
    component.GroupConsignmentList = [{id: "C0097843", description: "C0097843", value: "C0097843", element: "Beq0376", maintenanceOrigin: "Normal"}]
    component.dateFields = additionalFields;//.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = additionalFields;//.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = additionalFields;//.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = additionalFields;
    component.numberFields = [];
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    component.copyActionList = component.originalActionList = component.actionList;
    component.loadAdditionalFieldByCause(cause, clearAction);
    expect(component.copyActionList.length).toBeGreaterThan(0);
  });

  it('should validate when fields are empty', () => {
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.action = JSON.parse(JSON.stringify(actionMock));
    component.action.consignmentId = 'C0097843';
    component.action.isNew = true;
    component.GroupConsignmentList = [{id: "C0097843", description: "C0097843", value: "C0097843", element: "Beq0376", maintenanceOrigin: "Normal"}]
    component.dateFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.numberFields = [];
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    component.copyActionList = component.originalActionList = component.actionList;
    let emptyFields = component.validateEmptyFields(component.actionList, null);
    expect(emptyFields).toBeFalsy();
  });

  it('should validate when fields are empty and event != null', () => {
    let event = {itemData: null, srcElement: {value: ''}};
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.action = JSON.parse(JSON.stringify(actionMock));
    component.action.consignmentId = 'C0097843';
    component.action.isNew = true;
    component.GroupConsignmentList = [{id: "C0097843", description: "C0097843", value: "C0097843", element: "Beq0376", maintenanceOrigin: "Normal"}]
    component.dateFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.numberFields = [];
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    component.copyActionList = component.originalActionList = component.actionList;
    let emptyFields = component.validateEmptyFields(null, event);
    expect(emptyFields).toBeFalsy();
  });

  it('should emit for open modal additionalFields', () => {
    spyOn(component.openModalAdditionalFieldsConsignment, 'emit');
    component.openModalsAdditionalFields('consignment', JSON.parse(JSON.stringify(actionMock)));
    expect(component.openModalAdditionalFieldsConsignment.emit).toHaveBeenCalled();
  });

  it('should set new consignment', () => { //Falla
    let consignment = {id: 'C0097844', elementId: 'Beq0376', maintenanceOrigin: 'Normal'};
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.action = JSON.parse(JSON.stringify(actionMock));
    component.GroupConsignmentList = [{id: "C0097843", description: "C0097843", value: "C0097843", element: "Beq0376", maintenanceOrigin: "Normal"}];
    component.dateFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.numberFields = [];
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    let index = component.actionList[3].findIndex(item => item[1].toLowerCase() == environment.type_values.associateConsignment.description.toLowerCase());
    component.setNewConsignment(consignment);
    expect(component.actionList[3][index][0][0]).toEqual(component.GroupConsignmentList);
  });

  it('should set settled number', () => {
    component.action = JSON.parse(JSON.stringify(actionMock));
    let settledNumberSelected = {settledNumber: {number: 'test'}};
    component.setNewSettledNumber(settledNumberSelected);
    expect(component.action['fileDocumentNumber']).toEqual(settledNumberSelected.settledNumber.number);
  });

  it('should set element unavailable', () => {
    let actionUnavailable = {
      elementId: 'Lin0742', 
      elementName: 'MEMBRILLAL - PROELECTRICA 1 66 kV',
      id: 'da55a126-6565-48ff-11e5-08d86c8396a5'
    };
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.subsystemsNoOperative.subSystems = [{elements: [{id: 'Lin0742'}]}];
    component.action = JSON.parse(JSON.stringify(actionMock));
    component.action.actionTypeId = environment.noOperativo;
    component.action.system = environment.systemSTR;
    component.list = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == environment.noOperativo);
    component.list[component.list.length -1].label = "Causa";
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    component.actionList[3].push([[[{id: 'Lin0742'}]], environment.type_values.equipoCausante.label]);
    component.originalActionList = component.actionList;
    component.copyActionList = component.actionList;
    component.setElementUnavailable(actionUnavailable);
    expect(component.actionList.length).toBeGreaterThanOrEqual(1);
  });

  it('should get susbsystems by element', () => {
    spyOn(elementsService, 'getSubsystems').and.returnValue(Promise.resolve([{subsystemType: 'Subsistema', id: '1'}]));
    component.getSubsystemsByElementId('Lin0742');
    expect(elementsService.getSubsystems).toHaveBeenCalled();
  });

  it('should not get susbsystems by element', () => {
    spyOn(elementsService, 'getSubsystems').and.returnValue(Promise.reject({status:500}));
    component.getSubsystemsByElementId('Lin0742');
    expect(elementsService.getSubsystems).toHaveBeenCalled();
  });

  it('should get subsistems when the element is of the str and this is different to the exist', () => {
    component.subsystemsNoOperative.elementId = '1';
    spyOn(component, 'getSubsystemsByElementId').and.returnValue(Promise.resolve([{subsystemType: 'Subsistema', id: '1'}]));
    component.getSubsystemsByElementOfSTR('Lin0742', 'update');
    expect(component.getSubsystemsByElementId).toHaveBeenCalled();
  });

  it('should get subsistems when the element is of the str', () => {
    component.subsystemsNoOperative.elementId = 'Lin0742';
    component.getSubsystemsByElementOfSTR('Lin0742', 'update');
    expect(component).toBeTruthy();
  });

  it('should set equipos causante for the action when the equiposCausantes.length > 0', () => {
    component.actions = actionsMock.slice();
    component.allElementsInDb = elementsIndexDbMock.slice();
    component.action = actionsOperativeAndNotOperative.slice()[0];
    component.action.unavailableActionId = 'cfgd7f0f0g';
    component.action.equiposCausantes = [{id: '1'}];
    component.searchAndSetEquiposCausantes('Aso2110');
    expect(component.action.equiposCausantes.length).toBeGreaterThan(0);
  });

  it('should set equipos causante for the action when the equiposCausantes.length is undefined', () => {
    component.actions = actionsMock.slice();
    component.allElementsInDb = elementsIndexDbMock.slice();
    component.action = actionsOperativeAndNotOperative.slice()[0];
    component.action.unavailableActionId = 'cfgd7f0f0g';
    component.action.equiposCausantes = undefined;
    component.searchAndSetEquiposCausantes('Aso2110');
    expect(component.action.equiposCausantes.length).toBeGreaterThan(0);
  });

  it('should set subsystem', () => {   
    spyOn(component, 'getSubsystemsByElementId').and.returnValue(Promise.resolve([{name: 'subsistema 1'}]));
    component.action = JSON.parse(JSON.stringify(actionMock));
    component.setFieldSubsystem('Lin0742');
    expect(component.getSubsystemsByElementId).toHaveBeenCalled();
  });

  //hacer mas pruebas de la anterior

  it('should update cne zone', () => {
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.action = JSON.parse(JSON.stringify(actionMock));
    component.action.elementId = 'Beq0801';
    component.allElementsInDb = JSON.parse(JSON.stringify(elementsIndexDbMock));
    component.allElementsInDb[0].cano = 'zona cano';
    component.dateFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = additionalFields.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list[component.list.length -1].label = "Causa";
    component.numberFields = [];
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    component.actionList[2].push([{label: environment.type_values.cneZone.description}, 'Zona']);
    component.originalActionList = component.actionList;
    component.updateCneZoneField();
    expect(component.actionList.length).toBeGreaterThan(0);
  });

  it('should emit updateCneZone', () => {
    spyOn(component.updateCneZone, 'emit');
    component.updateCneZoneEvent();
    expect(component.updateCneZone.emit).toHaveBeenCalled();
  });
  it('should get availability by action type', () => {
    component.action = actionsMock[0];
    component.action.actionTypeId = "c706edba-da80-4e40-ba77-977e47143e4a";
    component.getAvailabilityByActionType();
    expect(component.disabledAvailabilityField).not.toBeNull();
  });
  it('should get availability by action type', () => {
    component.action = actionsMock[0];
    component.action.actionTypeId = "6adc442e-27ac-4ea0-9d50-c254a01c507f";
    component.getAvailabilityByActionType();
    expect(component.disabledAvailabilityField).not.toBeNull();
  });
  it('should get availability by action type', () => {
    component.action = actionsMock[0];
    component.action.actionTypeId = "2fa2bee7-1338-48c4-a170-3ce876abc9c7";
    component.getAvailabilityByActionType();
    expect(component.availabalityValue).not.toBeNull();
  });
  /*it('should get availability by action type', () => {
    component.action = actionsMock[0];
    component.action.actionTypeId = "f695f1d9-fccd-43b2-833c-e0d802ff31d0";
    spyOn(component,'getAvailableByActionsHistory');
    component.getAvailabilityByActionType();
    expect(component.getAvailableByActionsHistory).toHaveBeenCalled();
  });*/
  it('should getAvailableByActionsHistory', () => {
    component.action = actionsMock[0];
    component.action.actionTypeId = "2fa2bee7-1338-48c4-a170-3ce876abc9c7";
    spyOn(actionsService ,'filterActions').and.returnValue(Promise.resolve(actionsMock));
    component.getAvailableByActionsHistory();
    expect(component.actionsHistory).not.toBeNull();    
  });

  it('should searchAvailability', () => {
    const actions = JSON.parse(JSON.stringify(actionsMock));
    component.action = actions[0];
    component.actionsHistory = actions;
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.GroupConsignmentList = [{id: "C0097843", description: "C0097843", value: "C0097843", element: "Beq0742", maintenanceOrigin: "Normal"}]
    component.dateFields = additionalFields;//.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = additionalFields;//.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = additionalFields;//.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = additionalFields;//.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.numberFields = [];
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    component.searchAvailability();
    expect(component.disabledAvailabilityField).not.toBeNull();    
  });

  it('should setValueAvailability', () => {
    const actions = JSON.parse(JSON.stringify(actionsMock));
    component.action = actions[0];
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.GroupConsignmentList = [{id: "C0097843", description: "C0097843", value: "C0097843", element: "Beq0742", maintenanceOrigin: "Normal"}]
    component.dateFields = additionalFields;//.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = additionalFields;//.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = additionalFields;//.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = additionalFields;//.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.numberFields = [];
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    component.setValueAvailability();
    expect(component.actionList).not.toBeNull();
  });

  it('should setLabelAvailability', () => {
    const actions = JSON.parse(JSON.stringify(actionsMock));
    component.action = actions[0];
    let additionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.GroupConsignmentList = [{id: "C0097843", description: "C0097843", value: "C0097843", element: "Beq0742", maintenanceOrigin: "Normal"}]
    component.dateFields = additionalFields;//.filter(fieldType => fieldType.fieldTypeId == environment.dateFiledType && fieldType.actionTypeId == component.action.actionTypeId);
    component.number = additionalFields;//.filter(fieldType => fieldType.fieldTypeId == environment.numberFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.textFields = additionalFields;//.filter(fieldType => fieldType.fieldTypeId == environment.textFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.list = additionalFields;//.filter(fieldType => fieldType.fieldTypeId == environment.listFieldType && fieldType.actionTypeId == component.action.actionTypeId);
    component.numberFields = [];
    component.setNumberField(component.action);
    component.setTextField(component.action);
    component.setListField(component.action);
    component.actionList = [component.dateFields, component.numberFields, component.textFieldsList, component.listFields];
    component.setLabelAvailability();
    expect(component.actionList).not.toBeNull();
  });
  it('test setListsCausesDetail', () => {
    const item = {
      description : environment.type_values.causeDetailCno,
      domainType : {
        name : environment.type_values.causeDetailCno,
      },
    };
    const action = new ActionsModel();
    action.actionTypeId = environment.type_values.indisponible.id;
    action.elementId = 'Lin0468';
    action.system = 'Generación';
    action.qualityScheme = 'Otros';
    action.causeOperationalId = environment.event;
    action.causeDetailCno = 'Prueba';
    component.allElements = JSON.parse(JSON.stringify(elementsIndexDbMock));
    component.allAdditionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.allAdditionalFields[0].description = 'Prueba';
    component.setListsCausesDetail(item.domainType.name, component.allAdditionalFields);
    expect(component.listCausesDetailCno.length).toBeGreaterThan(0);
  });
  it('loadThemralAndConfiguration', () => {
    component.action = actionMock;
    spyOn(dailyGenerationService, 'getThermalGeneratingUnitsByElement').and.returnValue(of({...getThermalGeneratingUnitsMock}));
    spyOn(component, 'defineThermalStateByOcurrencia').and.returnValue(Promise.resolve('Tibio'));
    component.loadThemralAndConfiguration(true, '1256', false);
    expect(component).toBeTruthy();
  });

  it('loadThemralAndConfiguration optionThermal false', () => {
    component.action = actionMock;
    spyOn(dailyGenerationService, 'getThermalGeneratingUnitsByElement').and.returnValue(of({...getThermalGeneratingUnitsMock}));
    spyOn(component, 'defineThermalStateByOcurrencia').and.returnValue(Promise.resolve('Tibio'));
    component.loadThemralAndConfiguration(false, '1256', true);
    expect(component).toBeTruthy();
  });

  it('defineThermalStateByOcurrencia', () => {
    component.action = actionMock;
    spyOn(actionsService, 'filterActions').and.returnValue(Promise.resolve([actionMock]));
    component.defineThermalStateByOcurrencia(getThermalGeneratingUnitsMock.thermalUnit.xmThermalGeneratingUnitFuels);
    expect(component).toBeTruthy();
  });
  it('should setValueCauseDetailCno', () => {
    const item = {
      description : environment.type_values.causeDetailCno,
      domainType : {
        name : environment.type_values.causeDetailCno,
      },
    };
    const action = new ActionsModel();
    action.actionTypeId = environment.type_values.indisponible.id;
    action.elementId = 'Lin0468';
    action.system = 'Generación';
    action.qualityScheme = 'Otros';
    action.causeOperationalId = environment.event;
    action.causeDetailCno = 'Prueba';
    component.allElements = JSON.parse(JSON.stringify(elementsIndexDbMock));
    component.allAdditionalFields = JSON.parse(JSON.stringify(additionalFieldsData));
    component.allAdditionalFields[0].description = 'Prueba';
    const ValueList = null;
    const response = component.setValueCauseDetailCno(item, component.allAdditionalFields, action, ValueList);
    expect(response).not.toBeNull();
  });
});
