import { Injectable } from '@angular/core';
import { ClockServiceEvent } from '../../../events/clock.service.Event';
import { Observable, Subject, timer } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';

@Injectable({
    providedIn: 'root'
})

export class ClockService {
    date: Date;
    clock: Observable<Date>;
    clock$ = new Subject<Date>();

    constructor(private clockServiceEvent: ClockServiceEvent) {
        this.clockServiceEvent.onServerTime.subscribe({
            next: (date: Date) => {
                this.date = date;
            }
        })
        this.clock = timer(0, 1000).pipe(map(t => this.date === undefined ? new Date() : new Date(this.date)), shareReplay(1));
    }
    
    getServerTime() {
        return this.date;
    }

    getClock(): Observable<Date> {
        this.clock.subscribe(t => {
            this.clock$.next(t);
        });

        return this.clock$.asObservable();
    }
}