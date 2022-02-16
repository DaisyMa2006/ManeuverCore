import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateEventMasterEnsRegistryModalComponent } from './create-event-master-ens-registry-modal.component';

describe('CreateEventMasterEnsRegistryModalComponent', () => {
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
});
