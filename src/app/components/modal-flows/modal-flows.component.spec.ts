import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ModalFlowsComponent } from './modal-flows.component';
import { DatePipe } from '@angular/common';
import { RouterTestingModule } from '@angular/router/testing';
import { Router } from '@angular/router';

declare var require: any;
const $ = require('jquery');

describe('ModalFlowsComponent', () => {
  let component: ModalFlowsComponent;
  let fixture: ComponentFixture<ModalFlowsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ModalFlowsComponent ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ],
      imports:[RouterTestingModule],
      providers:[DatePipe]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalFlowsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should open maneuvers when panel is maneuvers', () => {
    $.fn.hide = () => {}
    component.data = {id: '123wfcfgfd', flowConsignmentGroup: {groupNumber: '1'}, actualStatus: {id: 'Ejecutada'}};
    let data = {flowId: '514254d25421'}
    component.panel = 'maneuvers';
    spyOn(window, 'open');
    component.date = '2020-02-23';
    component.openManeuvers(data);
    expect(window.open).toHaveBeenCalled();
  });

  it('should open maneuvers when panel is event', () => {
    $.fn.hide = () => {}
    $.fn.modal = () => {}
    let data = {flowId: '514254d25421'};
    component.panel = 'event';
    spyOn(window, 'open');
    component.date = '2020-02-23';
    component.openManeuvers(data);
    expect(window.open).toHaveBeenCalled();
  });

  it('should open maneuvers', () => {
    component.panel = 'voltage';
    component.openManeuvers({});
    expect(component).toBeTruthy();
  });
});
