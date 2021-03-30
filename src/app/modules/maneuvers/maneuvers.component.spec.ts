import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ManeuversComponent } from './maneuvers.component'
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA, inject } from '@angular/core';
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { ConvertDateFormatPipe, ReplacePipe } from 'src/app/pipe/consignments.pipe';
import { FormBuilder} from '@angular/forms';
import { ConsignacionesService } from 'src/app/api/services/sio/consignaciones.service';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { AffecttionsService } from 'src/app/api/services/sio/affectations.service';
import { HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { FlowService } from 'src/app/api/services/sio/flow.service';
import { ClockServiceEvent } from 'src/app/events/clock.service.Event';
import { DateTimeServiceEvent } from 'src/app/events/datetime.service.Event';
import { of } from 'rxjs';
import { DatePipe } from '@angular/common';
import { DragManeuverServiceEvent } from 'src/app/events/drag-maneuver.service.Event';
import { SessionStorageService } from 'src/app/api/services/session-storage.service';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { SignalRService } from 'src/app/events/signalr.service';
import { dataWithValueMockEditListener, dataWithValueMockEditListenerTwo, maneuversMocksService } from '@mocks/maneuversMocks';
import 'jquery-ui-dist/jquery-ui';
import { TypeValuesServiceMock } from '@mocks/servicesMock/typeValuesServiceMock';
import { FlowServiceMock } from '@mocks/servicesMock/flowServiceMock';
import { ConsignamentsMocks } from '@mocks/consignmentsMocks';
import { UserMocks } from '@mocks/userLogginMock';
import { SignalrRecelePI } from 'src/app/events/signalrRecelePI.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ConsignacionesModel } from 'src/app/model/consignaciones.model';
import utils from 'src/app/utils/utils';
import { AffectationModel } from 'src/app/model/Affectations.model';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { ConsignmentFilterModel } from 'src/app/model/ConsignmentFilter.model';
import UtilsSecuences from 'src/app/utils/utilsSecuences';
import { ConsigmentGroupsModel } from 'src/app/model/consignmentGroups.model';
import { OperativeImpactLevelModel } from 'src/app/model/operativeImpactLevel.model';
import { TypeValuesModel } from 'src/app/model/type-values.model';
import { Router } from '@angular/router';
import { FlowModel } from 'src/app/model/Flow.model';
import { objectPermissionsMock } from '@mocks/authMock';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';

require('jquery-ui-dist/jquery-ui');
const $ = require('jquery');
class ConsignacionesServiceHub {
  setOperationalImpact(date: any): Promise<any> {
    return new Promise((resolve) => {
      return resolve("ok");
    });
  }
}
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
  let typeValuesService: TypeValuesService;
  let maneuversService: ManeuversService;
  let auth: AuthenticationService;
  let flowService: FlowService;
  let sioAlertService: SioAlertService;
  let loading: LoadingScreenService;
  let consignacionesService: ConsignacionesService;
  let router: Router;
  const formBuilder: FormBuilder = new FormBuilder();

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [
        RouterTestingModule,
        HttpModule,
        HttpClientTestingModule
      ],
      declarations: [
        ManeuversComponent,
        AssetUrlPipe,
        ConvertDateFormatPipe,
        ReplacePipe,
      ],
      providers: [
        { provide: ConsignacionesService, useClass: ConsignacionesServiceHub },
        { provide: TypeValuesService, useClass: TypeValuesServiceMock },
        { provide: FlowService, useClass: FlowServiceMock },
        { provide: DateTimeServiceEvent, useClass: DateTimeServiceEventHub },
        {provide:SignalRService, useClass:SignalRService},
        ManeuversService,
        TypeValuesService,
        FlowService,
        LoadingScreenService,
        SioAlertService,
        SignalRService,
        DragManeuverServiceEvent,
        ManeuversService,
        SessionStorageService,
        SignalrRecelePI,
        AuthenticationService,
        AffecttionsService,
        FormBuilder,
        ClockServiceEvent,
        DatePipe,
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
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
    typeValuesService = TestBed.get(TypeValuesService);
    maneuversService = TestBed.get(ManeuversService);
    auth = TestBed.get(AuthenticationService);
    flowService = TestBed.get(FlowService);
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
  });

  it('should create component of maneuvers', () => {
    fixture = TestBed.createComponent(ManeuversComponent);
    component = fixture.componentInstance;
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
    component.editConsigmentListener(dataConsignamet.loadEditConsignamentMock());
    expect(component.data[0]).toEqual(dataConsignamet.loadEditConsignamentMock()[0]);
  });

  it('edit in real time the data of affetations in grid manneuvers', () => {
    const serviceSignal: SignalRService = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback(component.data);
    }
    component.data = dataWithValueMockEditListenerTwo.value;
    component.editAffectationListener(dataWithValueMockEditListener);
    expect(component.data[0]).toEqual(dataWithValueMockEditListenerTwo.value[0]);
  });

  it('edit in real time the data in the grid maneuvers with variable -> consignmentSend.value', () => {
    const serviceSignal: SignalRService = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback(component.data);
    }
    component.dateRealTime = component.realTimeResult = "01/01/2020";
    component.data = dataConsignamet.loadConsignamentMock().slice();
    component.editConsigmentModeListener(dataConsignamet.loadEditConsignamentMock());
    expect(component.data[0]).toEqual(dataWithValueMockEditListener.value[0]);
  });

  it('edit in real time the data in the grid maneuvers with variable -> consignmentSend', () => {
    const serviceSignal: SignalRService = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback(component.data);
    }
    component.dateRealTime = component.realTimeResult = "01/01/2020";
    component.data = dataConsignamet.loadConsignamentMock().slice();
    component.editConsigmentModeListener(dataConsignamet.loadConsignamentMock());
    expect(component.data[0]).toEqual(dataWithValueMockEditListener.value[0]);
  });

  it('edit in real time the data in the grid maneuvers when this.realTimeResult != this.dateRealTime', () => {
    const serviceSignal: SignalRService = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback(component.data);
    }
    component.dateRealTime = component.realTimeResult = "01/01/2020";
    component.data = dataConsignamet.loadConsignamentMock().slice();
    component.editConsigmentModeListener({value: dataConsignamet.loadConsignamentMock().slice()});
    expect(component.data[0]).toEqual(dataWithValueMockEditListener.value[0]);
  });

  it('validate data in fiel aditionalInfo in grid affectation', () => {
    let event = {
      "data": dataConsignamet.loadConsignamentMock()[0],
      "childGrid": null,
      "name": "mock"
    };
    component.getElementsByConsignmentId(event);
    expect(component.detail[0].additionalDetail).toBeDefined();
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
  it('Should defined consignmentImpact', () => {
    let consignmentMock = dataConsignametFlows.loadConsignamentMock().slice();
    component.data = consignmentMock;
    component.openLockedAuthorization(consignmentMock[0]);
    expect(component.consignmentImpact).toBeDefined();
    fixture.destroy();
  });
  it('Change flag authomatization', () => {
    component.consignmentImpact.lockedAuthorization = false;
    component.QuestionThree();
    expect(component.consignmentImpact.lockedAuthorization).toBeTruthy();
  });
  it('Change flag operativeImpact', () => {
    component.consignmentImpact.operativeImpact = false;
    component.QuestionOne();
    expect(component.consignmentImpact.operativeImpact).toBeTruthy();
  });

  it('Should test then of ngOnInit services', () => {
    const promise = Promise.resolve([{ id: "1" }])
    spyOn(typeValuesService, 'gettypes').and.returnValue(promise)
    component.ngOnInit();
    expect(typeValuesService.gettypes).toHaveBeenCalled();
  })

  it('Should call maneuverService', () => {
    spyOn(maneuversService, 'getGroupsConsigment').and.returnValue(Promise.resolve([{ id: "1" }]))
    component.ngOnInit();
    expect(maneuversService.getGroupsConsigment).toHaveBeenCalled();
  })

  it('Should call maneuverService when flowGroupConsecutive is not null', () => {
    const data = [
      {
        id: "00000000-0000-0000-0000-000000000000",
        consignmentId: null,
        date: "0001-01-01T00:00:00",
        groupNumber: 1,
        flowGroupConsecutive: 1
      }
    ]
    spyOn(maneuversService, 'getGroupsConsigment').and.returnValue(Promise.resolve(data))
    component.ngOnInit();
    expect(maneuversService.getGroupsConsigment).toHaveBeenCalled();
  })

  it('Should call maneuverService', () => {
    spyOn(maneuversService, 'getGroupsConsigment').and.returnValue(Promise.resolve([{ id: "1" }]))
    spyOn(auth, 'hasUserPermissions').and.returnValue(true)
    spyOn(component, 'searchConsignments');
    component.ngOnInit();
    expect(component.searchConsignments).toHaveBeenCalled();
  })

  it('Should test ngAfterViewInit', () => {
    component.editConsigmentModeListener = function () { component.data = []; }
    component.editedFromFlow = function (arg) { return }
    const serviceSignal: SignalRService = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback('foo');
    }
    const signalrRecelePI: SignalrRecelePI = TestBed.get(SignalrRecelePI);
    signalrRecelePI.broadCastListener = function (any, callback, component) {
      callback('foo');
    }
    component.recomendationsPiModeListener = () => component.data = []
    component.dateModeListener = function () { component.realTimeResult = "01/01/2020"; }
    component.editConsigmentListener = function () { component.data = []; }
    component.editAffectationListener = function () { component.data = []; }
    component.editConsigmentModeListener = function () { component.data = []; }
    component.ngAfterViewInit();
    component.recomendationsPiModeListener = () => component.data = [];
    expect(component.childtemplateEndDate.elementRef.nativeElement.propName &&
      component.childtemplateEndDate.elementRef.nativeElement.propName &&
      component.childtemplateFlag.elementRef.nativeElement.propName &&
      component.childtemplateFlagEnd.elementRef.nativeElement.propName).toEqual('template')
  })

  it('Should test searchByConsecutive', () => {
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
    expect(component.filterByConsigments.Consecutive).toEqual('123456')
  })

  it('Should call toolbarClick', () => {
    let args;
    args = {item:{
      id:'excelexport'
    }}
    args.item.id = 'excelexport'
    const childComponent = jasmine.createSpyObj('GridComponent', ['excelExport']);
    component.grid = childComponent;
    component.toolbarClick(args);
    expect(component.grid.excelExport).toHaveBeenCalled()
  })

  it('Should set cardFilterCollapsed', () => {
    component.cardFiltersCollapsed = true;
    component.collapseCardFilter();
    expect(component.cardFiltersCollapsed).toBeFalsy();
  })

  it('Should test changeData', () => {
    component.changeData = true;
    spyOn(component,'searchConsignments')
    component.changeAfectationOcult();
    expect(component.changeData).toBeFalsy();
    expect(component.searchConsignments).toHaveBeenCalled();
  })

  it('Should set empty file.nativeElement.value', () => {
    component.onFileRemove();
    expect(component.file.nativeElement.value).toEqual('')
  })

  it('Should test chevron',() => {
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

  it('Should call flowService', () => {
    spyOn(flowService,'getFlowByIdConsignment').and.returnValue(true)
    component.getFlowsByIdConsignment('123');
    expect(flowService.getFlowByIdConsignment).toHaveBeenCalled();
  })

  it('Should set recele true', () => {
    component.QuestionTwo({checked:true});
    expect(component.consignmentImpact.recele).toBeTruthy();
  })

  it('Should call changeReceleOrOperativeImpact from updateRecele',() => {
    spyOn(component,'changeReceleOrOperativeImpact');
    component.updateRecele();
    expect(component.changeReceleOrOperativeImpact).toHaveBeenCalled();
  })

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
    spyOn(component,'setDataRealtime');
    component.data =  [{consecutive:'123', flows:[]},{consecutive:'987', flows:[]}]
    const consignmentSend = [{consecutive:'123', flows:[]},{consecutive:'321', flows:[]}]
    component.editedFromFlow(consignmentSend);
    expect(component.setDataRealtime).toHaveBeenCalled();
  })

  it('Should call editFromFlow', () => {
    spyOn(component,'setDataRealtime');
    component.data =  [{consecutive:'123', flows:[{id:'1'},{id:'2'}]},{consecutive:'987', flows:[{id:'3'},{id:'4'}]}]
    const consignmentSend = [{consecutive:'123', flows:[{id:'11'}]},{consecutive:'321', flows:[{id:'33'}]}]
    component.editedFromFlow(consignmentSend);
    expect(component.data[0].flows[0].id).toEqual('11');
    expect(component.data[1].flows[1].id).toEqual('4');
  })

  it('Should return flows', () => {
    const data = [{flows:[{flowId:'1'},{flowId:'2'}]}]
    const flows = [{flowId:'1'}]
    component.data = data;
    const result = component.updateDataFlowConsignment(0,flows);
    expect(result.length).toEqual(2)
  })

  it('Should set date from callManeuversSecuence with seconds in 0', () => {
    const date = '01/01/2020 00:1:00';
    spyOn(component,'maneuverSecuence');
    component.callManeuverSecuence(date);
    expect(component.maneuverSecuence).toHaveBeenCalled();
  })

  it('Should set date from callManeuversSecuence with seconds and minutes in 0', () => {
    const date = '01/01/2020 00:00:00';
    spyOn(component,'getReceleConsignmet');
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
    spyOn(flowService,'getRecommendationsByConsignmentByDate').and.callThrough();
    component.data = [{consecutive:'1'},{consecutive:'2'}];
    component.getReceleConsignmet();
    expect(flowService.getRecommendationsByConsignmentByDate).toHaveBeenCalled();
  })

  it('Should test searchByFilters',() => {
    component.consigmentsFilter.ScheduledStartDate = null;
    component.model.ScheduledStartDate = '01/01/2020 00:00';
    component.consigmentsFilter.ActualStatusIds = null;
    component.searchConsignments = () => {}
    component.searchByFilters();
    expect(component.consigmentsFilter.ScheduledStartDate).toEqual('01/01/2020 00:00');
    expect(component.consigmentsFilter.ActualStatusIds).toBeNull();
  })

  it('Should test searchByFilters with data different to null',() => {
    component.consigmentsFilter.ScheduledStartDate = '02/01/2020 00:00';
    component.model.ScheduledStartDate = '01/01/2020 00:00';
    component.consigmentsFilter.ActualStatusIds = ['123'];
    component.searchConsignments = () => {}
    component.searchByFilters();
    expect(component.consigmentsFilter.ScheduledStartDate).toEqual('02/01/2020 00:00');
    expect(component.consigmentsFilter.ActualStatusIds[0]).toEqual('123');
  })

  it('Should test openCalendarStartRealDate', () => {
    const data = {consecutive:'1', CauseRealStartDateChangeId:'123'}
    component.data = [
      {consecutive:'1', 
      realStartDate:'01/01/2020', 
      scheduledStartDate:'01/01/2020',
      flagStartColor:'red', 
      causeRealStartDateChangeId:'12345',
      id:'12',
      realEndDate:'01/01/2020', 
      affectations:[],
      actualStatusId:'1234556',
      causeStatusChangeId:'111',
      statusChangeDate:'999',
      statusChangeObservation:'asdf'
    }];

    component.openCalendarStartRealDate(data)
    expect(component.model.Id).toEqual('12');
  })

  it('Should test affectations', () => {
    const data = {consecutive:'1', CauseRealStartDateChangeId:'123'}
    component.datesStartAffectation = []
    component.data = [
      {consecutive:'1', 
      realStartDate:'01/01/2020', 
      scheduledStartDate:'01/01/2020',
      flagStartColor:'red', 
      causeRealStartDateChangeId:'12345',
      id:'12',
      realEndDate:'01/01/2020', 
      affectations:[{realStartDate:'01/02/2020'}],
      actualStatusId:'1234556',
      causeStatusChangeId:'111',
      statusChangeDate:'999',
      statusChangeObservation:'asdf'
    }];

    component.openCalendarStartRealDate(data)
    expect(component.datesStartAffectation.length).toEqual(1)
  })

  it('Should test affectations with realStartDate null', () => {
    const data = {consecutive:'1', causeRealStartDateChangeId:'123'}
    component.datesStartAffectation = []
    component.data = [
      {consecutive:'1', 
      realStartDate: null, 
      scheduledStartDate:'01/01/2020',
      flagStartColor:'red', 
      causeRealStartDateChangeId:'12345',
      id:'12',
      realEndDate:'01/01/2020', 
      affectations:[{realStartDate:'01/02/2020'}],
      actualStatusId:'1234556',
      causeStatusChangeId:'111',
      statusChangeDate:'999',
      statusChangeObservation:'asdf'
    }];

    component.openCalendarStartRealDate(data)
    expect(component.datesStartAffectation[0]).toEqual('01/02/2020')
  })

  it('Should test openCalenderStartRealDateElement', () => {
    const data = {consecutive:'1', CauseRealStartDateChangeId:'123', idAffectation:'33', id:'1'}
    component.datesStartAffectation = []
    component.data = [
      {consecutive:'1', 
      realStartDate:'01/01/2020', 
      scheduledStartDate:'01/01/2020',
      flagStartColor:'red', 
      causeRealStartDateChangeId:'12345',
      Id:'12',
      realEndDate:'01/01/2020', 
      affectations:[{realStartDate:'01/02/2020', id:'33'}],
      actualStatusId:'1234556',
      causeStatusChangeId:'111',
      statusChangeDate:'999',
      statusChangeObservation:'asdf'
    }];
    component.openCalendarStartRealDateElement(data);
    expect(component.model.Id).toEqual('12');
  })

  it('Should test openCalenderStartRealDateElement realStartDate null', () => {
    const data = {consecutive:'1', CauseRealStartDateChangeId:'123', idAffectation:'33', id:'1'}
    component.datesStartAffectation = []
    component.data = [
      {consecutive:'1', 
      realStartDate:'01/01/2020', 
      scheduledStartDate:'01/01/2020',
      flagStartColor:'red', 
      causeRealStartDateChangeId:'12345',
      Id:'12',
      realEndDate:'01/01/2020', 
      affectations:[{realStartDate:null, id:'33'}],
      actualStatusId:'1234556',
      causeStatusChangeId:'111',
      statusChangeDate:'999',
      statusChangeObservation:'asdf'
    }];
    component.openCalendarStartRealDateElement(data);
    expect(component.model.Id).toEqual('12');
  })

  it('Should test openCalendarEndRealDate', () => {
    const data = {consecutive:'1', CauseRealStartDateChangeId:'123', idAffectation:'33', id:'1'}
    component.datesStartAffectation = []
    component.data = [
      {consecutive:'1', 
      realStartDate:'01/01/2020', 
      scheduledStartDate:'01/01/2020',
      flagStartColor:'red', 
      causeRealStartDateChangeId:'12345',
      id:'12',
      realEndDate:'01/01/2020', 
      affectations:[{realStartDate:null, id:'33'}],
      actualStatusId:'1234556',
      causeStatusChangeId:'111',
      statusChangeDate:'999',
      statusChangeObservation:'asdf'
    }];
    component.openCalendarEndRealDate(data);
    expect(component.model.Id).toEqual('12');
  })

  it('Should test openCalendarEndRealDateElement', () => {
    const data = {consecutive:'1', CauseRealStartDateChangeId:'123', idAffectation:'33', id:'1'}
    component.datesStartAffectation = []
    component.data = [
      {consecutive:'1', 
      realStartDate:'01/01/2020', 
      scheduledStartDate:'01/01/2020',
      flagStartColor:'red', 
      causeRealStartDateChangeId:'12345',
      Id:'12',
      id:'12',
      realEndDate:'01/01/2020', 
      affectations:[{realStartDate:null, id:'33',consignmentId:'12'}],
      actualStatusId:'1234556',
      causeStatusChangeId:'111',
      statusChangeDate:'999',
      statusChangeObservation:'asdf'
    }];
    component.openCalendarEndRealDateElement(data);
    expect(component.model.Id).toEqual('12');
  })

  it('Should set statusChangeDate', () => {
    const event = {value:'12345'}
    component.changeRealEndDateManeuver(event);
    expect(component.model.StatusChangeDate).toEqual('12345')
  })

  it('Should test changeStartDateCause',() => {
    const event = {
      itemData:{id:'1'}
    }
    component.changeStartDateCause(event);
    expect(component.model.CauseRealStartDateChangeId).toEqual('1')
  })

  it('Should test changeStartDateCause and set null',() => {
    const event = {
      itemData:null
    }
    component.changeStartDateCause(event);
    expect(component.model.CauseRealStartDateChangeId).toEqual('')
  })

  it('Should test changeEndDateCause',() => {
    const event = {
      itemData:{id:'1'}
    }
    component.changeEndDateCause(event);
    expect(component.model.CauseRealEndDateChangeId).toEqual('1')
  })

  it('Should test changeEndDateCause and set null',() => {
    const event = {
      itemData:null
    }
    component.changeEndDateCause(event);
    expect(component.model.CauseRealEndDateChangeId).toEqual('')
  })

  it('Should test changeAuthorizationOrLevelImpact',() => {
    const type = 1;
    const data = {}
    spyOn(component,'openLockedAuthorization')
    spyOn(component,'updateOperativeLevelImpact')
    spyOn(component,'QuestionThree')
    spyOn(component,'QuestionOne')
    component.changeAutorizationOrLevelImpact(data,type)
    expect(component.QuestionThree).toHaveBeenCalled();
  })

  it('Should test changeAuthorizationOrLevelImpact call questionOne',() => {
    const type = 2;
    const data = {}
    spyOn(component,'openLockedAuthorization')
    spyOn(component,'updateOperativeLevelImpact')
    spyOn(component,'QuestionThree')
    spyOn(component,'QuestionOne')
    component.changeAutorizationOrLevelImpact(data,type)
    expect(component.QuestionOne).toHaveBeenCalled();
  })

  it('Should test openLevelImpact', () => {
    const data = {id:'12',consecutive:'1'};
    component.data = [
      {consecutive:'1', 
      realStartDate:'01/01/2020', 
      scheduledStartDate:'01/01/2020',
      flagStartColor:'red', 
      causeRealStartDateChangeId:'12345',
      id:'12',
      realEndDate:'01/01/2020', 
      affectations:[{realStartDate:null, id:'33',consignmentId:'12'}],
      actualStatusId:'1234556',
      causeStatusChangeId:'111',
      statusChangeDate:'999',
      statusChangeObservation:'asdf',
      levelImpactId:'asdf'
    }];
    component.openLevelImpact(data)
    expect(component.model.Id).toEqual('12')
    expect(component.model.Consecutive).toEqual('1')
    expect(component.levelImpactValue).toEqual('asdf')
  })

  it('Should test openActualStatus and set statusCauseValue', () => {
    component.formModalCauseStatus = formBuilder.group({
      observation: ['']
    });

    const data = {actualStatusId:'asdf', causeRealStartDateChangeId:'pp',actualStatus:{},id:'123',consecutive:'5'}
    component.data = [
      {consecutive:'1', 
      realStartDate:'01/01/2020', 
      scheduledStartDate:'01/01/2020',
      flagStartColor:'red', 
      causeRealStartDateChangeId:'12345',
      id:'123',
      actualStatus:{id:'oi'},
      realEndDate:'01/01/2020', 
      affectations:[{realStartDate:null, id:'33',consignmentId:'12'}],
      actualStatusId:'1234556',
      causeStatusChangeId:null,
      statusChangeDate:'999',
      statusChangeObservation:'asdf',
      levelImpactId:'asdf'
    }];
    component.openActualStatus(data);
    expect(component.statusCauseValue).toEqual('7e3c24fc-2356-4325-8a78-88c043723ad9')
  })

  it('Should test openActualStatus', () => {
    component.formModalCauseStatus = formBuilder.group({
      observation: ['']
    });

    const data = {actualStatusId:'asdf', causeRealStartDateChangeId:'pp',actualStatus:{},id:'123',consecutive:'5'}
    component.data = [
      {consecutive:'1', 
      realStartDate:'01/01/2020', 
      scheduledStartDate:'01/01/2020',
      flagStartColor:'red', 
      causeRealStartDateChangeId:'12345',
      id:'123',
      realEndDate:'01/01/2020', 
      affectations:[{realStartDate:null, id:'33',consignmentId:'12'}],
      actualStatusId:'1234556',
      causeStatusChangeId:'111',
      statusChangeDate:'999',
      statusChangeObservation:'asdf',
      levelImpactId:'asdf',
      actualStatus: {id:'1234567'}
    }];
    component.openActualStatus(data);
    expect(component.statusCauseValue).toEqual('111')
  })

  it('Should test changeStartRealDate', () => {
    const event = '2016-09-01T07:15:00';
    component.utils = new utils();
    component.model = new ConsignacionesModel();
    component.model.RealStartDate = '2016-09-01T07:15:00';
    component.utils.convertStringDateToEpochTime = () => { return 99999999}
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
    component.utils.convertStringDateToEpochTime = () => { return 99999999}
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
    component.utils.convertStringDateToEpochTime = () => { return 99999999}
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
    component.utils.convertStringDateToEpochTime = () => { return 99999999}
    component.model.RealEndDate = '2014-09-01T07:15:00';
    component.model.ScheduledStartDate = '01/01/2020 00:00';
    component.model.ScheduledEndDate = '2016-09-01T07:15:00';
    component.changeStartRealDateElement(event);
    expect(component.showAlert3).toBeFalsy();
  })

  it('Should test changeStartDateStatusElement', () => {
    const event = {itemData:{id:'1'}}
    component.changeStartDateStatusElement(event);
    expect(component.affectations.CauseRealStartDateChangeId).toEqual('1')
  })

  it('Should test changeStartDateStatusElement null', () => {
    const event = {itemData:null}
    component.changeStartDateStatusElement(event);
    expect(component.affectations.CauseRealStartDateChangeId).toEqual('')
  })

  it('Should test changeEndDateStatusElement', () => {
    const event = {itemData:{id:'1'}}
    component.changeEndDateStatusElement(event);
    expect(component.affectations.CauseRealEndDateChangeId).toEqual('1')
  })

  it('Should test changeEndDateStatusElement null', () => {
    const event = {itemData:null}
    component.changeEndDateStatusElement(event);
    expect(component.affectations.CauseRealEndDateChangeId).toEqual('')
  })

  it('Should test changeEndRealDate',() => {
    const event = '2016-09-01T07:15:00';
    component.model = new ConsignacionesModel();
    component.model.RealStartDate = '2016-09-01T07:15:00';
    component.model.RealEndDate = '2017-09-01T07:15:00';
    component.changeEndRealDate(event);
    expect(component.showAlert).toBeFalsy();
  })

  it('Should test changeEndRealDate showAlert1 in true',() => {
    const event = '2017-09-01T07:15:00';
    component.utils = new utils();
    component.model = new ConsignacionesModel();
    component.model.RealStartDate = '2015-09-01T07:15:00';
    component.datesEndAffectation = ['2018-09-01T07:15:00']
    component.changeEndRealDate(event);
    expect(component.showAlert1).toBeTruthy();
    expect(component.disabledButtonSaveModalDates ).toBeTruthy();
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
    $.fn.hide = () => {}
    $.fn.modal = () => {}
    spyOn($.fn, 'modal');
    component.hideModals();
    expect($.fn.modal).toHaveBeenCalled();
  })

  it('Should test updateRealStartDate', () => {
    spyOn(component,'saveChangeConsignment')
    component.showAlertdelete = false;
    component.model = new ConsignacionesModel();
    component.model.Consecutive = '123';
    component.model.ActualStatusId = 'asdf';
    component.model.RealStartDate = '2015-09-01T07:15:00';
    component.model.CauseStatusChangeId = 'ppaass';
    component.model.StatusChangeDate = '2015-09-01T07:15:00';
    component.model.StatusChangeObservation = 'test';
    component.updateRealStartDate();
    expect(component.saveChangeConsignment).toHaveBeenCalled();
  })

  it('Should test by else in updateRealStartDate', () => {
    spyOn(component,'saveChangeConsignment')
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
    spyOn(component,'saveChangeConsignment')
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
    spyOn(component,'saveChangeConsignment')
    component.validateConsignmentForChangeState = () => {return true}
    component.showAlertdelete = false;
    component.model = new ConsignacionesModel();
    component.model.Consecutive = '123';
    component.model.ActualStatusId = 'dd';
    component.model.RealStartDate = '2015-09-01T07:15:00';
    component.model.RealEndDate = '2015-09-01T07:15:00';
    component.model.CauseStatusChangeId = 'ppaass';
    component.model.StatusChangeDate = '2015-09-01T07:15:00';
    component.model.StatusChangeObservation = 'test';
    component.updateRealEndDate();
    expect(component.saveChangeConsignment).toHaveBeenCalled();
  })

  it('Should test by else in updateRealEndDate', () => {
    spyOn(component,'saveChangeConsignment')
    component.validateConsignmentForChangeState = () => {return true}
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

  it('Should test updateRealEndDate with showAlertDelete in true', () => {
    spyOn(component,'saveChangeConsignment')
    component.validateConsignmentForChangeState = () => {return true}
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
    component.saveChangeConsignment = (arg) => {id = arg.Consecutive};
    component.model = new ConsignacionesModel();
    component.model.Consecutive = '123';
    component.model.LevelImpactId = '1';
    component.updateLevelImpact()
    expect(id).toEqual('123')
  })

  it('Should test updateActualStatus',() => {
    let id = null
    component.formModalCauseStatus = formBuilder.group({
      observation: ['']
    });
    component.saveChangeConsignment = (arg) => {id = arg.Consecutive}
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
    const event = {itemData:{id:'1'}};
    component.changeLevelImpact(event);
    expect(component.model.LevelImpactId).toEqual('1');
  })

  it('Should call changeReceleOrOperativeImpact', () => {
    spyOn(component,'changeReceleOrOperativeImpact')
    component.updateOperativeLevelImpact();
    expect(component.changeReceleOrOperativeImpact).toHaveBeenCalled();
  })

  it('Should test updateConsignmentGroup', () => {
    const promise = Promise.resolve(true);
    spyOn(maneuversService,'updateGroupConsignment').and.returnValue(promise);
    component.updateConsignmentGroup();
    expect(maneuversService.updateGroupConsignment).toHaveBeenCalled();
  })

  it('Should test updateConsignmentGroup (catch)', () => {
    const promise = Promise.reject(true);
    component.updateConsignmentGroup();
    spyOn(component.sioAlert,'userMessages').and.returnValue(promise => {
      expect(component.sioAlert.userMessages).toHaveBeenCalled();
    });
  })

  it('Should test saveChangeConsignment',() => {
    const arg = new ConsignacionesModel()
    const promise = Promise.resolve(true);
    spyOn(maneuversService,'updateFields').and.returnValue(promise);
    component.saveChangeConsignment(arg);
    expect(maneuversService.updateFields).toHaveBeenCalled();
  })

  it('Should test saveChangeConsignment catch',() => {
    const arg = new ConsignacionesModel()
    const promise = Promise.reject(true);
    component.saveChangeConsignment(arg);
    spyOn(component.sioAlert,'userMessages').and.returnValue(promise => {
      expect(component.sioAlert.userMessages).toHaveBeenCalled();
    });
  })

  it('Should test updateChangeAffectation showAlert4', () => {
    component.affectations.CauseRealStartDateChangeId = null;
    component.showAlertdelete = false;
    component.updateChangeAffectation();
    expect(component.showAlert4).toBeTruthy();
  })

  it('Should test updateChangeAffectation set affectations', () => {
    let result = null
    component.saveChangeAffectation = (arg) => {result = arg.consignmentId }
    component.affectations = new AffectationModel();
    component.id = 1;
    component.affectations.consignmentId = 'c123';
    component.affectations.RealStartDate = '01/01/2020';
    component.affectations.CauseRealEndDateChangeId = '123';
    component.affectations.removeRealStartDate = undefined;
    component.showAlertdelete = true;
    component.updateChangeAffectation();
    expect(result).toEqual('c123');
  })

  it('Should test updateChangeAffectation set affectations CauseRealStartDateChangeId  null', () => {
    let result = null
    component.saveChangeAffectation = (arg) => {result = arg.CauseRealStartDateChangeId }
    component.affectations = new AffectationModel();
    component.id = 1;
    component.affectations.consignmentId = 'c123';
    component.affectations.RealStartDate = '01/01/2020';
    component.affectations.CauseRealEndDateChangeId = '123';
    component.affectations.removeRealStartDate = true;
    component.showAlertdelete = true;
    component.updateChangeAffectation();
    expect(result).toBeNull();
  })

  it('Should test updateEndChangeAffectation', () => {
    let result = null
    component.saveChangeAffectation = (arg) => {result = arg.CauseRealStartDateChangeId }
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
    component.saveChangeAffectation = (arg) => {result = arg.RealEndDate }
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
    component.updateEndChangeAffectation();
    expect(result).toEqual('01/01/2020');
  })

  it('Should test updateEndChangeAffectation CauseRealEndDateChangeId', () => {
    let result = null
    component.saveChangeAffectation = (arg) => {result = arg.CauseRealEndDateChangeId }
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
    component.updateEndChangeAffectation();
    expect(result).toBeNull();
  })

  it('Should test saveChangeAffectation',() => {
    const arg = new AffectationModel();
    arg.id = '1122';
    arg.consignmentId = 'c123';
    arg.RealStartDate = '01/01/2020';
    arg.RealEndDate = '01/01/2020';
    component.hideModals = () => {}
    spyOn(component.sioAlert,'userMessages');
    const promise = Promise.resolve(true);
    spyOn(maneuversService, 'updateAffectation').and.returnValue(promise);
    component.saveChangeAffectation(arg)
    expect(maneuversService.updateAffectation).toHaveBeenCalled();
  })

  it('Should test saveChangeAffectation catch',() => {
    const arg = new AffectationModel();
    const promise = Promise.reject(true);
    component.saveChangeAffectation(arg)
    spyOn(maneuversService,'updateAffectation').and.returnValue(promise => {
      expect(component.sioAlert.userMessages).toHaveBeenCalled();
    });
  })

  it('Should test deleteRealStartDate', () => {
    component.model = new ConsignacionesModel();
    component.model.Id = '1'
    component.data = [{consecutive:'1', realEndDate:null}]
    component.dateStartAffTrue = false;
    component.datesStartAffectation = ['2']
    component.deleteRealStartDate();
    expect(component.dateStartAffTrue).toBeTruthy();
  })

  it('Should test deleteRealStartDate showAlertDelete1 true', () => {
    component.model = new ConsignacionesModel();
    component.model.Id = '1'
    component.data = [{consecutive:'1', realEndDate:null}]
    component.dateStartAffTrue = true;
    component.datesStartAffectation = ['2']
    component.deleteRealStartDate();
    expect(component.showAlertdelete1).toBeTruthy();
  })

  it('Should test deleteRealStartDate showAlertDelete true', () => {
    component.dateStartAffTrue = false;
    component.model = new ConsignacionesModel();
    component.model.Id = '1'
    component.data = [{consecutive:'1', realEndDate:null}]
    component.dateStartAffTrue = true;
    component.datesStartAffectation = []
    component.deleteRealStartDate();
    expect(component.showAlertdelete).toBeTruthy();
  })

  it('Should test deleteRealStartDateElement', () => {
    component.data = [{ consecutive:'1', realEndDate:null, affectations:[{id:'2', realEndDate:null}]}]
    component.affectations = new AffectationModel();
    component.affectations.consignmentId = '1';
    component.affectations.id = '2';
    component.deleteRealStartDateElement();
    expect(component.affectations.removeRealStartDate && component.showAlertdelete).toBeTruthy();
  })

  it('Should test deleteRealStartDateElement showAlertDelete1 true', () => {
    component.data = [{consecutive:'1', realEndDate:null, affectations:[{id:'2', realEndDate:'01/01/2020'}]}]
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
    component.data = [{consecutive:'1', realEndDate:'01/01/2020', affectations:[{id:'2', realEndDate:'01/01/2020'}]}]
    component.deleteRealEndDateElement();
    expect(component.affectations.removeRealEndDate).toBeFalsy();
    expect(component.showAlertdelete1).toBeTruthy();
  })

  it('Should test deleteRealEndDateElement realEndDate null', () => {
    component.affectations = new AffectationModel();
    component.affectations.consignmentId = '1';
    component.affectations.id = '1';
    component.data = [{consecutive:'1', realEndDate:null, affectations:[{id:'2', realEndDate:null}]}]
    component.deleteRealEndDateElement();
    expect(component.affectations.removeRealEndDate && component.showAlertdelete).toBeTruthy()
  })

  it('Should test searchConsignments', () => {
    const filterByState = false;
    const promise = Promise.resolve([])
    const childComponent = jasmine.createSpyObj('GridComponent', ['refresh','clearFiltering', 'renderModule']);
    component.grid = childComponent;
    component.grid['searchSettings'] = {key:''};
    component.TempFilter = () => {}
    component.maneuverSecuence = () => {}
    component.utilsSecuences = new UtilsSecuences();
    component.utilsSecuences.listSecuences = () => true
    component.utilsSecuences.asignationStructFlag = () => {}
    component.afectationOcult = () => []
    component.getReceleConsignmet = () => {}
    component.grid.refresh = () => {}
    component.grid.clearFiltering = () => {}
    spyOn(maneuversService, 'get').and.returnValue(promise)
    component.searchConsignments(filterByState)
    expect(maneuversService.get).toHaveBeenCalled();
  })

  it('Should test searchConsignments catch', () => {
    const filterByState = false;
    const promise = Promise.reject('error')
    component.TempFilter = () => {}
    component.maneuverSecuence = () => {}
    component.searchConsignments(filterByState)
    spyOn(maneuversService,'get').and.returnValue(promise => {
      expect(component.sioAlert.userMessages).toHaveBeenCalled();
    });
  })

  it('Should test searchByConsecutive', () => {
    const filterByState = false;
    const promise = Promise.resolve([])
    const childComponent = jasmine.createSpyObj('GridComponent', ['refresh','clearFiltering', 'renderModule']);
    component.grid = childComponent;
    component.grid['searchSettings'] = {key:''};
    spyOn(maneuversService, 'get').and.returnValue(promise)
    component.searchByConsignment(filterByState);
    expect(maneuversService.get).toHaveBeenCalled();
  })

  it('Should test changeSelectGroup',() => {
    let consignment = new ConsigmentGroupsModel();
    consignment.id = '1'
    const event = {itemData:{value:'zxcv',flowGroupConsecutive:consignment}}
    component.consignmentGroup = new ConsigmentGroupsModel();
    component.changeSelectGroup(event);
    expect(component.groupValue).toEqual('zxcv')
    expect(component.consignmentGroup).not.toBeUndefined()
  })

  it('Should test changeSelectGroup itemData null',() => {
    const event = {itemData:null}
    component.consignmentGroup = new ConsigmentGroupsModel();
    component.changeSelectGroup(event);
    expect(component.activeCombo).toBeTruthy();
  })

  it('Should test QuestionOne with opeartiveImpact false', () => {
    component.consignmentImpact = new OperativeImpactLevelModel();
    component.consignmentImpact.operativeImpact = true;
    component.QuestionOne();
    expect(component.consignmentImpact.operativeImpactManually).toBeFalsy()
  })

  it('Should test QuestionThree with lockedAuthorizationManually  false', () => {
    component.consignmentImpact = new OperativeImpactLevelModel();
    component.consignmentImpact.lockedAuthorization = true;
    component.QuestionThree();
    expect(component.consignmentImpact.lockedAuthorization).toBeFalsy()
  })

  it('Should test changeReceleOrOperativeImpact', () => {
    component.consignmentImpact = new OperativeImpactLevelModel();
    let data = null;
    component.utils = new utils();
    spyOn(component,'UpdateImpactOperativeLevel').and.callThrough()
    spyOn(component.utils,'setYearMonthDayInDate');
    component.consignmentImpact.date = '01/01/2020'
    component.changeReceleOrOperativeImpact();
    expect(component.utils.setYearMonthDayInDate).not.toHaveBeenCalled()
  })

  it('Should test changeReceleOrOperativeImpact', () => {
    component.consignmentImpact = new OperativeImpactLevelModel();
    let data = null;
    component.utils = new utils();
    spyOn(component,'UpdateImpactOperativeLevel').and.callThrough()
    spyOn(component.utils,'setYearMonthDayInDate');
    component.consignmentImpact.date = undefined
    component.changeReceleOrOperativeImpact();
    expect(component.utils.setYearMonthDayInDate).toHaveBeenCalled()
  });

  it('Should test service in UpdateImpactOperativeLevel method', () => {
    spyOn(maneuversService,'updateConsignmentImpact').and.returnValue(Promise.resolve([{id:'1'}]));
    component.UpdateImpactOperativeLevel({});
    expect(maneuversService.updateConsignmentImpact).toHaveBeenCalled()
  });

  it('Should test changeCause', () => {
    const event = {itemData:{id:'1'}};
    component.model = new ConsignacionesModel();
    component.changeCause(event);
    expect(component.model.CauseStatusChangeId).toEqual('1')
  })

  it('Should test changeActualStatus', () => {
    const event = {itemData:{id:'1'}};
    component.model = new ConsignacionesModel();
    component.model.ActualStatus = new TypeValuesModel()
    component.changeActualStatus(event);
    expect(component.model.NewStatusId).toEqual('1')
  })

  it('Should test realStartDateConsignationValidation', () => {
    const data = {consignmentImpact:{lockedAuthorization:false}}
    component.data = [{consecutive:1, actualStatus:{value:'EnEjecucion'},realStartDate:'01/01/2020'}]
    component.realStartDateAffectationValidation(data);
    expect(component.realStartDateElementIsOk).toBeTruthy();
  })

  it('Should test realStartDateConsignationValidation realStartDateElementIsOk false', () => {
    const data = {consignmentImpact:{lockedAuthorization:false}}
    component.data = [{consecutive:1, actualStatus:{value:'a'},realStartDate:'01/01/2020'}]
    component.realStartDateAffectationValidation(data);
    expect(component.realStartDateElementIsOk).toBeFalsy();
  })

  it('Should test realEndDateAffectationValidation', () => {
    const data = {consignmentImpact:{lockedAuthorization:false},id:1,idAffectation:2}
    component.data = [{consecutive:1, actualStatus:{value:'EnEjecucion'},realStartDate:'01/01/2020',affectations:[{id:2,realStartDate:'01/01/2020'}]}]
    component.realEndDateAffectationValidation(data);
    expect(component.realEndDateElementIsOk).toBeTruthy();
  })

  it('Should test realEndDateAffectationValidation realEndDateElementIsOk false', () => {
    const data = {consignmentImpact:{lockedAuthorization:false},id:1,idAffectation:2}
    component.data = [{consecutive:1, actualStatus:{value:'x'},realStartDate:'01/01/2020',affectations:[{id:2,realStartDate:'01/01/2020'}]}]
    component.realEndDateAffectationValidation(data);
    expect(component.realEndDateElementIsOk).toBeFalsy();
  })

  it('Should test changeState',() => {
    const event= {value:['a']}
    component.consigmentsFilter = new ConsignmentFilterModel();
    component.changeState(event);
    expect(component.consigmentsFilter.ActualStatusIds[0]).toEqual('a')
  })

  it('Should test saveManeuver', () => {
    const navigateSpy = spyOn(router, 'navigate');
    const promise = Promise.resolve({flow:{id:'1'}})
    const data = {flowConsignmentGroup:{groupNumber:0},id:'1',actualStatus:{id:'22'},};
    component.data = [{flowConsignmentGroup:{groupNumber:'1'}}];
    component.validated = (objectPermissions.loadPermissions()).slice();
    component.getLowerDate = () => {'01/01/2020'}
    component.saveManeuver(data)
    spyOn(flowService,'saveFlow').and.returnValue(promise => {
      expect(navigateSpy).toHaveBeenCalled();
      expect(flowService.saveFlow).toHaveBeenCalled();
    })
  })

  it('Should test saveManeuver when the maneuver will create with approbed state', () => {
    const navigateSpy = spyOn(router, 'navigate');
    const promise = Promise.resolve({flow:{id:'1'}})
    const data = {flowConsignmentGroup:{groupNumber:0},id:'1',actualStatus:{id:'22'},};
    component.data = [{flowConsignmentGroup:{groupNumber:'1'}}];
    component.validated = (objectPermissions.loadPermissions()).slice();
    component.validated['CREAR_MANIOBRA_APROBADA'] = true;
    component.user = userLogginMock.loadUserLogginMock();
    component.getLowerDate = () => {'01/01/2020'}
    component.saveManeuver(data)
    spyOn(flowService,'saveFlow').and.returnValue(promise => {
      expect(navigateSpy).toHaveBeenCalled();
      expect(flowService.saveFlow).toHaveBeenCalled();
    })
  })

  it('Should test getLowerDate', () => {
    const data = [{affectations:[{id:'1',scheduledStartDate:'01/01/2020'},{id:'2',scheduledStartDate:'02/01/2020'},{id:'3',scheduledStartDate:'03/01/2020'}], scheduledStartDate:'01/01/2020'}];
    component.date = '01/01/2020';
    const result = component.getLowerDate(data);
    expect(result).not.toBeNull();
  })

  it('Should test getLowerDate affectation null', () => {
    const data = [{affectations:[{id:'1'}], scheduledStartDate:'01/01/2020'}];
    component.date = '01/01/2010';
    const result = component.getLowerDate(data);
    expect(result).toEqual('01/01/2010');
  })

  it('Should test modalFlows', () => {
    const flows = [new FlowModel()];
    const data = [];
    const consecutive = '123';
    const groupNumber = 1;
    component.modalFlows(flows, data, consecutive, groupNumber);
    expect(component.tittleConsecutive).toEqual(1)
  })

  it('Should test errorMessageWhenChangeState', () => {
    component.errorMessageWhenChangeState(1);
    spyOn(component.sioAlert,'userMessages').and.returnValue(promise => {
      expect(component.sioAlert.userMessages).toHaveBeenCalled();
    });
  })

  it('Should test errorMessageWhenChangeState', () => {
    component.errorMessageWhenChangeState(2);
    spyOn(component.sioAlert,'userMessages').and.returnValue(promise => {
      expect(component.sioAlert.userMessages).toHaveBeenCalled();
    });
  })

  it('Should test errorMessageWhenChangeState', () => {
    component.errorMessageWhenChangeState(3);
    spyOn(component.sioAlert,'userMessages').and.returnValue(promise => {
      expect(component.sioAlert.userMessages).toHaveBeenCalled();
    });
  })

  it('Should test errorMessageWhenChangeState', () => {
    component.errorMessageWhenChangeState(4);
    spyOn(component.sioAlert,'userMessages').and.returnValue(promise => {
      expect(component.sioAlert.userMessages).toHaveBeenCalled();
    });
  })

  it('Should test errorMessageWhenChangeState', () => {
    component.errorMessageWhenChangeState(5);
    spyOn(component.sioAlert,'userMessages').and.returnValue(promise => {
      expect(component.sioAlert.userMessages).toHaveBeenCalled();
    });
  })

  it('Should test errorMessageWhenChangeState', () => {
    component.errorMessageWhenChangeState(6);
    spyOn(component.sioAlert,'userMessages').and.returnValue(promise => {
      expect(component.sioAlert.userMessages).toHaveBeenCalled();
    });
  })

  it('Should test hasPermission', () => {
    spyOn(auth,'hasUserPermissions').and.returnValue(true);
    const result = component.hasPermission('text');
    expect(result).toBeTruthy();
  })

  it('Should test onRender', () => {
    const args = {target:{innerText:'test-test2' ,innerHTML:null}}
    component.onRender(args);
    expect(component.boleanTooltip).toBeTruthy();
  })

  it('Should test onSuccess', () => {
    const args = [{id:'1'}];
    spyOn(loading,'startLoading')
    component.parseExcel = () => {}
    component.onSuccess(args);
    expect(loading.startLoading).toHaveBeenCalled();
  })

  it('Should test asociationGroupAutomatic', () => {
    const promise = Promise.resolve(true)
    component.date = '01/01/2020';
    component.searchConsignments = () => {}
    spyOn(maneuversService,'setGroups').and.returnValue(promise);
    component.asociationGroupAutomatic();
    expect(maneuversService.setGroups).toHaveBeenCalled();
  })

  it('Should test asociationGroupAutomatic catch', () => {
    component.date = '01/01/2020';
    const promise = Promise.reject('error')   
    component.asociationGroupAutomatic();
    spyOn(maneuversService,'setGroups').and.returnValue(promise => {
      expect(component.sioAlert.userMessages).toHaveBeenCalled();
    });
  })

  it('Should test permissions', () => {
    const result = component.permissions;
    expect(result).not.toBeNull();
  })

  it('Should test recomendationsPiModeListener', () => {
    const recommendations = {data:[{isOk:false,description:'test'}]};
    component.data = [{consecutive:'123', receleError:false}];
    component.consignmentConsecutive = [{recommendationDetails:[{consignmentId:'123', description:'test'}],consignmentId:123}];
    component.recomendationsPiModeListener(recommendations);
    expect(component.data[0].receleError).toBeTruthy();
  })

  it('Should test getReceleConsignmet', () => {
    component.data = [];
    const promise = Promise.resolve(true)
    spyOn(flowService,'getRecommendationsByConsignmentByDate').and.returnValue(promise)
    component.getReceleConsignmet();
    expect(flowService.getRecommendationsByConsignmentByDate).toHaveBeenCalled();
  })

  it('Should test calcularSemana', () => {
    const date:Date = new Date();
    let result = component.calcularSemana(date);
    expect(result).not.toBeNull();
  })

  it('Should test calcularSemana numberDay 0', () => {
    const date:Date = new Date();
    let result = component.calcularSemana(date);
    expect(result).not.toBeNull();
  })

  it('should open consignment report modal', () => {
    spyOn(router, 'navigate');
    component.dataGridReport = [{consecutive: '1'}];
    component.openconsignmentReportModal({consecutive: '1'});
    expect(router.navigate).toHaveBeenCalled();
  });

  it('should open association group modal', () => {
    component.data = dataConsignamet.loadConsignamentMock().slice();
    component.data[0].flowConsignmentGroup.groupNumber = 1;
    component.date = '2020-02-23';
    spyOn(maneuversService, 'getGroupsConsigment').and.returnValue(Promise.resolve([{groupNumber: '1', flowGroupConsecutive: 'C1542'}]));
    component.openAsociationGroup('C0176764');
    expect(component.groupConsecutive).toBeDefined();
  });

  it('should open association group modal when the service return for the catch', () => {
    component.data = dataConsignamet.loadConsignamentMock().slice();
    component.data[0].flowConsignmentGroup.groupNumber = 1;
    component.date = '2020-02-23';
    spyOn(maneuversService, 'getGroupsConsigment').and.returnValue(Promise.reject({status:500}));
    component.openAsociationGroup('C0176764');
    expect(maneuversService.getGroupsConsigment).toHaveBeenCalled();
  });

  it('should test classifyOperationalImpact method', () => {
    component.date = '2020-02-23';
    consignacionesService = TestBed.get(ConsignacionesService);
    spyOn(consignacionesService, 'setOperationalImpact').and.returnValue(Promise.resolve([{id:'1'}]));
    component.classifyOperationalImpact();
    expect(consignacionesService.setOperationalImpact).toHaveBeenCalled();
  });

  it('should test classifyOperationalImpact method when the service return for the catch', () => {
    component.date = '2020-02-23';
    consignacionesService = TestBed.get(ConsignacionesService);
    spyOn(consignacionesService, 'setOperationalImpact').and.returnValue(Promise.reject({status:500}));
    component.classifyOperationalImpact();
    expect(consignacionesService.setOperationalImpact).toHaveBeenCalled();
  });

  it('should ocult affectations', () => {
    let data = dataConsignamet.loadConsignamentMock().slice();
    let affectations = component.afectationOcult(data);
    expect(affectations.length).toBeGreaterThan(0);
  });

  it('Test changeDate', () => {
    component.model.UpdateDate = component.updateDateService = "2021-03-10T06:00:00";
    component.changeDate(new Date());
    expect(component.messageError).toBe(false);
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
