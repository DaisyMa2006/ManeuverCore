import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastModule } from '@syncfusion/ej2-angular-notifications';
import { SioToastComponent } from './components/sio-toast/sio-toast.component';
import { LoadingScreenComponent } from './components/loading-screen/loading-screen.component';
import { DateInputsModule } from '@progress/kendo-angular-dateinputs';
import { DatetimeKendoComponent } from './components/datetimeKendo/datetime.component';
@NgModule({
  declarations: [SioToastComponent, LoadingScreenComponent, DatetimeKendoComponent],
  imports: [
    CommonModule,
    ToastModule,
    DateInputsModule
  ],
  exports: [
    SioToastComponent,
    LoadingScreenComponent,
    DatetimeKendoComponent
  ]
})
export class SharedModule { }
