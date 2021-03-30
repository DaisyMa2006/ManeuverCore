import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { TypesComponent } from './types.component';
import { TypeValuesServiceMock } from '@mocks/servicesMock/typeValuesServiceMock';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { HttpModule } from '@angular/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';

describe('TypesComponent', () => {
  let component: TypesComponent;
  let fixture: ComponentFixture<TypesComponent>;
  let typeValuesService: TypeValuesService;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TypesComponent,AssetUrlPipe ],
      providers:[
        TypeValuesService,
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ],
      imports:[HttpModule, HttpClientTestingModule,]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TypesComponent);
    component = fixture.componentInstance;
    typeValuesService = TestBed.get(TypeValuesService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should test onClick', () => {
    spyOn(component, 'getAllTypes');
    component.onClick();
    expect(component.getAllTypes).toHaveBeenCalled();
  });

  it('should get all types', () => {
    spyOn(typeValuesService, 'getAllTypes').and.returnValue(Promise.resolve([{id:'1'}]));
    component.getAllTypes();
    expect(typeValuesService.getAllTypes).toHaveBeenCalled();
  });

  it('should not get all types', () => {
    spyOn(typeValuesService, 'getAllTypes').and.returnValue(Promise.reject({status:500}));
    component.getAllTypes();
    expect(typeValuesService.getAllTypes).toHaveBeenCalled();
  });

  it('should change type', () => {
    let event = {itemData: {name: 'testType'}};
    const childComponent = jasmine.createSpyObj('typesChild', ['getAllTypeValues']);
    component.typesChild = childComponent;
    component.changeTypes(event);
    expect(component.nameType).toEqual(event.itemData.name);
  });
});
