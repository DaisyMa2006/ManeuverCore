import { Component, OnInit } from '@angular/core';
import { assetUrl } from 'src/single-spa/asset-url';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { AuthenticationService } from 'src/app/auth/authentication.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})
export class MenuComponent implements OnInit {


  public urlItem = {
    dashboard: '',
    control: '',
    eventos: '',
    voltaje: '',
    infoOperativa: '',
    manTipicas: '',
    listasMaestras: '',
    matrices: '',
    recele: '',
    generacion: '',
  };
  validated: any[];

  constructor(
    private router: Router,
    private auth: AuthenticationService
  ) { }

  ngOnInit() {
    this.urlItem.dashboard = assetUrl('img/iconos/ico-dashboard.svg');
    this.urlItem.control = assetUrl('img/iconos/ico-control_ejecuciones.svg');
    this.urlItem.eventos = assetUrl('img/iconos/ico-eventos.svg');
    this.urlItem.voltaje = assetUrl('img/iconos/ico-control-de-voltage.svg');
    this.urlItem.infoOperativa = assetUrl('img/iconos/ico-informacion-operativa.svg');
    this.urlItem.manTipicas = assetUrl('img/iconos/ico-maniobras-tipicas.svg');
    this.urlItem.listasMaestras = assetUrl('img/iconos/ico-lista-maestras.svg');
    this.urlItem.matrices = assetUrl('img/iconos/ico-matrices-de-transicion.svg');
    this.urlItem.recele = assetUrl('img/iconos/ico-recomendaciones-electricas.svg');
    this.urlItem.generacion = assetUrl('img/iconos/ico-generacion.svg');
    this.validated = this.auth.objectPermissions();
  }

  redirect(url): void {
    window.open("/maniobras" + url, '_blank');
  }

  redirectRouter(url): void {  
    localStorage.removeItem('TempFilter');
    localStorage.removeItem('TempTextCons');
    this.router.navigate([url]);
  }
  //Valida roles, permisos y obtiene los permisos logeados
  get permissions() {
    return environment.permissions
  }
  hasPermission(permission): boolean {
    let resp = this.auth.hasUserPermissions(permission);
    return resp;
  }
  hasRole(role): boolean {
    return this.auth.hasUserRoles(role);
  }
}
