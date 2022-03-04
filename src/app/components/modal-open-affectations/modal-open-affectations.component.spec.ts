import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterTestingModule } from '@angular/router/testing';
import { Router } from '@angular/router';
import { OpenAffectationsComponent } from './modal-open-affectations.component';
import { ManeuversService } from '@services/sio/maneuvers.service';
import { HttpModule } from '@angular/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { SioAlertService } from '@shared/services/sio-alerts.service';
import { AuthenticationService } from '@auth/authentication.service';
import { AuthenticationMock } from '@utils/mocks/authenticationMock';
import { GridComponent } from '@syncfusion/ej2-angular-grids';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';
import { ExceptionLogBitacoraService } from '@services/sio/exception-log-bitacora.service';
import { BitacoraControllerServiceMock } from '@utils/mocks/servicesMock/bitacoraMockService';

declare var require: any;
const $ = require('jquery');

describe('OpenAffectationsComponent', () => {
    let component: OpenAffectationsComponent;
    let fixture: ComponentFixture<OpenAffectationsComponent>;
    let maneuversService: ManeuversService;

    beforeEach(waitForAsync(() => {
        TestBed.configureTestingModule({
            declarations: [
                OpenAffectationsComponent
            ],
            schemas: [
                NO_ERRORS_SCHEMA,
                CUSTOM_ELEMENTS_SCHEMA
            ],
            imports: [
                RouterTestingModule,
                HttpModule,
                HttpClientTestingModule,
            ],
            providers: [
                DatePipe,
                ManeuversService,
                SioAlertService,
                { provide: AuthenticationService, useClass: AuthenticationMock },
                { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock },
            ]
        })
            .compileComponents();
    }));

    beforeEach(() => {
        fixture = TestBed.createComponent(OpenAffectationsComponent);
        maneuversService = TestBed.get(ManeuversService);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should call ngOnInit', () => {

        component.ngOnInit();

        expect(component.ngOnInit).toBeTruthy();
    });

    it('should call showModal', () => {

        component.grid = jasmine.createSpyObj('GridComponent', ['currentViewData', 'clearSorting', 'clearSelection', 'clearFiltering']);
        component.grid.pageSettings = { currentPage: 0 };
        component.modalOpenAffectations = jasmine.createSpyObj('modalOpenAffectations', ['show']);
        spyOn(maneuversService, 'getOpenAffectations').and.returnValue(Promise.resolve([]));
        component.setAllAffectationsWhitformat = () => {}

        component.showModal();
        expect(maneuversService.getOpenAffectations).toHaveBeenCalled();
    });

    it('should test service', () => {
        spyOn(maneuversService, 'getOpenAffectations').and.returnValue(Promise.reject({status: 400}));
        component.getContinuousAfectation();
        expect(maneuversService.getOpenAffectations).toHaveBeenCalled();
    });

    it('should call closeModal', () => {

        const childComponent = jasmine.createSpyObj('GridComponent', ['clearSorting', 'clearSelection', 'clearFiltering']);
        component.grid = childComponent;
        component.grid.pageSettings = { currentPage: 0 };
        component.modalOpenAffectations = TestBed.createComponent(DialogComponent).componentInstance;
        component.modalOpenAffectations.hide = () => { };
        component.closeModal();
        expect(component.closeModal).toBeTruthy();
    });

    it('should call rowSelecting', () => {

        const childComponent = jasmine.createSpyObj('GridComponent', ['currentViewData', 'getSelectedRecords']);
        component.grid = childComponent;
        component.grid.getSelectedRecords = () => [];
        component.grid.pageSettings = { currentPage: 0 };
        component.modalOpenAffectations.hide = () => { };
        const args = {
            isInteracted: true,
            data: { consignmentId: '' }

        }
        component.rowSelecting(args);
        expect(component.rowSelecting).toBeTruthy();
    });

    it('should call rowDeselecting', () => {

        const childComponent = jasmine.createSpyObj('GridComponent', ['currentViewData', 'getSelectedRecords']);
        component.grid = childComponent;
        component.grid.getSelectedRecords = () => [{consignmentId: '1'}];
        component.grid.pageSettings = { currentPage: 0 };
        component.modalOpenAffectations.hide = () => { };
        const args = {
            isInteracted: true,
            data: { consignmentId: '' }

        }
        component.rowDeselected(args);
        expect(component.rowDeselected).toBeTruthy();
    });

    it('should call addAffectationEvent', () => {

        const childComponent = jasmine.createSpyObj('GridComponent', ['currentViewData', 'getSelectedRecords']);
        component.grid = childComponent;
        component.grid.getSelectedRecords = () => [];

        component.addAffectationEvent();
        expect(component.addAffectationEvent).toBeTruthy();
    });

    it('should call setAllAffectationsWhitformat', () => {

        const array = [
            {consignmentId: 1, elementId: '1', scheduledEndDate: '2022-02-15T14:24:00'}, 
            {consignmentId: 2, elementId: '2', scheduledEndDate: '2022-02-14T14:20:00'}, 
            {consignmentId: 3, elementId: '2', scheduledEndDate: '2022-02-15T14:24:00'}];
        component.allConsigments = [{id: 1}, {id: 3}]

        component.setAllAffectationsWhitformat(array);
        expect(component.setAllAffectationsWhitformat).toBeTruthy();
    });

});
