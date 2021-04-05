import { NgModule, NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA, APP_INITIALIZER } from '@angular/core';
import { RouterModule} from '@angular/router';
import { TemplateComponent } from './template/template.component';

@NgModule({
  declarations: [
    TemplateComponent,
  ],
  imports: [
    RouterModule,
  ],
  exports:[
    TemplateComponent
  ],
  schemas: [NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA],
})
export class CoreModule { }
