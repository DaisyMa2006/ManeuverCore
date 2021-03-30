import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class EventsServiceMock {

  constructor(private http: Http, private httpClient: HttpClient) { }

  getLastEvents(obj: any): Promise<any> {
    return Promise.resolve("ok");
  }
}