import { Injectable } from '@angular/core';
import { Response } from '@angular/http';

//Models
import { EventsModel } from '../../../model/events.model'
import {of} from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class EventsServiceMock {

    constructor() { }

    getLastEvents(idEvent): Promise<any> {
        return Promise.resolve('ok');
    }

    getEventsByDate(date: string): Promise<any> {
        return Promise.resolve('ok');
    }

    getEventsByDateRange(startdate: string, endDate: string): Promise<any> {
        return Promise.resolve('ok');
    }

    getEventById(id: string): Promise<any> {
        return Promise.resolve('ok');
    }

    createEvent(Event: EventsModel): Promise<any> {
        return Promise.resolve('ok');
    }

    deleteEvent(id: string) {
        return Promise.resolve('ok');
    }

    /**
   * Edición de eventos
   * @param events 
   * @param id 
   */
    updateEvent(events: EventsModel): Promise<any> {
        return Promise.resolve('ok');
    }
    getEventByConsecutive(consecutive: string) {
        return of([]);
    }
    private extractArrayData(res: Response) {
        let body = res.json();
        return body || [];
    }

    private handleError(error: any): Promise<any> {
        return Promise.reject(error.message || error);
    }

    private extractDataResponse(res: Response) {
        if (res.text() === 'true') {
            return {};
        }
        let body = res.json();
        return body || {};
    }
}


