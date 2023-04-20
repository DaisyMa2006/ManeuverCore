import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EventsMastersSAEBNoSurpassesGoalComponent } from './events-masters-saeb-no-surpasses-goal.component';
import { AuthenticationService } from '@auth/authentication.service';
import { AuthenticationMock } from '@utils/mocks/authenticationMock';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { HttpModule } from '@angular/http';

describe('EventsMastersSAEBNoSurpassesGoalComponent', () => {
  let component: EventsMastersSAEBNoSurpassesGoalComponent;
  let fixture: ComponentFixture<EventsMastersSAEBNoSurpassesGoalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EventsMastersSAEBNoSurpassesGoalComponent ],
      imports: [
        HttpModule,
        HttpClientTestingModule,
      ],
      providers: [
        { provide: AuthenticationService, useClass: AuthenticationMock },
      ],
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EventsMastersSAEBNoSurpassesGoalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show modal master event SAEB function', () => {
    component.modalMastersEventSAEB = jasmine.createSpyObj('modalMastersEventSAEB', ['show']);
    component.showModalMasterEventSAEB();
    expect(component.modalMastersEventSAEB.show).toHaveBeenCalled();
  });

  it('should hide modal master event SAEB function', () => {
    component.modalMastersEventSAEB = jasmine.createSpyObj('modalMastersEventSAEB', ['hide']);
    component.closeModalMasterEventSAEB();
    expect(component.modalMastersEventSAEB.hide).toHaveBeenCalled();
  });

});
