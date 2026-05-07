import { EventsMastersValidityComponent } from './components/events-maneuvers-masters/events-masters-validity/events-masters-validity.component';
import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {DatePipe, registerLocaleData, TitleCasePipe} from '@angular/common';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { Http, HttpModule, JsonpModule } from '@angular/http';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { EmptyRouteComponent } from './empty-route/empty-route.component';
import { SharedModule } from './shared/shared.module';

// External Modules
import { GridModule, GridAllModule, PagerModule, PagerAllModule } from '@syncfusion/ej2-angular-grids';
import {
  PageService, SortService, FilterService, GroupService, ToolbarService,
  ExcelExportService, SearchService
} from '@syncfusion/ej2-angular-grids';
import { AccordionModule } from '@syncfusion/ej2-angular-navigations';
import { DateTimePickerModule, CalendarModule, TimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { SwitchComponent, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { TabAllModule } from '@syncfusion/ej2-angular-navigations';
import { TabModule } from '@syncfusion/ej2-angular-navigations';

// Translation

/*********** Services ************/
import { LocalStorageService } from './api/services/local-storage.service';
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
import { FlowServiceEvent } from './events/flow.service.Event';
import { FlowSelectableElementService } from './api/services/sio/flowSelectableElement.service';

/******** Components *************/
import { MessageComponent } from './components/message/message.component';
import { ElementsComponent } from './components/elements/elements.component';
import { DateComponent } from './components/date/date.component';
import { ComboboxComponent } from './components/combobox/combobox.component';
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
import { DateTimeServiceEvent } from './events/datetime.service.Event'
import { DragManeuverServiceEvent } from './events/drag-maneuver.service.Event'
import { EventManeuverServiceEvent } from './events/events-maneuver.service.Event'
import { ClockServiceEvent } from './events/clock.service.Event'
import { UserServiceEvent } from './events/user.service.Event'

/******** Pipes *************/
import { BreadCrumbPipe } from './pipe/breadcrumb.pipe';
import { ReversePipe, FilterVoltageElementPipe, OrderByVoltageDatePipe } from './pipe/voltage.pipe';
import { ConvertDatePipe, FilterConsignmentsFlagsPipe, ConvertDateFormatPipe, ReplacePipe, ArrayFlowsPipe, removeAccentPipe,ReplaceCharacteresPipe, ConvertDateToHoursPipe, ConvertDateDDMMYYYY } from './pipe/consignments.pipe'
import { FilterTransitionPipe } from './pipe/transitions.pipe'
import { TimesPipe, ClearTimePipe } from './pipe/times.pipe'

/******** modules *************/
import { ManeuversComponent } from './modules/maneuvers/maneuvers.component';
import { CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { SidebarModule } from '@syncfusion/ej2-angular-navigations';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { DatetimeComponent } from './components/datetime/datetime.component';
import { EventsManeuversComponent } from './components/events-maneuvers-masters/events-maneuvers/events-maneuvers.component';
import { DashboardComponent } from './modules/dashboard/dashboard.component';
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
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AssetUrlPipe } from './asset-url.pipe';
import { ConsignmentReportComponent } from './components/consignment-report/consignment-report.component';
import {ManeuversDashboardComponent} from './components/dashboard/maneuvers/maneuvers.component';
import { SectionTimesComponent } from './components/draganddrop/section-times/section-times.component';
import { ConsignmentGroupGridComponent } from './components/draganddrop/consignment-group-grid/consignment-group-grid.component';
import { DropdownlistComponent } from './components/dropdownlist/dropdownlist.component';
import { ActionsDashboardComponent } from './components/dashboard/actions-dashboard/actions-dashboard.component';
import {DragDropModule} from '@angular/cdk/drag-drop';
import { ReceleDashboardComponent } from './components/dashboard/recele-dashboard/recele-dashboard.component';
import { ModalFlowsComponent } from './components/modal-flows/modal-flows.component';
import { AdditionalFieldsConsignmentComponent } from './components/additional-fields-consignment/additional-fields-consignment.component';
import { AdditionalFieldsSettledComponent } from './components/additional-fields-settled/additional-fields-settled.component';
import { ModalEditTimesComponent } from './components/draganddrop/modal-edit-times/modal-edit-times.component';
import { CreateEventModalComponent } from './components/events-maneuvers-masters/create-event-modal/create-event-modal.component';
import { CloneManeuverComponent } from './components/clone-maneuver/clone-maneuver.component';
import { ConsignmentGroupComponent } from './components/consignment-group/consignment-group.component';
import { ModalCreateManeuversComponent } from './components/consignment-report/modal-create-maneuvers/modal-create-maneuvers.component';
import { AdditionalFieldsUnavailabilityComponent } from './components/additional-fields-unavailability/additional-fields-unavailability.component';
import { ModalActionsOperativesComponent } from './components/modal-actions-operatives/modal-actions-operatives.component';
import { IndexedDbServiceEvent } from './events/indexedDb.service.Event';
import { ManeuversEditComponent } from '@modules/container/maneuvers-edit/maneuvers-edit.component';

// Idioma español componente Kendo
import { IntlModule } from '@progress/kendo-angular-intl';
import '@progress/kendo-angular-intl/locales/de/all';
import '@progress/kendo-angular-intl/locales/es/all';

// registrar los locales con el nombre que quieras utilizar a la hora de proveer
import localeEsCo from '@angular/common/locales/es-CO';
registerLocaleData(localeEsCo, 'es');
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

import { EventsPanelComponent } from './modules/events-panel/events-panel.component';
import { EventsMastersComponent } from './components/events-maneuvers-masters/events-masters/events-masters.component';
import { CreateEventMasterComponent } from './components/events-maneuvers-masters/create-event-master/create-event-master.component';
import { ModalValidateActionComponent } from './components/modal-validate-action/modal-validate-action.component';
import { SioPromiseInterceptor } from './interceptors/promise.interceptor';
import { SioHttpInterceptor } from './interceptors/http.interceptor';
import { NoAuthorizeInterceptor } from './interceptors/no-authorize.interceptor';
import { ConsignmentSummaryComponent } from './components/draganddrop/consignment-summary/consignment-summary.component';
import { OpenAffectationsComponent } from './components/modal-open-affectations/modal-open-affectations.component';
import { ManeuversListComponent } from './components/dashboard/maneuvers/maneuvers-list/maneuvers-list.component';
import { RouteService } from './services/route.service';
import { AffectationsViewComponent } from './components/affectations-view/affectations-view.component';
import { CreateEventMasterEnsRegistryModalComponent } from './components/events-maneuvers-masters/create-event-master-ens-registry-modal/create-event-master-ens-registry-modal/create-event-master-ens-registry-modal.component';
import { WindowNewEvent } from './components/events-maneuvers-masters/window-new-event/window-new-event.component';
import { UnavailabilityAssociatedComponent } from './components/events-maneuvers-masters/create-event-master-unavailability-associated/unavailability-associated/unavailability-associated.component';
import { SuspensionModalComponent } from './components/suspension-modal/suspension-modal.component';
import { ManeuverInputModeComponent } from './components/events-maneuvers-masters/maneuver-input-mode/maneuver-input-mode.component';
import { CreateManeuverAutomaticComponent } from './components/events-maneuvers-masters/create-maneuver-automatic/create-maneuver-automatic.component';
import { ModalNotificationValidatedComponent } from './components/events-maneuvers-masters/modal-notification-validated/modal-notification-validated.component';
import { ModalBulkUploadActionsComponent } from '@components/modal-bulk-upload-actions/modal-bulk-upload-actions.component';
import { SioUploadFilesComponent } from '@components/sio-upload-files/sio-upload-files.component';
import { TypeValuesControllerService } from './db/controller/typevalues.controller.service';
import { ModalBulkUploadElementsComponent } from '@components/modal-bulk-upload-elements/modal-bulk-upload-elements.component';
import { ModalValidateElementComponent } from './components/modal-validate-elements/modal-validate-elements.component';
import { ModalBulkUploadEnsComponent } from '@components/modal-bulk-upload-ens/modal-bulk-upload-ens.component';
import { ModalValidateEnsesComponent } from '@components/modal-validate-enses/modal-validate-enses.component';
import { ModalResultTextComponent } from '@components/modal-result-text/modal-result-text.component';
import { ModalSettingSAEBComponent } from './components/modal-setting-saeb/modal-setting-saeb.component';
import { InitConsignmentImpactComponent } from './components/init-consignment-impact/init-consignment-impact.component';
import { ModalFilesReceleComponent } from './components/modal-files-recele/modal-files-recele.component';
import { EventsMastersSAEBNoSurpassesGoalComponent } from './components/events-maneuvers-masters/events-masters-saeb-no-surpasses-goal/events-masters-saeb-no-surpasses-goal.component';
import { SeguimientoCnoComponent } from './components/events-maneuvers-masters/seguimiento-cno-component/seguimiento-cno/seguimiento-cno.component';
import { ModalSeguimientoCnoComponent } from './components/modal-seguimiento-cno/modal-seguimiento-cno.component';
import { ModalEventsMastersComponent } from './components/modal-events-masters/modal-events-masters.component';
import { ModalElementsMasterComponent } from './components/modal-elements-master/modal-elements-master.component';
import { ModalElementsSdlComponent } from './components/modal-elements-sdl/modal-elements-sdl.component'
import {ElementsServiceEvent} from './events/elements.service.event';
import { ManagementTimeEventComponent } from './components/events-maneuvers-masters/management-time-event/management-time-event.component';

@NgModule({
  declarations: [
    AppComponent,
    MessageComponent,
    ElementsComponent,
    DateComponent,
    ComboboxComponent,
    DatetimeComponent,
    EmptyRouteComponent,
    ConsignmentReportComponent,
    ModalBulkUploadActionsComponent,
    SioUploadFilesComponent,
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
    ConvertDateDDMMYYYY,
    ConvertDateFormatPipe,
    FilterTransitionPipe,
    ReversePipe,
    FilterVoltageElementPipe,
    OrderByVoltageDatePipe,
    ConvertDateToHoursPipe,
    // modules:business rules
    ManeuversComponent,
    EventsManeuversComponent,
    ConnecteduserComponent,
    DraggableEditComponent,
    DraggableContentEditComponent,
    DraggableContentBodyEditComponent,
    DraggableFooterErrorsEditComponent,
    DraggableFooterOptionEditComponent,
    DraggableElementsEditComponent,
    TimeAutomaticComponent,
    TypicalFlowsComponent,
    HistoricalComponent,
    TypicalComponent,
    SubsystemComponent,
    AdditionalFieldsEditComponent,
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
    CreateEventModalComponent,
    CloneManeuverComponent,
    ConsignmentGroupComponent,
    ModalCreateManeuversComponent,
    AdditionalFieldsUnavailabilityComponent,
    ModalActionsOperativesComponent,
    EventsPanelComponent,
    EventsMastersComponent,
    CreateEventMasterComponent,
    ModalValidateActionComponent,
    ConsignmentSummaryComponent,
    OpenAffectationsComponent,
    ManeuversListComponent,
    AffectationsViewComponent,
    CreateEventMasterEnsRegistryModalComponent,
    WindowNewEvent,
    UnavailabilityAssociatedComponent,
    SuspensionModalComponent,
    ManeuverInputModeComponent,
    CreateManeuverAutomaticComponent,
    ModalNotificationValidatedComponent,
    ModalBulkUploadElementsComponent,
    ModalValidateElementComponent,
    EventsMastersValidityComponent,
    ModalBulkUploadEnsComponent,
    ModalValidateEnsesComponent,
    ModalResultTextComponent,
    InitConsignmentImpactComponent,
    ModalFilesReceleComponent,
    ModalSettingSAEBComponent,
    InitConsignmentImpactComponent,
    EventsMastersSAEBNoSurpassesGoalComponent,
    SeguimientoCnoComponent,
    ModalSeguimientoCnoComponent,
    ModalEventsMastersComponent,
    ModalElementsMasterComponent,
    ModalElementsSdlComponent,
    ManagementTimeEventComponent,
  ],
  entryComponents: [
    MessageComponent
  ],
  imports: [
    IntlModule,
    SharedModule,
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
    GridModule,
    GridAllModule,
    PagerModule,
    PagerAllModule,
    AccordionModule,
    DropDownListAllModule,
    SwitchModule,
    CalendarModule,
    MaskedTextBoxModule,
    TooltipModule,
    CheckBoxModule,
    SidebarModule,
    DialogModule,
    BrowserAnimationsModule,
    TabAllModule,
    TabModule,
    DragDropModule,
    NgbModule,
    DateTimePickerModule,
    DatePickerModule,
    TimePickerModule
  ],
  exports: [
    SwitchComponent,
    DragDropModule
    
  ],
  providers: [
    { provide: Http, useClass: SioPromiseInterceptor },
    { provide: HTTP_INTERCEPTORS, useClass: SioHttpInterceptor, multi: true },
    NoAuthorizeInterceptor,
    LocalStorageService,
    AuthenticationService,
    GeneralService,
    ElementsService,
    ElementActionTypeService,
    TypeValuesService,
    ManeuversService,
    DateTimeServiceEvent,
    DragManeuverServiceEvent,
    EventManeuverServiceEvent,
    ElementsServiceEvent,
    ClockServiceEvent,
    UserServiceEvent,
    ActionsServiceEvent,
    FlowServiceEvent,
    PageService,
    SortService,
    FilterService,
    GroupService,
    ToolbarService,
    ExcelExportService,
    SearchService,
    DatePipe,
    TitleCasePipe,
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
    IndexedDbServiceEvent,
    TypicalFlowService,
    SessionStorageService,
    FlowSelectableElementService,
    RouteService,
    TypeValuesControllerService
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
