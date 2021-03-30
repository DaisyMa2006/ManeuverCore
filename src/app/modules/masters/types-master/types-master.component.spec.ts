import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TypesMasterComponent } from './types-master.component';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpModule } from '@angular/http';
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { TypeValuesServiceMock } from '@mocks/servicesMock/typeValuesServiceMock';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { FormBuilder } from '@angular/forms';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('TypesMasterComponent', () => {
  let component: TypesMasterComponent;
  let fixture: ComponentFixture<TypesMasterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ 
        TypesMasterComponent,
        AssetUrlPipe 
      ],
      imports: [
        RouterTestingModule,
        HttpModule,
        HttpClientTestingModule
      ],
      providers: [
        FormBuilder,
        {provide: TypeValuesService,useClass:TypeValuesServiceMock},
        {provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TypesMasterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
