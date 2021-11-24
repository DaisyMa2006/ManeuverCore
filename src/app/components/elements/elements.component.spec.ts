import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ElementsComponent } from './elements.component';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { HttpModule } from '@angular/http';
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { ElementsService } from 'src/app/api/services/sio/elements.service';
import { FilterEventArgs, RowSelectEventArgs } from '@syncfusion/ej2-grids';
import { ElementModel } from 'src/app/model/element.model';
import { elementsIndexDbMock, elementsMock } from '@mocks/elementsMock';
import { DbServiceMock } from '@mocks/servicesMock/DbServiceMock';
import { DbService } from 'src/app/db/indexeddb.service';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { RouterTestingModule } from '@angular/router/testing';

describe('ElementsComponent', () => {
  let component: ElementsComponent;
  let elementControllerService: ElementControllerService;
  let fixture: ComponentFixture<ElementsComponent>;
  let elementsService:ElementsService
  class ElementControllerServiceHub{
    clean(): Promise<any> {
      return new Promise((resolve) => {
        return resolve("ok");
      });
    }
  }
  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        ElementsComponent,
        AssetUrlPipe
      ],
      imports: [
        HttpModule,
        HttpClientTestingModule,
        RouterTestingModule,
      ],
      providers: [
        {provide: ElementControllerService,useClass:ElementControllerServiceHub}, ElementsService, ElementControllerService,
        {provide: DbService, useClass:DbServiceMock},
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ElementsComponent);
    elementsService = TestBed.get(ElementsService)
    elementControllerService = TestBed.get(ElementControllerService)
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    spyOn(elementsService ,'getCompanies').and.callThrough()
    expect(component).toBeTruthy();
  });
  it('should initialize filters with type contains', () => {
    let args = { requestType: 'filtering',
                 columns:  [{operator: ''}],
                 currentFilteringColumn: 'name'};
    component.begin(args);
    expect(args.columns[0].operator).toEqual('contains');
  });

  it('Should test actionComplete',() => {
    let args: FilterEventArgs = {requestType:'filtering'}
    const childComponent = jasmine.createSpyObj('GridComponent', ['currentViewData']);
    component.grid = childComponent;
    component.actionComplete(args);
    expect(component.filterData).not.toBeUndefined();
  })

  it('Should test actionComplete paging',() => {
    let args: FilterEventArgs = {requestType:'paging'}
    const childComponent = jasmine.createSpyObj('GridComponent', ['currentViewData']);
    component.grid = childComponent;
    component.actionComplete(args);
    expect(component.filterData).not.toBeUndefined();
  })

  it('Should test closeModal', () => {
    const childComponent = jasmine.createSpyObj('GridComponent', ['pageSettings','clearSelection', 'clearFiltering']);
    component.grid = childComponent;
    component.modalElementos = jasmine.createSpyObj('modalElementos', ['hide']);
    component.closeModal();
    expect(component.grid.clearSelection).toHaveBeenCalled();
  })

  it('Should test getElements', () => {
    let element: ElementModel = new ElementModel();
    element.typeId = '123';
    element.id = '12as';
    element.substations = 'subestacion';
    component.allElementsInDB = []
    const childComponent = jasmine.createSpyObj('GridComponent', ['refresh']);
    component.grid = childComponent;
    const promise = Promise.resolve(elementsMock.slice())
    spyOn(elementControllerService,'getElementById').and.returnValue(promise);
    component.getElement(element);
    expect(elementControllerService.getElementById).toHaveBeenCalled()
  })

  it('Should test rowSelecting', () => {
    const event = {rowIndex:[1,3]}
    component.rowIndexes = [1,2]
    component.rowDeselected(event);
    expect(component.rowIndexes.length).toEqual(1);
  })

  it('Should test changeAditionalElements', () => {
    spyOn(component.addingElements,'emit');
    component.changeAditionalElements(true);
    expect(component.addingElements.emit).toHaveBeenCalled()
  })

  it('Should test messageElementsMethod', () => {
    spyOn(component.messageElements,'emit');
    component.messageElementsMethod(true);
    expect(component.messageElements.emit).toHaveBeenCalled()
  })

  it('Should test rowSelecting',() => {
    let arg: RowSelectEventArgs = { data: {id:'1',value:'asdf'}}
    component.callPage = false;
    const childComponent = jasmine.createSpyObj('GridComponent', ['getSelectedRecords','clearSelection']);
    component.grid = childComponent;
    component.allElementsInDB = elementsIndexDbMock.slice();
    component.grid.getSelectedRecords = () => [{id:'1'},{id:'2'}]
    component.rowSelecting(arg);
    expect(component.grid.clearSelection).toHaveBeenCalled();
  })

  
  it('Should test rowSelecting callPage true',() => {
    let arg: RowSelectEventArgs = { data: {id:'1',value:'asdf'}}
    component.callPage = true;
    component.indexesOfElements = {rowIndexes:'1'};
    const childComponent = jasmine.createSpyObj('GridComponent', ['getSelectedRecords','clearSelection']);
    component.grid = childComponent;
    component.allElementsInDB = elementsIndexDbMock.slice();
    component.grid.getSelectedRecords = () => [{id:'1'},{id:'2'}]
    component.rowSelecting(arg);
    expect(component.verificationCheck).toBeTruthy();
  })

  it('Should test userMessages', () => {
    spyOn(component['sioAlertService'],'notifications');
    component.userMessages('test','mensaje');
    expect(component['sioAlertService'].notifications).toHaveBeenCalled();
  })

  it('Should test addElement', () => {
    const childComponent = jasmine.createSpyObj('GridComponent', ['pageSettings','clearSelection', 'clearFiltering']);
    component.modalElementos = jasmine.createSpyObj('modalElementos', ['hide']);
    component.grid = childComponent;
    component.grid.clearSelection = () => {}
    component.grid.pageSettings.pageSize = 3;
    component.grid.pageSettings.currentPage = 2;
    component.rowIndexes = [1,2];
    component.elementAsociated = elementsMock.slice();
    component.allElementsInDB = elementsIndexDbMock.slice();
    component.addElement();
    expect(component.elementAsociated).not.toBeNull()
  })

  it('Should test getElements catch', () => {
    let element: ElementModel = new ElementModel();
    element.typeId = '123';
    element.id = '12as';
    element.substations = 'subestacion';
    component.allElementsInDB = []
    const childComponent = jasmine.createSpyObj('GridComponent', ['refresh']);
    component.grid = childComponent;
    const promise = Promise.reject(true)
    spyOn(elementControllerService,'getElementById').and.returnValue(promise)
    component.getElement(element);
    expect(elementControllerService.getElementById).toHaveBeenCalled()
  })

});
