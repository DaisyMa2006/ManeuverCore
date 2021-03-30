import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { ReceleMocks } from '@mocks/receleMock';
import { of, throwError } from 'rxjs';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { ReceleService } from 'src/app/api/services/sio/recele.service';
import { ReceleOperationalEditComponent } from './recele-operational-edit.component';
require('jquery-ui-dist/jquery-ui');
const $ = require('jquery');

describe('ReceleOperationalEditComponent', () => {
  let component: ReceleOperationalEditComponent;
  let fixture: ComponentFixture<ReceleOperationalEditComponent>;
  let receleServices: ReceleService;
  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReceleOperationalEditComponent ],
      imports: [
        HttpClientTestingModule,
        RouterTestingModule,
      ],
      providers: [
        LoadingScreenService,
        ReceleService
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReceleOperationalEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('load showModal', () => {
    let receles = new ReceleMocks();
    $.fn.modal = () => {}
    component.showModal(receles.loadDataOperationalEmitMock(),receles.loadListConsigmentsMock());
    expect(component.dataTableSelect).toEqual(receles.loadDataOperationalEmitMock());
    expect(component.listConsignament).toEqual(receles.loadListConsigmentsMock());
  });

  it('load changeSelectConsigment', () => {
    let event = {'value': 'idselect'}
    component.changeSelectConsigment(event);
    expect(component.consecutiveChange).toEqual(event.value);
  });

  it('load updateDescription', () => {
    let receles = new ReceleMocks();
    component.dataTableSelect = JSON.parse(JSON.stringify(receles.loadDataOperationalEmitMock()));
    let event = {'target': {'value': 'dataString'}}
    component.updateDescription(event);
    expect(component.dataTableSelect.description).toEqual(event.target.value);
  });

  it('load updateValuesRecommendation', () => {
    $.fn.hide = () => {}
    receleServices =  TestBed.get(ReceleService);
    spyOn(component,'clearForm');
    spyOn(receleServices,'updateRecommendationDetail').and.returnValue(of(true));
    let receles = new ReceleMocks();
    component.consecutiveChange = undefined;
    component.dataTableSelect = JSON.parse(JSON.stringify(receles.loadDataOperationalEmitMock()));
    component.listConsignament = receles.loadDataContentEmitMock().listConsignament;
    component.updateValuesRecommendation();
    expect(component.clearForm).toHaveBeenCalled();
  });

  it('load updateValuesRecommendation error', () => {
    $.fn.hide = () => {}
    receleServices =  TestBed.get(ReceleService);
    spyOn(receleServices,'updateRecommendationDetail').and.returnValue(throwError({ error: 'error' }));
    let receles = new ReceleMocks();
    component.consecutiveChange = undefined;
    component.dataTableSelect = JSON.parse(JSON.stringify(receles.loadDataOperationalEmitMock()));
    component.listConsignament = receles.loadListConsigmentsMock();
    component.updateValuesRecommendation();
    expect(component.updateDataService).toBeDefined();
  });

  it('load updateValuesRecommendation else', () => {
    $.fn.hide = () => {}
    spyOn(component,'clearForm');
    receleServices =  TestBed.get(ReceleService);
    spyOn(receleServices,'updateRecommendationDetail').and.returnValue(of(true));
    let receles = new ReceleMocks();
    component.consecutiveChange = ['C0190127'];
    component.dataTableSelect = JSON.parse(JSON.stringify(receles.loadDataOperationalEmitMock()));
    component.listConsignament = receles.loadListConsigmentsMock();
    component.updateValuesRecommendation();
    expect(component.clearForm).toHaveBeenCalled();
  });

  it('load clearForm', () => {
    let receles = new ReceleMocks();
    spyOn(component,'resetObject');
    component.dataTableSelect = JSON.parse(JSON.stringify(receles.loadDataOperationalEmitMock()));
    $.fn.hide = () => {}
    component.clearForm(true);
    expect(component.resetObject).toHaveBeenCalled();
  });

  it('load resetObject', () => {
    let receles = new ReceleMocks();
    component.consecutive  = ['C0190127'];
    component.description = 'cualquier String'
    component.dataTableSelect = JSON.parse(JSON.stringify(receles.loadDataOperationalEmitMock()));
    component.resetObject();
    expect(component.dataTableSelect.description).toEqual(component.description);
  });
});
