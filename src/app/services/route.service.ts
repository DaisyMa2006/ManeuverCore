import { Injectable } from '@angular/core';
import { Router, NavigationEnd, Event } from '@angular/router';
import { Subscription, BehaviorSubject } from 'rxjs';
import { SioManeuRoutes } from '../const/routes.const';
@Injectable({
  providedIn: 'root'
})
export class RouteService {
 
  constructor(private router: Router) {
    this.setRouterEvent();
  }
  
  setRouterEvent(): void {
    this.router.events.subscribe((event: Event) => {
      if (event instanceof NavigationEnd) {
        document.title = "SIO";

        var sioManeuRoutes = Object.keys(SioManeuRoutes);
        var urlSplit = this.router.url.split("/");
        
        sioManeuRoutes.forEach(module => {
          if (urlSplit.includes(SioManeuRoutes[module].url))
            document.title = SioManeuRoutes[module].pageTitle;
        });
      }
    });
  }
}
