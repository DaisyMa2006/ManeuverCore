import { TestBed, waitForAsync } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AppComponent } from './app.component';
// import { LoadingScreenComponent } from './components/loading-screen/loading-screen.component';
import { LoadingScreenComponent } from './core/template/loading-screen/loading-screen.component';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { AssetUrlPipe } from './asset-url.pipe';
import { TranslateService } from '@ngx-translate/core';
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
class TranslateServiceHub{
  setDefaultLang(lang: string){
    return lang;
  }
}

describe('AppComponent', () => {
  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [
        RouterTestingModule,
        HttpModule
      ],
      declarations: [
        AppComponent,
        LoadingScreenComponent,
        AssetUrlPipe
      ],
      providers: [
        {provide: TranslateService,useClass:TranslateServiceHub},
        {provide: MatrixControllerService,useClass:MatrixControllerServiceMock},
        {provide: TypeValuesService,useClass:TypeValuesServiceMock},     
        {provide: LocalStorageService,useClass:LocalStorageServiceMock},     
        {provide: FlowService,useClass:FlowServiceMock},
        {provide: DbService, useClass:DbServiceMock},
        {provide: AditionalFieldControllerService,useClass:AditionalFieldControllerServiceMock},     
        {provide: ElementActionTypeService,useClass:ElementActionTypeService},     
        {provide: ElementActionTypeControllerService,useClass:ElementActionTypeControllerServiceMock},     
        {provide: ElementControllerService,useClass:ElementControllerServiceMock},  
        SessionStorageService,
        DragManeuverServiceEvent,
        IndexedDbServiceEvent
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    }).compileComponents();
  }));

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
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
