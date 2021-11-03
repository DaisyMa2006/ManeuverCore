import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { ConsignamentsMocks } from '@mocks/consignmentsMocks';
import { FlowService } from 'src/app/api/services/sio/flow.service';

import { ModalCreateManeuversComponent } from './modal-create-maneuvers.component';

describe('ModalCreateManeuversComponent', () => {
  let component: ModalCreateManeuversComponent;
  let fixture: ComponentFixture<ModalCreateManeuversComponent>;
  let consignmentsMocks = new ConsignamentsMocks();
  let flowService: FlowService;
  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        ModalCreateManeuversComponent 
      ],
      imports: [
        HttpModule,
        RouterTestingModule,
        HttpClientTestingModule
      ],
      providers: [
        FlowService
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalCreateManeuversComponent);
    flowService = TestBed.get(FlowService);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('test showModal', () => {
    const childComponent = jasmine.createSpyObj('DialogComponent', ['show']);
    component.modalManeuvers = childComponent;
    component.utilsSecuences.getLowerDate = () => {'01/01/2021'};
    component.showModal(consignmentsMocks.loadConsignamentMock(), consignmentsMocks.loadConsignamentMock()[0], '01/01/2021');
    expect(component.modalManeuvers.show).toHaveBeenCalled();
  });

  it('test changeStartDateEvent', () => {
    const event = new Date();
    component.changeStartDateEvent(event);
    expect(component.startDateEvent).toEqual(event);
  });

  it('test updateDescription', () => {
    const event = {target:{value:'test'}};
    component.updateDescription(event);
    expect(component.valueDescription).toEqual('test');
  });

  it('test validateForm', () => {
    const childComponent = jasmine.createSpyObj('DialogComponent', ['hide']);
    component.modalManeuvers = childComponent;
    spyOn(component.newFlowEmit, 'emit');
    spyOn(flowService, 'saveFlow').and.returnValue(Promise.resolve(consignmentsMocks.loadConsignamentMockReport()));
    component.valueDescription = 'test';
    component.startDateEvent = 'test';
    component.dataConsignment = consignmentsMocks.loadConsignamentMock();
    component.validated = [{'CREAR_MANIOBRA_APROBADA': true}];
    component.validateForm();
    expect(component).toBeTruthy();
  });
});
