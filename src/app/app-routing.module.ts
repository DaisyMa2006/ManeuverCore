import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ManeuversComponent } from './modules/maneuvers/maneuvers.component';
import { BladerComponent, CanDeactivateBladerComponent } from './components/blader';
import { EventsManeuversComponent } from './modules/events-maneuvers/events-maneuvers.component';
import { TypicalFlowsComponent } from './modules/masters/typical-flows/typical-flows.component';
import { MenuComponent } from './modules/menu/menu.component';
import { APP_BASE_HREF } from '@angular/common';
import { DashboardComponent } from './modules/dashboard/dashboard.component';
import { ManeuversEditComponent } from './modules/container/maneuvers-edit/maneuvers-edit.component';
import { ConsignmentReportComponent } from './components/consignment-report/consignment-report.component';


const routes: Routes = [
  { path: '', redirectTo: 'menu', pathMatch: 'full' },
  { path: 'menu', component: MenuComponent },
  { path: 'maneuvers', component: ManeuversComponent },
  { path: 'events-maneuvers', component: EventsManeuversComponent },
  { path: 'maneuvers-edit/:panel/:id', component: ManeuversEditComponent },
  { path: 'maneuvers-edit/:panel/:id/:flow/:consignmentGroup/:actualStatus/:dateFilter', component: ManeuversEditComponent },
  { path: 'maneuvers-edit/:panel/:dashboard/:id', component: ManeuversEditComponent },
  { path: 'maneuvers-edit/:panel/:dashboard/:id/:flow/:consignmentGroup/:actualStatus/:dateFilter', component: ManeuversEditComponent },
  { path: 'maneuvers-edit/:panel/:typicalFlowTypeId/:id/:elementId', component: ManeuversEditComponent },
  { path: 'typical-flows', component: TypicalFlowsComponent }, //borrar
  { path: 'dashboard', component: DashboardComponent },
  { path: 'maneuvers', component: ManeuversComponent, data: { breadcrumb: 'maniobras' } },
  { path: 'consignment-report/:panel/:consignmentId', component: ConsignmentReportComponent },
  {
    path: 'blader/:entry',
    component: BladerComponent,
    canDeactivate: [CanDeactivateBladerComponent]
  },
  // {
  //   path:'activos',component:ActivosComponent,
  //   data: {breadcrumb:'activos'},
  //   children:[
  //     {path:'test',component:TestComponent,data: {breadcrumb:'test'}}
  //   ]
  // },
  { path: '**', redirectTo: 'menu' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: false })],
  exports: [RouterModule],
  providers: [
    { provide: APP_BASE_HREF, useValue: '/menu' },
  ],
})
export class AppRoutingModule { }
