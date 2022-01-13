import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { maneuversMocksService } from '@mocks/maneuversMocks';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { ConsigmentGroupsModel } from 'src/app/model/consignmentGroups.model';
import { ConsignmentGroupComponent } from './consignment-group.component';

require('jquery-ui-dist/jquery-ui');
const $ = require('jquery');

describe('ConsignmentGroupComponent', () => {
  let component: ConsignmentGroupComponent;
  let fixture: ComponentFixture<ConsignmentGroupComponent>;

  let dataConsignamet = new maneuversMocksService();
  let maneuversService: ManeuversService;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        ConsignmentGroupComponent 
      ],
      imports: [
        RouterTestingModule,
        HttpModule,
        HttpClientTestingModule
      ],
      providers: [
        ManeuversService,
        AuthenticationService,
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
    fixture = TestBed.createComponent(ConsignmentGroupComponent);
    maneuversService = TestBed.get(ManeuversService);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should open association group modal', () => {
    let consignment = dataConsignamet.loadConsignamentMock().slice();
    consignment[0].flowConsignmentGroup.groupNumber = 1;
    component.dateConsult = '2020-02-23';
    component.groupsForDay = [{groupNumber: '1', flowGroupConsecutive: 'C1542'}];
    const childComponent = jasmine.createSpyObj('$listGroup', ['clean']);
    component.$listGroup = childComponent;
    spyOn(component, 'getGroupsForDay').and.returnValue(Promise.resolve(true));
    
    component.showModal(consignment[0], true);
    expect(component.getGroupsForDay).toHaveBeenCalled();
  });

  it('should call the service getGroupsConsigment', () => {
    spyOn(maneuversService, 'getGroupsConsigment').and.returnValue(Promise.resolve([{groupNumber: '1', flowGroupConsecutive: 'C1542'}]));
    component.getGroupsForDay('2020-02-23', true);
    expect(maneuversService.getGroupsConsigment).toHaveBeenCalled();
  });

  it('should call the service getGroupsConsigment but the service return for the cath', () => {
    spyOn(maneuversService, 'getGroupsConsigment').and.returnValue(Promise.reject({status:500}));
    component.groupsForDay = [];
    $.fn.hide = () => {}
    $.fn.modal = () => {}
    spyOn($.fn, 'modal');
    component.getGroupsForDay('2020-02-23', true);
    expect(maneuversService.getGroupsConsigment).toHaveBeenCalled();
  });

  it('Should test onChangeSelectGroup',() => {
    let consignment = new ConsigmentGroupsModel();
    consignment.id = '1'
    const event = {itemData:{value:'zxcv',flowGroupConsecutive:consignment}}
    component.consignmentGroup = new ConsigmentGroupsModel();
    component.onChangeSelectGroup(event);
    expect(component.groupValue).toEqual('zxcv')
    expect(component.consignmentGroup).not.toBeUndefined()
  })

  it('Should test changeSelectGroup itemData null',() => {
    const event = {itemData:null}
    component.consignmentGroup = new ConsigmentGroupsModel();
    component.onChangeSelectGroup(event);
    expect(component.groupValue).toBeUndefined();
  })

  it('Should test updateConsignmentGroup', () => {
    component.consignmentGroup.consignmentId = 'C0123';
    component.callModal = 'consignmentReport';
    spyOn(maneuversService,'updateGroupConsignment').and.returnValue(Promise.resolve({consignments:[{consecutive: 'C0123'}]}));
    component.updateConsignmentGroup();
    expect(maneuversService.updateGroupConsignment).toHaveBeenCalled();
  })

  it('Should test updateConsignmentGroup (catch)', () => {
    spyOn(maneuversService,'updateGroupConsignment').and.returnValue( Promise.reject());
    component.getGroupsForDay = () => {return Promise.resolve()};
    component.updateConsignmentGroup();
    expect(maneuversService.updateGroupConsignment).toHaveBeenCalled();
  })
});
