import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ManeuversActionsComponent } from './maneuvers-actions.component';
import { RouterTestingModule } from '@angular/router/testing';
import { DateTimePickerModule, DatePickerModule } from '@progress/kendo-angular-dateinputs';
import { GridAllModule, GridComponent, GridModule, RowSelectEventArgs, ToolbarItems } from '@syncfusion/ej2-angular-grids';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { HttpModule } from '@angular/http';
import { ActionService } from 'src/app/api/services/sio/action.service';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { By } from '@angular/platform-browser';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { ElementActionTypeService } from 'src/app/api/services/sio/element-action-type';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
import { DbService } from 'src/app/db/indexeddb.service';
import { DbServiceMock } from '@mocks/servicesMock/DbServiceMock';
import { InfomationOperative } from '@mocks/filterInfoOperative';
import { of } from 'rxjs';
import { MultiSelectComponent } from '@syncfusion/ej2-angular-dropdowns';
import { FormBuilder } from '@angular/forms';
import { AditionalFieldControllerService } from 'src/app/db/controller/aditionalfield.controller.service';
import { AditionalFieldControllerServiceMock } from '@mocks/servicesMock/aditionalFieldControllerServiceMock';
import { LocalStorageService } from 'src/app/api/services/local-storage.service';
import { LocalStorageServiceMock } from '@mocks/servicesMock/localStorageServiceMock';
import { MatrixControllerService } from 'src/app/db/controller/matrix.controller.service';
import { MatrixControllerServiceMock } from '@mocks/servicesMock/matrixControllerServiceMock';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { ManeuversServiceMock } from '@mocks/servicesMock/maneuversServiceMock';
import { DatePipe } from '@angular/common';
import { HistoryActionsMock } from '@mocks/historyActionsValidateMock';
import { actionsMock, ErrorInDbActionsMock, historicalActionsMock } from '@mocks/actionsMock';
import { MatricesMocks } from '@mocks/matricesMock';
import { ActionsServiceEvent } from 'src/app/events/actions.service.Event';
import { actionsHistoricals } from '@mocks/actionsHistoricalMock';
import { ClickEventArgs, ItemModel } from '@syncfusion/ej2-angular-navigations';
import { environment } from 'src/environments/environment';
import { filterOptions } from '@mocks/filterOptionsMock';
import { ElementsService } from 'src/app/api/services/sio/elements.service';
import { elementsIndexDbMock, elementsMockClass } from '@mocks/elementsMock';
import { AdditionalFieldsActionsComponent } from 'src/app/components/additional-fields-actions/additional-fields-actions.component';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import { detailedCausesMock } from '@mocks/eventsMock';
import { elementsType } from '@mocks/masterListMocks';
import { TypeValueModel } from 'src/app/model/TypeValue';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';

declare var require: any;
const $ = require('jquery');

describe('ManeuversActionsComponent', () => {
  let component: ManeuversActionsComponent;
  let fixture: ComponentFixture<ManeuversActionsComponent>;
  let infomationOperativeMock = new InfomationOperative();
  let actionsServices: ActionService;
  let typeValuesServices: TypeValuesService;
  let elementControllerServices: ElementControllerService;
  let aditionalFieldControllerService: AditionalFieldControllerService;
  let elementsService: ElementsService;
  let elementActionTypeService: ElementActionTypeService;
  let sioAlertService: SioAlertService;
  let maneuverService: ManeuversService;
  let historyActionsToValite = new HistoryActionsMock();
  let elementsMock = new elementsMockClass();
  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        ManeuversActionsComponent,
        MultiSelectComponent,
      ],
      imports: [
        HttpModule,
        HttpClientTestingModule,
        GridModule,
        GridAllModule,
        DatePickerModule,
        RouterTestingModule,
        DateTimePickerModule
      ],
      providers: [
        ActionService,
        ElementControllerService,
        ElementActionTypeService,
        LoadingScreenService,
        TypeValuesService,
        FormBuilder,
        DatePipe,
        ActionsServiceEvent,
        AditionalFieldControllerService,
        ElementsService,
        SioAlertService,
        {provide: DbService, useClass:DbServiceMock},
        // {provide: AditionalFieldControllerService,useClass: AditionalFieldControllerServiceMock},
        { provide: LocalStorageService, useClass: LocalStorageServiceMock },
        {provide: MatrixControllerService,useClass:MatrixControllerServiceMock},
        { provide: ManeuversService, useClass: ManeuversServiceMock }, 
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
    fixture = TestBed.createComponent(ManeuversActionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('Se valida cantidad de multiselect in infomración operativa', () => {
    typeValuesServices =  TestBed.get(TypeValuesService);
    spyOn(typeValuesServices,'getbytype').and.returnValue(Promise.resolve(infomationOperativeMock.loadRespStatusActionsMock()));
    elementControllerServices =  TestBed.get(ElementControllerService);
    spyOn(elementControllerServices,'index').and.returnValue(Promise.resolve(infomationOperativeMock.loadRespStatusActionsMock()));
    expect(fixture.debugElement.queryAll(By.css('#multiselect-checkbox')).length).toEqual(6);
    fixture.destroy();
  });

  it('Se valida campo fecha inical', () => {
    expect(fixture.debugElement.queryAll(By.css('#filterDateStart')).length).toEqual(1);
    fixture.destroy();
  });

  it('Se valida campo fecha final', () => {
    expect(fixture.debugElement.queryAll(By.css('#filterDateEnd')).length).toEqual(1);
    fixture.destroy();
  });

  it('Should filter consignmets form submit filterActions', () => {    
    component.actionsPar = infomationOperativeMock.loadActionsParMock();
    component.selectActions = infomationOperativeMock.loadSelectActionsMock();
    actionsServices =  TestBed.get(ActionService);
    spyOn(actionsServices, 'getFilterActions').and.returnValue(of(infomationOperativeMock.loadRespFilterMock()));
    component.searchActionsHistory();
    expect(component.results).toEqual(1);
    fixture.destroy();
  });

  it('Should filter consignmets form submit filterActions when delete action', () => {    
    component.actionsPar = infomationOperativeMock.loadActionsParMock();
    component.selectActions = infomationOperativeMock.loadSelectActionsMock();
    actionsServices =  TestBed.get(ActionService);
    spyOn(actionsServices, 'getFilterActions').and.returnValue(of(infomationOperativeMock.loadRespFilterMock()));
    component.searchActionsHistory('deleteAction');
    expect(component.results).toEqual(1);
    fixture.destroy();
  });

  it('Should validate transitions with action before and action after and not show validate error ', () => {
    let matrices = new MatricesMocks();
    let actionCheck = {id: "400e9e51-951d-b290-70fe-b14f816b7c04", actionTypeId: "df866346-4a16-4aa9-86f9-2f83c8599ca7"};
    let validate = component.createUtils.checkTransitionsInHistoryActions(JSON.parse(JSON.stringify(historyActionsToValite.loadHistoryActionsMock())), actionCheck, matrices.loadConsignamentMock());
    expect(validate).toBeNull();
  });

  it('Should validate transitions with action before and action after and show validate error ', () => {
    let matrices = new MatricesMocks();
    let actionCheck = {id: "44202014-6ff8-9526-519c-28fa5a56b756", actionTypeId: "f1871341-78e5-40e0-b3ae-ac80c2c32916"};
    let validate = component.createUtils.checkTransitionsInHistoryActions(JSON.parse(JSON.stringify(historyActionsToValite.loadHistoryActionsMock())), actionCheck, matrices.loadConsignamentMock());
    expect(validate).toBeTruthy();
  });

  it('Should get data to export', () => {
     component.getDataToExcelExport(actionsHistoricals)
      .then((dataExportObject: any) => {
        expect(dataExportObject.dataToExport).toBeDefined();
      });
  });

  it('Should get columns length to export', () => {
    component.getDataToExcelExport(actionsHistoricals)
     .then((dataExportObject: any) => {
       expect(dataExportObject.colsLength).toBeDefined();
     });
 });

 it('Should sort the data by least ocurrence date', () => {
   let actionsOrder = component.functionOrderActionByLessDate(actionsHistoricals);
   expect(actionsOrder[0].occurrenceTime).toBeLessThan(actionsOrder[7].occurrenceTime);
 });

  beforeEach(() => {
    fixture.destroy();
  })

  it('Should be 24 length of actions array filtered by status', () => {
    let status = ["6027369a-b693-487b-9498-6bec4fb10862", "15C3B334-50D9-4ADD-BDEA-CE5563814CF3", "749F0C3B-B419-4E0F-9838-E566C28C960C"]
    let result = component.additionalFieldsUtils.filterByStatus(historicalActionsMock, status);
    expect(result.validActions.length).toEqual(25);
    expect(result.invalidActions.length).toEqual(1);
  });

  beforeEach(() => {
    fixture.destroy();
  })

  it('Should filter the action and element must have data different to null', () => {
    let result = component.additionalFieldsUtils.filterByElementAndActionDifferentToNull(historicalActionsMock);
    expect(result.validActions.length).toEqual(23);
    expect(result.invalidActions.length).toEqual(3);
  })

  beforeEach(() => {
    fixture.destroy();
  })

  it('Should filter actions with cause different to null ', () => {
    let result = component.additionalFieldsUtils.filterActionsWithoutCauses(historicalActionsMock);
    expect(result.validActions.length).toEqual(25);
    expect(result.invalidActions.length).toEqual(1);
  })

  it('Should filter action with consignment different to null', () => {
    let result = component.additionalFieldsUtils.filterActionsWithoutConsignment(historicalActionsMock);
    expect(result.validActions.length).toEqual(23);
    expect(result.invalidActions.length).toEqual(3);
  })

  beforeEach(() => {
    fixture.destroy();
  })

  it('Should filter no operative actions with element causing = null', () => {
    let result = component.additionalFieldsUtils.filterActionsWithoutElementCausing(historicalActionsMock);
    expect(result.validActions.length).toEqual(25);
    expect(result.invalidActions.length).toEqual(1);
  })

  beforeEach(() => {
    fixture.destroy();
  })

  it('Should filter actions without times', () => {
    let result = component.additionalFieldsUtils.filterActionsWithoutDates(historicalActionsMock);
    expect(result.validActions.length).toEqual(22);
    expect(result.invalidActions.length).toEqual(4);
  })

  it('Should filter action without detailed cause', () => {
    let result = component.additionalFieldsUtils.filterActionsWithoutDetailedCauses(historicalActionsMock);
    expect(result.validActions.length).toEqual(23);
    expect(result.invalidActions.length).toEqual(3);
  })

  beforeEach(() => {
    fixture.destroy();
  })

  it('Should filter actions with filed Document Number null', () => {
    let result = component.additionalFieldsUtils.filterActionsWithFiledDocumentNull(historicalActionsMock);
    expect(result.validActions.length).toEqual(23);
    expect(result.invalidActions.length).toEqual(3);
  })

  beforeEach(() => {
    fixture.destroy();
  })

  it('Should filter actions without additional parameters', () => {
    let result = component.additionalFieldsUtils.filterActionsWithEspNull(historicalActionsMock);
    expect(result.validActions.length).toEqual(23);
    expect(result.invalidActions.length).toEqual(3);
  })

  beforeEach(() => {
    fixture.destroy();
  })

  it('Should filter actions with additionalFieldsValue null', () => {
    let result = component.additionalFieldsUtils.filterActionsWithoutAdditionalFieldsValue(historicalActionsMock);
    expect(result.validActions.length).toEqual(23);
    expect(result.invalidActions.length).toEqual(3);
  })

  beforeEach(() => {
    fixture.destroy();
  })

  it('Should filter 12 actions',() =>{
    let result = component.additionalFieldsUtils.validateActions(historicalActionsMock);
    expect(result.validActions.length).toEqual(12);
  })

  beforeEach(() => {
    fixture.destroy();
  })

  it('Should return a toolbar buttons', () => {
    let objectMock = ['btnValidateActions', 'btnCloneAction']
    let toolbar: (ToolbarItems | ItemModel)[] = component.setToolbarGrid(objectMock)
    expect(toolbar.length).toEqual(2);
  })

  it('Should return a toolbar buttons empty', () => {
    let objectMock = []
    let toolbar: (ToolbarItems | ItemModel)[] = component.setToolbarGrid(objectMock)
    expect(toolbar.length).toEqual(0);
  })

  it('should test service for consult data of subsystems', () => {
    typeValuesServices =  TestBed.get(TypeValuesService);
    spyOn(typeValuesServices,'getbytype').and.returnValue(Promise.resolve([{id:'1'}]));
    component.getSystems();
    expect(typeValuesServices.getbytype).toHaveBeenCalled();
  });

  it('should test service for consult data of MatrixDetailedCausesSystems', () => {
    typeValuesServices =  TestBed.get(TypeValuesService);
    spyOn(typeValuesServices,'getDependenciesMatrix').and.returnValue(Promise.resolve([{id:'1'}]));
    component.getMatrixDetailedCausesSystems();
    expect(typeValuesServices.getDependenciesMatrix).toHaveBeenCalled();
  });

  it('should test service for consult data of cause panel', () => {
    let data = [{typeOriginId: '87c93011-6247-4a16-862f-4f8fd4cad548', typeTargetId: environment.actionOriginPanelIdHistorical}]
    typeValuesServices =  TestBed.get(TypeValuesService);
    spyOn(typeValuesServices,'getDependenciesMatrix').and.returnValue(Promise.resolve(data));
    component.getMatrixCausePanel();
    expect(typeValuesServices.getDependenciesMatrix).toHaveBeenCalled();
  });

  it('should test service for consult data of MatrixActionCause', () => {
    typeValuesServices =  TestBed.get(TypeValuesService);
    spyOn(typeValuesServices,'getDependenciesMatrix').and.returnValue(Promise.resolve([{id:'1'}]));
    component.getMatrixActionCause();
    expect(typeValuesServices.getDependenciesMatrix).toHaveBeenCalled();
  });

  it('should test service for consult data of dependencies', () => {
    typeValuesServices =  TestBed.get(TypeValuesService);
    spyOn(typeValuesServices,'getDependenciesMatrix').and.returnValue(Promise.resolve([{id:'1'}]));
    component.getDependencies();
    expect(typeValuesServices.getDependenciesMatrix).toHaveBeenCalled();
  });

  it('should test service for consult data of elementsType', () => {
    typeValuesServices =  TestBed.get(TypeValuesService);
    spyOn(typeValuesServices,'getbytype').and.returnValue(Promise.resolve([{id:'1'}]));
    component.getElementsType();
    expect(typeValuesServices.getbytype).toHaveBeenCalled();
  });

  it('should test service for consult data of DetailedCauses', () => {
    typeValuesServices =  TestBed.get(TypeValuesService);
    spyOn(typeValuesServices,'getbytype').and.returnValue(Promise.resolve([{id:'1'}]));
    component.getDetailedCauses();
    expect(typeValuesServices.getbytype).toHaveBeenCalled();
  });

  it('should test service when them return for the catch', () => {
    aditionalFieldControllerService =  TestBed.get(AditionalFieldControllerService);
    spyOn(aditionalFieldControllerService, 'index').and.returnValue(Promise.reject({status: 500}));
    component.loadAdditionalFileds();
    expect(aditionalFieldControllerService.index).toHaveBeenCalled();
  });


  it('should initit all services', () => {
    // actionsServices =  TestBed.get(ActionService);
    elementsService =  TestBed.get(ElementsService);
    typeValuesServices =  TestBed.get(TypeValuesService);
    elementActionTypeService =  TestBed.get(ElementActionTypeService);
    spyOn(actionsServices, 'getFilterOptions').and.returnValue(of(filterOptions));
    spyOn(elementsService, 'getAllSubstations').and.returnValue(Promise.resolve([{id:'1'}]));
    spyOn(typeValuesServices,'getbytype').and.returnValue(Promise.resolve([{id:'1'}]));
    spyOn(elementActionTypeService,'getElementActionType').and.returnValue(Promise.resolve([{id:'1'}]));
    component.loadInitServices();
    // expect(actionsServices.getFilterOptions).toHaveBeenCalled();
    expect(elementsService.getAllSubstations).toHaveBeenCalled();
    expect(typeValuesServices.getbytype).toHaveBeenCalled();
    expect(elementActionTypeService.getElementActionType).toHaveBeenCalled();
  });

  it('should load list of actionsPar', () => {
    let copyFilterOptions = filterOptions.slice();
    let actions = copyFilterOptions[0].pairedActionTypes;
    actions[1].typeOriginId = actions[1].typeTargetId = undefined;
    component.loadListActionsPar(actions);
    expect(component.actionsPar.length).toBeGreaterThan(0);
  });

  it('should get data of transitions by action', () => {
    component.allActions = (elementsMock.loadElementActionTypeMock()).slice();
    let transitions = component.getTransitionsByAction('Transformador');
    expect(transitions.length).toBeGreaterThan(0);
  });

  it('should return undefined for the data of transitions', () => {
    component.allActions = [];
    let transitions = component.getTransitionsByAction('Transformador');
    expect(transitions).toBeUndefined();
  });

  it('should load list of actionsPar', () => {
    let copyFilterOptions = filterOptions.slice();
    let data = copyFilterOptions[0].elementTypes;
    component.loadList(data, 'elementTypes');
    expect(component.listElements.length).toBeGreaterThan(0);
  });

  it('should load list of actionsPar', () => {
    let copyFilterOptions = filterOptions.slice();
    let data = copyFilterOptions[0].systems;
    component.loadList(data, 'systems');
    expect(component.system.length).toBeGreaterThan(0);
  });

  it('should load list of actionsPar', () => {
    let copyFilterOptions = filterOptions.slice();
    let data = copyFilterOptions[0].companies;
    component.loadList(data, 'companies');
    expect(component.agent.length).toBeGreaterThan(0);
  });

  it('should set default values for the variables', () => {
    component.checkboxOrigin.selectAll = function () {};
    component.checkboxActions.selectAll = function () {};
    component.defaultValues();
    expect(component.defaultAgent.length).toEqual(0);
    expect(component.defaultElements.length).toEqual(0);
    expect(component.defaultSystem.length).toEqual(0);
  });

  it('should set default values for defaultActions and defaultOrigin', () => {
    let copyFilterOptions = filterOptions.slice();
    component.actionsPar = copyFilterOptions[0].pairedActionTypes;
    component.origin = copyFilterOptions[0].originPanel;
    let resultActionsPar = component.actionsPar.map(action => action.id);
    let resultorigin = component.origin.map(origin => origin.id);
    component.defaultValuesList();
    expect(component.defaultActions).toEqual(resultActionsPar);
    expect(component.defaultOrigin).toEqual(resultorigin);
  });

  it('should set value init for initial date', () => {
    let date = '2021-01-26T14:02:00';
    component.searchByDatestart(date);
    expect(component.utils.convertDate(component.dateStart)).toContain(component.utils.convertDate('2021-01-26T14:02:00'));
  });

  it('should set value init for end date', () => {
    let date = '2021-01-27T14:02:00';
    component.searchByDateEnd(date);
    expect(component.utils.convertDate(component.dateEnd)).toContain(component.utils.convertDate('2021-01-27T14:02:00'));
  });

  it('should change system', () => {
    let data = {value: 'Bahia'};
    component.changeSystem(data);
    expect(component.defaultSystem).toEqual(data.value);
  });

  it('should change Agent', () => {
    let data = {value: 'Coordinador'};
    component.changeAgent(data);
    expect(component.defaultAgent).toEqual(data.value);
  });

  it('should change element', () => {
    let data = {value: 'ABONADO PUNTO A PUNTO CND URRA'};
    component.changeElement(data);
    expect(component.defaultElements).toEqual(data.value);
  });

  it('should change action', () => {
    let data = {value: 'Abrir'};
    component.changeAction(data);
    expect(component.selectActions).toEqual(data.value);
  });

  it('should change origin', () => {
    let data = {value: 'Eventos'};
    component.changeOrigin(data);
    expect(component.selectOrigin).toEqual(data.value);
  });

  it('should change status', () => {
    let data = {value: 'Ejecutada'};
    component.changeStatus(data);
    expect(component.defaultStatus).toEqual(data.value);
  });

  it('should collapse card filter', () => {
    component.cardFiltersCollapsed = false;
    component.collapseCardFilter();
    expect(component.cardFiltersCollapsed).toBeTruthy();
  });

  it('should define fields for the grid', () => {
    let actions = actionsMock.slice();
    actions.push(JSON.parse(JSON.stringify(actions[0])));
    actions = actions.map((action, i) => {
      action.actionType = new TypeValueModel();
      if(i == 0){
        action.actionType.description = 'Indisponible';
      }else if(i == 1) {
        action.actionType.description = 'Cambio de disponibilidad';
      }else {
        action.actionType.description = 'No Operativo';
      }
      return action;
    });
    let resultActions = component.defineFieldsGrid(actions);
    expect(resultActions.length).toBeGreaterThan(0);
  });

  it('should clear fields', () => {
    component.clearFields();
    expect(component.messageError).toEqual('');
    expect(component.instructionError && component.occurrenceError && component.confirmationError).toBeFalsy();
  });

  it('should validate form when instrunctionT is undefined', () => {
    component.instructionT = undefined;
    component.validateForm();
    expect(component.messageError).toContain('El campo Tiempo de Instrucción es obligatorio');
    expect(component.instructionError).toBeTruthy();
  });

  it('should validate form when instrunctionT is aN/aN/NaN aN:aN', () => {
    component.instructionT = 'aN/aN/NaN aN:aN';
    component.validateForm();
    expect(component.messageError).toContain('El campo Tiempo de Instrucción es obligatorio');
    expect(component.instructionError).toBeTruthy();
  });


  it('should validate form when occurrenceT is undefined', () => {
    component.occurrenceT = undefined;
    component.instructionT = '';
    component.validateForm();
    expect(component.messageError).toContain('El campo Tiempo de Ocurrencia es obligatorio');
    expect(component.occurrenceError).toBeTruthy();
  });

  it('should validate form when occurrenceT is aN/aN/NaN aN:aN', () => {
    component.occurrenceT = 'aN/aN/NaN aN:aN';
    component.instructionT = '';
    component.validateForm();
    expect(component.messageError).toContain('El campo Tiempo de Ocurrencia es obligatorio');
    expect(component.occurrenceError).toBeTruthy();
  });

  it('should validate form when confirmationT is undefined', () => {
    component.confirmationT = undefined;
    component.instructionT = '';
    component.occurrenceT = '';
    component.validateForm();
    expect(component.messageError).toContain('El campo Tiempo de Confirmación es obligatorio');
    expect(component.confirmationError).toBeTruthy();
  });

  it('should validate form when confirmationT is aN/aN/NaN aN:aN', () => {
    component.confirmationT = 'aN/aN/NaN aN:aN';
    component.instructionT = '';
    component.occurrenceT = '';
    component.validateForm();
    expect(component.messageError).toContain('El campo Tiempo de Confirmación es obligatorio');
    expect(component.confirmationError).toBeTruthy();
  });

  it('should validate form when ocurrenceT < instrunctionT', () => {
    component.instructionT = '2021-01-26T15:35';
    component.occurrenceT = '2021-01-25T15:35';
    component.confirmationT = '';
    component.validateForm();
    expect(component.messageError).toContain('El campo Tiempo de Ocurrencia debe ser mayor al Tiempo de Instrucción');
    expect(component.occurrenceError).toBeTruthy();
  });

  it('should validate form when confirmationT < occurrenceT', () => {
    component.instructionT = '';
    component.occurrenceT = '2021-01-26T15:35';
    component.confirmationT = '2021-01-25T15:35';
    component.validateForm();
    expect(component.messageError).toContain('El campo Tiempo de Confirmación debe ser mayor al Tiempo de Ocurrencia');
    expect(component.confirmationError).toBeTruthy();
  });

  it('should validate form when company is undefined', () => {
    component.instructionT = '';
    component.occurrenceT = '';
    component.confirmationT = '';
    component.company = undefined;
    component.validateForm();
    expect(component.messageError).toContain('El campo agente es obligatorio');
    expect(component.agentError).toBeTruthy();
  });

  it('should validate form when elementType is undefined', () => {
    component.instructionT = '';
    component.occurrenceT = '';
    component.confirmationT = '';
    component.company = '';
    component.elementType = undefined;
    component.validateForm();
    expect(component.messageError).toContain('El campo tipo elemento es obligatorio');
    expect(component.elementTypeError).toBeTruthy();
  });

  it('should validate form when element is undefined', () => {
    component.instructionT = '';
    component.occurrenceT = '';
    component.confirmationT = '';
    component.company = '';
    component.elementType = '';
    component.element = undefined;
    component.validateForm();
    expect(component.messageError).toContain('El campo elemento es obligatorio');
    expect(component.elementError).toBeTruthy();
  });

  it('should validate form when element is undefined', () => {
    component.instructionT = '';
    component.occurrenceT = '';
    component.confirmationT = '';
    component.company = '';
    component.elementType = '';
    component.element = '';
    component.actionType = undefined;
    component.validateForm();
    expect(component.messageError).toContain('El campo acción es obligatorio');
    expect(component.actionError).toBeTruthy();
  });

  it('should validate form and return true', () => {
    component.instructionT = '';
    component.occurrenceT = '';
    component.confirmationT = '';
    component.company = '';
    component.elementType = '';
    component.element = '';
    component.actionType = '';
    let result = component.validateForm();
    expect(result).toBeTruthy();
  });

  it('should update action', () => {
    actionsServices =  TestBed.get(ActionService);
    spyOn(actionsServices,'updateFields').and.returnValue(Promise.resolve())
    component.EditAction();
    expect(actionsServices.updateFields).toHaveBeenCalled(); 
  });

  it('should clone action', () => {
    actionsServices =  TestBed.get(ActionService);
    spyOn(actionsServices,'saveActions').and.returnValue(Promise.resolve());
    component.CloneAction();
    expect(actionsServices.saveActions).toHaveBeenCalled();
  });

  it('should not clone action', () => {
    actionsServices =  TestBed.get(ActionService);
    component.errorAlert = () => {};
    spyOn(actionsServices,'saveActions').and.returnValue(Promise.reject());
    component.CloneAction();
    expect(actionsServices.saveActions).toHaveBeenCalled();
  });

  it('should delete action', () => {
    actionsServices =  TestBed.get(ActionService);
    component.DeleteAction();
    spyOn(actionsServices,'deleteActions').and.returnValue(promise => {
      expect(actionsServices.deleteActions).toHaveBeenCalled(); 
    })
  });
  
  it('should build actions array to validate when selected row', () => {
    let args = {name: 'rowSelected', data: {id: '1'}};
    component.actionArrayValidation = actionsMock.slice();
    component.buildActionsArrayToValidate(args);
    expect(component.actionArrayValidation.length).toBeGreaterThan(0);
  });

  it('should build actions array to validate when deselected row', () => {
    let args = {name: 'rowDeselected', data: [{id: '400e9e51-951d-b290-70fe-b14f816b7c04'}]};
    component.actionArrayValidation = actionsMock.slice();
    component.buildActionsArrayToValidate(args);
    expect(component.actionArrayValidation.length).toBeGreaterThan(0);
  });

  it('should validate actions selected when the actions selected length is 0', () => {
    sioAlertService =  TestBed.get(SioAlertService);
    spyOn(sioAlertService, 'alert');
    component.updateActionsValidated([]);
    expect(sioAlertService.alert).toHaveBeenCalled();
  });

  it('should validate actions selected when the actions selected length is  > 0', () => {
    actionsServices =  TestBed.get(ActionService);
    spyOn(actionsServices, 'updateActions').and.returnValue(Promise.resolve());
    const childComponent = jasmine.createSpyObj('GridComponent', ['clearSelection']);
    component.grid = childComponent;
    component.grid.clearSelection = () => {};
    component.updateDataGrid = () => {};
    component.updateActionsValidated(actionsMock.slice());
    expect(actionsServices.updateActions).toHaveBeenCalled();
  });

  it('should not validate actions selected when the service return for the catch', () => {
    actionsServices =  TestBed.get(ActionService);
    spyOn(actionsServices, 'updateActions').and.returnValue(Promise.reject({status: 500}));
    component.updateActionsValidated(actionsMock.slice());
    expect(actionsServices.updateActions).toHaveBeenCalled();
  });

  it('should update data of grid', () => {
    let actionsCopy = actionsMock.slice();
    const childComponent = jasmine.createSpyObj('GridComponent', ['refresh', 'renderModule']);
    component.grid = childComponent;
    component.updateDataGrid(actionsCopy, actionsCopy);
    expect(component).toBeTruthy();
  });

  it('should get actions by elements', () => {
    let rowData = {data: {elementTypeId: 'BarraEquivalente', elementId: 'Beq0376'}};
    component.allActions = (elementsMock.loadElementActionTypeMock()).slice();
    spyOn(component, 'setDetailedCausesFromMatrix');
    component.getActionsByElement(rowData);
    expect(component.setDetailedCausesFromMatrix).toHaveBeenCalled();
  });

  it('should set instruntionDate when event is defined', () => {
    let event = '2021-01-26T18:38:00';
    component.setInstructionDate(event);
    expect(component.instructionT).toBeDefined();
  });

  it('should set instruntionDate when event is null', () => {
    let event = null;
    component.setInstructionDate(event);
    expect(component.instructionT).toBeNull();
  });

  it('should set ocurrenceDate when event is defined', () => {
    let event = '2021-01-26T18:38:00';
    component.setOcurrenceDate(event);
    expect(component.occurrenceT).toBeDefined();
  });

  it('should set ocurrenceDate when event is null', () => {
    let event = null;
    component.setOcurrenceDate(event);
    expect(component.occurrenceT).toBeNull();
  });

  it('should set confirmationDate when event is defined', () => {
    let event = '2021-01-26T18:38:00';
    component.setConfirmationDate(event);
    expect(component.confirmationT).toBeDefined();
  });

  it('should set confirmationDate when event is null', () => {
    let event = null;
    component.setConfirmationDate(event);
    expect(component.confirmationT).toBeNull();
  });

  it('should test change Agent', () => {
    let event = {itemData: {id: 'XM', description: 'Empresa de energia'}};
    component.onChangeAgent(event);
    expect(component.company).toEqual(event.itemData.id);
    expect(component.companyShortName).toEqual(event.itemData.description);
  });

  it('should test change Autorization', () => {
    let event = {itemData: {id: 'Si'}};
    component.onChangeAuthorization(event);
    expect(component.authorization).toEqual(event.itemData.id);
  });

  it('should test change elementType', () => {
    let event = {itemData: {id: 'BarraEquivalente'}};
    component.onChangeElementType(event);
    expect(component.elementType).toEqual(event.itemData.id);
  });

  it('should test change element', () => {
    let event = {itemData: {id: 'Beq0376', typeId: 'BarraEquivalente', name: 'BARRA CHIVOR 230 KV'}};
    component.onChangeElement(event);
    expect(component.element).toEqual(event.itemData.id);
    expect(component.elementTypeId).toEqual(event.itemData.typeId);
    expect(component.elementName).toEqual(event.itemData.name);
  });

  it('should test change action', () => {
    let event = {itemData: {id: 'sfddsg145g5fgh'}};
    component.onChangeAction(event);
    expect(component.actionType).toEqual(event.itemData.id);
  });

  it('should save actions when the validate transitions is correct', () => {
    component.instructionT = '';
    component.occurrenceT = '';
    component.confirmationT = '';
    component.company = '';
    component.elementType = '';
    component.element = '';
    component.actionType = '';
    let dataSave = actionsMock.slice()[0];
    const childComponent = jasmine.createSpyObj('additionalFieldsCOmponent', ['validateEmptyFields']);
    component.additionalFieldsComponent= childComponent;
    component.additionalFieldsComponent.validateEmptyFields = () => false
    spyOn(component, 'validateTransitions').and.returnValue(Promise.resolve(true));
    component.clickedSave(dataSave, {});
    expect(component.actManeuvers.instructionTime).toEqual(component.instructionT);
    expect(component.actManeuvers.occurrenceTime).toEqual(component.occurrenceT);
    expect(component.actManeuvers.confirmationTime).toEqual(component.confirmationT);
    expect(component.actManeuvers.statusTypeId).toEqual(environment.type_values.statusEditAction);
  });

  it('should save actions when the validate transitions is incorrect', () => {
    component.instructionT = '';
    component.occurrenceT = '';
    component.confirmationT = '';
    component.company = '';
    component.elementType = '';
    component.element = '';
    component.actionType = '';
    let dataSave = actionsMock.slice()[0];
    const childComponent = jasmine.createSpyObj('additionalFieldsCOmponent', ['validateEmptyFields']);
    component.additionalFieldsComponent= childComponent;
    component.additionalFieldsComponent.validateEmptyFields = () => false;
    component.setErrorValidateTransition = function () {};
    spyOn(component, 'validateTransitions').and.returnValue(Promise.reject(dataSave));
    component.clickedSave(dataSave, {});
    expect(component.checkvalidateTransitions).toBeFalsy();
  });

  it('should show message error when the information of detail is incomplet', () => {
    component.instructionT = '';
    component.occurrenceT = '';
    component.confirmationT = '';
    component.company = '';
    component.elementType = '';
    component.element = '';
    component.actionType = '';
    let dataSave = actionsMock.slice()[0];
    const childComponent = jasmine.createSpyObj('additionalFieldsCOmponent', ['validateEmptyFields']);
    component.additionalFieldsComponent= childComponent;
    component.additionalFieldsComponent.validateEmptyFields = () => true;
    component.clickedSave(dataSave, {});
    expect(component.messageError).toContain('La información de detalle se debe completar');
  });

  it('should clone action when validateForm and vaidateFields is correct', () => {
    component.instructionT = '';
    component.occurrenceT = '';
    component.confirmationT = '';
    component.company = '';
    component.elementType = '';
    component.element = '';
    component.actionType = '';
    let dataSave = actionsMock.slice()[0];
    const childComponent = jasmine.createSpyObj('additionalFieldsCOmponent', ['validateEmptyFields']);
    component.additionalFieldsComponent= childComponent;
    component.additionalFieldsComponent.validateEmptyFields = () => false;
    spyOn(component, 'clearFields');
    const childGridComponent = jasmine.createSpyObj('GridComponent', ['detailRowModule', 'renderModule']);
    component.grid = childGridComponent;
    component.grid.detailRowModule.collapseAll = function() {};
    component.grid.refresh = function() {};
    component.clickedClone(dataSave, {});
    expect(component.actManeuvers).toEqual(dataSave);
    expect(component.clearFields).toHaveBeenCalled();
  });

  it('should clone action when  vaidateFields is incorrect', () => {
    component.instructionT = '';
    component.occurrenceT = '';
    component.confirmationT = '';
    component.company = '';
    component.elementType = '';
    component.element = '';
    component.actionType = '';
    let dataSave = actionsMock.slice()[0];
    const childComponent = jasmine.createSpyObj('additionalFieldsCOmponent', ['validateEmptyFields']);
    component.additionalFieldsComponent= childComponent;
    component.additionalFieldsComponent.validateEmptyFields = () => true;
    component.clickedClone(dataSave, {});
    expect(component.messageError).toContain('La información de detalle se debe completar');
    expect(component.additionalFieldsError).toBeTruthy();
  });

  it('should delete when validateTransitions is correct', () => {
    let dataSave = actionsMock.slice()[0];
    spyOn(component, 'validateTransitionsWhenDeleteActions').and.returnValue(Promise.resolve(true));
    spyOn(component, 'DeleteAction').and.returnValue(Promise.resolve(true));
    spyOn(component, 'searchActionsHistory');
    const childGridComponent = jasmine.createSpyObj('GridComponent', ['detailRowModule']);
    component.grid = childGridComponent;
    component.grid.detailRowModule.collapseAll = function() {};
    component.clickedDelete(dataSave, {});
    expect(component.searchActionsHistory).toHaveBeenCalled;
  });

  it('should not delete action when the service for delete action return for the catch', () => {
    let dataSave = actionsMock.slice()[0];
    spyOn(component, 'validateTransitionsWhenDeleteActions').and.returnValue(Promise.resolve(true));
    spyOn(component, 'DeleteAction').and.returnValue(Promise.reject(false));
    spyOn(component, 'errorAlert');
    component.clickedDelete(dataSave, {});
    expect(component.errorAlert).toHaveBeenCalled;
  });

  it('should not delete action when validateTransitions is incorrect', () => {
    let dataSave = actionsMock.slice()[0];
    spyOn(component, 'validateTransitionsWhenDeleteActions').and.returnValue(Promise.reject(false));
    component.setErrorValidateTransition = function() {};
    component.clickedDelete(dataSave, {});
    expect(component.checkvalidateTransitions).toBeFalsy();
  });

  it('should test function for delete action', () => {
    spyOn(component, 'validateTransitionsWhenDeleteActions').and.returnValue(Promise.resolve(true));
    spyOn(component, 'deleteActionsWithOutError').and.returnValue(Promise.resolve(true));
    sioAlertService =  TestBed.get(SioAlertService);
    spyOn(sioAlertService, 'alert');
    component.fuctionDeleteActions();
    expect(sioAlertService.alert).toHaveBeenCalled;
  });

  it('should test function for delete action when the validate transitions is incorrect', () => {
    spyOn(component, 'validateTransitionsWhenDeleteActions').and.returnValue(Promise.reject(false));
    spyOn(component, 'deleteActionsWithOutError').and.returnValue(Promise.resolve(true));
    sioAlertService =  TestBed.get(SioAlertService);
    spyOn(sioAlertService, 'alert');
    component.fuctionDeleteActions();
    expect(component.deleteActionsWithOutError).toHaveBeenCalled;
  });

  it('should test function deleteActionsWithOutError', () => {
    let actionsWithError = [{actionToDelete: actionsMock.slice()[0]}];
    spyOn(component, 'DeleteAction').and.returnValue(Promise.resolve(true));
    component.deleteActionsWithOutError(actionsWithError);
    expect(component.DeleteAction).toHaveBeenCalled;
  });

  it('should test function deleteActionsWithOutError when the service DeleteAction return for the catch', () => {
    let actionsWithError = [{actionToDelete: actionsMock.slice()[0]}];
    spyOn(component, 'DeleteAction').and.returnValue(Promise.reject(true));
    component.deleteActionsWithOutError(actionsWithError);
    expect(component.DeleteAction).toHaveBeenCalled;
  });

  it('should set detailed causes fron matrix', () => {
    let elementTypeId = 'Bahia';
    let elementId = 'Beq0801';
    component.detailedCausesActived = JSON.parse(JSON.stringify(detailedCausesMock));
    component.detailedCauses = [{id: '6f2a0fbe-dd9d-4bb5-be40-ebcf6a015b09'}];
    component.elementsType = JSON.parse(JSON.stringify(elementsType));
    component.allElements = JSON.parse(JSON.stringify(elementsIndexDbMock));
    component.systemsInDb = [{description: 'dem'}];
    component.matrixDetailedCausesSystems = [{typeOriginId: '6f2a0fbe-dd9d-4bb5-be40-ebcf6a015b09', typeTargetId: '046d7955-fa94-4f60-9ec4-d9026c54929e'}];
    component.setDetailedCausesFromMatrix(elementTypeId, elementId);
    expect(component.detailedCausesByElementType.length).toBeGreaterThanOrEqual(0);
  });
  
  it('should set detailes causes', () => {
    const childComponent = jasmine.createSpyObj('additionalFieldsCOmponent', ['updateData']);
    component.additionalFieldsComponent= childComponent;
    component.additionalFieldsComponent.updateData = () => false
    component.setDetailedCausesEvent();
    expect(component).toBeTruthy();
  });

  it('should test clickedCancel', () => {
    const childGridComponent = jasmine.createSpyObj('GridComponent', ['detailRowModule']);
    component.grid = childGridComponent;
    component.grid.detailRowModule.collapseAll = function() {};
    component.grid.refresh = function() {};
    component.clickedCancel({}, {});
    expect(component.edition && component.showEditAction).toBeFalsy();
  });

  it('should test click on action', () => {
    let data = ErrorInDbActionsMock.slice()[0];
    const childGridComponent = jasmine.createSpyObj('GridComponent', ['detailRowModule']);
    component.grid = childGridComponent;
    component.grid.detailRowModule.collapseAll = function() {};
    component.getTransitionsByAction = function() {};
    component.AccionClick(data, {}, 0);
    expect(component.checkvalidateTransitions).toBeFalsy();
  });

  it('should test onLoad function', () => {
    const childGridComponent = jasmine.createSpyObj('GridComponent', ['element']);
    component.grid = childGridComponent;
    component.grid.element.addEventListener = function() {};
    component.onLoad();
    expect(component).toBeTruthy();
  });

  it('should save action', () => {
    component.errorMessage = null;
    spyOn(component, 'validateTransitions').and.returnValue(Promise.resolve(true));
    const chilComponent = jasmine.createSpyObj('createActionComponent', ['saveAction', 'validateBeforeSave', 'clearForm']);
    component.createActionComponent = chilComponent;
    component.createActionComponent.saveAction = () => Promise.resolve(true);
    component.createActionComponent.validateBeforeSave = function() {};
    component.createActionComponent.clearForm = function() {};
    component.searchActionsHistory = function() {};
    $.fn.modal = () => {}
    $.fn.show = () => {}
    spyOn($.fn, 'show').and. callFake(function() {return true});
    const childGridComponent = jasmine.createSpyObj('GridComponent', ['clearSelection']);
    component.grid = childGridComponent;
    component.grid.clearSelection = function() {};
    component.saveAction();
    expect(component.showCreateAction).toBeFalsy();
  });

  it('should notsave action when the service saveAction response for the catch', () => {
    component.errorMessage = null;
    spyOn(component, 'validateTransitions').and.returnValue(Promise.resolve(true));
    const chilComponent = jasmine.createSpyObj('createActionComponent', ['saveAction', 'validateBeforeSave']);
    component.createActionComponent = chilComponent;
    component.createActionComponent.saveAction = () => Promise.reject(false);
    component.createActionComponent.validateBeforeSave = function() {};
    component.saveAction();
    expect(component.disabledComponent).toBeFalsy();
  });

  it('should notsave action when the validate transitions response for the catch', () => {
    component.errorMessage = null;
    spyOn(component, 'validateTransitions').and.returnValue(Promise.reject(false));
    const chilComponent = jasmine.createSpyObj('createActionComponent', ['validateBeforeSave']);
    component.createActionComponent = chilComponent;
    component.createActionComponent.validateBeforeSave = function() {};
    component.saveAction();
    expect(component.disabledComponent).toBeFalsy();
  });

  it('should notsave action when the errorMessage is not null', () => {
    component.errorMessage = '';
    const chilComponent = jasmine.createSpyObj('createActionComponent', ['validateBeforeSave']);
    component.createActionComponent = chilComponent;
    component.createActionComponent.validateBeforeSave = function() {};
    component.saveAction();
    expect(component.disabledComponent).toBeFalsy();
  });

  it('should close panel of create action', () => {
    const chilComponent = jasmine.createSpyObj('createActionComponent', ['clearForm']);
    component.createActionComponent = chilComponent;
    component.createActionComponent.clearForm = function() {};
    component.closePanelCreateAction();
    expect(component.errorMessage).toBeNull();
    expect(component.showCreateAction).toBeFalsy();
  });

  it('should set parameters for modal error message', () => {
    let error = 'error por validacion de transiciones'
    component.modalErrorMessage(error);
    expect(component.errorMessage).toContain(error);
    expect(component.checkvalidateTransitions).toBeFalsy();
  });

  it('should set data in createActionComponent', () => {
    component.listElements = [];
    component.agent = [];
    const chilComponent = jasmine.createSpyObj('createActionComponent', ['clearForm']);
    component.createActionComponent = chilComponent;
    component.setValuesFilterCreateAction();
    expect(component.createActionComponent.elementType && component.createActionComponent.elementTypeFiltered).toEqual(component.listElements);
    expect(component.createActionComponent.agents && component.createActionComponent.agentsFiltered).toEqual(component.agent);
  });

  it('should validate transitions', () => {
    let actionsDb = JSON.parse(JSON.stringify(historyActionsToValite.loadHistoryActionsMock()));
    let matrices = new MatricesMocks();
    component.matrices = JSON.parse(JSON.stringify(matrices.loadConsignamentMock()));
    let action = actionsDb.lastActionsBefore[0];
    actionsServices =  TestBed.get(ActionService);
    spyOn(actionsServices,'getLastActionsAroundByElement').and.returnValue(Promise.resolve(actionsDb));
    component.validateTransitions(action).then(() => {
      expect(actionsServices.getLastActionsAroundByElement).toHaveBeenCalled();
    });
  });

  it('should not validate transitions when the service return for the catch', () => {
    let action = actionsMock.slice()[0];
    actionsServices =  TestBed.get(ActionService);
    spyOn(actionsServices,'getLastActionsAroundByElement').and.returnValue(Promise.reject({status:500}));
    component.validateTransitions(action).then(() => {
      expect(actionsServices.getLastActionsAroundByElement).toHaveBeenCalled();
    });
  });

  it('should validate transitions when delete actions', () => {
    let actionsDb = JSON.parse(JSON.stringify(historyActionsToValite.loadHistoryActionsMock()));
    let matrices = new MatricesMocks();
    let dataValidateTransitions = {actionsWithError: {id:'1'}};
    component.matrices = JSON.parse(JSON.stringify(matrices.loadConsignamentMock()));
    let actions = actionsHistoricals.slice();
    actionsServices =  TestBed.get(ActionService);
    spyOn(actionsServices,'getLastActionsForManyActions').and.returnValue(Promise.resolve(actionsDb));
    spyOn(component.createUtils, 'checkTransitionsInHistoryPanelWhenDeleteActions').and.returnValue(dataValidateTransitions);
    component.validateTransitionsWhenDeleteActions(actions).then(() => {
      expect(actionsServices.getLastActionsForManyActions).toHaveBeenCalled();
    });
  });

  it('should not validate transitions when the service return for the catch', () => {
    let actions = actionsHistoricals.slice();
    actionsServices =  TestBed.get(ActionService);
    spyOn(actionsServices,'getLastActionsForManyActions').and.returnValue(Promise.reject({status:500}));
    component.validateTransitionsWhenDeleteActions(actions).then(() => {
      expect(actionsServices.getLastActionsForManyActions).toHaveBeenCalled();
    });
  });

  it('should get Data consignment by action', () => {
    let actionsPanelConsignment = [{actiondB: {flow: {consignmentId: 'C090182'}}}];
    maneuverService =  TestBed.get(ManeuversService);
    spyOn(maneuverService, 'get').and.returnValue(Promise.resolve([{id:'1'}]));
    component.getDataCosngimentByAction(actionsPanelConsignment).then((data) => {
      expect(data).toBeDefined();
    });
  });

  it('should get page route when originPanelId = environment.actionOriginPanelIdConsignments and flow is defined', () => {
    let actionError = {
      actiondB: {
        originPanelId: environment.actionOriginPanelIdConsignments, flow: {startDate: '2021-01-27T15:26:00', consecutive: 'M02342'}, flowId: '575bbcf3-93dc-4c7d-2b32-08d845299092'
      }, 
      actionConsigment: {groupNumber: '1', consecutive: 'C019283', actualStatusId: 'Ejecutada'}
    };
    component.getPageRoute(actionError);
    expect(component.pageRoute.route).toBeDefined();
  });

  it('should get page route when originPanelId = environment.actionOriginPanelIdConsignments and flow is undefined', () => {
    let actionError = {
      actiondB: {
        originPanelId: environment.actionOriginPanelIdConsignments, flow: undefined, flowId: '575bbcf3-93dc-4c7d-2b32-08d845299092'
      }, 
      actionConsigment: {groupNumber: '1', consecutive: 'C019283', actualStatusId: 'Ejecutada'}
    };
    component.getPageRoute(actionError);
    expect(component.pageRoute.route).toBeNull();
  });

  it('should get page route when originPanelId = environment.actionOriginPanelIdEvents  and flow is defined', () => {
    let actionError = {
      actiondB: {
        originPanelId: environment.actionOriginPanelIdEvents, flow: {startDate: '2021-01-27T15:26:00', consecutive: 'M02342'}, flowId: '575bbcf3-93dc-4c7d-2b32-08d845299092'
      }
    };
    component.getPageRoute(actionError);
    expect(component.pageRoute.route).toBeDefined();
  });

  it('should get page route when originPanelId = environment.actionOriginPanelIdEvents and flow is undefined', () => {
    let actionError = {
      actiondB: {
        originPanelId: environment.actionOriginPanelIdEvents, flow: undefined, flowId: '575bbcf3-93dc-4c7d-2b32-08d845299092'
      }
    };
    component.getPageRoute(actionError);
    expect(component.pageRoute.route).toBeNull();
  });

  it('should get page route when originPanelId = environment.actionOriginPanelIdVoltageControl', () => {
    let actionError = {
      actiondB: {
        originPanelId: environment.actionOriginPanelIdVoltageControl
      }
    };
    component.getPageRoute(actionError);
    expect(component.pageRoute.route).toBeNull();
  });

  it('should get page route when originPanelId = environment.actionOriginPanelIdHistorical', () => {
    let actionError = {
      actiondB: {
        originPanelId: environment.actionOriginPanelIdHistorical
      }
    };
    component.getPageRoute(actionError);
    expect(component.pageRoute.route).toBeNull();
  });

  it('should open modal additionalFieldsConsignment', () => {
    const chilComponent = jasmine.createSpyObj('$additionalfieldsconsignment', ['show']);
    component.$additionalfieldsconsignment = chilComponent;
    component.$additionalfieldsconsignment.show = function() {};
    let actionObject = {panel: 'Eventos'};
    component.openModalAdditionalFieldsConsignmentEvent(actionObject);
    expect(component.panel).toEqual(actionObject.panel);
  });

  it('should open modal AdditionalFieldsSettled', () => {
    const chilComponent = jasmine.createSpyObj('$additionalfieldsSettled', ['show']);
    component.$additionalfieldsSettled = chilComponent;
    component.$additionalfieldsSettled.show = function() {};
    let actionObject = {panel: 'Eventos'};
    component.openModalAdditionalFieldsSettledEvent(actionObject);
    expect(component.panel).toEqual(actionObject.panel);
  });

  it('should add consignment for additionalFields when panel is defined', () => {
    component.panel = 'Eventos';
    const chilComponent = jasmine.createSpyObj('createActionComponent', ['additionalFieldsComponent']);
    component.createActionComponent = chilComponent;
    component.createActionComponent.additionalFieldsComponent.addConsignmentAdditionalFieldsEvent = () => {};
    component.addConsignmentAdditionalFieldsEvent({});
    expect(component).toBeTruthy();
  });

  it('should add consignment for additionalFields when panel is undefined', () => {
    component.panel = undefined;
    const chilComponent = jasmine.createSpyObj('additionalFieldsComponent', ['addConsignmentAdditionalFieldsEvent']);
    component.additionalFieldsComponent = chilComponent;
    component.additionalFieldsComponent.addConsignmentAdditionalFieldsEvent = () => {};
    component.addConsignmentAdditionalFieldsEvent({});
    expect(component).toBeTruthy();
  });

  it('should add settledNumber for additionalFields when panel is defined', () => {
    component.panel = 'Eventos';
    const chilComponent = jasmine.createSpyObj('createActionComponent', ['additionalFieldsComponent']);
    component.createActionComponent = chilComponent;
    component.createActionComponent.additionalFieldsComponent.setNewSettledNumber = () => {};
    component.addSettledNumberOfAdditionalFieldsEvent({});
    expect(component).toBeTruthy();
  });

  it('should add settledNumber for additionalFields when panel is undefined', () => {
    component.panel = undefined;
    const chilComponent = jasmine.createSpyObj('additionalFieldsComponent', ['setNewSettledNumber']);
    component.additionalFieldsComponent = chilComponent;
    component.additionalFieldsComponent.setNewSettledNumber = () => {};
    component.addSettledNumberOfAdditionalFieldsEvent({});
    expect(component).toBeTruthy();
  });

  it('should export to excel', () => {
    component.functionOrderActionByLessDate = () => {};
    let dataObjToExport = {dataToExport: [{id: '1'}], colsLength: [{id:'1'}]};
    spyOn(component, 'getDataToExcelExport').and.returnValue(Promise.resolve(dataObjToExport));
    component.exportConsultToExcel();
    expect(component.getDataToExcelExport).toHaveBeenCalled();
  });

  it('should not export to excel', () => {
    component.functionOrderActionByLessDate = () => {};
    spyOn(component, 'getDataToExcelExport').and.returnValue(Promise.reject({status:500}));
    component.exportConsultToExcel();
    expect(component.getDataToExcelExport).toHaveBeenCalled();
  });

  it('should set error after validate transitions', () => {
    component.getPageRoute = () => {}
    let actionError = {actiondB: {originPanelId: environment.actionOriginPanelIdConsignments, actionType: {value: 'Abrir'}, occurrenceTime: '2020-02-22T14:27:00'}, matrixNumber: '145F5F4', actionError: 'Cerrar'};
    spyOn(component, 'getDataCosngimentByAction').and.returnValue(Promise.resolve([actionError]));
    component.setErrorValidateTransition(actionError, '');
    expect(component.getDataCosngimentByAction).toHaveBeenCalled();
  });

  it('should set error after validate transitions when delete action', () => {
    component.getPageRoute = () => {}
    let actionError = {actiondB: {originPanelId: environment.actionOriginPanelIdEvents, actionType: {value: 'Abrir'}, occurrenceTime: '2020-02-22T14:27:00'}, matrixNumber: '145F5F4', actionError: 'Cerrar'};
    spyOn(component, 'getDataCosngimentByAction').and.returnValue(Promise.resolve([actionError]));
    component.setErrorValidateTransition(actionError, 'Deleted');
    expect(component.getDataCosngimentByAction).not.toHaveBeenCalled();
  });

  it('should set error after validate transitions and test promise', () => {
    component.getPageRoute = () => {}
    spyOn(component, 'getDataCosngimentByAction').and.returnValue(Promise.reject({status: 500}));
    let actionError = {actiondB: {originPanelId: environment.actionOriginPanelIdConsignments}};
    component.setErrorValidateTransition(actionError, '');
    expect(component.getDataCosngimentByAction).toHaveBeenCalled();
  });

  it('should set error when delete actions', () => {
    component.getPageRoute = () => {}
    let actionsError = [{id: '15424ff5', actiondB: {id: 'f18sf4d5ff', originPanelId: environment.actionOriginPanelIdConsignments, elementName: 'Abonado', occurrenceTime: '2020-02-22T14:27:00', actionType: {value: 'Cerrar'}}, actionError: {actionType: {value: 'Cerrar'}}},
                        {id: '15424ff5', actiondB: {id: 'f18sf4d5ff', originPanelId: environment.actionOriginPanelIdConsignments, elementName: 'Abonado', occurrenceTime: '2020-02-22T14:27:00', actionType: {value: 'Cerrar'}}, actionError: {actionType: {value: 'Cerrar'}}}];
    spyOn(component, 'getDataCosngimentByAction').and.returnValue(Promise.resolve(actionsError));
    component.pageRoute.route = '';
    component.pageRoute.name = 'maneuvers';
    component.setErrorWhenDeleteActions(actionsError);
    expect(component.getDataCosngimentByAction).toHaveBeenCalled();
  });

  it('should set error when delete actions', () => {
    component.getPageRoute = () => {}
    let actionsError = [{id: '15424ff5', actiondB: {id: 'f18sf4d5ff', originPanelId: environment.actionOriginPanelIdEvents, elementName: 'Abonado', occurrenceTime: '2020-02-22T14:27:00', actionType: {value: 'Cerrar'}}, actionError: {actionType: {value: 'Cerrar'}}},
                        {id: '15424ff5', actiondB: {id: 'f18sf4d5ff', originPanelId: environment.actionOriginPanelIdEvents, elementName: 'Abonado', occurrenceTime: '2020-02-22T14:27:00', actionType: {value: 'Cerrar'}}, actionError: {actionType: {value: 'Cerrar'}}}];
    spyOn(component, 'getDataCosngimentByAction').and.returnValue(Promise.resolve(actionsError));
    component.pageRoute.route = undefined;
    component.pageRoute.name = 'maneuvers';
    component.setErrorWhenDeleteActions(actionsError);
    expect(component.getDataCosngimentByAction).not.toHaveBeenCalled();
  });

  it('should set error when delete actions', () => {
    component.getPageRoute = () => {}
    let actionsError = [{id: '15424ff5', actiondB: {id: 'f18sf4d5ff', originPanelId: environment.actionOriginPanelIdConsignments, elementName: 'Abonado', occurrenceTime: '2020-02-22T14:27:00', actionType: {value: 'Cerrar'}}, actionError: {actionType: {value: 'Cerrar'}}},
                        {id: '15424ff5', actiondB: {id: 'f18sf4d5ff', originPanelId: environment.actionOriginPanelIdConsignments, elementName: 'Abonado', occurrenceTime: '2020-02-22T14:27:00', actionType: {value: 'Cerrar'}}, actionError: {actionType: {value: 'Cerrar'}}}];
    spyOn(component, 'getDataCosngimentByAction').and.returnValue(Promise.reject({status:500}));
    component.pageRoute.route = '';
    component.pageRoute.name = 'maneuvers';
    component.setErrorWhenDeleteActions(actionsError);
    expect(component.getDataCosngimentByAction).toHaveBeenCalled();
  });
});
