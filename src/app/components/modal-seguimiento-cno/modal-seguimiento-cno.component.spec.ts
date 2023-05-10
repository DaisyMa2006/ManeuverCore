import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ModalSeguimientoCnoComponent} from './modal-seguimiento-cno.component';
import {HttpModule} from '@angular/http';
import {HttpClientTestingModule} from '@angular/common/http/testing';
import {AuthenticationService} from '@auth/authentication.service';
import {AuthenticationMock} from '@mocks/authenticationMock';
import {ElementControllerService} from '../../db/controller/element.controller.service';
import {ElementControllerServiceMock} from '@mocks/servicesMock/elementControllerServiceMock';
import {ElementsServiceEvent} from '../../events/elements.service.event';

describe('ModalSeguimientoCnoComponent', () => {
  let component: ModalSeguimientoCnoComponent;
  let fixture: ComponentFixture<ModalSeguimientoCnoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [
        ModalSeguimientoCnoComponent
      ],
      imports: [
        HttpModule,
        HttpClientTestingModule
      ],
      providers: [
        ElementsServiceEvent,
        { provide: AuthenticationService, useClass: AuthenticationMock },
        { provide: ElementControllerService, useClass: ElementControllerServiceMock },
      ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalSeguimientoCnoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

});
