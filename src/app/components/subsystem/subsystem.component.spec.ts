import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { SubsystemComponent } from './subsystem.component';
import { HttpModule } from '@angular/http';
import { ElementsService } from '../../api/services/sio/elements.service';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';
import { elementsMock } from '@mocks/elementsMock';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';

require('jquery-ui-dist/jquery-ui');
const $ = require('jquery');

describe('SubsystemComponent', () => {
  let component: SubsystemComponent;
  let elementsService: ElementsService;
  let fixture: ComponentFixture<SubsystemComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ SubsystemComponent ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ],
      providers:[ElementsService,
        {provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},

      ],
      imports:[HttpModule,
        RouterTestingModule, HttpClientTestingModule,
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SubsystemComponent);
    component = fixture.componentInstance;
    component.element = {id: 'Aso2110'};
    elementsService = TestBed.get(ElementsService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('Should test dragModal', () => {
    $.fn.draggable = () => {}
    spyOn($.fn, 'draggable');
    component.dragModal('test');
    expect($.fn.draggable).toHaveBeenCalled()
  })

  it('Should test show', () => {
    spyOn(component['loadingScreenService'],'startLoading');
    $.fn.modal = () => {}
    spyOn($.fn, 'modal');
    component.getSubsystemsByElementId = () => {}
    spyOn(component, 'dragModal');
    component.show('test');
    expect(component.dragModal).toHaveBeenCalled();
  })

  it('Should test getSubsystemsByElementId', () => {
    const  element = {description:'test', id:'123'}
    const promise = Promise.resolve([{id:'1'}])
    component.listSubsystemElements = () => {}
    spyOn(elementsService,'getSubsystems').and.returnValue(promise)
    component.getSubsystemsByElementId('test');
    expect(elementsService.getSubsystems).toHaveBeenCalled()
  })

  it('Should test getSubsystemsByElementId without subsystems', () => {
    const  element = {description:'test', id:'123'}
    const promise = Promise.resolve([])
    component.listSubsystemElements = () => {}
    spyOn(elementsService,'getSubsystems').and.returnValue(promise)
    component.getSubsystemsByElementId('test');
    expect(elementsService.getSubsystems).toHaveBeenCalled()
  })

  it('Should test getSubsystemsByElementId catch', () => {
    const  element = {description:'test', id:'123'}
    const promise = Promise.reject(false)
    spyOn(component['sioAlert'],'userMessages')
    component.getSubsystemsByElementId('test');
    spyOn(elementsService,'getSubsystems').and.returnValue(Promise.resolve(() => {
      expect(component['sioAlert'].userMessages).toHaveBeenCalled()
    }));
  })

  it('Should test listSubsystemElements', () => {
    component.listSubsystemElements('test');
    expect(component.selectedSubsystem).toEqual('test')
  })

  it('Should test insertSelectedElements',() => {
    component.selectedSubsystem = {elements: elementsMock.slice()}
    spyOn(component.addSubsystemElement,'emit');
    const childComponent = jasmine.createSpyObj('closeSubsystemModal', ['nativeElement']);
    component.closeSubsystemModal = childComponent;
    const childComponentClick = jasmine.createSpyObj('nativeElement', ['click']);
    component.closeSubsystemModal.nativeElement = childComponentClick;
    component.insertSelectedElements();
    expect(component.addSubsystemElement.emit);
  })
});
