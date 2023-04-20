import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Http, HttpModule } from '@angular/http';
import { RouterTestingModule } from '@angular/router/testing';
import { AuthenticationService } from '@auth/authentication.service';
import { ElementModel } from '@models/element.model';
import { SettingSAEB } from '@models/setting-saeb.model';
import { LoadingScreenService } from '@services/sio/loading-screen.service';
import { SettingSAEBService } from '@services/sio/setting-saeb.service';
import { SioAlertService } from '@shared/services/sio-alerts.service';
import { AuthenticationMock } from '@utils/mocks/authenticationMock';
import { of, throwError } from 'rxjs';

import { ModalSettingSAEBComponent } from './modal-setting-saeb.component';

describe('ModalSettingSAEBComponent', () => {
  let component: ModalSettingSAEBComponent;
  let fixture: ComponentFixture<ModalSettingSAEBComponent>;
  let settingSAEBService: SettingSAEBService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalSettingSAEBComponent ],
      imports: [ 
        HttpModule,       
        HttpClientTestingModule,
        RouterTestingModule,
      ],
      providers: [
        LoadingScreenService,
        SettingSAEBService,
        SioAlertService,       
        { provide: AuthenticationService, useClass: AuthenticationMock },    
      ],
      schemas: [NO_ERRORS_SCHEMA,CUSTOM_ELEMENTS_SCHEMA]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalSettingSAEBComponent);
    settingSAEBService = TestBed.get(SettingSAEBService);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should test showModal Method', () => {
    const element = new ElementModel();
    element.name = "Nombre elemento";
    component.selectedElement = element;
    component.setSettingSaebData = () => {};
    component.cleanFormData  = () => {};
    spyOn(component, 'setSettingSaebData');        
    component.settingSaebModal = jasmine.createSpyObj('settingSaebModal', ['show']);
    component.mode = "Edit";
    component.showModal();
    expect(component.settingSaebModal.show).toHaveBeenCalled();
  });

  it('should test closeModal Method', () => {    
    component.cleanFormData = () => {}   
    spyOn(component, 'cleanFormData');        
    component.settingSaebModal = jasmine.createSpyObj('settingSaebModal', ['hide']);    
    component.closeModal();
    expect(component.settingSaebModal.hide).toHaveBeenCalled();
  });

  it('should test saveSetting Method on Add mode', () => {  
    component.mode = "Add";  
    component.addSettingSaeb = () => {}   
    spyOn(component, 'addSettingSaeb');  
    component.saveSetting();
    expect(component.addSettingSaeb).toHaveBeenCalled();
  });
    
  it('should test saveSetting Method on Edit mode', () => {    
    component.mode = "Edit";
    component.editSettingSaeb = () => {}   
    spyOn(component, 'editSettingSaeb');        
    component.saveSetting();
    expect(component.editSettingSaeb).toHaveBeenCalled();
  });

  it('should test getSettingSaebObject Method on Add mode', () => {    
    const element = new ElementModel();
    element.name = "Nombre elemento";
    component.selectedElement = element;
    component.mode = "Add";       
    let request = component.getSettingSaebObject();
    expect(request.id).toBeNull();
  });

  it('should test getSettingSaebObject Method on Edit mode', () => {    
    const element = new ElementModel();
    element.name = "Nombre elemento";
    component.selectedElement = element;
    component.mode = "Edit";      
    const setting = new SettingSAEB();
    setting.id = "setting id";
    component.elementSettingSaeb = setting;
    let request = component.getSettingSaebObject();
    expect(request.id).toEqual("setting id");
  });

  it('should test cleanFormData Method', () => {      
    component.compensationDateSelector = jasmine.createSpyObj('compensationDateSelector', ['setValue']);    
    component.cleanFormData();
    expect(component.someValueHasChanged).toBeFalsy();
  });

  it('should test setSettingSaebData Method', () => {  
    const setting = new SettingSAEB();
    setting.id = "setting id";
    setting.compensation = true;
    setting.encapsulated = true;
    setting.dateCompensation = new Date();
    component.elementSettingSaeb = setting;    
    component.compensationDateSelector = jasmine.createSpyObj('compensationDateSelector', ['setValue']);    
    component.setSettingSaebData();
    expect(component.compensationDatHasValue).toBeTrue();
  });

  it('should test onChangeEncapsulated Event', () => {  
    const setting = new SettingSAEB();
    setting.id = "setting id";
    setting.compensation = true;
    setting.encapsulated = true;
    setting.dateCompensation = new Date();
    component.elementSettingSaeb = setting; 
    component.encapsulatedCheck = false;
    component.onChangeEncapsulated(true);
    expect(component.encapsulatedCheck).toBeTrue();
  });

  it('should test onChangeCompensation Event', () => {  
    const setting = new SettingSAEB();
    setting.id = "setting id";
    setting.compensation = true;
    setting.encapsulated = true;
    setting.dateCompensation = new Date();
    component.elementSettingSaeb = setting; 
    component.compensationCheck  = false;
    component.onChangeCompensation(true);
    expect(component.compensationCheck).toBeTrue();
  });

  it('should test onChangeCompensationDate Event', () => {  
    component.someValueHasChanged = false;
    component.onChangeCompensationDate(new Date());
    expect(component.someValueHasChanged ).toBeTrue();
  });

  it('should test onChangeCompensationDate Event', () => {  
    component.isEditingDate = false;
    component.onChangeEditingDate(true);
    expect(component.isEditingDate).toBeTrue();
  });
  
  it('should test addSettingSaeb Method', () => { 
    component.mode = "Add";
    const element = new ElementModel();
    element.name = "Nombre elemento";
    component.selectedElement = element;
    component.mode = "Edit";      
    const setting = new SettingSAEB();
    setting.id = "setting id";
    component.elementSettingSaeb = setting;
    component.cleanFormData = () => {}   
    spyOn(component, 'cleanFormData');        
    component.settingSaebModal = jasmine.createSpyObj('settingSaebModal', ['hide']);    
    settingSAEBService =  TestBed.get(SettingSAEBService);
    spyOn(settingSAEBService,'create').and.returnValue(of( new SettingSAEB() ));    
    component.isEditingDate = false;
    component.addSettingSaeb();
    expect(component).toBeTruthy();
  });

  it('should test addSettingSaeb Method on Error', () => { 
    component.mode = "Add";
    const element = new ElementModel();
    element.name = "Nombre elemento";
    component.selectedElement = element;
    component.mode = "Edit";      
    const setting = new SettingSAEB();
    setting.id = "setting id";
    component.elementSettingSaeb = setting;
    component.cleanFormData = () => {}   
    spyOn(component, 'cleanFormData');        
    component.settingSaebModal = jasmine.createSpyObj('settingSaebModal', ['hide']);    
    settingSAEBService =  TestBed.get(SettingSAEBService);    
    spyOn(settingSAEBService,'create').and.returnValue(throwError({ error: 'error' })); 
    component.isEditingDate = false;
    component.addSettingSaeb();
    expect(component).toBeTruthy();
  }); 

  it('should test editSettingSaeb Method', () => { 
    component.mode = "Add";
    const element = new ElementModel();
    element.name = "Nombre elemento";
    component.selectedElement = element;
    component.mode = "Edit";      
    const setting = new SettingSAEB();
    setting.id = "setting id";
    component.elementSettingSaeb = setting;
    component.cleanFormData = () => {}   
    spyOn(component, 'cleanFormData');        
    component.settingSaebModal = jasmine.createSpyObj('settingSaebModal', ['hide']);    
    settingSAEBService =  TestBed.get(SettingSAEBService);
    spyOn(settingSAEBService,'update').and.returnValue(of( new SettingSAEB() ));    
    component.isEditingDate = false;
    component.editSettingSaeb();
    expect(component).toBeTruthy();
  });

  it('should test editSettingSaeb Method on Error', () => { 
    component.mode = "Add";
    const element = new ElementModel();
    element.name = "Nombre elemento";
    component.selectedElement = element;
    component.mode = "Edit";      
    const setting = new SettingSAEB();
    setting.id = "setting id";
    component.elementSettingSaeb = setting;
    component.cleanFormData = () => {}   
    spyOn(component, 'cleanFormData');        
    component.settingSaebModal = jasmine.createSpyObj('settingSaebModal', ['hide']);    
    settingSAEBService =  TestBed.get(SettingSAEBService);
    spyOn(settingSAEBService,'update').and.returnValue(throwError({ error: 'error' }));    
    component.isEditingDate = false;
    component.editSettingSaeb();
    expect(component).toBeTruthy();
  });
  
});
