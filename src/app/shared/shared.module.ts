import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastModule } from '@syncfusion/ej2-angular-notifications';
import { SioToastComponent } from './components/sio-toast/sio-toast.component';
import { LoadingScreenComponent } from './components/loading-screen/loading-screen.component';

@NgModule({
  declarations: [SioToastComponent, LoadingScreenComponent],
  imports: [
    CommonModule,
    ToastModule
  ],
  exports: [
    SioToastComponent,
    LoadingScreenComponent
  ]
})
export class SharedModule { }
