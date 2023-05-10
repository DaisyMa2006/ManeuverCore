import {ComponentFixture, TestBed} from '@angular/core/testing';

import {SeguimientoCnoComponent} from './seguimiento-cno.component';
import {HttpClientTestingModule, HttpTestingController} from '@angular/common/http/testing';
import {LoadingScreenService} from '@services/sio/loading-screen.service';
import {FollowUpService} from '@services/sio/follow-up.service';
import {GridAllModule, GridModule, ToolbarItems} from '@syncfusion/ej2-angular-grids';
import {DialogComponent} from '@syncfusion/ej2-angular-popups';
import {NgbModule} from '@ng-bootstrap/ng-bootstrap';
import {ModalSeguimientoCnoComponent} from '@components/modal-seguimiento-cno/modal-seguimiento-cno.component';
import * as moment from 'moment';
import {of} from 'rxjs';
import {finalize} from 'rxjs/operators';
import {CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA} from '@angular/core';
import {LoadingScreenServiceMock} from '@mocks/servicesMock/LoadingScreenService.Mock';
import {DateComponent} from '@components/date/date.component';
import {SioAlertService} from '@shared/services/sio-alerts.service';
import {HttpModule} from '@angular/http';
import {AuthenticationService} from '@auth/authentication.service';
import {AuthenticationMock} from '@mocks/authenticationMock';
import {ElementControllerService} from '../../../../db/controller/element.controller.service';
import {ElementControllerServiceMock} from '@mocks/servicesMock/elementControllerServiceMock';
import {ElementsServiceEvent} from '../../../../events/elements.service.event';

describe('SeguimientoCnoComponent', () => {
  let component: SeguimientoCnoComponent;
  let fixture: ComponentFixture<SeguimientoCnoComponent>;
  let followUpService: FollowUpService;
  let loadingScreenServiceSpy: LoadingScreenService;

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [
        HttpModule,
        HttpClientTestingModule,
        GridModule,
        GridAllModule,
        NgbModule,
      ],
      declarations: [
        SeguimientoCnoComponent,
        ModalSeguimientoCnoComponent,
        DialogComponent,
        DateComponent
      ],
      providers: [
        FollowUpService,
        ElementsServiceEvent,
        LoadingScreenService,
        SioAlertService,
        { provide: AuthenticationService, useClass: AuthenticationMock },
        { provide: ElementControllerService, useClass: ElementControllerServiceMock },
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ],
    })
      .compileComponents();
    component = TestBed.createComponent(SeguimientoCnoComponent).componentInstance;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SeguimientoCnoComponent);
    component = fixture.componentInstance;
    followUpService = TestBed.inject(FollowUpService);
    loadingScreenServiceSpy = TestBed.get(LoadingScreenService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call setGridConf method on init', () => {
    spyOn(component, 'setGridConf');
    component.ngOnInit();
    expect(component.setGridConf).toHaveBeenCalled();
  });
  it('should open modal when btnNewEventsCno button is clicked', () => {
    spyOn(component.$modalSeguimientoCno, 'showModal');
    const args = {item: {id: 'btnNewEventsCno'}};
    component.toolbarClick(args);
    expect(component.$modalSeguimientoCno.showModal).toHaveBeenCalled();
  });
  it('should set initial date value', () => {
    component.initialDate = jasmine.createSpyObj('initialDate', ['setValue']);
    const date = new Date('08/31/2021 15:20');
    component.changeData(date, 'initialDate');
    expect(component.initialDate.setValue).toHaveBeenCalled();
  });

  it('should set end date value', () => {
    component.endDate = jasmine.createSpyObj('endDate', ['setValue']);
    const date = new Date('08/31/2021 15:20');
    component.changeData(date, 'endDate');
    expect(component.endDate.setValue).toHaveBeenCalled();
  });
  it('should clean all data times', () => {
    component.endDate = jasmine.createSpyObj('endDate', ['setValue']);
    component.initialDate = jasmine.createSpyObj('initialDate', ['setValue']);
    component.clearSearch();
    expect(component.endDate.setValue).toHaveBeenCalled();
    expect(component.initialDate.setValue).toHaveBeenCalled();
  });

  it('should call the services and return data from services', () => {

    const paramsSend = {StartDateEvent: new Date(), EndDateEvent: new Date()};
    const response = [{id: 1, name: 'Item 1'}, {id: 2, name: 'Item 2'}];
    spyOn(followUpService, 'getFollowUpCno').and.returnValue(of(response));
    spyOn(loadingScreenServiceSpy, 'startLoading');
    component.initialDate.date = paramsSend.StartDateEvent;
    component.endDate.date = paramsSend.EndDateEvent;
    component.onSearchCno();
    spyOn(loadingScreenServiceSpy, 'stopLoading');
    expect(loadingScreenServiceSpy.startLoading).toHaveBeenCalled();
    expect(followUpService.getFollowUpCno).toHaveBeenCalledWith(paramsSend);
    expect(component.dataSourceSeguimiento).toEqual(response);

  });
});
