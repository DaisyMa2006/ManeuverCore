import {
  Component,
  OnInit,
  Input,
  EventEmitter,
  ViewContainerRef,
  Inject,
  ViewChild,
  Output,
  OnDestroy,
} from '@angular/core';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { ConsignacionesModel } from 'src/app/model/consignaciones.model';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { DatePipe } from '@angular/common';
import Utils from 'src/app/utils/utils';
import { TooltipComponent } from '@syncfusion/ej2-angular-popups';
import { GridModel } from '@syncfusion/ej2-grids';
import { environment } from 'src/environments/environment';
import { ElementPartnerControllerService } from 'src/app/db/controller/elementpartner.controller.service';
import { FlowService } from 'src/app/api/services/sio/flow.service';
import { Subscription } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { ManeuverStateTracker } from 'src/app/api/services/sio/maneuver-state-tracker.service';
import { EventManeuverServiceEvent } from 'src/app/events/events-maneuver.service.Event';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import Utilities from 'src/app/utils/utilities';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';
import * as moment from 'moment';

@Component({
  selector: 'consignment-group-grid',
  templateUrl: './consignment-group-grid.component.html',
  styleUrls: ['./consignment-group-grid.component.css', "../../../../../node_modules/@sio/utility-styleguide/sass/components/_cards.scss"],
})
export class ConsignmentGroupGridComponent implements OnInit, OnDestroy {
  public cardFiltersCollapsed: boolean = true;
  StartDateManeuver: string;
  EndDateManeuver: string;
  dateConsignment: any;
  utils: any;
  filterSettings: any;
  filter: any;
  dataInitialForManeuvers: any;
  childGrid: GridModel;
  detail: Array<any> = [];
  consignmentGroupData: ConsignacionesModel = new ConsignacionesModel();
  GroupConsignmentList: Array<ConsignacionesModel> = [];
  partnersElements: Array<any> = [];
  actualStatusConsignment: any;
  consignmentGroup: any;
  consignmentId: any;
  flowId: any;
  flowSubscription: Subscription;
  dataGridReport: Array<any> = [];
  dataGrid: Array<any> = [];
  utilities = new Utilities();
  private prevUrl: string = undefined;
  sioAlert: any;
  @Input() validated: any;
  @Input() consignmentGroupGrid;
  @Input() flow;
  @Input() dateFilter;
  @Output() dataSendDataElementsEmit = new EventEmitter();
  @Output() consignmentList = new EventEmitter();
  @Output() initialDates = new EventEmitter();
  @Output() dataInitialForManeuversEmit = new EventEmitter();
  @ViewChild('tooltip') public tooltip: TooltipComponent;
  @ViewChild('childtemplateStartDate')
  public childtemplateStartDate: any;
  @ViewChild('childtemplateEndDate')
  public childtemplateEndDate: any;
  public dataMessage = {
    message: '',
    class: '',
    visibility: false,
  };

  constructor(
    private maneuversService: ManeuversService,
    private flowService: FlowService,
    private loadingScreenService: LoadingScreenService,
    private datePipe: DatePipe,
    private elementPartnerControllerService: ElementPartnerControllerService,
    private route: ActivatedRoute,
    private router: Router,
    private auth: AuthenticationService,
    private maneuverStateTrackerService: ManeuverStateTracker,
    private eventManeuverServiceEvent: EventManeuverServiceEvent,
    private sioAlertService: SioAlertService,
    @Inject(ViewContainerRef) private viewContainerRef?: ViewContainerRef
  ) {
    this.sioAlert = new sioAlertMessage(sioAlertService);
    this.utils = new Utils();
    this.prevUrl = this.router.url;
  }

  ngOnInit() {
    this.filterSettings = { type: 'Excel' };
    this.filter = { type: 'Excel' };
    if (!this.consignmentGroupGrid.flowId) {
      this.dateConsignment = this.consignmentGroupGrid.dateConsignment;
      this.consignmentGroupData.ScheduledStartDate = this.consignmentGroupGrid.dateConsignment;
      this.consignmentGroupData.Id = this.consignmentGroupGrid.idConsignment;
      this.consignmentGroupData.ConsignmentGroup = this.consignmentGroupGrid.consignmentGroup;
    } else {
      this.consignmentId = this.consignmentGroupGrid.consignmentId;
      this.consignmentGroup = this.consignmentGroupGrid.consignmentGroup;
      this.flowId = this.consignmentGroupGrid.flowId;
      this.dateFilter = this.consignmentGroupGrid.dateFilter;
      this.actualStatusConsignment = this.consignmentGroupGrid.actualStatusConsignment;
    }

    if (this.utilities.isNullOrUndefined(this.flow)) {
      this.loadGridInCreate();
    } else {
      this.setSubscribers();
    }
  }
  //desusbcrición
  ngOnDestroy(): void {
    if (!this.utilities.isNullOrUndefined(this.flowSubscription)) {
      this.flowSubscription.unsubscribe();
    }
  }
  //metodo para suscribir cambios en servicios flow
  setSubscribers(): void {
    this.loadingScreenService.startLoading();
    this.flowSubscription = this.flowService.flowObservable.subscribe(
      (value) => {
        if (value != null) {
          this.setAsociatedElementsAndAffectations(value);
        }
      }
    );
  }

  ngAfterViewInit() {
    if (
      this.hasPermission(
        environment.permissions.MANEUVER_VER_CONSIGNACIONES_ASOCIADAS
      )
    ) {
      if (this.childtemplateStartDate != undefined) this.childtemplateStartDate.elementRef.nativeElement._viewContainerRef = this.viewContainerRef;
      if (this.childtemplateEndDate != undefined) this.childtemplateEndDate.elementRef.nativeElement._viewContainerRef = this.viewContainerRef;
      if (this.childtemplateStartDate != undefined) this.childtemplateStartDate.elementRef.nativeElement.propName =
        'template';
      if (this.childtemplateEndDate != undefined) this.childtemplateEndDate.elementRef.nativeElement.propName = 'template';
    }
  }
  loadGridInCreate() {
    this.loadingScreenService.startLoading();
    this.maneuversService
      .getConsigmentsGroup(this.consignmentGroupData)
      .then((data) => {
        this.GroupConsignmentList = this.afectationOcult(data);
        this.GroupConsignmentList.forEach((item: any) => {
          let count = this.partnersElements.filter(
            (element) => element.elementId === item.elementId
          ).length;
          if (count < 1) {
            this.partnersElements = [
              ...this.partnersElements,
              this.createElementPartner(item.element),
            ];
          }
          this.setAffectationInAsociatedElement(item['affectations']);
          this.StartDateManeuver = this.EndDateManeuver = this.getLowerDate(
            this.GroupConsignmentList
          );
          this.initialDates.emit(this.StartDateManeuver);
          this.dataInitialForManeuvers = {
            groupConsignmentList: this.GroupConsignmentList,
            partnersElements: this.partnersElements,
          };
          this.dataInitialForManeuversEmit.emit(this.dataInitialForManeuvers);
        });
        this.loadingScreenService.stopLoading();
      })
      .catch((error) => {
        this.loadingScreenService.stopLoading();
        this.sioAlert.userMessages(
          'error',
          this.utilities.parseMessageServerInMessageUser(error)
        );
      });
  }

  getElementsByConsignmentId(event: any) {
    const id = event.data.id;
    this.detail.length = 0;
    event.data.affectations.forEach((affectation) => {
      try {
        let affe = this.detail.find(
          (item) => item.idAffectation === affectation.id
        );

        if (!affe) {
          affe = new Object();
          this.detail.push(affe);
        }

        // Validación para carga de icono del elemento
        if (affectation.element.typeId === 'ND') {
          affe.urlTypeElement = 'ND';
        } else {
          affe.urlTypeElement =
            '<span class="f-25 mr-2 sio-icon ico-' +
            affectation.element.typeId +
            '"></span>';
        }
        affe.id = id;
        affe.idAffectation = affectation.id;
        affe.scheduledStartDate = affectation.scheduledStartDate;
        affe.scheduledEndDate = this.utils.convertDateddMMyyyy(
          affectation.scheduledEndDate
        );
        affe.flagStartColor = affectation.flagStartColor;
        affe.flagEndColor = affectation.flagEndColor;
        affe.name = affectation.element.name;
        affe.CompanyId = affectation.element.companyId;
        affe.company = affectation.element.companyName;
        affe.shorName = affectation.element.companyShortName;
        affe.realStartDateAffectation = affectation.realStartDate;
        affe.realEndDateAffectation = this.utils.convertDate(
          affectation.realEndDate
        );
        affe.realStartDate = event.data.realStartDate;
        affe.realEndDate = event.data.realEndDate;
        affe.CauseRealStartDateChangeId = event.data.statusStartDateElement;
        affe.CauseRealEndDateChangeId = event.data.statusEndDateElement;
        affe.additionalInformation = affectation.affectationType.description;
        affe.additionalDetail = affectation.aditionalInfo;
        affe.type = affectation.element.typeId;
        if (!this.utilities.isNullOrUndefined(affectation.element.subareaName)) {
          affe.substation = affectation.element.subareaName;
        } else {
          affe.substation = 'Subárea No Definida';
        }
      } catch (error) {
        this.dataMessage.visibility = true;
        this.dataMessage.message = `Error cargando la afectación para el elemento ${affectation.elementId}`;
        this.dataMessage.class = 'alert alert-danger';
      }
    });
  }

  afectationOcult(data: Array<any>) {
    const dateConvert = moment(this.dateFilter).format('YYYY-MM-DD');
    data.forEach((consigmentAfectation) => {
      consigmentAfectation.affectations = consigmentAfectation.affectations.filter(itemAffectation => 
        moment(itemAffectation.scheduledStartDate).format('MM/DD/YYYY') == moment(dateConvert).format('MM/DD/YYYY') || 
        moment(itemAffectation.scheduledEndDate).format('MM/DD/YYYY') == moment(dateConvert).format('MM/DD/YYYY')
      || (moment(itemAffectation.scheduledStartDate).format('MM/DD/YYYY') < moment(dateConvert).format('MM/DD/YYYY') && moment(itemAffectation.scheduledEndDate).format('MM/DD/YYYY') > moment(dateConvert).format('MM/DD/YYYY'))
    );
    });
    return data;
  }

  setAffectationInAsociatedElement(data) {
    if (!this.utilities.isNullOrUndefined(data)) {
      data.forEach((item) => {
        let count = this.partnersElements.filter(
          (element) => element.elementId === item.elementId
        ).length;
        if (count < 1) {
          if (!this.utilities.isNullOrUndefined(item.element)) {
            this.partnersElements = [
              ...this.partnersElements,
              this.createElementPartner(item.element),
            ];
          }
        }
      });
    }
    this.setAffectationToShowIntoGrid();
  }

  getLowerDate(dataConsigment) {
    let dataAfectations = [];
    let utils = this.utils;
    let lowerDate = null;
    dataConsigment.forEach((consignment) => {
      if (
        consignment.affectations !== null &&
        consignment.affectations !== undefined
      ) {
        let dateConsignment = this.utils.convertDate(this.dateConsignment);
        const filterAffectations = consignment.affectations.filter(
          (item) =>
            utils.convertDateToNumberWithHour(item.scheduledStartDate) >=
            utils.convertDateToNumberWithHour(dateConsignment)
        );
        dataAfectations = dataAfectations.concat(filterAffectations);
      }
    });
    if (
      dataAfectations !== null &&
      dataAfectations !== undefined &&
      dataAfectations.length !== 0
    ) {
      dataAfectations.sort(function (a, b) {
        a = utils.convertDateToNumberWithHour(a.scheduledStartDate);
        b = utils.convertDateToNumberWithHour(b.scheduledStartDate);
        return a - b;
      });
      lowerDate = dataAfectations[0].scheduledStartDate;
    }
    return lowerDate !== null
      ? lowerDate
      : this.utils.convertDate(this.dateConsignment).slice(0, 10);
  }

  /**
   * muestra tooltip segun tipo de elemento in grid
   * @param args obtiene evento mouseover in grid
   */

  /* istanbul ignore next */
  mouseover(args) {
    if (args.target.classList.contains('icono-in-grid')) {
      let tooltipString = args.target.innerHTML.split('-');
      tooltipString = tooltipString[6].split('"');
      this.tooltip.content = tooltipString[0];
    }
  }
  /**
   * collapsa el card de filtros de busqueda
   */
  collapseCardFilter(): void {
    this.cardFiltersCollapsed = !this.cardFiltersCollapsed;
  }
  //Carga la lista de elementos de consignaciones, afectaciones y acciones
  setAsociatedElementsAndAffectations(Flow: any) {
    this.consignmentGroupData.ScheduledStartDate = moment(this.dateFilter).format("YYYY-MM-DD");
    this.consignmentGroupData.Id = this.consignmentId;
    this.consignmentGroupData.ConsignmentGroup = this.consignmentGroup;

    this.maneuversService
      .getConsigmentsGroup(this.consignmentGroupData)
      .then((data) => {
        this.consignmentList.emit(data);
        this.GroupConsignmentList = this.afectationOcult(data);
        this.elementPartnerControllerService.clean();
        this.GroupConsignmentList.forEach((item: any, index: any) => {
          const count = this.partnersElements.filter(
            (element) => element.elementId === item.elementId
          ).length;
          if (count < 1) {
            this.partnersElements = [
              ...this.partnersElements,
              this.createElementPartner(item.element),
            ];
          }
          this.setAffectationInAsociatedElement(item.affectations);
        });
        if (this.consignmentGroupGrid.flowId == Flow.id) {
          Flow.actions.forEach((item, i) => {
            item.error = false;
            item.index = item.order;
            item.position = i.toString();
            const count = this.partnersElements.filter(
              (element) => element.id === item.elementId
            ).length;
            if (count < 1) {
              this.partnersElements = [
                ...this.partnersElements,
                {
                  id: item.elementId,
                  elementId: item.elementId,
                  value: item.elementName,
                  description: item.elementName,
                  elementType: item.elementTypeId,
                  companyId: item.elementCompanyId,
                  company: item.elementCompanyShortName,
                  companyName: item.elementCompanyName,
                  system: item.system,
                },
              ];
            }
            if (item.actionTypeId !== environment.verification_action) {
              item.active = true;
            } else {
              item.active = false;
            }
          });
        }
        this.dataSendDataElementsEmit.emit(this.partnersElements);
        this.loadingScreenService.stopLoading();
      })
      .catch(error => {
        this.loadingScreenService.stopLoading();
        this.sioAlert.userMessages(
          'error',
          this.utilities.parseMessageServerInMessageUser(error)
        );
      });
  }

  createElementPartner(item) {
    return {
      id: item.id,
      elementId: item.id,
      value: item.name,
      description: item.name,
      elementType: item.typeId,
      company: item.companyShortName,
      companyName: item.companyName,
      companyId: item.companyId,
      system: item.system,
    };
  }

  async openconsignmentReportModal(data, consecutive) {
    this.dataGridReport = data;
    if (this.maneuverStateTrackerService.GetManeuverEditing()) {
      let getObjectData = {
        panel: 'maneuvers',
        consignmentId: consecutive,
        data: encodeURIComponent(JSON.stringify(data)),
        dataGridReport: encodeURIComponent(JSON.stringify(this.dataGridReport)),
        purl: encodeURIComponent(this.prevUrl),
        dateConsult: this.dateFilter,
      };
      this.eventManeuverServiceEvent.openModalConfirmationExitSidebar(
        getObjectData
      );
    } else {
      let getObjectData = {
        panel: 'maneuvers',
        consignmentId: consecutive,
        data: encodeURIComponent(JSON.stringify(data)),
        dataGridReport: encodeURIComponent(JSON.stringify(this.dataGridReport)),
        purl: encodeURIComponent(this.prevUrl),
        dateConsult: this.dateFilter,
      };
      this.router.navigateByUrl('/maniobras/detalle-consignaciones', {
        state: getObjectData,
      });
    }
  }

  setAffectationToShowIntoGrid() {
    this.dataGrid = [];
    this.GroupConsignmentList.forEach((item) => {
      let elementParent = item['elementId'];
      item['affectations'].forEach((affectation) => {
        affectation.isParentElement = elementParent == affectation.elementId ? true : false;
        affectation.scheduledStartDate = moment(affectation.scheduledStartDate).format('YYYY-MM-DD HH:mm:ss');
        affectation.scheduledEndDate = moment(affectation.scheduledEndDate).format('YYYY-MM-DD HH:mm:ss');
        affectation['detailColumn'] = this.utilities.isNullOrUndefined(affectation.value) || affectation.value == '' ? affectation.aditionalInfo : affectation.value;
        this.dataGrid.push(affectation);
      });
    });
    this.dataGrid.sort((a, b) => {
      const startDateA = new Date(a['scheduledStartDate']).getTime();
      const startDateB = new Date(b['scheduledStartDate']).getTime();
      const endDateA = new Date(a['scheduledEndDate']).getTime();
      const endDateB = new Date(b['scheduledEndDate']).getTime();
    
      // Orden descendente por fecha inicial (se mantiene como está)
      if (startDateB !== startDateA) {
        return startDateA - startDateB;
      }
      // Orden ascendente por fecha final cuando las iniciales son iguales
      return endDateA - endDateB;
    });  
  }
  

  validateDatesInAffectation(dateAffectation) {
    return moment(moment(dateAffectation).format("YYYY-MM-DD")).isAfter(moment(this.dateFilter).format("YYYY-MM-DD"));
  }

  //Valida roles, permisos y obtiene los permisos logeados
  get permissions() {
    return environment.permissions;
  }
  hasPermission(permission): boolean {
    return this.auth.hasUserPermissions(permission);
  }
  hasRole(role): boolean {
    return this.auth.hasUserRoles(role);
  }
  //Fin de roles,permisos
}
