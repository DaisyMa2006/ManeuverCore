import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { ManeuversComponent } from './maneuvers.component'
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { ConvertDateDDMMYYYY, ConvertDateFormatPipe, ReplacePipe } from 'src/app/pipe/consignments.pipe';
import { FormBuilder } from '@angular/forms';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { FlowService } from 'src/app/api/services/sio/flow.service';
import { ClockServiceEvent } from 'src/app/events/clock.service.Event';
import { DateTimeServiceEvent } from 'src/app/events/datetime.service.Event';
import { of, throwError } from 'rxjs';
import { DatePipe } from '@angular/common';
import { DragManeuverServiceEvent } from 'src/app/events/drag-maneuver.service.Event';
import { SessionStorageService } from 'src/app/api/services/session-storage.service';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { SignalRService } from 'src/app/events/signalr.service';
import { dataWithValueMockEditListener, editManeuverModeListener, maneuversMocksService } from '@mocks/maneuversMocks';
import 'jquery-ui-dist/jquery-ui';
import { FlowServiceMock } from '@mocks/servicesMock/flowServiceMock';
import { ConsignamentsMocks, consignmentsGroupListMocks } from '@mocks/consignmentsMocks';
import { UserMocks } from '@mocks/userLogginMock';
import { SignalrRecelePI } from 'src/app/events/signalrRecelePI.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ConsignacionesModel } from 'src/app/model/consignaciones.model';
import utils from 'src/app/utils/utils';
import { AffectationModel } from 'src/app/model/Affectations.model';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import UtilsSecuences from 'src/app/utils/utilsSecuences';
import { TypeValuesModel } from 'src/app/model/type-values.model';
import { Router } from '@angular/router';
import { FlowModel } from 'src/app/model/Flow.model';
import { objectPermissionsMock } from '@mocks/authMock';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ReceleService } from 'src/app/api/services/sio/recele.service';
import { receleDashboardMock } from '@mocks/receleDashboardMock';
import { DashboardMocks } from '@mocks/dashboardMock';
import { isNullOrUndefined } from 'util';
import * as moment from 'moment';
import { AuthenticationMock } from '@utils/mocks/authenticationMock';
import { flowsMock } from '@utils/mocks/eventsMock';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { InitConsignmentImpactComponent } from '@components/init-consignment-impact/init-consignment-impact.component';
import { SuspensionModalComponent } from '@components/suspension-modal/suspension-modal.component';
import { ModalFilesReceleComponent } from '@components/modal-files-recele/modal-files-recele.component';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
import { ElementControllerServiceMock } from '@utils/mocks/servicesMock/elementControllerServiceMock';

require('jquery-ui-dist/jquery-ui');
const $ = require('jquery');
class DateTimeServiceEventHub {
  minDateChange(date: any) {
    return of(true);
  }
}

describe('ManeuversComponent', () => {
  let component: ManeuversComponent;
  let fixture: ComponentFixture<ManeuversComponent>;
  let dataConsignamet = new maneuversMocksService();
  let dataConsignametFlows = new ConsignamentsMocks();
  let userLogginMock = new UserMocks();
  let objectPermissions = new objectPermissionsMock();
  let maneuversService: ManeuversService;
  let auth: AuthenticationService;
  let flowService: FlowService;
  let receleService: ReceleService;
  let sioAlertService: SioAlertService;
  let loading: LoadingScreenService;
  let router: Router;
  const formBuilder: FormBuilder = new FormBuilder();
  let dashboardMocks = new DashboardMocks();
  let _receleDashboardMock = new receleDashboardMock();

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [
        RouterTestingModule,
        HttpModule,
        HttpClientTestingModule,
        NgbModule
      ],
      declarations: [
        ManeuversComponent,
        AssetUrlPipe,
        ConvertDateFormatPipe,
        ConvertDateDDMMYYYY,
        ReplacePipe,
      ],
      providers: [
        { provide: FlowService, useClass: FlowServiceMock },
        { provide: DateTimeServiceEvent, useClass: DateTimeServiceEventHub },
        { provide: SignalRService, useClass: SignalRService },
        { provide: AuthenticationService, useClass: AuthenticationMock },
        { provide: ElementControllerService, useClass: ElementControllerServiceMock },
        ManeuversService,
        FlowService,
        LoadingScreenService,
        SioAlertService,
        SignalRService,
        DragManeuverServiceEvent,
        SessionStorageService,
        SignalrRecelePI,
        // AuthenticationService,
        FormBuilder,
        ClockServiceEvent,
        DatePipe,
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock },
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ManeuversComponent);
    component = fixture.componentInstance;
    const service: AuthenticationService = TestBed.get(AuthenticationService);
    const serviceSignal: SignalRService = TestBed.get(SignalRService);
    maneuversService = TestBed.get(ManeuversService);
    auth = TestBed.get(AuthenticationService);
    flowService = TestBed.get(FlowService);
    receleService = TestBed.get(ReceleService);
    sioAlertService = TestBed.get(SioAlertService);
    loading = TestBed.get(LoadingScreenService);
    router = TestBed.get(Router);

    service.user = () => {
      return { id: 1, name: "Pepito", roles: [] };
    };
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback('foo');
    }
    const signalrRecelePI: SignalrRecelePI = TestBed.get(SignalrRecelePI);
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback('foo');
    }

    let store = {};
    const mockLocalStorage = {
      getItem: (key: string): string => {
        return key in store ? store[key] : null;
      },
      setItem: (key: string, value: string) => {
        store[key] = `${value}`;
      },
      removeItem: (key: string) => {
        delete store[key];
      },
      clear: () => {
        store = {};
      }
    };

    spyOn(localStorage, 'getItem')
      .and.callFake(mockLocalStorage.getItem);
    spyOn(localStorage, 'setItem')
      .and.callFake(mockLocalStorage.setItem);
    spyOn(localStorage, 'removeItem')
      .and.callFake(mockLocalStorage.removeItem);
    spyOn(localStorage, 'clear')
      .and.callFake(mockLocalStorage.clear);

    $.fn.hide = () => { }
    $.fn.modal = () => { }
    spyOn($.fn, 'modal');
    component.startRealDateModal = jasmine.createSpyObj('startRealDateModal', ['hide']);
    component.endRealDateModal = jasmine.createSpyObj('endRealDateModal', ['hide']);
    component.startRealDateElementModal = jasmine.createSpyObj('startRealDateElementModal', ['hide']);
    component.endRealDateElementModal = jasmine.createSpyObj('endRealDateElementModal', ['hide']);
    component.actualStatusModal = jasmine.createSpyObj('actualStatusModal', ['hide']);
  });

  it('should create component of maneuvers', () => {
    fixture = TestBed.createComponent(ManeuversComponent);
    component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });

  it('should update data of flow with realtime', () => {
    let recomendations = { data: _receleDashboardMock.loadReceleRecomendationsPiMock().slice() };
    let flowsMock = dashboardMocks.loadFlowMock();
    component.data = flowsMock.slice(0, 3);
    component.recomendationsPiModeListener(recomendations);
    expect(!isNullOrUndefined(component.data.find(x => x.receleError == true))).toEqual(true);
  });

  it('Listen events of realtime in maneuvers', () => {
    const serviceSignal: SignalRService = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback('foo');
    }
    component.editConsigmentModeListener = function () { component.data = []; }
    component.editedFromFlow = function (arg) { return }
    component.dateModeListener = function () {
      component.realTimeResult = "01/01/2020";
    }
    component.editConsigmentListener = function () {
      component.data = [];
    }
    component.editAffectationListener = function () {
      component.data = [];
    }
    component.editConsigmentModeListener = function () {
      component.data = [];
    }
    component.editConsigmentModeListener = function () {
      component.data = [];
    }
    expect(component).toBeTruthy();
  });

  it('listen event realtime for get date in grid maneuvers', () => {
    const serviceSignal: SignalRService = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback("01/01/2020");
    }
    component.dateModeListener("01/01/2020");
    expect(component.realTimeResult).toEqual("01/01/2020");
  });

  it('edit in real time the data of consignament in grid manneuvers', () => {
    const serviceSignal: SignalRService = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback(component.data);
    }
    component.data = dataConsignamet.loadConsignamentMock().slice();
    component.showAffectations = jasmine.createSpyObj('showAffectations', ['affectationsView']);
    component.showAffectations.affectationsView = () => { };
    component.editConsigmentListener(dataConsignamet.loadEditConsignamentMock());
    expect(component.data[0]).toBeDefined();
  });

  it('edit in real time the data of affetations in grid manneuvers', () => {
    const serviceSignal: SignalRService = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback(component.data);
    }
    component.data = dataWithValueMockEditListener.value;
    component.showAffectations = jasmine.createSpyObj('showAffectations', ['affectationsView']);
    component.showAffectations.affectationsView = () => { };
    component.editAffectationListener(dataWithValueMockEditListener);
    expect(component.data[0]).toEqual(dataWithValueMockEditListener.value[0]);
  });

  it('edit in real time the data in the grid maneuvers with variable -> consignmentSend.value', () => {
    const serviceSignal: SignalRService = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback(component.data);
    }
    component.dateRealTime = component.realTimeResult = "01/01/2020";
    component.data = dataConsignamet.loadConsignamentMock().slice();
    component.showAffectations = jasmine.createSpyObj('showAffectations', ['affectationsView']);
    component.showAffectations.affectationsView = () => { };
    component.editConsigmentModeListener(dataConsignamet.loadEditConsignamentMock());
    expect(component.data[0]).toBeDefined();
  });

  it('edit in real time the data in the grid maneuvers with variable -> consignmentSend', () => {
    const serviceSignal: SignalRService = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback(component.data);
    }
    component.dateRealTime = component.realTimeResult = "01/01/2020";
    component.data = dataConsignamet.loadConsignamentMock().slice();
    component.showAffectations = jasmine.createSpyObj('showAffectations', ['affectationsView']);
    component.showAffectations.affectationsView = () => { };
    component.editConsigmentModeListener(dataConsignamet.loadConsignamentMock());
    expect(component.data[0]).toBeDefined();
  });

  it('edit in real time the data in the grid maneuvers when this.realTimeResult != this.dateRealTime', () => {
    const serviceSignal: SignalRService = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback(component.data);
    }
    component.dateRealTime = component.realTimeResult = "01/01/2020";
    component.data = dataConsignamet.loadConsignamentMock().slice();
    component.showAffectations = jasmine.createSpyObj('showAffectations', ['affectationsView']);
    component.showAffectations.affectationsView = () => { };
    component.editConsigmentModeListener({ value: dataConsignamet.loadConsignamentMock().slice() });
    expect(component.data[0]).toBeDefined();
  });

  it('edit in real time the data in the grid maneuvers when load recele file', () => {
    const serviceSignal: SignalRService = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback(component.data);
    }
    component.dateRealTime = component.realTimeResult = "01/01/2020";
    component.data = dataConsignamet.loadConsignamentMock().slice();
    component.showAffectations = jasmine.createSpyObj('showAffectations', ['affectationsView']);
    component.showAffectations.affectationsView = () => { };
    component.editReceleListener(dataConsignamet.loadConsignamentMock().slice());
    expect(component.data[0]).toBeDefined();
  });

  it('validate data in fiel aditionalInfo in grid affectation', () => {
    let event = {
      "data": dataConsignamet.loadConsignamentMock()[0],
      "childGrid": {dataSource: []},
      "name": "mock"
    };
    component.elementsRingsAndBarSegments = () => {return false};
    component.getElementsByConsignmentId(event);
    expect(component.detail.length).toBeGreaterThan(0);
  });

  it('validate elementsRingsAndBarSegments', () => {
    component.allElements = [{
      "id": "Bar1714",
      "name": "BOLIVAR 1 - SEC 2 220 kV",
      "segmentsForBars": [
        {
          "barObjId": "Beq0367",
          "segmentObjId": "Bar1714",
          "barName": "BARRA BOLIVAR 220 KV",
          "segmentName": "BOLIVAR 1 - SEC 2 220 kV"
        }
      ],
      "switchesForBays": [
        {
          "barObjId": "Beq0367",
          "segmentObjId": "Bar1714",
          "barName": "BARRA BOLIVAR 220 KV",
          "segmentName": "BOLIVAR 1 - SEC 2 220 kV"
        }
      ]
    }];
    let response = component.elementsRingsAndBarSegments("Beq0367",{elementId:"Bar1714"});
    expect(response).toBeTrue();
  });

  it('validate new field aditionalInfo in grid affectation', () => {
    component.editConsigmentModeListener = function () { component.data = []; }
    component.editedFromFlow = function (arg) { return }
    const serviceSignal: SignalRService = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback('foo');
    }
    component.dateModeListener = function () { component.realTimeResult = "01/01/2020"; }
    component.editConsigmentListener = function () { component.data = []; }
    component.editAffectationListener = function () { component.data = []; }
    component.editConsigmentModeListener = function () { component.data = []; }
    component.TempFilter = () => { };
    component.ngOnInit();
    const fieldColumn = Object.values(fixture.componentInstance.childGrid.columns).filter(item => item.field == 'additionalDetail')[0].field;
    expect(fieldColumn).toEqual('additionalDetail');
  });

  it('validate new field column Detalle in grid affectation', () => {
    component.editedFromFlow = function (arg) { return }
    component.editConsigmentModeListener = function () { component.data = []; }
    component.dateModeListener = function () { component.realTimeResult = "01/01/2020"; }
    component.editConsigmentListener = function () { component.data = []; }
    component.editAffectationListener = function () { component.data = []; }
    component.TempFilter = () => { };
    component.ngOnInit();
    const fieldColumn = Object.values(fixture.componentInstance.childGrid.columns).filter(item => item.field == 'additionalDetail')[0].headerText;
    expect(fieldColumn).toEqual('Detalles');
  });

  it('validate tooltip in column secuencia -> description', () => {
    component.data = dataConsignametFlows.loadConsignamentMock().slice();
    expect(component.data[0].flows[0].description).not.toBeUndefined();//toBeDefined
    fixture.destroy();
  });

  it('validate tooltip in column secuencia -> consecutive', () => {
    component.data = dataConsignametFlows.loadConsignamentMock().slice();
    expect(component.data[0].flows[0].consecutive).toBeDefined();
    fixture.destroy();
  });

  it('validate tooltip in column secuencia -> status', () => {
    component.data = dataConsignametFlows.loadConsignamentMock().slice();
    expect(component.data[0].flows[0].flowStatusName).toBeDefined();
    fixture.destroy();
  });

  it('validate tooltip in column secuencia -> date', () => {
    component.data = dataConsignametFlows.loadConsignamentMock().slice();
    expect(component.data[0].flows[0].startDate).toBeDefined();
    fixture.destroy();
  });

  it('Valid authorization to modify actual starting date', () => {
    component.user = userLogginMock.loadUserLogginMock();
    component.data = dataConsignamet.loadConsignamentMock().slice();
    component.realStartDateConsignationValidation(dataConsignamet.loadDataConsignacionValidateMock());
    expect(component.agentDate).toBeDefined();
    fixture.destroy();
  });
  it('Valid authorization to modify actual end date', () => {
    component.user = userLogginMock.loadUserLogginMock();
    component.data = dataConsignamet.loadConsignamentMock().slice();
    component.realEndDateConsignationValidation(dataConsignamet.loadDataConsignacionValidateMock());
    expect(component.agentDate).toBeDefined();
    fixture.destroy();
  });

  it('Should test then of ngOnInit services', () => {
    spyOn(maneuversService, 'gettypes').and.returnValue(Promise.resolve([{ id: "1" }]))
    component.TempFilter = () => { };
    component.ngOnInit();
    expect(maneuversService.gettypes).toHaveBeenCalled();
  })

  it('Should call maneuverService', () => {
    spyOn(auth, 'hasUserPermissions').and.returnValue(true)
    spyOn(component, 'searchConsignments');
    component.TempFilter = () => { };
    component.consigmentsFilter.ActualStatusIds = [];
    component.ngOnInit();
    expect(component.searchConsignments).toHaveBeenCalled();
  })

  // it('Should test ngAfterViewInit', () => {
  //   component.editConsigmentModeListener = function () { component.data = []; }
  //   component.editedFromFlow = function (arg) { return }
  //   const serviceSignal: SignalRService = TestBed.get(SignalRService);
  //   serviceSignal.broadCastListener = function (any, callback, component) {
  //     callback('foo');
  //   }
  //   const signalrRecelePI: SignalrRecelePI = TestBed.get(SignalrRecelePI);
  //   signalrRecelePI.broadCastListener = function (any, callback, component) {
  //     callback('foo');
  //   }
  //   const childComponent = jasmine.createSpyObj('childtemplateStartDate', ['elementRef']);
  //   component.childtemplateStartDate = childComponent;
  //   component.childtemplateStartDate.elementRef.nativeElement = {_viewContainerRef: ''};
  //   component.recomendationsPiModeListener = () => component.data = []
  //   component.dateModeListener = function () { component.realTimeResult = "01/01/2020"; }
  //   component.editConsigmentListener = function () { component.data = []; }
  //   component.editAffectationListener = function () { component.data = []; }
  //   component.editConsigmentModeListener = function () { component.data = []; }
  //   component.ngAfterViewInit();
  //   component.recomendationsPiModeListener = () => component.data = [];
  //   expect(component.childtemplateEndDate.elementRef.nativeElement.propName &&
  //     component.childtemplateEndDate.elementRef.nativeElement.propName &&
  //     component.childtemplateFlag.elementRef.nativeElement.propName &&
  //     component.childtemplateFlagEnd.elementRef.nativeElement.propName).toEqual('template')
  // })

  it('Should test searchByConsecutive C', () => {
    const childComponent = jasmine.createSpyObj('GridComponent', ['clearFiltering']);
    component.grid = childComponent;
    const search = {
      'text': '123456',
      'backwardStartRed': '',
      'backwardEndRed': '',
      'backwardStartYellow': '',
      'backwardEndYellow': ''
    }
    component.search = search;
    component.searchByConsecutive();
    expect(component.filterByConsigments.Consecutive).toEqual('C0123456')
  })
  it('Should test searchByConsecutive C0', () => {
    const childComponent = jasmine.createSpyObj('GridComponent', ['clearFiltering']);
    component.grid = childComponent;
    const search = {
      'text': '0123456',
      'backwardStartRed': '',
      'backwardEndRed': '',
      'backwardStartYellow': '',
      'backwardEndYellow': ''
    }
    component.search = search;
    component.searchByConsecutive();
    expect(component.filterByConsigments.Consecutive).toEqual('C0123456')
  })
  it('Should test searchByConsecutive', () => {
    const childComponent = jasmine.createSpyObj('GridComponent', ['clearFiltering']);
    component.grid = childComponent;
    const search = {
      'text': 'C01234',
      'backwardStartRed': '',
      'backwardEndRed': '',
      'backwardStartYellow': '',
      'backwardEndYellow': ''
    }
    component.search = search;
    component.searchByConsecutive();
    expect(component.filterByConsigments.Consecutive).toEqual('C01234')
  })

  // it('Should export excel file', () => {
  //   component.data = dataConsignamet.loadConsignamentMock().slice();
  //   spyOn(component, 'getDataToExcelExport').and.returnValue(Promise.resolve({ "dataToExport": {}, "colsLength": [] }))

  //   component.exportQueryToExcel();

  //   expect(component.getDataToExcelExport).toHaveBeenCalled()
  // })

  it('Should get data to export', () => {
    component.getDataToExcelExport(dataConsignamet.loadConsignamentMock().slice())
    expect(component).toBeTruthy();
  })

  it('Should set cardFilterCollapsed', () => {
    component.cardFiltersCollapsed = true;
    component.collapseCardFilter();
    expect(component.cardFiltersCollapsed).toBeFalsy();
  })

  // it('Should test changeData', () => {
  //   component.changeData = true;
  //   spyOn(component, 'searchConsignments')
  //   component.changeAfectationOcult();
  //   expect(component.changeData).toBeFalsy();
  //   expect(component.searchConsignments).toHaveBeenCalled();
  // })

  it('Should set empty file.nativeElement.value', () => {
    const childComponent = jasmine.createSpyObj('file', ['nativeElement']);
    component.file = childComponent;
    component.onFileRemove();
    expect(component.file.nativeElement.value).toEqual('')
  })

  it('Should test chevron', () => {
    component.chevron = false;
    component.changeChevron();
    expect(component.chevron).toBeTruthy()
  })

  it('Should set empty parameters', () => {
    component.clearForm();
    expect(component.statusCauseValue &&
      component.statusEndDateConsignment &&
      component.statusStartDateElement &&
      component.levelImpactValue &&
      component.realStartDate
    ).toBeFalsy()
  })

  // it('Should call flowService', () => {
  //   spyOn(flowService,'getFlowByIdConsignment').and.returnValue(true)
  //   component.getFlowsByIdConsignment('123');
  //   expect(flowService.getFlowByIdConsignment).toHaveBeenCalled();
  // })

  it('Should set showAlertDelete', () => {
    component.showAlertdelete = false;
    component.deleteRealEndDate();
    expect(component.showAlertdelete).toBeTruthy();
  })

  it('Should set consecutive in localStorage', () => {
    const childComponent = jasmine.createSpyObj('GridComponent', ['search']);
    component.grid = childComponent;
    component.filterConsignments('12345')
    expect(localStorage.getItem('TempTextCons')).toEqual('12345')
  })

  it('Should remove consecutive from localStorage', () => {
    const childComponent = jasmine.createSpyObj('GridComponent', ['search']);
    component.grid = childComponent;
    component.cleanFilter();
    expect(localStorage.getItem('TempTextCons')).toBeNull();
  })

  it('Should call editFromFlow', () => {
    spyOn(component.utilsSecuences, 'setDataRealtime');
    component.data = [{ consecutive: '123', flows: [] }, { consecutive: '987', flows: [] }]
    const consignmentSend = [{ consecutive: '123', flows: [] }, { consecutive: '321', flows: [] }]
    component.showAffectations = jasmine.createSpyObj('showAffectations', ['affectationsView']);
    component.showAffectations.affectationsView = () => { };
    component.utilsSecuences.setInconsistencyGroups = () => { return []};
    component.editedFromFlow(consignmentSend);
    expect(component.utilsSecuences.setDataRealtime).toHaveBeenCalled();
  })

  it('Should call editFromFlow', () => {
    spyOn(component.utilsSecuences, 'setDataRealtime');
    component.data = [{ consecutive: '123', flows: [{ id: '1' }, { id: '2' }] }, { consecutive: '987', flows: [{ id: '3' }, { id: '4' }] }]
    const consignmentSend = [{ consecutive: '123', flows: [{ id: '11' }] }, { consecutive: '321', flows: [{ id: '33' }] }]
    component.showAffectations = jasmine.createSpyObj('showAffectations', ['affectationsView']);
    component.showAffectations.affectationsView = () => { };
    component.utilsSecuences.editedFromFlow = () => { return []};
    component.editedFromFlow(consignmentSend);
    expect(component.data[0].flows[0].id).toEqual('1');
    expect(component.data[1].flows[1].id).toEqual('4');
  })

  it('Should return flows', () => {
    const data = [{ flows: [{ flowId: '1' }, { flowId: '2' }] }]
    const flows = [{ flowId: '1' }]
    component.data = data;
    const result = component.utilsSecuences.updateDataFlowConsignment(data, 0, flows);
    expect(result.length).toEqual(2)
  })

  it('Should set date from callManeuversSecuence with seconds in 0', () => {
    const date = '01/01/2020 00:1:00';
    spyOn(component.utilsSecuences, 'maneuverSecuence');
    component.callManeuverSecuence(date);
    expect(component.utilsSecuences.maneuverSecuence).toHaveBeenCalled();
  })

  it('Should set date from callManeuversSecuence with seconds and minutes in 0', () => {
    const date = '01/01/2020 00:00:00';
    spyOn(component, 'getReceleConsignmet');
    component.callManeuverSecuence(date);
    expect(component.getReceleConsignmet).toHaveBeenCalled();
  })

  // it('Should set receleError', () => {
  //   const recommendations = {data:[{isOk:false},{isOk:true}]}
  //   component.data = [{consecutive:'1'}];
  //   component.consignmentConsecutive = [{consignmentId:'1',consecutive:'1',recommendationDetails:[{description:'test'}]}]
  //   component.recomendationsPiModeListener(recommendations);
  //   expect(component.data[0].receleError).toBeTruthy();
  // })

  it('Should call getRecommendationsByConsignmentByDate', () => {
    spyOn(receleService, 'getRecommendationsByConsignmentByDate').and.callThrough();
    component.data = [{ consecutive: '1' }, { consecutive: '2' }];
    component.getReceleConsignmet();
    expect(receleService.getRecommendationsByConsignmentByDate).toHaveBeenCalled();
  })

  it('Should test searchByFilters', () => {
    component.consigmentsFilter.ScheduledStartDate = null;
    component.model.ScheduledStartDate = '01/01/2020 00:00';
    component.consigmentsFilter.ActualStatusIds = null;
    component.searchConsignments = () => { }
    component.searchByFilters();
    expect(component.consigmentsFilter.ScheduledStartDate).toEqual('01/01/2020 00:00');
    expect(component.consigmentsFilter.ActualStatusIds).toBeNull();
  })

  it('Should test searchByFilters with data different to null', () => {
    component.consigmentsFilter.ScheduledStartDate = '02/01/2020 00:00';
    component.model.ScheduledStartDate = '01/01/2020 00:00';
    component.consigmentsFilter.ActualStatusIds = ['123'];
    component.searchConsignments = () => { }
    component.searchByFilters();
    expect(component.consigmentsFilter.ScheduledStartDate).toEqual('02/01/2020 00:00');
    expect(component.consigmentsFilter.ActualStatusIds[0]).toEqual('123');
  })

  it('Should test openCalendarStartRealDate', () => {
    const data = { consecutive: '1', CauseRealStartDateChangeId: '123' }
    component.data = [
      {
        consecutive: '1',
        realStartDate: '01/01/2020',
        scheduledStartDate: '01/01/2020',
        flagStartColor: 'red',
        causeRealStartDateChangeId: '12345',
        id: '12',
        realEndDate: '01/01/2020',
        affectations: [],
        actualStatusId: '1234556',
        causeStatusChangeId: '111',
        statusChangeDate: '999',
        statusChangeObservation: 'asdf'
      }];

    component.startRealDateModal = jasmine.createSpyObj('startRealDateModal', ['show']);
    component.openCalendarStartRealDate(data)
    expect(component.model.Id).toEqual('12');
  })

  it('Should test affectations', () => {
    const data = { consecutive: '1', CauseRealStartDateChangeId: '123' }
    component.datesStartAffectation = []
    component.data = [
      {
        consecutive: '1',
        realStartDate: '01/01/2020',
        scheduledStartDate: '01/01/2020',
        flagStartColor: 'red',
        causeRealStartDateChangeId: '12345',
        id: '12',
        realEndDate: '01/01/2020',
        affectations: [{ realStartDate: '01/02/2020' }],
        actualStatusId: '1234556',
        causeStatusChangeId: '111',
        statusChangeDate: '999',
        statusChangeObservation: 'asdf'
      }];

    component.startRealDateModal = jasmine.createSpyObj('startRealDateModal', ['show']);
    component.openCalendarStartRealDate(data)
    expect(component.datesStartAffectation.length).toEqual(1)
  })

  it('Should test affectations with realStartDate null', () => {
    const data = { consecutive: '1', causeRealStartDateChangeId: '123' }
    component.datesStartAffectation = []
    component.data = [
      {
        consecutive: '1',
        realStartDate: null,
        scheduledStartDate: '01/01/2020',
        flagStartColor: 'red',
        causeRealStartDateChangeId: '12345',
        id: '12',
        realEndDate: '01/01/2020',
        affectations: [{ realStartDate: '01/02/2020' }],
        actualStatusId: '1234556',
        causeStatusChangeId: '111',
        statusChangeDate: '999',
        statusChangeObservation: 'asdf'
      }];

    component.startRealDateModal = jasmine.createSpyObj('startRealDateModal', ['show']);
    component.openCalendarStartRealDate(data)
    expect(component.datesStartAffectation[0]).toEqual('01/02/2020')
  })

  it('Should test openCalenderStartRealDateElement', () => {
    const data = { consecutive: '1', CauseRealStartDateChangeId: '123', idAffectation: '33', id: '1' }
    component.datesStartAffectation = []
    component.data = [
      {
        consecutive: '1',
        realStartDate: '01/01/2020',
        scheduledStartDate: '01/01/2020',
        flagStartColor: 'red',
        causeRealStartDateChangeId: '12345',
        Id: '12',
        realEndDate: '01/01/2020',
        affectations: [{ realStartDate: '01/02/2020', id: '33' }],
        actualStatusId: '1234556',
        causeStatusChangeId: '111',
        statusChangeDate: '999',
        statusChangeObservation: 'asdf'
      }];
    component.startRealDateElementModal = jasmine.createSpyObj('startRealDateElementModal', ['show']);
    component.openCalendarStartRealDateElement(data);
    expect(component.model.Id).toEqual('12');
  })

  it('Should test openCalenderStartRealDateElement realStartDate null', () => {
    const data = { consecutive: '1', CauseRealStartDateChangeId: '123', idAffectation: '33', id: '1' }
    component.datesStartAffectation = []
    component.data = [
      {
        consecutive: '1',
        realStartDate: '01/01/2020',
        scheduledStartDate: '01/01/2020',
        flagStartColor: 'red',
        causeRealStartDateChangeId: '12345',
        Id: '12',
        realEndDate: '01/01/2020',
        affectations: [{ realStartDate: null, id: '33' }],
        actualStatusId: '1234556',
        causeStatusChangeId: '111',
        statusChangeDate: '999',
        statusChangeObservation: 'asdf'
      }];
    component.startRealDateElementModal = jasmine.createSpyObj('startRealDateElementModal', ['show']);
    component.openCalendarStartRealDateElement(data);
    expect(component.model.Id).toEqual('12');
  })

  it('Should test openCalendarEndRealDate', () => {
    const data = { consecutive: '1', CauseRealStartDateChangeId: '123', idAffectation: '33', id: '1' }
    component.datesStartAffectation = []
    component.data = [
      {
        consecutive: '1',
        realStartDate: '01/01/2020',
        scheduledStartDate: '01/01/2020',
        flagStartColor: 'red',
        causeRealStartDateChangeId: '12345',
        id: '12',
        realEndDate: '01/01/2020',
        affectations: [{ realStartDate: null, id: '33' }],
        actualStatusId: '1234556',
        causeStatusChangeId: '111',
        statusChangeDate: '999',
        statusChangeObservation: 'asdf'
      }];
    component.endRealDateModal = jasmine.createSpyObj('endRealDateModal', ['show']);
    component.openCalendarEndRealDate(data);
    expect(component.model.Id).toEqual('12');
  })

  it('Should test openCalendarEndRealDateElement', () => {
    const data = { consecutive: '1', CauseRealStartDateChangeId: '123', idAffectation: '33', id: '1' }
    component.datesStartAffectation = []
    component.data = [
      {
        consecutive: '1',
        realStartDate: '01/01/2020',
        scheduledStartDate: '01/01/2020',
        flagStartColor: 'red',
        causeRealStartDateChangeId: '12345',
        Id: '12',
        id: '12',
        realEndDate: '01/01/2020',
        affectations: [{ realStartDate: null, id: '33', consignmentId: '12' }],
        actualStatusId: '1234556',
        causeStatusChangeId: '111',
        statusChangeDate: '999',
        statusChangeObservation: 'asdf'
      }];
    component.endRealDateElementModal = jasmine.createSpyObj('endRealDateElementModal', ['show']);
    component.openCalendarEndRealDateElement(data);
    expect(component.model.Id).toEqual('12');
  })

  it('Should set statusChangeDate', () => {
    const event = { value: '12345' }
    component.changeRealEndDateManeuver(event);
    expect(component.model.StatusChangeDate).toEqual('12345')
  })

  it('Should test changeStartDateCause', () => {
    const event = {
      itemData: { id: '1' }
    }
    component.changeStartDateCause(event);
    expect(component.model.CauseRealStartDateChangeId).toEqual('1')
  })

  it('Should test changeStartDateCause and set null', () => {
    const event = {
      itemData: null
    }
    component.changeStartDateCause(event);
    expect(component.model.CauseRealStartDateChangeId).toEqual('')
  })

  it('Should test changeEndDateCause', () => {
    const event = {
      itemData: { id: '1' }
    }
    component.changeEndDateCause(event);
    expect(component.model.CauseRealEndDateChangeId).toEqual('1')
  })

  it('Should test changeEndDateCause and set null', () => {
    const event = {
      itemData: null
    }
    component.changeEndDateCause(event);
    expect(component.model.CauseRealEndDateChangeId).toEqual('')
  })

  it('should test openAsociationGroup', () => {
    component.$selectGroup = jasmine.createSpyObj('ConsignmentGroupComponent', ['showModal']);
    component.$selectGroup.showModal = () => { };
    component.openAsociationGroup('');
    expect(component).toBeTruthy();
  });

  it('Should test openActualStatus and set statusCauseValue', () => {
    component.formModalCauseStatus = formBuilder.group({
      observation: ['']
    });

    const data = { actualStatusId: 'asdf', causeRealStartDateChangeId: 'pp', actualStatus: {}, id: '123', consecutive: '5' }
    component.data = [
      {
        consecutive: '1',
        realStartDate: '01/01/2020',
        scheduledStartDate: '01/01/2020',
        flagStartColor: 'red',
        causeRealStartDateChangeId: '12345',
        id: '123',
        actualStatus: { id: 'oi' },
        realEndDate: '01/01/2020',
        affectations: [{ realStartDate: null, id: '33', consignmentId: '12' }],
        actualStatusId: '1234556',
        causeStatusChangeId: null,
        statusChangeDate: '999',
        statusChangeObservation: 'asdf',
        levelImpactId: 'asdf'
      }];
    component.actualStatusModal = jasmine.createSpyObj('actualStatusModal', ['show']);
    component.openActualStatus(data);
    expect(component.statusCauseValue).toEqual('f7ccb7bf-a9bb-400e-a5d0-3e9661caa8f3')
  })

  it('Should test openActualStatus', () => {
    component.formModalCauseStatus = formBuilder.group({
      observation: ['']
    });

    const data = { actualStatusId: 'asdf', causeRealStartDateChangeId: 'pp', actualStatus: {}, id: '123', consecutive: '5' }
    component.data = [
      {
        consecutive: '1',
        realStartDate: '01/01/2020',
        scheduledStartDate: '01/01/2020',
        flagStartColor: 'red',
        causeRealStartDateChangeId: '12345',
        id: '123',
        realEndDate: '01/01/2020',
        affectations: [{ realStartDate: null, id: '33', consignmentId: '12' }],
        actualStatusId: '1234556',
        causeStatusChangeId: '111',
        statusChangeDate: '999',
        statusChangeObservation: 'asdf',
        levelImpactId: 'asdf',
        actualStatus: { id: '1234567' }
      }];
    component.actualStatusModal = jasmine.createSpyObj('actualStatusModal', ['show']);
    component.openActualStatus(data);
    expect(component.statusCauseValue).toEqual('111')
  })

  it('Should test changeStartRealDate', () => {
    const event = '2016-09-01T07:15:00';
    component.utils = new utils();
    component.model = new ConsignacionesModel();
    component.model.RealStartDate = '2016-09-01T07:15:00';
    component.utils.convertStringDateToEpochTime = () => { return 99999999 }
    component.model.RealEndDate = null;
    component.model.ScheduledStartDate = '01/01/2020 00:00';
    component.model.ScheduledEndDate = '2016-09-01T07:15:00';
    component.changeStartRealDate(event);
    expect(component.showAlert).toBeFalsy();
  })

  it('Should test changeStartRealDate alert3', () => {
    const event = '2016-09-01T07:15:00';
    component.utils = new utils();
    component.model = new ConsignacionesModel();
    component.model.RealStartDate = '2016-09-01T07:15:00';
    component.model.RealEndDate = null;
    component.model.ScheduledStartDate = '01/01/2010 00:00';
    component.model.ScheduledEndDate = '2016-09-01T07:15:00';
    component.datesStartAffectation = ['2015-09-01T07:15:00']
    component.changeStartRealDate(event);
    component.showAlert = component.showAlert1 = false;
    expect(component.showAlert3).toBeTruthy();
  })

  it('Should set disabledButtonSaveModalDates ', () => {
    const event = '2016-09-01T07:15:00';
    component.utils = new utils();
    component.model = new ConsignacionesModel();
    component.model.RealStartDate = '2016-09-01T07:15:00';
    component.utils.convertStringDateToEpochTime = () => { return 99999999 }
    component.model.RealEndDate = '2016-09-01T07:15:00';
    component.model.ScheduledStartDate = '01/01/2020 00:00';
    component.model.ScheduledEndDate = '2016-09-01T07:15:00';
    component.changeStartRealDate(event);
    expect(component.disabledButtonSaveModalDates).toBeFalsy();
  })

  it('Should test changeStartRealDateElement ', () => {
    const event = '2016-09-01T07:15:00';
    component.utils = new utils();
    component.model = new ConsignacionesModel();
    component.model.RealStartDate = '2016-09-01T07:15:00';
    component.utils.convertStringDateToEpochTime = () => { return 99999999 }
    component.model.RealEndDate = '2016-09-01T07:15:00';
    component.model.ScheduledStartDate = '01/01/2020 00:00';
    component.model.ScheduledEndDate = '2016-09-01T07:15:00';
    component.changeStartRealDateElement(event);
    expect(component.disabledButtonSaveModalDates).toBeFalsy();
  })

  it('Should test changeStartRealDateElement and set showAlert3 ', () => {
    const event = '2016-09-01T07:15:00';
    component.affectations = new AffectationModel();
    component.affectations.RealEndDate = '2014-09-01T07:15:00';
    component.utils = new utils();
    component.model = new ConsignacionesModel();
    component.model.RealStartDate = '2016-09-01T07:15:00';
    component.utils.convertStringDateToEpochTime = () => { return 99999999 }
    component.model.RealEndDate = '2014-09-01T07:15:00';
    component.model.ScheduledStartDate = '01/01/2020 00:00';
    component.model.ScheduledEndDate = '2016-09-01T07:15:00';
    component.changeStartRealDateElement(event);
    expect(component.showAlert3).toBeFalsy();
  })

  it('Should test changeStartDateStatusElement', () => {
    component.calendarAffectation = jasmine.createSpyObj('DatetimeComponent', ['setValue']);
    const event = { itemData: { id: '1' } }
    component.changeStartDateStatusElement(event);
    expect(component.affectations.CauseRealStartDateChangeId).toEqual('1')
  })

  it('Should test changeStartDateStatusElement null', () => {
    const event = { itemData: null }
    component.changeStartDateStatusElement(event);
    expect(component.affectations.CauseRealStartDateChangeId).toEqual('')
  })

  it('Should test changeEndDateStatusElement', () => {
    const event = { itemData: { id: '1' } }
    component.changeEndDateStatusElement(event);
    expect(component.affectations.CauseRealEndDateChangeId).toEqual('1')
  })

  it('Should test changeEndDateStatusElement null', () => {
    const event = { itemData: null }
    component.changeEndDateStatusElement(event);
    expect(component.affectations.CauseRealEndDateChangeId).toEqual('')
  })

  it('Should test changeEndRealDate', () => {
    const event = '2016-09-01T07:15:00';
    component.model = new ConsignacionesModel();
    component.model.RealStartDate = '2016-09-01T07:15:00';
    component.model.RealEndDate = '2017-09-01T07:15:00';
    component.changeEndRealDate(event);
    expect(component.showAlert).toBeFalsy();
  })

  it('Should test changeEndRealDate showAlert1 in true', () => {
    const event = '2017-09-01T07:15:00';
    component.utils = new utils();
    component.model = new ConsignacionesModel();
    component.model.RealStartDate = '2015-09-01T07:15:00';
    component.datesEndAffectation = ['2018-09-01T07:15:00']
    component.changeEndRealDate(event);
    expect(component.showAlert1).toBeTruthy();
    expect(component.disabledButtonSaveModalDates).toBeTruthy();
  })

  it('Should call changeEndRealDateElement', () => {
    const event = '2017-09-01T07:15:00';
    component.affectations.RealStartDate = '2017-09-01T07:15:00';
    component.affectations.RealEndDate = '2017-09-01T07:15:00';
    component.changeEndRealDateElement(event);
    expect(component.showAlert).toBeFalsy();
  })

  it('Should call changeEndRealDateElement showAlert1', () => {
    const event = '2017-09-01T07:15:00';
    component.model.RealEndDate = '2017-09-01T07:15:00',
      component.affectations.RealStartDate = '2015-09-01T07:15:00';
    component.changeEndRealDateElement(event);
    expect(component.showAlert).toBeFalsy();
  })

  it('Should hide all modals', () => {
    component.hideModals();
    expect($.fn.modal).toHaveBeenCalled();
  })

  it('Should test updateRealStartDate', () => {
    spyOn(component, 'saveChangeConsignment');
    component.data = dataConsignamet.loadConsignamentMock().slice();
    component.data[0].affectations[1].scheduledStartDate = '2015-09-01T07:15:00';
    component.affectationsUpdate = component.data[0].affectations;
    component.isReplicate = true;
    component.showAlertdelete = false;
    component.model = new ConsignacionesModel();
    component.model.Consecutive = '123';
    component.model.ActualStatusId = 'asdf';
    component.model.RealStartDate = '2015-09-01T07:15:00';
    component.model.ScheduledStartDate = '2015-09-01T07:15:00';
    component.model.CauseStatusChangeId = 'ppaass';
    component.model.StatusChangeDate = '2015-09-01T07:15:00';
    component.model.StatusChangeObservation = 'test';
    component.updateRealStartDate();
    expect(component.saveChangeConsignment).toHaveBeenCalled();
  })

  it('Should test by else in updateRealStartDate', () => {
    spyOn(component, 'saveChangeConsignment');
    component.isReplicate = true;
    component.showAlertdelete = false;
    component.model = new ConsignacionesModel();
    component.model.Consecutive = '123';
    component.model.ActualStatusId = 'asdf';
    component.model.RealStartDate = null;
    component.model.CauseStatusChangeId = 'ppaass';
    component.model.StatusChangeDate = '2015-09-01T07:15:00';
    component.model.StatusChangeObservation = 'test';
    component.updateRealStartDate();
    expect(component.saveChangeConsignment).toHaveBeenCalled();
  })

  it('Should test updateRealStartDate with showAlertDelete in true', () => {
    spyOn(component, 'saveChangeConsignment');
    component.isReplicate = true;
    component.showAlertdelete = true;
    component.model = new ConsignacionesModel();
    component.model.Consecutive = '123';
    component.model.ActualStatusId = 'EnEjecucion';
    component.model.RealStartDate = '2015-09-01T07:15:00';
    component.model.CauseStatusChangeId = 'ppaass';
    component.model.StatusChangeDate = '2015-09-01T07:15:00';
    component.model.StatusChangeObservation = 'test';
    component.updateRealStartDate();
    expect(component.saveChangeConsignment).toHaveBeenCalled();
  })

  it('Should test updateRealEndDate', () => {
    spyOn(component, 'saveChangeConsignment');
    component.data = dataConsignamet.loadConsignamentMock().slice();
    component.data[0].affectations[1].scheduledEndDate = '2015-09-01T07:15:00';
    component.affectationsUpdate = component.data[0].affectations;
    component.isReplicate = true;
    component.validateConsignmentForChangeState = () => { return true }
    component.showAlertdelete = false;
    component.model = new ConsignacionesModel();
    component.model.Consecutive = '123';
    component.model.ActualStatusId = 'dd';
    component.model.RealStartDate = '2015-09-01T07:15:00';
    component.model.RealEndDate = '2015-09-01T07:15:00';
    component.model.ScheduledEndDate = '2015-09-01T07:15:00';
    component.model.CauseStatusChangeId = 'ppaass';
    component.model.StatusChangeDate = '2015-09-01T07:15:00';
    component.model.StatusChangeObservation = 'test';
    component.updateRealEndDate();
    expect(component.saveChangeConsignment).toHaveBeenCalled();
  })

  it('Should test by else in updateRealEndDate', () => {
    spyOn(component, 'saveChangeConsignment')
    component.validateConsignmentForChangeState = () => { return true };
    component.showAlertdelete = false;
    component.model = new ConsignacionesModel();
    component.model.Consecutive = '123';
    component.model.ActualStatusId = 'dd';
    component.model.RealStartDate = '2015-09-01T07:15:00';
    component.model.RealEndDate = undefined;
    component.model.CauseStatusChangeId = 'ppaass';
    component.model.StatusChangeDate = '2015-09-01T07:15:00';
    component.model.StatusChangeObservation = 'test';
    component.updateRealEndDate();
    expect(component.saveChangeConsignment).toHaveBeenCalled();
  })

  it('Should test by else in updateRealEndDate with updateOneAffectation', () => {
    spyOn(component, 'saveChangeConsignment')
    component.validateConsignmentForChangeState = () => { return true };
    component.isReplicate = false;
    component.showAlertdelete = false;
    component.model = new ConsignacionesModel();
    component.model.Consecutive = '123';
    component.model.ActualStatusId = null;
    component.model.RealStartDate = '2015-09-01T07:15:00';
    component.model.RealEndDate = undefined;
    component.model.CauseStatusChangeId = 'ppaass';
    component.model.StatusChangeDate = '2015-09-01T07:15:00';
    component.model.StatusChangeObservation = 'test';
    component.updateRealEndDate();
    expect(component.saveChangeConsignment).toHaveBeenCalled();
  })

  it('Should test updateRealEndDate with showAlertDelete in true', () => {
    spyOn(component, 'saveChangeConsignment')
    component.validateConsignmentForChangeState = () => { return true }
    component.showAlertdelete = true;
    component.model = new ConsignacionesModel();
    component.model.Consecutive = '123';
    component.model.ActualStatusId = 'Ejecutada';
    component.model.RealStartDate = '2015-09-01T07:15:00';
    component.model.RealEndDate = '2015-09-01T07:15:00';
    component.model.CauseStatusChangeId = 'ppaass';
    component.model.StatusChangeDate = '2015-09-01T07:15:00';
    component.model.StatusChangeObservation = 'test';
    component.updateRealEndDate();
    expect(component.saveChangeConsignment).toHaveBeenCalled();
  })

  it('Should test updateLevelImpact', () => {
    let id = null;
    component.saveChangeConsignment = (arg) => { id = arg.Consecutive };
    component.model = new ConsignacionesModel();
    component.model.Consecutive = '123';
    component.model.LevelImpactId = '1';
    component.updateLevelImpact()
    expect(id).toEqual('123')
  })

  it('Should test updateActualStatus', () => {
    let id = null
    component.formModalCauseStatus = formBuilder.group({
      observation: ['']
    });
    component.saveChangeConsignment = (arg) => { id = arg.Consecutive }
    component.statusChange = false;
    component.model = new ConsignacionesModel();
    component.model.Consecutive = '222'
    component.model.ActualStatusId = '444'
    component.model.NewStatusId = '21'
    component.model.CauseStatusChangeId = '4467'
    component.updateActualStatus();
    expect(id).toEqual('222');
  })

  it('Should test changeLevelImpact', () => {
    const event = { itemData: { id: '1' } };
    component.changeLevelImpact(event);
    expect(component.model.LevelImpactId).toEqual('1');
  })

  it('Should test saveChangeConsignment', () => {
    const arg = new ConsignacionesModel()
    component.hideModals = () => { }
    spyOn(maneuversService, 'updateFields').and.returnValue(Promise.resolve());
    component.userConst = {userId:'191',userName: 'Sio-pruebas01'};
    component.saveChangeConsignment(arg);
    expect(maneuversService.updateFields).toHaveBeenCalled();
  })

  it('Should test saveChangeConsignment catch', () => {
    const arg = new ConsignacionesModel();
    component.hideModals = () => { }
    spyOn(maneuversService, 'updateFields').and.returnValue(Promise.reject({ status: 400 }));
    component.userConst = {userId:'191',userName: 'Sio-pruebas01'};
    component.saveChangeConsignment(arg);
    expect(maneuversService.updateFields).toHaveBeenCalled();
  })

  it('Should test updateChangeAffectation showAlert4', () => {
    component.affectations.CauseRealStartDateChangeId = null;
    component.showAlertdelete = false;
    component.updateChangeAffectation();
    expect(component.showAlert4).toBeTruthy();
  })

  it('Should test updateChangeAffectation set affectations', () => {
    let result = null
    component.saveChangeAffectation = (arg) => { result = arg.consignmentId }
    component.affectations = new AffectationModel();
    component.id = 1;
    component.affectations.consignmentId = 'c123';
    component.affectations.RealStartDate = '01/01/2020';
    component.affectations.CauseRealEndDateChangeId = '123';
    component.affectations.removeRealStartDate = undefined;
    component.showAlertdelete = true;
    component.hideModals = () => { };
    component.updateChangeAffectation();
    expect(result).toEqual('c123');
  })

  it('Should test updateChangeAffectation set affectations CauseRealStartDateChangeId  null', () => {
    let result = null
    component.saveChangeAffectation = (arg) => { result = arg.CauseRealStartDateChangeId }
    component.affectations = new AffectationModel();
    component.id = 1;
    component.affectations.consignmentId = 'c123';
    component.affectations.RealStartDate = '01/01/2020';
    component.affectations.CauseRealEndDateChangeId = '123';
    component.affectations.removeRealStartDate = true;
    component.showAlertdelete = true;
    component.hideModals = () => { };
    component.updateChangeAffectation();
    expect(result).toBeNull();
  })

  it('Should test updateEndChangeAffectation', () => {
    let result = null
    component.saveChangeAffectation = (arg) => { result = arg.CauseRealStartDateChangeId }
    component.affectations = new AffectationModel();
    component.id = 1;
    component.affectations.consignmentId = 'c123';
    component.affectations.RealStartDate = '01/01/2020';
    component.affectations.CauseRealEndDateChangeId = null;
    component.affectations.removeRealStartDate = false;
    component.updateEndChangeAffectation();
    expect(component.showAlert3).toBeTruthy()
  })

  it('Should test updateEndChangeAffectation updateData', () => {
    let result = null
    component.saveChangeAffectation = (arg) => { result = arg.RealEndDate }
    component.affectations = new AffectationModel();
    component.id = 1;
    component.affectations.id = '1122';
    component.affectations.consignmentId = 'c123';
    component.affectations.RealStartDate = '01/01/2020';
    component.affectations.RealEndDate = '01/01/2020';
    component.affectations.CauseRealEndDateChangeId = null;
    component.affectations.removeRealStartDate = true;
    component.affectations.removeRealEndDate = undefined;
    component.showAlertdelete = true;
    component.hideModals = () => { };
    component.updateEndChangeAffectation();
    expect(result).toEqual('01/01/2020');
  })

  it('Should test updateEndChangeAffectation CauseRealEndDateChangeId', () => {
    let result = null
    component.saveChangeAffectation = (arg) => { result = arg.CauseRealEndDateChangeId }
    component.affectations = new AffectationModel();
    component.id = 1;
    component.affectations.id = '1122';
    component.affectations.consignmentId = 'c123';
    component.affectations.RealStartDate = '01/01/2020';
    component.affectations.RealEndDate = '01/01/2020';
    component.affectations.CauseRealEndDateChangeId = null;
    component.affectations.removeRealStartDate = true;
    component.affectations.removeRealEndDate = true;
    component.showAlertdelete = undefined;
    component.hideModals = () => { };
    component.updateEndChangeAffectation();
    expect(result).toBeNull();
  })

  it('Should test saveChangeAffectation', () => {
    const arg = new AffectationModel();
    arg.id = '1122';
    arg.consignmentId = 'c123';
    arg.RealStartDate = '01/01/2020';
    arg.RealEndDate = '01/01/2020';
    component.hideModals = () => { }
    spyOn(component.sioAlert, 'userMessages');
    spyOn(maneuversService, 'updateAffectation').and.returnValue(Promise.resolve());
    component.saveChangeAffectation(arg,[arg],0)
    expect(maneuversService.updateAffectation).toHaveBeenCalled();
  })

  it('Should test saveChangeAffectation catch', () => {
    const arg = new AffectationModel();
    component.hideModals = () => { }
    spyOn(maneuversService, 'updateAffectation').and.returnValue(Promise.reject({ status: 400 }));
    component.saveChangeAffectation(arg,[arg],0)
    expect(maneuversService.updateAffectation).toHaveBeenCalled();
  })

  it('Should test deleteRealStartDate', () => {
    component.model = new ConsignacionesModel();
    component.isReplicate = false;
    component.model.Id = '1'
    component.data = [{ consecutive: '1', realEndDate: null }]
    component.dateStartAffTrue = false;
    component.datesStartAffectation = ['2']
    component.deleteRealStartDate();
    expect(component.dateStartAffTrue).toBeTruthy();
  })

  it('Should test deleteRealStartDate is replicate', () => {
    component.data = dataConsignamet.loadConsignamentMock().slice();
    component.data[0].affectations[1].scheduledStartDate = '2015-09-01T07:15:00';
    component.model = new ConsignacionesModel();
    component.isReplicate = true;
    component.model.Id = 'C0176764'
    component.deleteRealStartDate();
    expect(component.showAlertdelete1).toBeTrue();
  })

  it('Should test deleteRealStartDate showAlertDelete1 true', () => {
    component.model = new ConsignacionesModel();
    component.isReplicate = false;
    component.model.Id = '1'
    component.data = [{ consecutive: '1', realEndDate: null }]
    component.dateStartAffTrue = true;
    component.datesStartAffectation = ['2']
    component.deleteRealStartDate();
    expect(component.showAlertdelete1).toBeTruthy();
  })

  it('Should test deleteRealStartDate showAlertDelete true', () => {
    component.dateStartAffTrue = false;
    component.isReplicate = false;
    component.model = new ConsignacionesModel();
    component.model.Id = '1'
    component.data = [{ consecutive: '1', realEndDate: null }]
    component.dateStartAffTrue = true;
    component.datesStartAffectation = []
    component.deleteRealStartDate();
    expect(component.showAlertdelete).toBeTruthy();
  })

  it('Should test deleteRealStartDateElement', () => {
    component.data = [{ consecutive: '1', realEndDate: null, affectations: [{ id: '2', realEndDate: null }] }]
    component.affectations = new AffectationModel();
    component.affectations.consignmentId = '1';
    component.affectations.id = '2';
    component.deleteRealStartDateElement();
    expect(component.affectations.removeRealStartDate && component.showAlertdelete).toBeTruthy();
  })

  it('Should test deleteRealStartDateElement showAlertDelete1 true', () => {
    component.data = [{ consecutive: '1', realEndDate: null, affectations: [{ id: '2', realEndDate: '01/01/2020' }] }]
    component.affectations = new AffectationModel();
    component.affectations.consignmentId = '1';
    component.affectations.id = '2';

    component.deleteRealStartDateElement();
    expect(component.showAlertdelete1).toBeTruthy();
    expect(component.affectations.removeRealStartDate).toBeFalsy();
  })

  it('Should test deleteRealEndDateElement', () => {
    component.affectations = new AffectationModel();
    component.affectations.consignmentId = '1';
    component.affectations.id = '1';
    component.data = [{ consecutive: '1', realEndDate: '01/01/2020', affectations: [{ id: '2', realEndDate: '01/01/2020' }] }]
    component.deleteRealEndDateElement();
    expect(component.affectations.removeRealEndDate).toBeFalsy();
    expect(component.showAlertdelete1).toBeTruthy();
  })

  it('Should test deleteRealEndDateElement realEndDate null', () => {
    component.affectations = new AffectationModel();
    component.affectations.consignmentId = '1';
    component.affectations.id = '1';
    component.data = [{ consecutive: '1', realEndDate: null, affectations: [{ id: '2', realEndDate: null }] }]
    component.deleteRealEndDateElement();
    expect(component.affectations.removeRealEndDate && component.showAlertdelete).toBeTruthy()
  })

  it('Should test searchConsignments', () => {
    const filterByState = false;
    const childComponent = jasmine.createSpyObj('GridComponent', ['refresh', 'clearFiltering', 'renderModule', 'clearSorting', 'filterByColumn']);
    component.grid = childComponent;
    component.grid['searchSettings'] = { key: '' };
    component.TempFilter = () => { }
    component.showAffectations = jasmine.createSpyObj('showAffectations', ['affectationsView']);
    component.showAffectations.affectationsView = () => { };
    component.utilsSecuences = new UtilsSecuences();
    component.utilsSecuences.maneuverSecuence = () => { }
    component.utilsSecuences.listSecuences = () => true
    component.utilsSecuences.asignationStructFlag = () => { }
    component.utilsSecuences.calculateFlagPreAuthorization = () => { }
    component.utilsSecuences.afectationOcult = () => []
    component.getReceleConsignmet = () => { }
    component.grid.refresh = () => { }
    component.grid.clearFiltering = () => { }
    component.consigmentsFilter.ActualStatusIds = [];
    spyOn(maneuversService, 'get').and.returnValue(Promise.resolve([]))

    component.searchConsignments(filterByState)
    expect(maneuversService.get).toHaveBeenCalled();
  })

  it('Should test searchConsignments catch', () => {
    component.consigmentsFilter.ActualStatusIds = [];
    component.TempFilter = () => { }
    component.utilsSecuences.maneuverSecuence = () => { }
    spyOn(maneuversService, 'get').and.returnValue(Promise.reject({status: 400}));
    component.consigmentsFilter.ActualStatusIds = [];
    component.searchConsignments();
    expect(maneuversService.get).toHaveBeenCalled();
  })

  it('Should test searchByConsecutive', () => {
    const childComponent = jasmine.createSpyObj('GridComponent', ['refresh', 'clearFiltering', 'renderModule']);
    component.grid = childComponent;
    component.grid['searchSettings'] = { key: '' };
    spyOn(maneuversService, 'get').and.returnValue(Promise.resolve([]))
    component.searchByConsignment();
    expect(maneuversService.get).toHaveBeenCalled();
  })

  it('Should test changeCause', () => {
    const event = { itemData: { id: '1' } };
    component.model = new ConsignacionesModel();
    component.changeCause(event);
    expect(component.model.CauseStatusChangeId).toEqual('1')
  })

  it('Should test changeActualStatus', () => {
    const event = { itemData: { id: '1' } };
    component.model = new ConsignacionesModel();
    component.model.ActualStatus = new TypeValuesModel()
    component.changeActualStatus(event);
    expect(component.model.NewStatusId).toEqual('1')
  })

  it('Should test realStartDateConsignationValidation', () => {
    const data = { consignmentImpact: { operativeImpact: false }, element: { companyId: 'INTERCOLOMBIA' } }
    component.data = [{ consecutive: 1, actualStatus: { value: 'EnEjecucion' }, realStartDate: '01/01/2020' }]
    component.user = { companies: [{ companiaID: '123' }, { companiaID: 'INTERCOLOMBIA' }] }
    component.realStartDateAffectationValidation(data);
    expect(component.realStartDateElementIsOk).toBeTruthy();
  })

  it('Should test realStartDateConsignationValidation realStartDateElementIsOk false', () => {
    const data = { consignmentImpact: { operativeImpact: false }, element: { companyId: 'INTERCOLOMBIA' } }
    component.data = [{ consecutive: 1, actualStatus: { value: 'a' }, realStartDate: '01/01/2020' }]
    component.user = { companies: [{ companiaID: '123' }, { companiaID: 'INTERCOLOMBIA' }] }
    component.realStartDateAffectationValidation(data);
    expect(component.realStartDateElementIsOk).toBeFalsy();
  })

  it('Should test realEndDateAffectationValidation', () => {
    const data = { consignmentImpact: { operativeImpact: false }, id: 1, idAffectation: 2, element: { companyId: 'INTERCOLOMBIA' } }
    component.data = [{ consecutive: 1, actualStatus: { value: 'EnEjecucion' }, realStartDate: '01/01/2020', affectations: [{ id: 2, realStartDate: '01/01/2020' }] }]
    component.user = { companies: [{ companiaID: '123' }, { companiaID: 'INTERCOLOMBIA' }] }
    component.realEndDateAffectationValidation(data);
    expect(component.realEndDateElementIsOk).toBeTruthy();
  })

  it('Should test realEndDateAffectationValidation realEndDateElementIsOk false', () => {
    const data = { consignmentImpact: { operativeImpact: false }, id: 1, idAffectation: 2, element: { companyId: 'INTERCOLOMBIA' } }
    component.data = [{ consecutive: 1, actualStatus: { value: 'x' }, realStartDate: '01/01/2020', affectations: [{ id: 2, realStartDate: '01/01/2020' }] }]
    component.user = { companies: [{ companiaID: '123' }, { companiaID: 'INTERCOLOMBIA' }] }
    component.realEndDateAffectationValidation(data);
    expect(component.realEndDateElementIsOk).toBeFalsy();
  })

  it('Should test saveManeuver', () => {
    spyOn(router, 'navigate');
    const data = { flowConsignmentGroup: { groupNumber: 0 }, id: '1', actualStatus: { id: '22' }, element: { name: 'test' } };
    component.data = [{ flowConsignmentGroup: { groupNumber: '1' }, element: { name: 'test' } }];
    component.validated = (objectPermissions.loadPermissions()).slice();
    component.utilsSecuences.getLowerDate = () => { '01/01/2020' }
    let flow = new FlowModel();
    flow.id = 'sdffgf123';
    spyOn(flowService, 'saveFlow').and.returnValue(Promise.resolve(flow));
    component.saveManeuver(data)
    expect(flowService.saveFlow).toHaveBeenCalled();
  })

  it('Should test saveManeuver when the maneuver will create with approbed state', () => {
    spyOn(router, 'navigate');
    const data = { flowConsignmentGroup: { groupNumber: 0 }, id: '1', actualStatus: { id: '22' }, element: { name: 'test' } };
    component.data = [{ flowConsignmentGroup: { groupNumber: '1' } }];
    component.validated = (objectPermissions.loadPermissions()).slice();
    component.validated['CREAR_MANIOBRA_APROBADA'] = true;
    component.user = userLogginMock.loadUserLogginMock();
    component.utilsSecuences.getLowerDate = () => { '01/01/2020' }
    let flow = new FlowModel();
    flow.id = 'sdffgf123';
    spyOn(flowService, 'saveFlow').and.returnValue(Promise.resolve(flow));
    component.saveManeuver(data)
    expect(flowService.saveFlow).toHaveBeenCalled();
  })

  it('Should test modalFlows', () => {
    const flows = [new FlowModel()];
    const data = [];
    const consecutive = '123';
    const groupNumber = 1;
    const childComponent = jasmine.createSpyObj('modalFlow', ['openManeuvers']);
    component.modalFlow = childComponent;
    component.modalFlows(flows, data, consecutive, groupNumber);
    expect(component.tittleConsecutive).toEqual(1)
  })

  it('Should test errorMessageWhenChangeState 1', () => {
    component.userConst = {userId:'191',userName: 'Sio-pruebas01'};
    spyOn(component.sioAlert, 'userMessages')
    component.errorMessageWhenChangeState(1);
    expect(component.sioAlert.userMessages).toHaveBeenCalled();
  })

  it('Should test errorMessageWhenChangeState 2', () => {
    component.userConst = {userId:'191',userName: 'Sio-pruebas01'};
    spyOn(component.sioAlert, 'userMessages');
    component.errorMessageWhenChangeState(2);
    expect(component.sioAlert.userMessages).toHaveBeenCalled();
  })

  it('Should test errorMessageWhenChangeState 3', () => {
    component.userConst = {userId:'191',userName: 'Sio-pruebas01'};
    spyOn(component.sioAlert, 'userMessages');
    component.errorMessageWhenChangeState(3);
    expect(component.sioAlert.userMessages).toHaveBeenCalled();
  })
/*
  it('Should test errorMessageWhenChangeState 4', () => {
    component.userConst = {userId:'191',userName: 'Sio-pruebas01'};
    spyOn(component.sioAlert, 'userMessages');
    component.errorMessageWhenChangeState(4);
    expect(component.sioAlert.userMessages).toHaveBeenCalled();
  })
*/
  it('Should test errorMessageWhenChangeState 5', () => {
    component.userConst = {userId:'191',userName: 'Sio-pruebas01'};
    spyOn(component.sioAlert, 'userMessages');
    component.errorMessageWhenChangeState(5);
    expect(component.sioAlert.userMessages).toHaveBeenCalled();
  })

  it('Should test errorMessageWhenChangeState 6', () => {
    component.userConst = {userId:'191',userName: 'Sio-pruebas01'};
    spyOn(component.sioAlert, 'userMessages');
    component.errorMessageWhenChangeState(6);
    expect(component.sioAlert.userMessages).toHaveBeenCalled();
  })

  it('Should test hasPermission', () => {
    spyOn(auth, 'hasUserPermissions').and.returnValue(true);
    const result = component.hasPermission('text');
    expect(result).toBeTruthy();
  })

  it('Should test onRender', () => {
    const args = { target: { innerText: 'test-test2', innerHTML: null } }
    component.onRender(args);
    expect(component.boleanTooltip).toBeTruthy();
  })

  it('Should test onSuccess', () => {
    const args = [{ id: '1' }];
    spyOn(loading, 'startLoading')
    component.parseExcel = () => { }
    component.onSuccess(args);
    expect(loading.startLoading).toHaveBeenCalled();
  })

  it('Should test asociationGroupAutomatic', () => {
    component.date = '01/01/2020';
    component.searchConsignments = () => { }
    spyOn(maneuversService, 'setGroups').and.returnValue(Promise.resolve());
    component.asociationGroupAutomatic();
    expect(maneuversService.setGroups).toHaveBeenCalled();
  })

  it('Should test asociationGroupAutomatic catch', () => {
    component.date = '01/01/2020';
    spyOn(maneuversService, 'setGroups').and.returnValue(Promise.reject({ status: 400 }));
    component.asociationGroupAutomatic();
    expect(maneuversService.setGroups).toHaveBeenCalled();
  })

  it('Should test permissions', () => {
    const result = component.permissions;
    expect(result).not.toBeNull();
  })

  it('Should test getReceleConsignmet', () => {
    component.data = [];
    spyOn(receleService, 'getRecommendationsByConsignmentByDate').and.returnValue(Promise.resolve())
    component.getReceleConsignmet();
    expect(receleService.getRecommendationsByConsignmentByDate).toHaveBeenCalled();
  })

  it('Should test calcularSemana', () => {
    const date: Date = new Date();
    let result = component.calcularSemana(date);
    expect(result).not.toBeNull();
  })

  it('Should test calcularSemana numberDay 0', () => {
    const date: Date = new Date();
    let result = component.calcularSemana(date);
    expect(result).not.toBeNull();
  })

  it('should open redirectLinkManeuvers on new window', () => {
    // spyOn(router, 'navigateByUrl');
    spyOn(window, 'open');
    component.date = '2020-02-23';
    component.redirectLinkManeuvers(JSON.parse(JSON.stringify(dataConsignametFlows.loadConsignamentMock()[0])), JSON.parse(JSON.stringify(flowsMock[0])));
    expect(window.open).toHaveBeenCalled();
    // expect(router.navigateByUrl).toHaveBeenCalled();
  });

  it('should open consignment report modal', () => {
    spyOn(window, 'open');
    component.dataGridReport = [{ consecutive: '1' }];
    component.openconsignmentReportModal({ consecutive: '1' });
    expect(window.open).toHaveBeenCalled();
  });

  it('should test classifyOperationalImpact method', () => {
    component.date = '2020-02-23';
    spyOn(maneuversService, 'setOperationalImpact').and.returnValue(Promise.resolve([{ id: '1' }]));
    component.TempFilter = () => { };
    component.consigmentsFilter.ActualStatusIds = [];
    component.classifyOperationalImpact();
    expect(maneuversService.setOperationalImpact).toHaveBeenCalled();
  });

  // fit('should test classifyOperationalImpact method when the service return for the catch', () => {
  //   component.date = '2020-02-23';
  //   spyOn(maneuversService, 'setOperationalImpact').and.returnValue(Promise.reject({ status: 400 }));
  //   component.classifyOperationalImpact();
  //   expect(maneuversService.setOperationalImpact).toHaveBeenCalled();
  // });

  it('should ocult affectations', () => {
    let data = dataConsignamet.loadConsignamentMock().slice();
    let affectations = component.utilsSecuences.afectationOcult(data, moment().toDate());
    expect(affectations.length).toBeGreaterThan(0);
  });

  it('Test changeDate', () => {
    component.model.UpdateDate = component.updateDateService = "2021-03-10T06:00:00";
    component.changeDate(new Date());
    expect(component.messageError).toBe(false);
  });

  it('should call methods clearForm and hideModals', () => {
    component.clearForm = () => { };
    component.hideModals = () => { };
    spyOn(component, 'hideModals');
    component.closeModalsDates();
    expect(component.hideModals).toHaveBeenCalled();
  });

  it('should test validateDatesInAffectation method', () => {
    component.dateRealConsult = "2021-09-24";
    let validate = component.validateDatesInAffectation("2021-09-25");
    expect(validate).toBeTruthy();
  });

  it('changeConsignmentFlags option 1', () => {
    component.data = consignmentsGroupListMocks;
    spyOn(maneuversService, 'updateFlags').and.returnValue(of(true));
    component.changeConsignmentFlags(consignmentsGroupListMocks[0], 1);
    expect(maneuversService.updateFlags).toHaveBeenCalled();
  });

  it('changeConsignmentFlags option 2', () => {
    component.data = consignmentsGroupListMocks;
    spyOn(maneuversService, 'updateFlags').and.returnValue(of(true));
    component.changeConsignmentFlags(consignmentsGroupListMocks[0], 2);
    expect(maneuversService.updateFlags).toHaveBeenCalled();
  });

  it('changeConsignmentFlags option 3', () => {
    component.data = consignmentsGroupListMocks;
    spyOn(maneuversService, 'updateFlags').and.returnValue(of(true));
    component.changeConsignmentFlags(consignmentsGroupListMocks[0], 3);
    expect(maneuversService.updateFlags).toHaveBeenCalled();
  });

  it('should test service when the service return error', () => {
    spyOn(maneuversService, 'updateFlags').and.returnValue(throwError({ status: 404, error: { msg: 'ERROR TEST' } }));
    component.updateFieldsOfConsignmentImpact({});
    expect(maneuversService.updateFlags).toHaveBeenCalled();
  });

  it('should enable button for pre authorization flows', () => {
    let flows = flowsMock.slice();
    component.enablePreAuthorization(flows);
    expect(component.enableRowPreAuthorization).toBeTruthy();
  });

  it('should pre authorization all flows of the consignment', () => {
    let consignment = dataConsignamet.loadConsignamentMock().slice()[1];
    spyOn(flowService, 'updatePreauthorizationByAction').and.returnValue(Promise.resolve());
    spyOn(maneuversService, 'updateFlags').and.returnValue(of(true));
    component.preAuthorizationFlowsByConsigment(consignment, 'Todas Informadas');
    expect(maneuversService.updateFlags).toHaveBeenCalled();
  });

  it('should pre authorization all flows of the consignment', () => {
    let consignment = dataConsignamet.loadConsignamentMock().slice()[1];
    spyOn(flowService, 'updatePreauthorizationByAction').and.returnValue(Promise.resolve());
    component.preAuthorizationFlowsByConsigment(consignment, 'Ninguna');
    expect(flowService.updatePreauthorizationByAction).toHaveBeenCalled();
  });

  it('should not pre authorization all flows of the consignment', () => {
    let consignment = dataConsignamet.loadConsignamentMock().slice()[1];
    spyOn(flowService, 'updatePreauthorizationByAction').and.returnValue(Promise.reject({ status: 400 }));
    component.preAuthorizationFlowsByConsigment(consignment, 'Ninguna');
    expect(flowService.updatePreauthorizationByAction).toHaveBeenCalled();
  });

  // it('validateConsignmentForChangeState', () => {
  //   spyOn(component, 'errorMessageWhenChangeState');
  //   component.data = consignmentsGroupListMocks.slice();
  //   component.isReplicate = true;
  //   component.model = new ConsignacionesModel();
  //   component.model.ActualStatusId = "EnEjecucion";
  //   component.model.CauseRealEndDateChangeId = undefined;
  //   component.model.CauseStatusChangeId = "EA4F8B43-32FA-4268-8D95-C5B4EA5C3B6E";
  //   component.model.Consecutive = 'C0180057';
  //   component.model.Id = 'C0180057';
  //   component.model.NewStatusId = "Ejecutada";
  //   component.model.RealEndDate = "2021-04-08T23:59:00";
  //   component.model.StatusChangeDate = "2021-03-10T00:36:00";
  //   component.model.StatusChangeObservation = null;
  //   component.validateConsignmentForChangeState(component.model);
  //   expect(component.errorMessageWhenChangeState).toHaveBeenCalled();
  // });

  it('searchByDate', () => {
    component.editReceleListener = function () { component.data = []; }
    component.editConsigmentModeListener = function () { component.data = []; }
    component.dateModeListener = function () { component.realTimeResult = "01/01/2020"; }
    component.multiselect = jasmine.createSpyObj('multiselect', ['addTwoWay']);
    component.multiselect.value = [];
    component.searchByDate(moment().toDate());
    expect(component.dateRealTime).toBeDefined();
  })

  it('changeLevelImpactEvent', () => {
    component.date = moment().format('YYYY-MM-DD');
    component.data = dataConsignametFlows.loadConsignamentMock().slice();
    let dataUpdate = dataConsignametFlows.loadConsignamentMock().slice()[0];
    spyOn(maneuversService, 'updateConsignmentImpact').and.returnValue(Promise.resolve());
    component.changeLevelImpactEvent(dataUpdate);
    expect(maneuversService.updateConsignmentImpact).toHaveBeenCalled();
  })

  it('should test service when return for the catch', () => {
    spyOn(maneuversService, 'updateConsignmentImpact').and.returnValue(Promise.reject({ status: 400 }));
    component.UpdateImpactOperativeLevel({});
    expect(maneuversService.updateConsignmentImpact).toHaveBeenCalled();
  });

  it("should show affectatios view", () => {
    component.showAffectations = jasmine.createSpyObj('showAffectations', ['affectationsView']);
    component.showAffectations.grid = jasmine.createSpyObj('component.showAffectations.grid', ['clearFiltering', 'filterByColumn']);
    component.showAffectations.affectationsView = () => { };
    component.showAffectationsView = false;
    component.showAffectations.affectationscopy = dataConsignametFlows.loadAffectationsView().slice();
    component.definedShowComponent();
    expect(component.showAffectationsView).toBeTruthy();
  });

  it('should test changeReplicate method', () => {
    component.isReplicate = false;
    component.changeReplicate();
    expect(component.isReplicate).toBeTruthy();
  });

  it('should test openAffectationEmit method', () => {
    component.data = dataConsignamet.loadConsignamentMock().slice();
    let args = [{consignmentId: '1'}, {consignmentId: 'C0176764'}]
    spyOn(maneuversService, 'get').and.returnValue(Promise.resolve(dataConsignamet.loadConsignamentMock().slice()));
    component.counterAddedList = 0;
    component.consigmentIdAddedList = [];
    component.utilsSecuences.maneuverSecuence = () => {};
    component.utilsSecuences.asignationStructFlag = () => {};
    component.grid = jasmine.createSpyObj('grid', ['clearFiltering', 'searchSettings'])
    component.modalOpenAffectationsComponent = jasmine.createSpyObj('modalOpenAffectationsComponent', ['closeModal'])
    component.openAffectationEmit(args);
    expect(maneuversService.get).toHaveBeenCalled();
  });

  it('should test the service when this return for the catch', () => {
    spyOn(maneuversService, 'get').and.returnValue(Promise.reject({status: 400}));
    component.getOpenAfectationsAddedConsigments('');
    expect(maneuversService.get).toHaveBeenCalled();
  }); 

  it('edit in real time the data in the grid maneuvers when update a flow from action time registry', () => {
    const serviceSignal: SignalRService = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback(component.data);
    }       
    component.dateRealTime = component.realTimeResult = "01/01/2020";
    component.data = dataConsignamet.loadConsignamentMock().slice();
    component.showAffectations = jasmine.createSpyObj('showAffectations', ['affectationsView']);
    component.showAffectations.affectationsView = () => { };
    component.editManeuverModeListener(editManeuverModeListener);
    expect(component.data[1].flows[0].flowStatusName).toEqual("En Ejecución");
  });

  it('initImpact', () => {
    component.data = dataConsignamet.loadConsignamentMock().slice();
    component.$initConsignmentImpact = jasmine.createSpyObj(InitConsignmentImpactComponent, ['showNotification']);
    component.date = moment().format("DD/MM/YYYY");
    component.initImpact(true);
    expect(component.$initConsignmentImpact.showNotification).toHaveBeenCalled();
  }); 

  it('updateSuspension', () => {
    component.$suspensionModal = jasmine.createSpyObj(SuspensionModalComponent, ['showModal']);
    component.date = moment().format("DD/MM/YYYY");
    component.updateSuspension({},component.date);
    expect(component.$suspensionModal.showModal).toHaveBeenCalled();
  }); 

  it('showModalRecele', () => {
    component.$receleModal = jasmine.createSpyObj(ModalFilesReceleComponent, ['showModal']);
    component.date = moment().format("DD/MM/YYYY");
    component.showModalRecele();
    expect(component.$receleModal.showModal).toHaveBeenCalled();
  }); 
  /*
  it('validateDisableDateRealEnd', () => {
    component.user = userLogginMock.loadUserLogginMock();
    component.data = dataConsignamet.loadConsignamentMock().slice();
    component.data[0].realStartDate = new Date();
    const result = component.validateDisableDateRealEnd(0);
    expect(result).toBeTruthy();
  });
  it('validateDisableDateRealEnd with affectation', () => {
    component.user = userLogginMock.loadUserLogginMock();
    component.data = dataConsignamet.loadConsignamentMock().slice();
    component.data[0].realStartDate = new Date();
    component.data[0].elementId = 'prueba';
    component.data[0].affectations[0].elementId = 'prueba';
    component.date = '2023-06-15';
    component.data[0].affectations[0].realEndDate = component.date;
    const result = component.validateDisableDateRealEnd(0);
    expect(result).toBeTruthy();
  });*/

  it('should test asociationGroupAutomaticRequestConfirmation method', () => {
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve({ value: true }));    
    component.asociationGroupAutomatic = () => {}
    spyOn(component, 'asociationGroupAutomatic');
    component.asociationGroupAutomaticRequestConfirmation();
    expect(component).toBeTruthy();
  });

  it('should test classifyOperationalImpactRequestConfirmation method', () => {
    spyOn(sioAlertService, 'alert').and.returnValue(Promise.resolve({ value: true }));    
    component.classifyOperationalImpact = () => {}
    spyOn(component, 'classifyOperationalImpact');
    component.classifyOperationalImpactRequestConfirmation();
    expect(component).toBeTruthy();
  });
  it('should valid timeValid', () => {

    let result = component.timeValid(new Date('2024-02-01'), new Date('2024-01-01'))
    expect(result).toBe(false);
  });

  it('should changeStartRealDateElement', () => {
    component.changeStartRealDateElement(null)
    expect(component.disabledButtonSaveModalDates).toBe(true);
  });

});

describe('LocalStorage ManeuversComponent', () => {

  beforeAll(() => {
    let store = {};
    const mockLocalStorage = {
      getItem: (key: string): string => {
        return key in store ? store[key] : null;
      },
      setItem: (key: string, value: string) => {
        store[key] = `${value}`;
      },
      removeItem: (key: string) => {
        delete store[key];
      },
      clear: () => {
        store = {};
      }
    };

    spyOn(localStorage, 'getItem')
      .and.callFake(mockLocalStorage.getItem);
    spyOn(localStorage, 'setItem')
      .and.callFake(mockLocalStorage.setItem);
    spyOn(localStorage, 'removeItem')
      .and.callFake(mockLocalStorage.removeItem);
    spyOn(localStorage, 'clear')
      .and.callFake(mockLocalStorage.clear);

  });

  it('should set an value filter variable', () => {
    localStorage.setItem('TempFilter', '07/29/2020');
    expect(localStorage.getItem('TempFilter')).toBe('07/29/2020');
  });

});
