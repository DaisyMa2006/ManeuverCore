import { TestBed, async, ComponentFixture } from '@angular/core/testing';
import { SidebarSioComponent } from './sidebar.component';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterTestingModule } from '@angular/router/testing';
import { EventManeuverServiceEvent } from 'src/app/events/events-maneuver.service.Event'
import { SioMenuModel } from 'src/app/shared/model/sio-menu.model';
import { SioMttoMenu } from 'src/app/modules/menu/items-menu';

class AuthenticationServiceStub {
    user() {
        return {name:'Sacl', permissions: []}
    }
    check() {
        return true
    }
    hasUserPermissions() {
        return true
    }
    getItemVisible() {
      return [];
    }
}

describe('SidebarSioComponent', () => {
    let component: SidebarSioComponent;
    let fixture: ComponentFixture<SidebarSioComponent>;
  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        SidebarSioComponent
      ],
      imports: [
        RouterTestingModule
      ],
      providers: [
        EventManeuverServiceEvent,
        {provide: AuthenticationService, useClass: AuthenticationServiceStub}
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    }).compileComponents();
  }));


  beforeEach(() => {
    fixture = TestBed.createComponent(SidebarSioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('HU47177 - should exist Eventos y maniobras on items', () => {
    const dataMenu = SioMttoMenu;
    const eventItem = dataMenu.find(p => p.name == 'Eventos y maniobras');
    expect(eventItem).not.toBeUndefined();
  });
});
