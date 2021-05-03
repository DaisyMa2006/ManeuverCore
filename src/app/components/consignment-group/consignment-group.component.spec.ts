import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsignmentGroupComponent } from './consignment-group.component';

describe('ConsignmentGroupComponent', () => {
  let component: ConsignmentGroupComponent;
  let fixture: ComponentFixture<ConsignmentGroupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConsignmentGroupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConsignmentGroupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // it('Should call maneuverService', () => {
  //   spyOn(maneuversService, 'getGroupsConsigment').and.returnValue(Promise.resolve([{ id: "1" }]))
  //   component.ngOnInit();
  //   expect(maneuversService.getGroupsConsigment).toHaveBeenCalled();
  // })

  // it('Should call maneuverService when flowGroupConsecutive is not null', () => {
  //   const data = [
  //     {
  //       id: "00000000-0000-0000-0000-000000000000",
  //       consignmentId: null,
  //       date: "0001-01-01T00:00:00",
  //       groupNumber: 1,
  //       flowGroupConsecutive: 1
  //     }
  //   ]
  //   spyOn(maneuversService, 'getGroupsConsigment').and.returnValue(Promise.resolve(data))
  //   component.ngOnInit();
  //   expect(maneuversService.getGroupsConsigment).toHaveBeenCalled();
  // })

  // it('should open association group modal', () => {
  //   component.data = dataConsignamet.loadConsignamentMock().slice();
  //   component.data[0].flowConsignmentGroup.groupNumber = 1;
  //   component.date = '2020-02-23';
  //   spyOn(maneuversService, 'getGroupsConsigment').and.returnValue(Promise.resolve([{groupNumber: '1', flowGroupConsecutive: 'C1542'}]));
  //   component.openAsociationGroup('C0176764');
  //   expect(component.groupConsecutive).toBeDefined();
  // });

  // it('should open association group modal when the service return for the catch', () => {
  //   component.data = dataConsignamet.loadConsignamentMock().slice();
  //   component.data[0].flowConsignmentGroup.groupNumber = 1;
  //   component.date = '2020-02-23';
  //   spyOn(maneuversService, 'getGroupsConsigment').and.returnValue(Promise.reject({status:500}));
  //   component.openAsociationGroup('C0176764');
  //   expect(maneuversService.getGroupsConsigment).toHaveBeenCalled();
  // });

  // it('Should test changeSelectGroup',() => {
  //   let consignment = new ConsigmentGroupsModel();
  //   consignment.id = '1'
  //   const event = {itemData:{value:'zxcv',flowGroupConsecutive:consignment}}
  //   component.consignmentGroup = new ConsigmentGroupsModel();
  //   component.changeSelectGroup(event);
  //   expect(component.groupValue).toEqual('zxcv')
  //   expect(component.consignmentGroup).not.toBeUndefined()
  // })

  // it('Should test changeSelectGroup itemData null',() => {
  //   const event = {itemData:null}
  //   component.consignmentGroup = new ConsigmentGroupsModel();
  //   component.changeSelectGroup(event);
  //   expect(component.activeCombo).toBeTruthy();
  // })

  // it('Should test updateConsignmentGroup', () => {
  //   const promise = Promise.resolve(true);
  //   spyOn(maneuversService,'updateGroupConsignment').and.returnValue(promise);
  //   component.updateConsignmentGroup();
  //   expect(maneuversService.updateGroupConsignment).toHaveBeenCalled();
  // })

  // it('Should test updateConsignmentGroup (catch)', () => {
  //   const promise = Promise.reject(true);
  //   component.updateConsignmentGroup();
  //   spyOn(component.sioAlert,'userMessages').and.returnValue(promise => {
  //     expect(component.sioAlert.userMessages).toHaveBeenCalled();
  //   });
  // })
});
