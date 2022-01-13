import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { HttpClientModule } from '@angular/common/http'
import { ReceleDashboardComponent } from './recele-dashboard.component';
import { FlowService } from '../../../api/services/sio/flow.service';
import { FlowServiceMock } from '@mocks/servicesMock/flowServiceMock';
import { HttpModule } from '@angular/http';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { SignalrRecelePI } from 'src/app/events/signalrRecelePI.service';
import { receleDashboardMock } from '@mocks/receleDashboardMock';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';

describe('ReceleDashboardComponent', () => {
  let component: ReceleDashboardComponent;
  let fixture: ComponentFixture<ReceleDashboardComponent>;
  let serviceSignalRecelePi: SignalrRecelePI;
  let receleDashboardMocks = new receleDashboardMock();
  class RouterStub{
    getCurrentNavigation(){
      return {
         extras: {
            state:{
              number: 1, 
              errorFlagPI: true, 
              returnPage: 'dashboard'  
            }
          }
        }
      }
   }
  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ReceleDashboardComponent ],
      imports:[HttpClientModule, HttpModule],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ],
      providers:[ 
        {provide: FlowService, useClass: FlowServiceMock},
        {provide: Router, useClass: RouterStub},
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReceleDashboardComponent);
    component = fixture.componentInstance;
    const serviceSignalRecelePi: SignalrRecelePI = TestBed.get(SignalrRecelePI);
    serviceSignalRecelePi.broadCastListener = function (any, callback, component) {
      callback('foo');
    }
  });

  it('should create', () => {
    component.recomendationsPiModeListener = function() {};
    component.ngOnInit();
    component.ngAfterViewInit();
    expect(component).toBeTruthy();
  });

  it('should test real time in method recomendationsPiModeListener and get recomendationsPi', () => {
    serviceSignalRecelePi = TestBed.get(SignalrRecelePI);
    serviceSignalRecelePi.broadCastListener = function (any, callback) {
      callback('foo');
    }
    
    let recomendations = {data: JSON.parse(JSON.stringify(receleDashboardMocks.loadReceleRecomendationsPiMock()))};
    component.recommendationsForDay = [];
    component.recomendationsPiModeListener(recomendations);
    expect(component.recommendationsRecelePi .length).toBeGreaterThan(0);
  });

  it('should transform data of recele for show in grid', () => {
    component.recommendationsForDay = JSON.parse(JSON.stringify(receleDashboardMocks.loadRecommendationsForDayMock()));
    component.recommendationsForDay[0].categories[0].values.map(itemValue => {
      itemValue.period = (parseInt((component.utils.convertDateToNumberWithHour(new Date())).slice(8, 10))) + 1;
    });
    component.transformDataReceleForCurrentDay();
    expect(component.dataGrid.length).toBeGreaterThan(0);
  });

  it('should set error pi and return flagPi = null', () => {
    let recomendations = JSON.parse(JSON.stringify(receleDashboardMocks.loadRecommendationsForDayMock()));
    let recomendation = recomendations[0].categories[0].values[0];
    component.recommendationsRecelePi = JSON.parse(JSON.stringify(receleDashboardMocks.loadReceleRecomendationsPiMock()));
    let errorPi = component.setErrorPi(recomendation);
    expect(errorPi.flagPI).toBeNull();
  });

  it('should set error pi when exist recomendation of PI and return flagPi = breach, errorFlagPi = true', () => {
    let recomendations = JSON.parse(JSON.stringify(receleDashboardMocks.loadRecommendationsForDayMock()));
    let recomendation = recomendations[0].categories[0].values[1];
    component.recommendationsRecelePi = JSON.parse(JSON.stringify(receleDashboardMocks.loadReceleRecomendationsPiMock()));
    component.recommendationsRecelePi[1].description = recomendation.description;
    let errorPi = component.setErrorPi(recomendation);
    expect(errorPi.flagPI).toEqual('breach');
    expect(component.errorFlagPI ).toBeTruthy();
  });

  it('should set error pi when exist recomendation of PI and return flagPi = null, errorFlagPi = false', () => {
    let recomendations = JSON.parse(JSON.stringify(receleDashboardMocks.loadRecommendationsForDayMock()));
    let recomendation = recomendations[0].categories[0].values[1];
    component.recommendationsRecelePi = JSON.parse(JSON.stringify(receleDashboardMocks.loadReceleRecomendationsPiMock()));
    component.recommendationsRecelePi[0].description = recomendation.description;
    let errorPi = component.setErrorPi(recomendation);
    expect(errorPi.flagPI).toBeNull();
    expect(component.errorFlagPI ).toBeFalsy();
  });

  it('should set error pi when exist recomendation of PI and return flagPi = errorPI', () => {
    let recomendations = JSON.parse(JSON.stringify(receleDashboardMocks.loadRecommendationsForDayMock()));
    let recomendation = recomendations[0].categories[0].values[1];
    component.recommendationsRecelePi = JSON.parse(JSON.stringify(receleDashboardMocks.loadReceleRecomendationsPiMock()));
    component.recommendationsRecelePi[2].description = recomendation.description;
    let errorPi = component.setErrorPi(recomendation);
    expect(errorPi.flagPI).toEqual('errorPI');
  });

  it('should set data for groups recomendations when all values for category are equal null and one value have error PI', () => {
    let recomendations = JSON.parse(JSON.stringify(receleDashboardMocks.loadRecommendationsForDayMock()));
    let valuesForCategory = recomendations[0].categories[0].values;
    valuesForCategory = valuesForCategory.map((item, index) => {
      item.value = null;
      if(index == 1) {item.flagPI = 'errorPI'};
      return item;
    });
    let result = component.setDataGroupsrecomendations(valuesForCategory);
    expect(result).toEqual('C. Blanco Slash');
  });

  it('should set data for groups recomendations when all values for category are equal null and start next period', () => {
    let recomendations = JSON.parse(JSON.stringify(receleDashboardMocks.loadRecommendationsForDayMock()));
    let valuesForCategory = recomendations[0].categories[0].values;
    valuesForCategory = valuesForCategory.map((item, index) => {
      item.value = null;
      item.startNextPeriod = true;
      return item;
    });
    let result = component.setDataGroupsrecomendations(valuesForCategory);
    expect(result).toEqual('C. Blanco F. Derecha');
  });

  it('should set data for groups recomendations when any recomendation have flagPi equal breach and one recomendation have flagPi equal errorPI', () => {
    let recomendations = JSON.parse(JSON.stringify(receleDashboardMocks.loadRecommendationsForDayMock()));
    let valuesForCategory = recomendations[0].categories[0].values;
    valuesForCategory = valuesForCategory.map((item, index) => {
      if(index == 0) {item.flagPI = 'errorPI'};
      return item;
    });
    let result = component.setDataGroupsrecomendations(valuesForCategory);
    expect(result).toEqual('C. G. Claro Slash');
  });

  it('should set data for groups recomendations when any recomendation have flagPi equal breach and one recomendation start next period', () => {
    let recomendations = JSON.parse(JSON.stringify(receleDashboardMocks.loadRecommendationsForDayMock()));
    let valuesForCategory = recomendations[0].categories[0].values;
    valuesForCategory = valuesForCategory.map((item, index) => {
      if(index == 0) {item.startNextPeriod = true;};
      return item;
    });
    let result = component.setDataGroupsrecomendations(valuesForCategory);
    expect(result).toEqual('C. G. Claro F. Derecha');
  });

  it('should set data for groups recomendations when one recomendation have flagPi equal breach and one recomendation have flagPi equal errorPI', () => {
    let recomendations = JSON.parse(JSON.stringify(receleDashboardMocks.loadRecommendationsForDayMock()));
    let valuesForCategory = recomendations[0].categories[0].values;
    valuesForCategory = valuesForCategory.map((item, index) => {
      if(index == 0) {item.flagPI = 'breach'};
      if(index == 1) {item.flagPI = 'errorPI'};
      return item;
    });
    let result = component.setDataGroupsrecomendations(valuesForCategory);
    expect(result).toEqual('C. G. Oscuro Slash');
  });

  it('should set data for groups recomendations when one recomendation have flagPi equal breach and one recomendation start next period', () => {
    let recomendations = JSON.parse(JSON.stringify(receleDashboardMocks.loadRecommendationsForDayMock()));
    let valuesForCategory = recomendations[0].categories[0].values;
    valuesForCategory = valuesForCategory.map((item, index) => {
      if(index == 0) {item.flagPI = 'breach'};
      if(index == 1) {item.startNextPeriod = true;};
      return item;
    });
    let result = component.setDataGroupsrecomendations(valuesForCategory);
    expect(result).toEqual('C. G. Oscuro F. Derecha');
  });

  it('should get data for recele modal', () => {
    let recomendations = JSON.parse(JSON.stringify(receleDashboardMocks.loadRecommendationsForDayMock()));
    component.getDataReceleModal(recomendations);
    expect(component.recommendations).toEqual(recomendations);
  });

  it('should test begin method', () => {
    let args = {requestType: 'filtering', currentFilteringColumn: {}, columns: [{operator: ''}]};
    component.begin(args);
    expect(args.columns[0].operator).toBeDefined();
  });
});
