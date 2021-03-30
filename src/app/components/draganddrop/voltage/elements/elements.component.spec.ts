import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ElementsVoltageComponent } from 'src/app/components/draganddrop/voltage/elements/elements.component';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
import { DbService } from 'src/app/db/indexeddb.service';
import { DbServiceMock } from '@mocks/servicesMock/DbServiceMock';
import { VoltageControlElementService } from 'src/app/api/services/sio/voltage-control-element.service';
import { VoltageServiceEvent } from 'src/app/events/voltage.service.Event';
import { FormBuilder } from '@angular/forms';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { SignalRService } from 'src/app/events/signalr.service';
import { elementsMockClass } from '@mocks/elementsMock';
import { GridComponent } from '@syncfusion/ej2-angular-grids';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('ElementsVoltageComponent', () => {
  let component: ElementsVoltageComponent;
  let fixture: ComponentFixture<ElementsVoltageComponent>;
  let serviceSignal: SignalRService;
  let elementControllerService: ElementControllerService;
  let voltageControlElementService: VoltageControlElementService;
  let voltageServiceEvent: VoltageServiceEvent;
  let elements = new elementsMockClass();
  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        ElementsVoltageComponent,
        AssetUrlPipe,
        GridComponent
      ],
      imports: [
        RouterTestingModule,
        HttpModule,
        HttpClientTestingModule, 
      ],
      providers: [
        AuthenticationService,
        {provide: DbService, useClass: DbServiceMock},
        FormBuilder,
        SignalRService,
        ElementControllerService,
        VoltageControlElementService,
        VoltageServiceEvent,
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    serviceSignal = TestBed.get(SignalRService);
    const service: AuthenticationService = TestBed.get(AuthenticationService);
    service.user = () => {      
      return { id: 1, name: "Pepito", roles: []};
    };
    serviceSignal.broadCastListener = function (any, callback) {
      callback('foo');
    };
    fixture = TestBed.createComponent(ElementsVoltageComponent);
    
    elementControllerService = TestBed.get(ElementControllerService);
    voltageControlElementService = TestBed.get(VoltageControlElementService);
    voltageServiceEvent = TestBed.get(VoltageServiceEvent);
    component = fixture.componentInstance;
    component.validated = []
  });

  it('should create', () => {
    component.createModeListenerElement = function() {};
    component.deleteModeListenerElement = function() {};
    component.ngOnInit();
    // component.ngAfterViewInit();
    expect(component).toBeTruthy();
  });

  it('Should test the method of real time createModeListenerElement', () => {
    serviceSignal = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback) {
      callback('foo');
    }
    component.createModeListenerElement([]);
    expect(component.elementsEvents).toBeDefined();
  });

  it('Should test the method of real time deleteModeListenerElement', () => {
    serviceSignal = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback) {
      callback('foo');
    }
    component.deleteModeListenerElement();
    expect(component.elementsEvents).toBeDefined();
  });

  it('Should set elements', () => {
    spyOn(voltageControlElementService ,'getAllVoltageControlElements').and.returnValue(Promise.resolve([{​​​​​id:"1"}​​​​​]));
    component.setVoltajeControl()
    expect(voltageControlElementService.getAllVoltageControlElements).toHaveBeenCalled();
  });

  it('Should get all elements of DB', () => {
    spyOn(elementControllerService ,'index').and.returnValue(Promise.resolve([elements.loadElementsIndexDbMock()]));
    component.getAllElements();
    expect(elementControllerService.index).toHaveBeenCalled();
    expect(component.elementsEvents.length).toEqual(0);
  });

  it('test in actionBegin of" the grid when delete', () => {
    let args = {"requestType": 'delete'};
    spyOn(voltageControlElementService ,'deleteVoltageControlElement').and.returnValue(true);
    component.grid.getSelectedRecords = function(){ return  [{id:"123"},{id:"234"}]}
    component.actionBegin(args);
    expect(voltageControlElementService.deleteVoltageControlElement).toHaveBeenCalled();
  });

  it('Should test function changeAditionalElements', () => {
    spyOn(voltageControlElementService ,'createVoltageControlElement').and.returnValue(true);
    spyOn(voltageControlElementService ,'getAllVoltageControlElements').and.returnValue(Promise.resolve([{​​​​​id:"1"}​​​​​]));
    component.grid.refresh = function () {};
    component.changeAditionalElements(elements.loadElementsIndexDbMock());
    expect(voltageControlElementService.createVoltageControlElement).toHaveBeenCalled();
  });

  it('Should test service voltageControlElementService', () => {
    spyOn(voltageControlElementService ,'createVoltageControlElement').and.returnValue(true);
    let rpt = component.peticionDateEvent({});
    expect(voltageControlElementService.createVoltageControlElement).toHaveBeenCalled();
    expect(rpt).toBeDefined();
  });

  it('Should select row', () => {
    let args = {"data": {}};
    spyOn(voltageServiceEvent.onChangeElement ,'emit');
    component.rowSelected(args);
    expect(voltageServiceEvent.onChangeElement.emit).toHaveBeenCalled();
  });

  it('Should deselect row', () => {
    let args = {"data": [{}]};
    spyOn(voltageServiceEvent.onRowDeselect ,'emit');
    component.rowDeselected(args);
    expect(voltageServiceEvent.onRowDeselect.emit).toHaveBeenCalled();
  });

  it('Should test begin in grid', () => {
    let args = {"target": {"classList": "icono-in-grid"}, "requestType": "filtering", "columns": [{"id": 1}, {"id": 2}], "currentFilteringColumn": {}};
    component.begin(args);
    expect(args.columns[0]["operator"]).toBeDefined();
  });
});
