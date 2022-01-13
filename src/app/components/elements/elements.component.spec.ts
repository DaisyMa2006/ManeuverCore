import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ElementsComponent } from './elements.component';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { HttpModule } from '@angular/http';
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { ElementsService } from 'src/app/api/services/sio/elements.service';
import { FilterEventArgs } from '@syncfusion/ej2-grids';
import { elementsIndexDbMock, elementsMock } from '@mocks/elementsMock';
import { DbServiceMock } from '@mocks/servicesMock/DbServiceMock';
import { DbService } from 'src/app/db/indexeddb.service';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { RouterTestingModule } from '@angular/router/testing';

describe('ElementsComponent', () => {
  let component: ElementsComponent;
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

  it('should show modal', () => {
    component.clearFields = () => {}
    component.modalElementos = jasmine.createSpyObj('modalElements', ['show']);
    component.showModalElementos();
    expect(component.modalElementos.show).toHaveBeenCalled();
  });

  it('Should test clearFields', () => {
    const childComponent = jasmine.createSpyObj('GridComponent', ['pageSettings','clearSelection', 'clearFiltering']);
    component.grid = childComponent;
    component.clearFields();
    expect(component.grid.clearSelection).toHaveBeenCalled();
  })

  it('Should test rowSelectedOrDeselected', () => {
    component.grid = jasmine.createSpyObj('GridComponent', ['getSelectedRecords']);
    component.grid.getSelectedRecords = () => { return elementsMock.slice() }
    component.rowSelectedOrDeselected();
    expect(component.elementsSelected.length).toBeGreaterThan(0);
  })

  it('Should test addElement when the elementsAsociated has elements into array', () => {
    component.elementAsociated = elementsMock.slice(0, 1);
    component.elementsSelected = elementsMock.slice(1);
    component.modalElementos = jasmine.createSpyObj('modalElements', ['hide']);
    spyOn(component.addingElements, 'emit');
    component.addElement();
    expect(component.addingElements.emit).toHaveBeenCalled();
  })

  it('Should test addElement when the elementsAsociated has not elements into array', () => {
    component.elementAsociated = []
    component.elementsSelected = elementsMock.slice(0, 1);
    component.modalElementos = jasmine.createSpyObj('modalElements', ['hide']);
    spyOn(component.addingElements, 'emit');
    component.addElement();
    expect(component.addingElements.emit).toHaveBeenCalled();
  })
});
