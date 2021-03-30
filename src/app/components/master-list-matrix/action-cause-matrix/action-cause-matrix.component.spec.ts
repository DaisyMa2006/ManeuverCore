import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { HttpModule } from '@angular/http';

import { ActionCauseMatrixComponent } from './action-cause-matrix.component';
import { MasterListServiceEvent } from 'src/app/events/masterList.service.Event';
import { TypeValuesServiceMock } from '@mocks/servicesMock/typeValuesServiceMock';
import {allActionsMock, causesMock}  from '@mocks/masterListMocks';
import { actionCausesMatrixMock } from '@mocks/actionCauseMatrixMock';
import { FilterEventArgs } from '@syncfusion/ej2-grids';
import { allDependenciesByGroupMock, causesInputMock, columnsGridMock, columnsMock, dataGridMock } from '@mocks/actionCauseDataGridMock';
import { GridComponent } from '@syncfusion/ej2-angular-grids';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('ActionCauseMatrixComponent', () => {
  let component: ActionCauseMatrixComponent;
  let fixture: ComponentFixture<ActionCauseMatrixComponent>;
  let componentGrid: GridComponent;
  let fixtureGrid: ComponentFixture<GridComponent>;
  let typeValuesService = TypeValuesService;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ActionCauseMatrixComponent, GridComponent ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ],
      providers:[{provide: TypeValuesService,useClass:TypeValuesServiceMock}, 
        {provide: MasterListServiceEvent, useClass:MasterListServiceEvent},
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
      
      ],
        
      imports:[HttpModule,RouterTestingModule, HttpClientTestingModule,]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ActionCauseMatrixComponent);
    component = fixture.componentInstance;
    fixtureGrid = TestBed.createComponent(GridComponent);
    componentGrid = fixtureGrid.componentInstance;
    component.allActions = allActionsMock;
    component.causesInput = causesMock;
    component.$grid = componentGrid;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should set check in false', () => {
    fixture.detectChanges();
    component.setCauseInDataGrid(causesMock);
    expect(component.dataGrid[0]['instruccioncnd']).toEqual(false)
    expect(component.dataGrid[0]['mantenimiento']).toEqual(false)
    expect(component.dataGrid[0]['evento']).toEqual(false)
  })

  it('should test service when return for the catch', () => {
    const typeValueService = TestBed.get(typeValuesService);
    spyOn(typeValueService,'getDependenciesMatrix').and.returnValue(Promise.reject({status:500}));
    spyOn(component.sioAlert, 'userMessages');
    component.getDepencies({});
    expect(component).toBeTruthy();
  });
  
  it('Should create new dependency (setting true)', () => {
    const data = {"id":"f695f1d9-fccd-43b2-833c-e0d802ff31d0","index":"3"}
    const event = {checked: true}
    const column = {id:"87da577c-0006-4e38-a4f4-dcbfa64aee89", field:"instruccioncnd"} 
    component.dataGrid = actionCausesMatrixMock;
    component.changeCheck(event, data, column);
    expect(component.dataGrid[data.index][column.field]).toBeTruthy()
  })

  it('should test service for delete dependency', () => {
    const data = {"id":"f695f1d9-fccd-43b2-833c-e0d802ff31d0","index":"3"}
    const event = {checked: false}
    const column = {id:"87da577c-0006-4e38-a4f4-dcbfa64aee89", field:"instruccioncnd"}
    const dependencies = [{typeOriginId: 'f695f1d9-fccd-43b2-833c-e0d802ff31d0', typeTargetId: '87da577c-0006-4e38-a4f4-dcbfa64aee89'}];
    const typeValueService = TestBed.get(typeValuesService);
    component.dataGrid = [{},{}, {}, {instruccioncnd: false}];
    spyOn(typeValueService,'getDependenciesMatrix').and.returnValue(Promise.resolve(dependencies));
    component.changeCheck(event, data, column);
    expect(component.dataGrid[data.index][column.field]).toBeFalsy()
  });

  it('Should remove dependency (setting false)', () => {
    const data = {"id":"f695f1d9-fccd-43b2-833c-e0d802ff31d0","index":"3"}
    const event = {checked: false}
    const column = {id:"87da577c-0006-4e38-a4f4-dcbfa64aee89", field:"instruccioncnd"} 
    const typeValueService = TestBed.get(typeValuesService); 
    component.changeCheck(event, data, column);
    spyOn(typeValueService,'getDeleteDependency').and.returnValue((dependenciesMock) => {
      component.allDependenciesByGroup = dependenciesMock;
      component.dataGrid = actionCausesMatrixMock;
      expect(component.dataGrid[data.index][column.field]).toBeFalsy()
    });
  })

  it('Should set flag in true', () => {
    const args: FilterEventArgs =  JSON.parse(`{"requestType":"filterafteropen"}`);
    component.actionComplete(args)
    expect(component.flag).toBeTruthy();
  })

  it('Should set dataGrid and set flag in false', () => {
    const args: FilterEventArgs =  JSON.parse(`{"requestType":"refresh"}`);
    const masterListServiceEvent = TestBed.get(MasterListServiceEvent);
    spyOn(masterListServiceEvent, 'loadDependencies').and.returnValue((true));
    component.flag = true;
    component.allDependenciesByGroup = allDependenciesByGroupMock;
    component.causesInput = causesInputMock;
    component.dataGrid = dataGridMock;
    component.actionComplete(args);
    expect(component.dataGrid).toEqual(dataGridMock);
    expect(component.flag).toBeFalsy();
  })

  it('Should set columns', () => {
    const masterListServiceEvent = TestBed.get(MasterListServiceEvent);
    component.$grid.columns = columnsGridMock;
    component.columns = columnsMock;
    component.changeColumns();
    spyOn(masterListServiceEvent, 'onChangeColumns').and.returnValues((res) => {
      expect(component.$grid.columns.length).toEqual(7);
    });
  })

  it('should set data', () => {
    const data = [{id: 'f0c2fb03-5737-4e7e-ae05-0117195e557a'}]
    component.allDependenciesByGroup = allDependenciesByGroupMock;
    component.setData(data);
    expect(component).toBeTruthy();
  });
});
