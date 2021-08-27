import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ManeuversComponent } from './modules/maneuvers/maneuvers.component';
import { EventsManeuversComponent } from './modules/events-maneuvers/events-maneuvers.component';
import { TypicalFlowsComponent } from './modules/masters/typical-flows/typical-flows.component';
import { APP_BASE_HREF } from '@angular/common';
import { DashboardComponent } from './modules/dashboard/dashboard.component';
import { ConsignmentReportComponent } from './components/consignment-report/consignment-report.component';
import { EmptyRouteComponent } from './empty-route/empty-route.component';
import { ManeuversEditComponent } from '@modules/container/maneuvers-edit/maneuvers-edit.component';


const routes: Routes = [
  { path: 'maniobras/tablero-control-ejecuciones', component: ManeuversComponent },
  { path: 'maniobras/eventos-y-maniobras', component: EventsManeuversComponent },
  { path: 'maniobras/edicion/:panel/:id', component: ManeuversEditComponent },
   { path: 'maniobras/edicion/:panel/:id', component: ManeuversEditComponent },
  { path: 'maniobras/edicion/:panel/:id/:flow/:consignmentGroup/:actualStatus/:dateFilter', component: ManeuversEditComponent },
  { path: 'maniobras/edicion/:panel/:dashboard/:id', component: ManeuversEditComponent },
  { path: 'maniobras/edicion/:panel/:dashboard/:id/:flow/:consignmentGroup/:actualStatus/:dateFilter', component: ManeuversEditComponent },
  { path: 'maniobras/edicion/:panel/:typicalFlowTypeId/:id/:elementId', component: ManeuversEditComponent },
 /* { path: 'typical-flows', component: TypicalFlowsComponent }, //borrar
  { path: 'dashboard', component: DashboardComponent },
  { path: 'consignment-report', component: ConsignmentReportComponent },*/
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
