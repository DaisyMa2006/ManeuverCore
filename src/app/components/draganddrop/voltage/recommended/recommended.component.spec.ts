import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA, } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { RecomendedActionForVoltageControlService } from 'src/app/api/services/sio/recomended-action-for-voltage-control.service';
import { VoltageServiceEvent } from 'src/app/events/voltage.service.Event';
import { RecommendedVoltageComponent } from './recommended.component';

describe('RecommendedVoltageComponent', () => {
  let component: RecommendedVoltageComponent;
  let fixture: ComponentFixture<RecommendedVoltageComponent>;
  let recomendedActionForVoltageControlService: RecomendedActionForVoltageControlService
  let voltageServiceEvent: VoltageServiceEvent

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        RecommendedVoltageComponent
      ],
      imports: [
        RouterTestingModule,
        HttpModule,
        HttpClientTestingModule
      ],
      providers: [
        FormBuilder,
        VoltageServiceEvent,
        RecomendedActionForVoltageControlService,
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
    fixture = TestBed.createComponent(RecommendedVoltageComponent);
    voltageServiceEvent = TestBed.get(VoltageServiceEvent);
    recomendedActionForVoltageControlService = TestBed.get(RecomendedActionForVoltageControlService);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('Should test service for show data in grid', () => {
    spyOn(recomendedActionForVoltageControlService ,'GetRecommendedActionsbyDate').and.returnValue(Promise.resolve([{​​​​​id:"1"}​​​​​]));
    component.dateBefore();
    expect(recomendedActionForVoltageControlService.GetRecommendedActionsbyDate).toHaveBeenCalled();
  });

  it('Should search recommende by date', () => {
    spyOn(recomendedActionForVoltageControlService ,'GetRecommendedActionsbyDate').and.returnValue(Promise.resolve([{​​​​​id:"1"}​​​​​]));
    component.gridactcv.refresh = function() {};
    component.searchByDate(new Date());
    expect(recomendedActionForVoltageControlService.GetRecommendedActionsbyDate).toHaveBeenCalled();
    expect(component.recomendedActionModel).toBeDefined();
  });

  it('Should create next recommendation when double click in a row of the grid', () => {
    let args = {rowData: {}};
    spyOn(voltageServiceEvent.onCreateNextActionRecommended ,'emit');
    component.doubleclick(args);
    expect(voltageServiceEvent.onCreateNextActionRecommended.emit).toHaveBeenCalled();
  });

  it('should modify date', () => {
    const childComponent = jasmine.createSpyObj('GridComponent', ['refresh', 'renderModule']);
    component.gridactcv = childComponent;
    component.gridactcv.refresh = () => {};
    component.dateModify();
    expect(component).toBeTruthy();
  });
});
