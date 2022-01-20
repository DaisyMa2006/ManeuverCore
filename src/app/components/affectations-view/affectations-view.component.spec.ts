import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { ConsignamentsMocks } from '@mocks/consignmentsMocks';
import { FlowModel } from '@models/Flow.model';

import { AffectationsViewComponent } from './affectations-view.component';

describe('AffectationsViewComponent', () => {
  let component: AffectationsViewComponent;
  let fixture: ComponentFixture<AffectationsViewComponent>
  let consignamentsMocks = new ConsignamentsMocks();
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ 
        AffectationsViewComponent 
      ],
      imports: [
        RouterTestingModule
      ],
      providers: [],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AffectationsViewComponent);
    router = TestBed.get(Router);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should map data for affectations view', () => {
    component.date = "2013-09-17"
    component.affectationsView(consignamentsMocks.loadConsignamentMock().slice());
    expect(component.affectations.length).toBeGreaterThan(0);
  });

  it('should open consignment report modal', () => {
    spyOn(router, 'navigateByUrl');
    component.dataGridReport = [{ consecutive: '1' }];
    component.openconsignmentReportModal({ consecutive: '1' });
    expect(router.navigateByUrl).toHaveBeenCalled();
  });

  it('should open flow', () => {
    let consignment = consignamentsMocks.loadConsignamentMock().slice()[0];
    component.redirectLinkManeuvers(consignment, consignment.flows[0])
    expect(component).toBeTruthy();
  });

  it('Should test modalFlows', () => {
    const flows = [new FlowModel()];
    const data = [];
    const consecutive = '123';
    const groupNumber = 1;
    const childComponent = jasmine.createSpyObj('modalFlow', ['openManeuvers']);
    component.modalFlow = childComponent;
    component.modalFlows(flows, data, consecutive, groupNumber);
    expect(component.tittleConsecutive).toEqual(1)
  });

  it('Should test modalFlows with group equal 0', () => {
    const flows = [new FlowModel()];
    const data = [];
    const consecutive = '123';
    const groupNumber = 0;
    const childComponent = jasmine.createSpyObj('modalFlow', ['openManeuvers']);
    component.modalFlow = childComponent;
    component.modalFlows(flows, data, consecutive, groupNumber);
    expect(component.tittleConsecutive).toEqual(consecutive)
  });
});
