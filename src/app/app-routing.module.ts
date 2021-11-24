import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ManeuversComponent } from './modules/maneuvers/maneuvers.component';
import { EventsManeuversComponent } from './components/events-maneuvers-masters/events-maneuvers/events-maneuvers.component';
import { TypicalFlowsComponent } from './modules/masters/typical-flows/typical-flows.component';
import { APP_BASE_HREF } from '@angular/common';
import { DashboardComponent } from './modules/dashboard/dashboard.component';
import { ConsignmentReportComponent } from './components/consignment-report/consignment-report.component';
import { EmptyRouteComponent } from './empty-route/empty-route.component';
import { ManeuversEditComponent } from '@modules/container/maneuvers-edit/maneuvers-edit.component';
import { EventsPanelComponent } from './modules/events-panel/events-panel.component';

const routes: Routes = [
  { path: 'maniobras/tablero-control-ejecuciones', component: ManeuversComponent },
  { path: 'maniobras/tablero-control-ejecuciones/:consigmentId', component: ManeuversComponent },
  { path: 'maniobras/eventos', component: EventsPanelComponent },
  // { path: 'maniobras/eventos', component: EventsManeuversComponent },
  { path: 'maniobras/:panel/:id', component: ManeuversEditComponent },
  { path: 'maniobras/:panel/:id/:flow/:consignmentGroup/:actualStatus/:dateFilter', component: ManeuversEditComponent },
  { path: 'maniobras/:panel/:dashboard/:id', component: ManeuversEditComponent },
  { path: 'maniobras/:panel/:dashboard/:id/:flow/:consignmentGroup/:actualStatus/:dateFilter', component: ManeuversEditComponent },
  { path: 'maniobras/:panel/:typicalFlowTypeId/:id/:elementId', component: ManeuversEditComponent },
  { path: 'maniobras/tipicas', component: TypicalFlowsComponent }, // TODO: Validar por que se debe borrar
  { path: 'maniobras/dashboard', component: DashboardComponent },
  { path: 'maniobras/detalle-consignaciones', component: ConsignmentReportComponent },
  { path: '**', component: EmptyRouteComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: false, relativeLinkResolution: 'legacy' })],
  exports: [RouterModule],
  providers: [
    { provide: APP_BASE_HREF, useValue: '/' },
  ],
})
export class AppRoutingModule { }
