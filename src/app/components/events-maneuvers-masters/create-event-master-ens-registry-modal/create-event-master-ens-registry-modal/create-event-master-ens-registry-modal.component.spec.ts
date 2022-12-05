import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CreateEventMasterEnsRegistryModalComponent } from './create-event-master-ens-registry-modal.component';

fdescribe('CreateEventMasterEnsRegistryModalComponent', () => {
  let component: CreateEventMasterEnsRegistryModalComponent;
  let fixture: ComponentFixture<CreateEventMasterEnsRegistryModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateEventMasterEnsRegistryModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateEventMasterEnsRegistryModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call show modal method', () => {
    component.clearForm = () => {}
    component.flagIsCreatingENS = true;
    const childComponent = jasmine.createSpyObj('modalENSEventsMaster', ['show']);
    component.modalENSEventsMaster = childComponent;
    component.showModal([],[],[]);
    expect(component.modalENSEventsMaster.show).toHaveBeenCalled();
  });

  it('should call close modal method', () => {
    component.clearForm = () => {}
    component.flagIsCreatingENS = true;
    const childComponent = jasmine.createSpyObj('modalENSEventsMaster', ['hide']);
    component.modalENSEventsMaster = childComponent;
    component.closeModal();
    expect(component.modalENSEventsMaster.hide).toHaveBeenCalled();
  });

  it('should change market value', () => {
    component.marketSelectedId = 'sinModificar';
    let args = {isInteracted: true , itemData :{ objID1 : 'id01',compania:'comp01', sigla:'si01'}};    
    component.changeMarket(args);
    expect(component.marketSelectedId).toEqual('id01');
  });

  it('should not change market value', () => {
    component.marketSelectedId = 'sinModificar';
    let args = {isInteracted: false , itemData :{ objID1 : 'id01',compania:'comp01', sigla:'si01'}};    
    component.changeMarket(args);
    expect(component.marketSelectedId).toEqual('sinModificar');
  });

  it('should change type', () => {
    component.typeSelectedId = 'sinModificar';    
    let args = {isInteracted: true , itemData :{ id : 'id01', value:'t01', description:'tipo 1'}};    
    component.changeType(args);
    expect(component.typeSelectedId).toEqual('id01');
  });

  it('should not change type', () => {
    component.typeSelectedId = 'sinModificar';    
    let args = {isInteracted: false , itemData :{ id : 'id01', value:'t01', description:'tipo 1'}};    
    component.changeType(args);
    expect(component.typeSelectedId).toEqual('sinModificar');
  });

  it('should change period', () => {
    component.periodSelectedId  = 'sinModificar';    
    let args = {isInteracted: true , itemData :{ value:'p01', description:'periodo 1'}};    
    component.changePeriod(args);
    expect(component.periodSelectedId).toEqual('p01');
  });

  it('should not change period', () => {
    component.periodSelectedId  = 'sinModificar';    
    let args = {isInteracted: false , itemData :{ value:'p01', description:'periodo 1'}};    
    component.changePeriod(args);
    expect(component.periodSelectedId).toEqual('sinModificar');
  });

  it('should change ENS value ', () => {
    component.ensValue = 1;    
    let args = {isInteracted: true , value: 2};    
    component.changeENSnValue(args);
    expect(component.ensValue).toEqual(2);
  });

  it('should not change ENS value ', () => {
    component.ensValue   = 1;    
    let args = {isInteracted: false , value: 2};    
    component.changeENSnValue(args);
    expect(component.ensValue).toEqual(1);
  });

  it('should change PENS value ', () => {
    component.pensValue  = 1;    
    let args = {isInteracted: true , value: 2};    
    component.changePENSValue(args);
    expect(component.pensValue ).toEqual(2);
  });

  it('should not change PENS value ', () => {
    component.pensValue    = 1;    
    let args = {isInteracted: false , value: 2};    
    component.changePENSValue(args);
    expect(component.pensValue ).toEqual(1);
  });

  it('should get a false value from validateForm', () => {       
    let reponse = component.validateForm();
    expect(reponse).toEqual(false);
  });

  it('should get a true value from validateForm', () => {  
    component.marketSelectedId = 'm01';
    component.typeSelectedId = 't01';
    component.ensValue = 0;
    component.pensValue = 0;
    component.periodSelectedId = '1';
    let reponse = component.validateForm();
    expect(reponse).toBeTrue();
  });

  it('should get a masterEventsEnergyNotSupplied instance', () => {  
    component.marketSelectedId = 'm01';
    component.typeSelectedId = 't01';
    component.ensValue = 0;
    component.pensValue = 0;
    component.periodSelectedId = '1';
    let instance = component.createEnsObject();
    expect(instance.marketId ).toEqual('m01');
  });

  it('should set form properties from an intance in edit mode', () => {  
    component.masterEnsToEditing.marketId = 'm01';
    component.masterEnsToEditing.ensTypeId = 't01';
    component.masterEnsToEditing.ensValue = 0;
    component.masterEnsToEditing.pensValue = 0;
    component.masterEnsToEditing.period = '1';
    component.loadEnsRegistryToEdit();
    expect(component.marketSelectedId  ).toEqual('m01');
  });

  
  

  it('should clear from properties', () => {
    component.clearForm();
    expect(component.marketList.length).toEqual(0);
  });
});
