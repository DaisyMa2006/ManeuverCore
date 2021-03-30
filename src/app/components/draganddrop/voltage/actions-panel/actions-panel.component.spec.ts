import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { VoltageServiceEvent } from 'src/app/events/voltage.service.Event';
import { VoltageServiceEventMock } from '@mocks/servicesMock/voltageServiceEventMock';
import { ActionsPanelComponent } from './actions-panel.component';
import { HttpModule } from '@angular/http';
import { ElementActionTypeControllerService } from 'src/app/db/controller/elementactiontype.controller.service';
import { ElementActionTypeControllerServiceMock } from '@mocks/servicesMock/elementActionTypeControllerServiceMock';
import { ElementActionTypeService } from 'src/app/api/services/sio/element-action-type';
import { elementsMockClass } from '@mocks/elementsMock';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { MatrixControllerServiceMock } from '@mocks/servicesMock/matrixControllerServiceMock';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('ActionsPanelComponent', () => {
  let component: ActionsPanelComponent;
  let fixture: ComponentFixture<ActionsPanelComponent>;
  let elementActionTypeService: ElementActionTypeService;
  let elementsMock = new elementsMockClass();

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ActionsPanelComponent ],
      providers:[
        {provide: VoltageServiceEvent, useClass: VoltageServiceEventMock},
        {provide: ElementActionTypeControllerService, useClass: ElementActionTypeControllerServiceMock },
        ElementActionTypeService,
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
      ],
      imports:[ HttpModule,
        RouterTestingModule,
        HttpClientTestingModule, ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ActionsPanelComponent);
    elementActionTypeService = TestBed.get(ElementActionTypeService);
    component = fixture.componentInstance;
    component.validated = [];
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load actions dynamic and test service getElementActionType', () => {
    spyOn(elementActionTypeService ,'getElementActionType').and.returnValue(Promise.resolve(elementsMock.loadElementActionTypeMock()))
    component.loadActionsDynamic();
    expect(elementActionTypeService.getElementActionType).toHaveBeenCalled();
  });

  it('Should order from smallest  to largest', () => {
    let dataOrder = [{actionType: {description: "Bajar Tap"}}, {actionType: {description: "Aterrizar Equipo"}}, {actionType: {description: "Remover Tierra"}}, {actionType: {description: "Aterrizar Equipo"}}];
    let dataOrdered = component.functionOrderList(dataOrder);
    let testOrder = dataOrdered[0].actionType.description == "Aterrizar Equipo" && dataOrdered[dataOrdered.length - 1].actionType.description == "Remover Tierra";
    expect(testOrder).toBeTruthy();
  });

  it('Should map the number of action selected', () => {
    component.mouseOverActions(5);
    expect(component.numberActionSelected).toEqual(5);
  });

  it('Should delete the number of action selected', () => {
    component.mouseOutActions();
    expect(component.numberActionSelected).toBeUndefined();
  });

  it('Should emit data for create action', () => {
    let dataToEmit = {"type": "prueba", "actionTypeId": "12ds52"};
    spyOn(component.changeCreateAction ,'emit');
    component.createAction(dataToEmit.type, dataToEmit.actionTypeId);
    expect(component.changeCreateAction.emit).toHaveBeenCalledWith(dataToEmit);
  });
});
