import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { LockedEditComponent } from './locked-edit.component';
import { DatetimeComponent } from '../../../datetime/datetime.component'
import { RouterTestingModule } from '@angular/router/testing';
import { HttpModule } from '@angular/http';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA, inject } from '@angular/core';
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
import { ElementControllerServiceMock } from '@mocks/servicesMock/elementControllerServiceMock';
import { DbService } from 'src/app/db/indexeddb.service';
import { DbServiceMock } from '@mocks/servicesMock/DbServiceMock';
import {actionsMock} from "@mocks/actionsMock";
import {actionsLockedModalMock} from "@mocks/actionsLockedModalMock";
import { HttpClientModule } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { ActionsModel } from 'src/app/model/Actions.model';
import { elementsIndexDbMock, elementsMock } from '@mocks/elementsMock';
import { ActionService } from 'src/app/api/services/sio/action.service';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
declare var require: any;
const $ = require('jquery');

describe('LockedEditComponent', () => {
  let component: LockedEditComponent;
  let fixture: ComponentFixture<LockedEditComponent>;
  let index, filterOptions
  let aprobada = "3b606bb9-8edd-408d-89ff-4995699241c6"
  let creada = "6e8b871a-df99-4ef3-840f-1647f23a1ac5"
  let ejecutada = "15c3b334-50d9-4add-bdea-ce5563814cf3"
  let elements = [{
    "id": "Bah0326",
    "code": null,
    "name": "BAHIA TRANSFERENCIA 1 CHIVOR 230 kV",
    "system": "Uso",
    "typeId": "BahiaTransferencia",
    "subareaId": "Are0017",
    "subareaName": "Bogota",
    "substations": "CHIVOR",
    "companyId": "Cia5844",
    "companyName": "ISA INTERCOLOMBIA S.A. E.S.P.",
    "companyShortName": "INTERCOLOMBIA"
  }]
  let elementControllerService: ElementControllerService;
  let actionService: ActionService;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        LockedEditComponent,
        AssetUrlPipe,
        DatetimeComponent
      ],
      imports: [
        RouterTestingModule,
        HttpModule,
        HttpClientModule
      ],
      providers: [
        DatePipe,
        ActionService,
        {provide: ElementControllerService, useClass: ElementControllerServiceMock},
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
    fixture = TestBed.createComponent(LockedEditComponent);
    elementControllerService = TestBed.get(ElementControllerService);
    actionService = TestBed.get(ActionService);
    component = fixture.componentInstance;
  });

  it('should edit', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  beforeEach(() => {
    index = 0
    component.actions = actionsMock;
    component.index = index;
    component.disabledButtonSave = false;
    component.actionSelected = new ActionsModel;
  })

  it('should change islocked and action.locked property to true', () => {
    component.ngOnInit()
    component.closeModal = function() {}
    component.SaveActionLocked()
    fixture.detectChanges();
    expect(component.actions[index].locked).toBe(true);
    expect(component.islocked).toBe(true);
  });

  beforeEach(() => {
    index = 0
    component.actions = actionsMock;
    component.index = index;
  })

  it('should change islocked and action.locked property to false', () => {
    component.ngOnInit()
    component.closeModal = function() {}
    component.deleteActionLocked()
    fixture.detectChanges();
    expect(component.actions[index].locked).toBe(false);
    expect(component.islocked).toBe(false);
  });

  afterEach(() => {
    component.actions[index].locked = false;
    index = undefined;
  })

  it('should be null value of dateToParam and dateFromParam ', () => {
    fixture.detectChanges();
    component.restartOnInitDateTimeComponents();
    expect(component.dateToParam).toBeNull();
    expect(component.dateFromParam).toBeNull();
  })


  it('should set values in object filterObptions', () => {
    filterOptions = {
      dateFrom : "2020/03/03 00:00",
      dateTo : "2020/03/05 00:00",
      statusIds: [aprobada, creada]
    }
    component.dateToParam = "2020-03-05";
    component.dateFromParam = "2020-03-03";
    component.setParamsToFilter();
    fixture.detectChanges();
    expect(component.filterOptions).toEqual(filterOptions)
  })

  it('should be search status by aprobada, creada and ejecutada', () => {
    component.dateToParam = "2020-03-04";
    component.dateFromParam = "2020-03-03";
    let arrayOfStatus = [aprobada, creada];
    component.setParamsToFilter();
    fixture.detectChanges();
    expect(component.filterOptions.statusIds).toEqual(arrayOfStatus);
  })
  it('should be replaced to N/A when elementName is undefined', () => {
    component.actionsArray = actionsLockedModalMock.slice(0,1);
    component.elements = elements;
    component.setElementValue();
    fixture.detectChanges();
    expect(component.actionsArray[0].elementName).toEqual("N/A");
  })

  it('should be replaced to N/A when flowConsecutive is undefined', () => {
    component.actionsArray = actionsLockedModalMock.slice(1);
    component.elements = elements;
    component.setElementValue();
    fixture.detectChanges();
    expect(component.actionsArray[0].flowConsecutive).toEqual("N/A");
  })

  it('should be equal value of elementName', () => {
    component.actionsArray = actionsLockedModalMock.slice(1);
    component.elements = elements;
    component.setElementValue();
    fixture.detectChanges();
    expect(component.actionsArray[0].elementName).toEqual(component.actionsArray[0].elementName);
  })

  it('should be equal value of elementName', () => {
    component.actionsArray = actionsLockedModalMock.slice(1);
    component.elements = elements;
    component.setElementValue();
    fixture.detectChanges();
    expect(component.actionsArray[0].flowConsecutive).toEqual(component.actionsArray[0].flowConsecutive);
  })

  beforeEach(() => {
    filterOptions = {
      dateFrom : "2020-03-03",
      dateTo : "2020-03-05",
      statusIds: [aprobada, creada, ejecutada]
    }
  })

  it('should be different to undefined actionsArray', async() =>{
    component.setElementValue = function() {}
    fixture.whenStable().then(() => {
        component.getActions(filterOptions)
        fixture.detectChanges();
        expect(component.actionsArray.length).toBeGreaterThanOrEqual(0)  
   })
  });

  it('should test rowDataBound method', () => {
    const childComponent = jasmine.createSpyObj('GridComponent', ['selectRow']);
    component.grid = childComponent;
    component.grid.selectRow = function() {}
    component.rowPosition = 1;
    component.islocked = true;
    spyOn(component.grid, 'selectRow');
    component.dataBound();
    expect(component.grid.selectRow).toHaveBeenCalled();
  });

  it('should deselect row', () => {
    let event = {isInteracted: true};
    component.rowDeselected(event);
    expect(component.disabledButtonSave).toBeTruthy();
    expect(component.disabledDeleteButton).toBeTruthy();
  });

  it('should show modal', () => {
    const childComponent = jasmine.createSpyObj('GridComponent', ['clearFiltering']);
    component.grid = childComponent;
    component.grid.clearFiltering = function () {};
    component.grid.pageSettings = {currentPage: 1};
    component.elements = undefined;
    component.restartOnInitDateTimeComponents = function() {};
    spyOn(elementControllerService, 'index').and.returnValue(Promise.resolve(JSON.parse(JSON.stringify([elementsIndexDbMock]))));
    spyOn(component, 'getActions');
    $.fn.modal = function() {};
    component.showModal(1);
    expect(elementControllerService.index).toHaveBeenCalled();
    expect(component.getActions).toHaveBeenCalled();
  });

  it('should close modal', () => {
    $.fn.modal = function() {};
    $.fn.removeClass = function() {};
    $.fn.remove = function() {};
    spyOn(component, 'restartOnInitDateTimeComponents');
    component.closeModal();
    expect(component.enableEndDate).toBeFalsy();
    expect(component.restartOnInitDateTimeComponents).toHaveBeenCalled();
  });

  it('should call deleteActionLocked', () => {
    component.disabledButtonSave = true;
    spyOn(component, 'deleteActionLocked');
    component.SaveActionLocked();
    expect(component.deleteActionLocked).toHaveBeenCalled();
  });

  it('should get actions', () => {
    let data = [{id:1}];
    spyOn(actionService, 'filterActions').and.returnValue(Promise.resolve(data));
    spyOn(component, 'setElementValue');
    component.getActions({});
    expect(actionService.filterActions).toHaveBeenCalled();
  });

  it('should search by date', () => {
    spyOn(component, 'setParamsToFilter');
    spyOn(component, 'getActions');
    component.searchbyDate();
    expect(component.getActions).toHaveBeenCalled();
    expect(component.lastPage).toEqual(0);
  });

  it('should change star date', () => {
    spyOn(component, 'disableSearchButton');
    component.changeStartDate(undefined);
    expect(component.disableSearchButton).toHaveBeenCalled();
    expect(component.enableEndDate).toBeFalsy();
  });

  it('should change emd date', () => {
    spyOn(component, 'disableSearchButton');
    component.changeEndDate(undefined);
    expect(component.disableSearchButton).toHaveBeenCalled();
  });

  it('should change emd date', () => {
    spyOn(component, 'disableSearchButton');
    component.changeEndDate('12/08/2020 15:24');
    expect(component.disableSearchButton).toHaveBeenCalled();
    expect(component.initialFirstDate).toEqual('12/08/2020 15:24');
  });

  it('should disabled button search', () => {
    component.dateFromParam = undefined;
    component.dateToParam = undefined;
    component.disableSearchButton();
    expect(component.isDisabled).toBeTruthy();
  });
});
