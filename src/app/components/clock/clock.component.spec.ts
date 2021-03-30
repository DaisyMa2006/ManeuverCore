import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { BitacoraControllerServiceMock } from '@mocks/servicesMock/bitacoraMockService';
import { ExceptionLogBitacoraService } from 'src/app/api/services/sio/exception-log-bitacora.service';
import { ClockServiceEvent } from 'src/app/events/clock.service.Event';
import { SignalRService } from 'src/app/events/signalr.service';
import { ClockComponent } from './clock.component';

describe('ClockComponent', () => {
  let component: ClockComponent;
  let fixture: ComponentFixture<ClockComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ClockComponent ],
      providers:[ 
        {provide:ClockServiceEvent, useClass:ClockServiceEvent},
        { provide: ExceptionLogBitacoraService, useClass: BitacoraControllerServiceMock},
            SignalRService]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ClockComponent);
    component = fixture.componentInstance;
    const serviceSignal: SignalRService = TestBed.get(SignalRService);
    serviceSignal.broadCastListener = function (any, callback, component) {
      callback('foo');
    }
  });

  it('should create', () => {
    component.updateTime = function() {};
    component.ngAfterViewInit();
    expect(component).toBeTruthy();
  });

  it('should set hour, minutes and seconds when minutes and seconds < 10', () => {
    let time = new Date('2020-12-22T11:07:00');
    let hour = time.getHours();
    let minutes = (time.getMinutes() < 10) ? '0' + time.getMinutes() : time.getMinutes().toString();
    let seconds = (time.getSeconds() < 10) ? '0' + time.getSeconds() : time.getSeconds().toString();
    component.updateTime('2020-12-22T11:07:00');
    expect(hour).toEqual(component.hour);
    expect(minutes).toEqual(component.minutes);
    expect(seconds).toEqual(component.seconds);
  });

  it('should set hour, minutes and seconds when minutes and seconds > 10', () => {
    let time = new Date('2020-12-22T11:37:10');
    let hour = time.getHours();
    let minutes = (time.getMinutes() < 10) ? '0' + time.getMinutes() : time.getMinutes().toString();
    let seconds = (time.getSeconds() < 10) ? '0' + time.getSeconds() : time.getSeconds().toString();
    component.updateTime('2020-12-22T11:37:10');
    expect(hour).toEqual(component.hour);
    expect(minutes).toEqual(component.minutes);
    expect(seconds).toEqual(component.seconds);
  });
});
