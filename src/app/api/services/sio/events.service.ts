import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Http, Response} from '@angular/http';
import { Guid } from 'guid-typescript';
import {Observable} from 'rxjs';

//Models
import {EventsModel} from '../../../model/events.model';

@Injectable({
  providedIn: 'root'
})
export class EventsService {

  constructor(private http: Http, private httpClient: HttpClient) {
  }

  getLastEvents(idEvent): Promise<any> {
    return this.http
      .get(`Event?eventId=${idEvent}`)
      .toPromise()
      .then(this.extractArrayData)
      .catch(this.handleError);
  }

  getEventsByDate(date: string): Promise<any> {
    return this.http
      .get(`Event/getbyday/${date}`)
      .toPromise()
      .then(this.extractArrayData)
      .catch(this.handleError);
  }

  getEventsByDateRange(startdate: string, endDate: string): Promise<any> {
    return this.http
      .get(`Event/getEventsByDateRange/${startdate}/${endDate}`)
      .toPromise()
      .then(this.extractArrayData)
      .catch(this.handleError);
  }

  getEventById(id: string): Promise<any> {
    return this.http
      .get(`Event/getById/${id}`)
      .toPromise()
      .then(this.extractDataResponse)
      .catch(this.handleError);
  }

  createEvent(Event: EventsModel): Promise<any> {
    return this.http
      .post('event/create', Event)
      .toPromise()
      .then(this.extractDataResponse)
      .catch(this.handleError);
  }

  deleteEvent(id: string) {
    return this.http
      .post(`event/delete/${id}`, id)
      .toPromise()
      .then(this.extractDataResponse)
      .catch(this.handleError);
  }

  getEventsByFilters(filters): Observable<any> {
    return this.httpClient.post('event/getEventsByFilters', filters);
  }
  
  setStatusEvent(eventId: Guid): Observable<any> {
    return this.httpClient.get(`flow/setStatusEvent/${eventId}`);
  }

  /**
   * Edición de eventos
   * @param events
   * @param id
   */
  updateEvent(events: EventsModel): Promise<any> {
    return this.http
      .post('event/update', events)
      .toPromise()
      .then(this.extractDataResponse)
      .catch(this.handleError);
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

  getEventByConsecutive(consecutive: string) {
    return this.httpClient.get(`event/getByConsecutive/${consecutive}`);
  }
}


