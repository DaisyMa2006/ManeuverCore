import { Component, OnInit, EventEmitter, Output } from '@angular/core';
import { assetUrl } from 'src/single-spa/asset-url';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { ManeuverStateTracker } from 'src/app/api/services/sio/maneuver-state-tracker.service';
import { EventManeuverServiceEvent } from 'src/app/events/events-maneuver.service.Event';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {

  @Output() toggleClick = new EventEmitter();
  public urlItem = {
    consulta: '',
    ingreso: '',
    admon: '',
    reporte: '',
    xm: '',
    home: '',
    sio: ''
  };
  public user = {
    empresa: '',
    nombre: ''
  };

  constructor(private auth: AuthenticationService,
    private maneuverStateTrackerService: ManeuverStateTracker,
    private eventManeuverServiceEvent: EventManeuverServiceEvent,
    private router: Router,
  ) { }

  ngOnInit() {
    this.urlItem.sio = assetUrl('img/iconos/img_logo_sio.svg');
    const user = this.auth.user() as any;
    this.user.nombre = user.name;
    this.user.empresa = user.companies.length > 0 ? user.companies[0].nombre : 'No registra';
  }

  onToggleClick() {
    this.toggleClick.emit(event);
  }

  onDockMenu() {
    const navbarDock = document.querySelector(".navbar-projects") as Element;
    if (navbarDock.classList.contains("active")) {
      navbarDock.classList.remove("active");
      navbarDock.classList.add("hidden");
      navbarDock.classList.remove("open-sidebar");
    }
    else {
      navbarDock.classList.add("active");
      navbarDock.classList.remove("hidden");
      navbarDock.classList.add("open-sidebar");
    }
  }

  validateRedirect() {
    const urlActual = this.eventManeuverServiceEvent.getActualUrl(this.router);
    if (this.eventManeuverServiceEvent.validateUrl(urlActual, '')) {
      this.router.navigate(['#']);
    }
  }
}
