import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HttpModule, JsonpModule, RequestOptions } from '@angular/http';
import { HttpClient, HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { EmptyRouteComponent } from './empty-route/empty-route.component';
import { APP_BASE_HREF } from '@angular/common';
import { CoreModule } from './core/core.module';
import { SharedModule } from './shared/shared.module';
import { LoadingScreenComponent } from './core/template/loading-screen/loading-screen.component';


// External Modules
import { GridModule, GridAllModule, PagerModule, PagerAllModule } from '@syncfusion/ej2-angular-grids';
import {
  PageService, SortService, FilterService, GroupService, ToolbarService,
  ExcelExportService, SearchService
} from '@syncfusion/ej2-angular-grids';
import { AccordionModule } from '@syncfusion/ej2-angular-navigations';
import { DateTimePickerModule, CalendarModule } from '@syncfusion/ej2-angular-calendars';
import { SwitchComponent, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { TabAllModule } from '@syncfusion/ej2-angular-navigations';
import { TabModule } from '@syncfusion/ej2-angular-navigations';

// Translation
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';

/*********** Services ************/
import { CustomRequestOptions } from './api/api';
import { LocalStorageService } from './api/services/local-storage.service';
import { ConsignacionesService } from './api/services/sio/consignaciones.service';
import { TypeValuesService } from './api/services/sio/type-values.service';
import { ManeuversService } from './api/services/sio/maneuvers.service';
import { AuthenticationService } from './auth/authentication.service';
import { GeneralService } from './api/services/sio/general.service';
import { ElementsService } from '../app/api/services/sio/elements.service';
import { SignalRService } from './events/signalr.service';
import { SignalrRecelePI } from './events/signalrRecelePI.service';
import { FlowService } from './api/services/sio/flow.service';
import { ElementActionTypeService } from './api/services/sio/element-action-type';
import { DbService } from './db/indexeddb.service';
import { MatrixControllerService } from './db/controller/matrix.controller.service';
import { ElementControllerService } from './db/controller/element.controller.service';
import { AditionalFieldControllerService } from './db/controller/aditionalfield.controller.service';
import { ElementActionTypeControllerService } from './db/controller/elementactiontype.controller.service';
import { ElementPartnerControllerService } from './db/controller/elementpartner.controller.service';
import { ClockService } from './api/services/sio/clock.service';
import { SessionStorageService } from './api/services/session-storage.service';
import { TypicalFlowService } from './api/services/sio/typical-flow.service';
import { ActionsServiceEvent } from './events/actions.service.Event';
import { MasterListServiceEvent } from './events/masterList.service.Event';
import { FlowServiceEvent } from './events/flow.service.Event';
import { FlowSelectableElementService } from './api/services/sio/flowSelectableElement.service';

/******** Components *************/
import { NavbarComponent } from './components/navbar/navbar.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { MessageComponent } from './components/message/message.component';
import { ElementsComponent } from './components/elements/elements.component';
import { NgbDatepickerModule } from '@ng-bootstrap/ng-bootstrap';
import { DateComponent } from './components/date/date.component';
import { ComboboxComponent } from './components/combobox/combobox.component';
import { ClockComponent } from './components/clock/clock.component';
import { LoadingScreenInterceptor } from './utils/loading-interceptor';
import { AdditionalFieldsEditComponent } from './components/draganddrop/edit/additional-fields-edit/additional-fields-edit.component';
import { UploaderModule } from '@syncfusion/ej2-angular-inputs';
import { LockedEditComponent } from './components/draganddrop/edit/locked-edit/locked-edit.component'

/******** Components syncfusion *************/
import { ComboBoxModule, MultiSelectModule, DropDownListAllModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule, NumericTextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DatePickerModule } from '@syncfusion/ej2-angular-calendars';
import { TooltipModule } from '@syncfusion/ej2-angular-popups';
import { MaskedTextBoxModule } from '@syncfusion/ej2-angular-inputs';

/******** Events *************/
import { TranslationServiceEvent } from './events/translation.service.Event'
import { ActivosServiceEvent } from './events/activos.service.Event'
import { ErrorServiceEvent } from './events/error.service.Event'
import { DateTimeServiceEvent } from './events/datetime.service.Event'
import { DragManeuverServiceEvent } from './events/drag-maneuver.service.Event'
import { EventManeuverServiceEvent } from './events/events-maneuver.service.Event'
import { ClockServiceEvent } from './events/clock.service.Event'
import { UserServiceEvent } from './events/user.service.Event'
import { VoltageServiceEvent } from './events/voltage.service.Event'
import { IndexedDBServiceEvent } from './events/indexedDB.service.Event'

/******** Pipes *************/
import { BreadCrumbPipe } from './pipe/breadcrumb.pipe';
import { ReversePipe, FilterVoltageElementPipe, OrderByVoltageDatePipe } from './pipe/voltage.pipe';
import { ConvertDatePipe, FilterConsignmentsFlagsPipe, ConvertDateFormatPipe, ReplacePipe, ArrayFlowsPipe, removeAccentPipe,ReplaceCharacteresPipe, ConvertDateToHoursPipe } from './pipe/consignments.pipe'
import { FilterTransitionPipe } from './pipe/transitions.pipe'
import { TimesPipe, ClearTimePipe } from './pipe/times.pipe'
import { DlDateTimeDateModule, DlDateTimePickerModule, DlDateTimeInputModule } from 'angular-bootstrap-datetimepicker';

/******** modules *************/
import { ManeuversComponent } from './modules/maneuvers/maneuvers.component';
import { CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { SidebarModule } from '@syncfusion/ej2-angular-navigations';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { DatetimeComponent } from './components/datetime/datetime.component';
import { EventsManeuversComponent } from './modules/events-maneuvers/events-maneuvers.component';
import { DashboardComponent } from './modules/dashboard/dashboard.component';

import {
  BladerModule,
  BladeRegistry,
  BladeMetaData
} from './components/blader/index';
import { ConnecteduserComponent } from './components/connecteduser/connecteduser.component';
import { DraggableEditComponent } from './components/draganddrop/edit/index/index.component';
import { DraggableContentEditComponent } from './components/draganddrop/edit/content/content.component';
import { DraggableContentBodyEditComponent } from './components/draganddrop/edit/body/body.component';
import { DraggableFooterErrorsEditComponent } from './components/draganddrop/edit/error/error.component';
import { DraggableFooterOptionEditComponent } from './components/draganddrop/edit/option/option.component';
import { DraggableElementsEditComponent } from './components/draganddrop/edit/elements/elements.component';
import { TimeAutomaticComponent } from './components/time-automatic/time-automatic.component';
import { TypicalFlowsComponent } from './modules/masters/typical-flows/typical-flows.component';
import { HistoricalComponent } from './components/historical/historical.component';
import { TypicalComponent } from './components/typical/typical.component';
import { SubsystemComponent } from './components/subsystem/subsystem.component';
import { RadioButtonModule } from '@syncfusion/ej2-angular-buttons';
import { MenuComponent } from './modules/menu/menu.component';
import { DateInputsModule } from '@progress/kendo-angular-dateinputs';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AssetUrlPipe } from './asset-url.pipe';
import 'jquery-ui-dist/jquery-ui';
import 'bootstrap';
import { ConsignmentReportComponent } from './components/consignment-report/consignment-report.component';
import {ManeuversDashboardComponent} from './components/dashboard/maneuvers/maneuvers.component';
import { SectionTimesComponent } from './components/draganddrop/section-times/section-times.component';
import { ConsignmentGroupGridComponent } from './components/draganddrop/consignment-group-grid/consignment-group-grid.component';
import { ManeuversEditComponent } from './modules/container/maneuvers-edit/maneuvers-edit.component';
import { DropdownlistComponent } from './components/dropdownlist/dropdownlist.component';
import { ActionsDashboardComponent } from './components/dashboard/actions-dashboard/actions-dashboard.component';
import {DragDropModule} from '@angular/cdk/drag-drop';
import { ReceleDashboardComponent } from './components/dashboard/recele-dashboard/recele-dashboard.component';
import { ModalFlowsComponent } from './components/modal-flows/modal-flows.component';
import { AdditionalFieldsConsignmentComponent } from './components/additional-fields-consignment/additional-fields-consignment.component';
import { AdditionalFieldsSettledComponent } from './components/additional-fields-settled/additional-fields-settled.component';
import { ModalEditTimesComponent } from './components/draganddrop/modal-edit-times/modal-edit-times.component';
import { CreateEventModalComponent } from './components/create-event-modal/create-event-modal.component';
import { CloneManeuverComponent } from './components/clone-maneuver/clone-maneuver.component';


@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    SidebarComponent,
    MessageComponent,
    ElementsComponent,
    DateComponent,
    ComboboxComponent,
    DatetimeComponent,
    ClockComponent,
    EmptyRouteComponent,
    ConsignmentReportComponent,

    // pipes
    BreadCrumbPipe,
    ConvertDatePipe,
    ReplacePipe,
    removeAccentPipe,
    ReplaceCharacteresPipe,
    ArrayFlowsPipe,
    TimesPipe,
    ClearTimePipe,
    FilterConsignmentsFlagsPipe,
    ConvertDateFormatPipe,
    FilterTransitionPipe,
    ReversePipe,
    FilterVoltageElementPipe,
    OrderByVoltageDatePipe,
    ConvertDateToHoursPipe,

    // modules:business rules
    ManeuversComponent,
    ConnecteduserComponent,
    DraggableEditComponent,
    DraggableContentEditComponent,
    DraggableContentBodyEditComponent,
    DraggableFooterErrorsEditComponent,
    DraggableFooterOptionEditComponent,
    DraggableElementsEditComponent,
    TimeAutomaticComponent,
    TypicalFlowsComponent,
    EventsManeuversComponent,
    HistoricalComponent,
    TypicalComponent,
    SubsystemComponent,
    AdditionalFieldsEditComponent,
    MenuComponent,
    AssetUrlPipe,
    LockedEditComponent,
    DashboardComponent,
    ManeuversDashboardComponent,
    SectionTimesComponent,
    ConsignmentGroupGridComponent,
    ManeuversEditComponent,
    DropdownlistComponent,
    ActionsDashboardComponent,
    ReceleDashboardComponent,
    ModalFlowsComponent,
    AdditionalFieldsConsignmentComponent,
    AdditionalFieldsSettledComponent,
    ModalEditTimesComponent,
    LoadingScreenComponent,
    CreateEventModalComponent,
    CloneManeuverComponent,
  ],
  entryComponents: [
    MessageComponent
  ],
  imports: [
    SharedModule,
    CoreModule,
    UploaderModule,
    BrowserModule,
    FormsModule,
    ReactiveFormsModule,
    AppRoutingModule,
    HttpModule,
    JsonpModule,
    RadioButtonModule,
    HttpClientModule,
    SwitchModule,
    ComboBoxModule,
    MultiSelectModule,
    NumericTextBoxModule,
    TextBoxModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: (http: HttpClient) => {
          return new TranslateHttpLoader(http);
        },
        deps: [HttpClient]
      }
    }),
    GridModule,
    GridAllModule,
    PagerModule, 
    PagerAllModule,
    AccordionModule,
    DropDownListAllModule,
    SwitchModule,
    DateTimePickerModule,
    CalendarModule,
    NgbDatepickerModule,
    DatePickerModule,
    MaskedTextBoxModule,
    TooltipModule,
    DlDateTimePickerModule,
    DlDateTimeDateModule,
    DlDateTimeInputModule,
    BladerModule,
    CheckBoxModule,
    SidebarModule,
    DialogModule,
    DateInputsModule,
    BrowserAnimationsModule,
    TabAllModule,
    TabModule,
    DragDropModule
  ],
  exports: [
    SwitchComponent,
    DragDropModule,
    LoadingScreenComponent
  ],
  providers: [
    { provide: APP_BASE_HREF, useValue: '/maneuverCore' },
    { provide: RequestOptions, useClass: CustomRequestOptions },
    LocalStorageService,
    AuthenticationService,
    ConsignacionesService,
    GeneralService,
    ElementsService,
    ElementActionTypeService,
    TypeValuesService,
    ManeuversService,
    TranslationServiceEvent,
    ActivosServiceEvent,
    ErrorServiceEvent,
    DateTimeServiceEvent,
    DragManeuverServiceEvent,
    EventManeuverServiceEvent,
    ClockServiceEvent,
    UserServiceEvent,
    ActionsServiceEvent,
    MasterListServiceEvent,
    FlowServiceEvent,
    VoltageServiceEvent,
    IndexedDBServiceEvent,
    PageService,
    SortService,
    FilterService,
    GroupService,
    ToolbarService,
    ExcelExportService,
    SearchService,
    DatePipe,
    SignalRService,
    SignalrRecelePI,
    FlowService,
    DbService,
    MatrixControllerService,
    ElementControllerService,
    AditionalFieldControllerService,
    ElementActionTypeControllerService,
    ElementPartnerControllerService,
    ClockService,
    TypicalFlowService,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: LoadingScreenInterceptor,
      multi: true
    },
    SessionStorageService,
    FlowSelectableElementService
  ],
  bootstrap: [AppComponent],
})
export class AppModule {
  public constructor(
    private _bladeRegistry: BladeRegistry
  ) {
    this._bladeRegistry.register(new BladeMetaData('entry', ManeuversComponent));
  }
}
