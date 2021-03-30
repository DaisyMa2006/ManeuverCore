import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { FilterConsignmentComponent } from './filter-consignment.component';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import {ElementsService} from '../../api/services/sio/elements.service';
import { HttpModule } from '@angular/http';

describe('FilterConsignmentComponent', () => {
  let component: FilterConsignmentComponent;
  let fixture: ComponentFixture<FilterConsignmentComponent>;
  let elementsService:ElementsService;
  let typeValuesService: TypeValuesService;
  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FilterConsignmentComponent ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ],
      providers:[TypeValuesService, ElementsService],
      imports:[HttpModule]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FilterConsignmentComponent);
    component = fixture.componentInstance;
    elementsService = TestBed.get(ElementsService);
    typeValuesService = TestBed.get(TypeValuesService);
    spyOn(elementsService ,'getCompanies').and.callThrough();
    const promise = Promise.resolve([{ id: "1" }])
    spyOn(typeValuesService, 'gettypes').and.returnValue(promise);
    
    component.ngOnInit();
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should change company', () => {
    let event = {itemData: 'XM'};
    spyOn(component.valueChange, 'emit');
    component.changeCompany(event);
    expect(component.filter.company).toEqual(event.itemData);
    expect(component.valueChange.emit).toHaveBeenCalled();
  }); 

  it('should change state', () => {
    let event = {itemData: 'Ejecutada'};
    spyOn(component.valueChange, 'emit');
    component.changeState(event);
    expect(component.filter.state).toEqual(event.itemData);
    expect(component.valueChange.emit).toHaveBeenCalled();
  }); 

  it('should change EntryType', () => {
    let event = {itemData: 'type'};
    spyOn(component.valueChange, 'emit');
    component.changeEntryType(event);
    expect(component.filter.entryType).toEqual(event.itemData);
    expect(component.valueChange.emit).toHaveBeenCalled();
  }); 

  it('should change Personalization', () => {
    let event = {itemData: 'usuario'};
    spyOn(component.valueChange, 'emit');
    component.changePersonalization(event);
    expect(component.filter.personalization).toEqual(event.itemData);
    expect(component.valueChange.emit).toHaveBeenCalled();
  });

  it('should change Color', () => {
    let event = {itemData: 'blue'};
    spyOn(component.valueChange, 'emit');
    component.changeColor(event);
    expect(component.filter.color).toEqual(event.itemData);
    expect(component.valueChange.emit).toHaveBeenCalled();
  });

  it('should change Padre', () => {
    let event = 'Solicitada';
    spyOn(component.valueChange, 'emit');
    component.changePadre(event);
    expect(component.filter.state).toEqual(event);
    expect(component.valueChange.emit).toHaveBeenCalled();
  });
});
