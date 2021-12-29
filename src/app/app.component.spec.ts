import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AppComponent } from './app.component';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { AssetUrlPipe } from './asset-url.pipe';
import { MatrixControllerService } from './db/controller/matrix.controller.service';
import { TypeValuesService } from './api/services/sio/type-values.service';
import { LocalStorageService } from './api/services/local-storage.service';
import { FlowService } from './api/services/sio/flow.service';
import { HttpModule } from '@angular/http';
import { AditionalFieldControllerService } from './db/controller/aditionalfield.controller.service';
import { ElementActionTypeService } from './api/services/sio/element-action-type';
import { ElementActionTypeControllerService } from './db/controller/elementactiontype.controller.service';
import { ElementControllerService } from './db/controller/element.controller.service';
import { SessionStorageService } from './api/services/session-storage.service';
import { DragManeuverServiceEvent } from './events/drag-maneuver.service.Event';
import { TypeValuesServiceMock } from '@mocks/servicesMock/typeValuesServiceMock';
import { MatrixControllerServiceMock } from '@mocks/servicesMock/matrixControllerServiceMock';
import { ElementControllerServiceMock } from '@mocks/servicesMock/elementControllerServiceMock';
import { LocalStorageServiceMock } from '@mocks/servicesMock/localStorageServiceMock';
import { FlowServiceMock } from '@mocks/servicesMock/flowServiceMock';
import { ElementActionTypeControllerServiceMock } from '@mocks/servicesMock/elementActionTypeControllerServiceMock';
import { DbService } from 'src/app/db/indexeddb.service';
import { DbServiceMock } from '@mocks/servicesMock/DbServiceMock';
import { AditionalFieldControllerServiceMock } from '@mocks/servicesMock/aditionalFieldControllerServiceMock';
import { IndexedDbServiceEvent } from './events/indexedDb.service.Event';
import { ElementsService } from '@services/sio/elements.service';
import { HttpClientModule } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActionFieldService } from '@services/sio/action-filed.service';
import { SignalRService } from './events/signalr.service';
import { SignalrRecelePI } from './events/signalrRecelePI.service';
import { IndexedDbServiceEventMock } from '@utils/mocks/servicesMock/indexedDbServiceEventMock';
import { ElementsServiceMock } from '@utils/mocks/servicesMock/elementServiceMock';
import { ActionFieldServiceMock } from '@utils/mocks/servicesMock/actionFieldServiceMock';
import { ElementActionTypeServiceMock } from '@utils/mocks/servicesMock/elementActionTypeServiceMock';
class TranslateServiceHub {
  setDefaultLang(lang: string) {
    return lang;
  }
}

xdescribe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;

  let typeValuesService: TypeValuesService;

  let localStorageService: LocalStorageService;
  let flowService: FlowService;
  let indexedDbServiceEvent: IndexedDbServiceEvent;
  let aditionalFieldControllerService: AditionalFieldControllerService;
  let elementActionTypeService: ElementActionTypeService;
  let elementsService: ElementsService;
  let matrixControllerService: MatrixControllerService;
  let actionFieldService: ActionFieldService;
  let elementActionTypeControllerService: ElementActionTypeControllerService;
  let elementControllerService: ElementControllerService;
  let signalRService: SignalRService;
  let signalrRecelePIService: SignalrRecelePI;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [
        RouterTestingModule,
        HttpModule,
        HttpClientTestingModule
      ],
      declarations: [
        AppComponent,
        AssetUrlPipe
      ],
      providers: [
        { provide: MatrixControllerService, useClass: MatrixControllerServiceMock },
        { provide: TypeValuesService, useClass: TypeValuesServiceMock },
        { provide: LocalStorageService, useClass: LocalStorageServiceMock },
        { provide: FlowService, useClass: FlowServiceMock },
        { provide: DbService, useClass: DbServiceMock },
        { provide: AditionalFieldControllerService, useClass: AditionalFieldControllerServiceMock },
        { provide: ElementActionTypeService, useClass: ElementActionTypeServiceMock },
        { provide: ElementActionTypeControllerService, useClass: ElementActionTypeControllerServiceMock },
        { provide: ElementControllerService, useClass: ElementControllerServiceMock },
        { provide: ActionFieldService, useClass: ActionFieldServiceMock },
        SessionStorageService,
        DragManeuverServiceEvent,
        { provide: IndexedDbServiceEvent, useClass: IndexedDbServiceEventMock },
        { provide: ElementsService, useClass: ElementsServiceMock },
        HttpClientModule
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AppComponent);
    component = fixture.debugElement.componentInstance;

    matrixControllerService = TestBed.get(MatrixControllerService);
    typeValuesService = TestBed.get(TypeValuesService);
    localStorageService = TestBed.get(LocalStorageService);
    flowService = TestBed.get(FlowService);
    elementsService = TestBed.get(ElementsService);
    aditionalFieldControllerService = TestBed.get(AditionalFieldControllerService);
    actionFieldService = TestBed.get(ActionFieldService);
    elementActionTypeService = TestBed.get(ElementActionTypeService);
    elementActionTypeControllerService = TestBed.get(ElementActionTypeControllerService);
    elementControllerService = TestBed.get(ElementControllerService);
    signalrRecelePIService = TestBed.get(SignalrRecelePI);
    elementControllerService = TestBed.get(ElementControllerService);
    indexedDbServiceEvent = TestBed.get(IndexedDbServiceEvent);

    fixture.detectChanges();
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });

  it('should ngOnInit', () => {

    component.ngOnInit();
    expect(component).toBeTruthy();
  });

  // it(`should have as title 'Xm-Sio-Web'`, () => {
  //   const fixture = TestBed.createComponent(AppComponent);
  //   const app = fixture.debugElement.componentInstance;
  //   expect(app.title).toEqual('Xm-Sio-Web');
  // });

  // it('should render title in a h1 tag', () => {
  //   const fixture = TestBed.createComponent(AppComponent);
  //   fixture.detectChanges();
  //   const compiled = fixture.debugElement.nativeElement;
  //   expect(compiled.querySelector('h1').textContent).toContain('Welcome to Xm-Sio-Web!');
  // });
});
