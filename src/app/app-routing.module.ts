import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ManeuversComponent } from './modules/maneuvers/maneuvers.component';
import { BladerComponent, CanDeactivateBladerComponent } from './components/blader';
import { EventsManeuversComponent } from './modules/events-maneuvers/events-maneuvers.component';
import { TypesMasterComponent } from './modules/masters/types-master/types-master.component';
import { TypicalFlowsComponent } from './modules/masters/typical-flows/typical-flows.component';
import { TrasitionMatrizComponent } from './modules/trasition-matriz/edit-matrix/trasition-matriz.component';
import { CreateMatrixComponent } from './modules/trasition-matriz/create-matrix/create-matrix.component';
import { VoltageComponent } from './modules/voltage/voltage.component';
import { TypesComponent } from './modules/masters/types/types.component';
import { MenuComponent } from './modules/menu/menu.component';
import { APP_BASE_HREF } from '@angular/common';
import { ManeuversActionsComponent } from './modules/maneuvers-actions/maneuvers-actions.component';
import { DashboardComponent } from './modules/dashboard/dashboard.component';
import { ManeuversEditComponent } from './modules/container/maneuvers-edit/maneuvers-edit.component';
import { ConsignmentReportComponent } from './components/consignment-report/consignment-report.component';
import { MasterListComponent } from './modules/master-list/master-list.component';
import { ReceleReportsComponent } from './modules/recele/recele-reports/recele-reports.component';

const routes: Routes = [
  { path: '', redirectTo: 'menu', pathMatch: 'full' },
  { path: 'menu', component: MenuComponent },
  { path: 'maneuvers', component: ManeuversComponent },
  { path: 'events-maneuvers', component: EventsManeuversComponent },
  { path: 'voltage/:panel', component: VoltageComponent },
  { path: 'types', component: TypesMasterComponent },
  { path: 'master-list', component: MasterListComponent },
  { path: 'types-component', component: TypesComponent },
  { path: 'transition-matrix/:idType/:valueType', component: TrasitionMatrizComponent },
  { path: 'create-matrix', component: CreateMatrixComponent },
  { path: 'maneuvers-actions', component: ManeuversActionsComponent },
  { path: 'recele-reports', component: ReceleReportsComponent },
  { path: 'recele-reports/:panel/:number/:error', component: ReceleReportsComponent },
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
