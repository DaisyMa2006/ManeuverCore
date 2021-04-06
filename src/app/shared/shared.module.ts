import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastModule } from '@syncfusion/ej2-angular-notifications';
import { SioToastComponent } from './components/sio-toast/sio-toast.component';
import { EmptyComponent } from './components/empty/empty.component';

@NgModule({
  declarations: [SioToastComponent, EmptyComponent],
  imports: [
    CommonModule,
    ToastModule
  ],
  exports: [
    SioToastComponent
  ]
})
export class SharedModule { }
