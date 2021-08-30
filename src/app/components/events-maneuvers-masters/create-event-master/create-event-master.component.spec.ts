import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateEventMasterComponent } from './create-event-master.component';

describe('CreateEventMasterComponent', () => {
  let component: CreateEventMasterComponent;
  let fixture: ComponentFixture<CreateEventMasterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CreateEventMasterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateEventMasterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
