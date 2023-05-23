import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ModalEventsMastersComponent} from './modal-events-masters.component';
import {HttpModule} from '@angular/http';
import {HttpClientTestingModule} from '@angular/common/http/testing';
import {EventsServiceMock} from '@mocks/servicesMock/eventsServiceMock';
import {EventsService} from '@services/sio/events.service';
import {elementsMock} from '@mocks/elementsMock';
import {mocksEventsService} from '@mocks/eventsMock';
import {of} from 'rxjs';
import {CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA} from '@angular/core';

describe('ModalEventsMastersComponent', () => {
  let component: ModalEventsMastersComponent;
  let eventsService: EventsService;
  let fixture: ComponentFixture<ModalEventsMastersComponent>;
  const selectedRecordsMock: any[] = [{id: 1}, {id: 2}, {id: 3}];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        HttpModule,
        HttpClientTestingModule
      ],
      declarations: [ModalEventsMastersComponent],
      providers: [
        {provide: EventsService, useClass: EventsServiceMock},
      ],
      schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
      ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalEventsMastersComponent);
    component = fixture.componentInstance;
    eventsService = TestBed.get(EventsService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('call adding events and close modal events', () => {
    component.modalEventMaster = jasmine.createSpyObj('modalEventMaster', ['hide']);
    component.addingEvent();
    expect(component.modalEventMaster.hide).toHaveBeenCalled();
  });
  it('call close modal and hide modal component', () => {
    component.modalEventMaster = jasmine.createSpyObj('modalEventMaster', ['hide']);

    component.closeModal();
    expect(component.modalEventMaster.hide).toHaveBeenCalled();
  });
  it('Should test rowSelectedOrDeselected', () => {
    component.grid = jasmine.createSpyObj('GridComponent', ['getSelectedRecords']);
    component.grid.getSelectedRecords = () => {
      return elementsMock.slice();
    };
    component.rowSelectedOrDeselected();
    expect(component.eventsSelected.length).toBeGreaterThan(0);
  });
  it('call show modal and open modal component', () => {
    component.modalEventMaster = jasmine.createSpyObj('modalEventMaster', ['show']);
    component.showModalEvent();
    expect(component.modalEventMaster.show).toHaveBeenCalled();
  });
  it('clear consecutive', () => {
    component.clearSearch();
    expect(component.consecutive).toEqual('');
  });
  it('call consecutive and checked', () => {
    const eventMock = new mocksEventsService();
    spyOn(eventsService, 'getEventByConsecutive').and.returnValue(of(eventMock.loadMock().slice()));
    component.consecutive = '2020-1883';
    component.searchConsecutive();
    expect(eventsService.getEventByConsecutive).toHaveBeenCalledWith(component.consecutive);
  });
  it('should api get consecutive and call api', () => {
    const eventMock = new mocksEventsService();
    spyOn(eventsService, 'getEventByConsecutive').and.returnValue(of(eventMock.loadMock().slice()));
    component.consecutive = '2020-1883';
    component.getEventByConsecutive(component.consecutive);
    expect(eventsService.getEventByConsecutive).toHaveBeenCalledWith(component.consecutive);
  })
});
