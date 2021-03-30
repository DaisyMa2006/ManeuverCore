import { Injectable } from '@angular/core';
import { Router, NavigationEnd, Event } from '@angular/router';
import { Subscription, BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class SidebarRouteService {

  routeObservable: Subscription;
  
  private _actualPath = new BehaviorSubject<string>(null);
  pathObservable = this._actualPath.asObservable();
  
  constructor(private router: Router) {
    this.setRouterEvent();
  }

  setRouterEvent(): void {
    this.routeObservable = this.router.events.subscribe((event: Event) => {
      if (event instanceof NavigationEnd) {
        this._actualPath.next(this.router.url);       
      }
    });
  }
}
