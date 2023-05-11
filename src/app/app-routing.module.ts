import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ManeuversComponent } from './modules/maneuvers/maneuvers.component';
import { TypicalFlowsComponent } from './modules/masters/typical-flows/typical-flows.component';
import { APP_BASE_HREF } from '@angular/common';
import { DashboardComponent } from './modules/dashboard/dashboard.component';
import { ConsignmentReportComponent } from './components/consignment-report/consignment-report.component';
import { EmptyRouteComponent } from './empty-route/empty-route.component';
import { ManeuversEditComponent } from '@modules/container/maneuvers-edit/maneuvers-edit.component';
import { EventsPanelComponent } from './modules/events-panel/events-panel.component';
import { SioManeuRoutes } from './const/routes.const';
import { WindowNewEvent } from '@components/events-maneuvers-masters/window-new-event/window-new-event.component';

const mf = "maniobras/";

const routes: Routes = [
  { path: mf + SioManeuRoutes.tableroControl.url, component: ManeuversComponent },
  { path: mf + SioManeuRoutes.tableroControl.url + '/:consigmentId', component: ManeuversComponent },
  { path: mf + SioManeuRoutes.eventos.url, component: EventsPanelComponent },
  { path: mf + SioManeuRoutes.eventos.url + '/:dateMasterEvent/:consecutiveMasterEvent', component: EventsPanelComponent },
  { path: mf + SioManeuRoutes.eventos.url + '/evento-no-programado/:action/:id', component: WindowNewEvent },

  { path: mf + ':panel/:id', component: ManeuversEditComponent },
  { path: mf + ':panel/:id/:flow/:consignmentGroup/:actualStatus/:dateFilter', component: ManeuversEditComponent },
  { path: mf + ':panel/:dashboard/:id', component: ManeuversEditComponent },
  { path: mf + ':panel/:dashboard/:id/:flow/:consignmentGroup/:actualStatus/:dateFilter', component: ManeuversEditComponent },
  { path: mf + ':panel/:typicalFlowTypeId/:id/:elementId', component: ManeuversEditComponent },

  { path: mf + SioManeuRoutes.tipicas.url, component: TypicalFlowsComponent }, // TODO: Validar por que se debe borrar
  { path: mf + SioManeuRoutes.dashboard.url, component: DashboardComponent },
  { path: mf + SioManeuRoutes.detalleConsignacion.url, component: ConsignmentReportComponent },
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
