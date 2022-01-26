import { DatePipe } from '@angular/common';
import { Component, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';

import { GridComponent } from '@syncfusion/ej2-angular-grids';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { ConsignmentFilterModel } from 'src/app/model/ConsignmentFilter.model';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';
import Utils from 'src/app/utils/utils';
import { isNullOrUndefined } from 'util';
import Utilities from 'src/app/utils/utilities';
import { EventsService } from 'src/app/api/services/sio/events.service';
import { SioAlertModel } from 'src/app/shared/model/sio-alert.model';
import { DateInputComponent } from '@progress/kendo-angular-dateinputs';
import { FlowService } from 'src/app/api/services/sio/flow.service';
import { environment } from 'src/environments/environment';
import { ActionService } from 'src/app/api/services/sio/action.service';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
import CreateUtils from 'src/app/utils/template/create';
import { ActionsServiceEvent } from 'src/app/events/actions.service.Event';
import { FlowModel } from 'src/app/model/Flow.model';
import { CreateActionsParams } from 'src/app/model/Actions.model';
import { Subscription } from 'rxjs';

declare var require: any
var $ = require('jquery');

@Component({
  selector: 'clone-maneuver',
  templateUrl: './clone-maneuver.component.html',
  styleUrls: ['./clone-maneuver.component.scss']
})
export class CloneManeuverComponent implements OnInit, OnDestroy {

  @Input() consignmentId: string;
  @Input() dateFilter: any;
  @Input() eventId: string;
  @Input() validated: any;

  @ViewChild('gridClone') public grid: GridComponent;
  @ViewChild('calendar') public calendar: DateInputComponent;

  modalShow = false;
  min: Date;
  max: Date;
  utils: any;
  event: any;
  consignment: any;
  consignmentError: any;
  maneuversToClone: Array<any> = [];
  flowsToClone: Array<any> = [];
  flowsToCloneComplete: Array<any> = [];
  dataCompleteForClone: Array<any> = [];
  datesForClone: Array<any> = [];
  datesToShow: Array<any> = [];
  daysForWeek: Array<any> = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  public dateValue: Date;
  consigmentsFilter: ConsignmentFilterModel = new ConsignmentFilterModel();
  sioAlert;
  typePanel: string;
  startDate: string;
  actionsDb: Array<any> = [];
  actionsDbToValidate: Array<any> = [];
  utilities = new Utilities();
  height = {
    cloneGrid: 325
  };
  createUtils: any;
  statusAction;
  actionValidatedError;
  matrices: Array<any> = [];
  contFlowsToValidate = 0;
  validateFlowToSave: boolean = false;
  cloneSubscription: Subscription;
  actionsServiceEventSuscription: Subscription;

  constructor(
    private datePipe: DatePipe,
    private maneuversService: ManeuversService,
    private eventManerversControllerService: EventsService,
    private flowService: FlowService,
    private actionService: ActionService,
    private actionsServiceEvent: ActionsServiceEvent,
    private loadingScreenService: LoadingScreenService,
    private elementControllerService: ElementControllerService,
    private readonly sioAlertService: SioAlertService,
  ) {
    this.utils = new Utils();
    this.sioAlert = new sioAlertMessage(sioAlertService);
    this.createUtils = new CreateUtils(elementControllerService);
  }

  ngOnDestroy(): void {
    if (!isNullOrUndefined(this.cloneSubscription)) {
      this.cloneSubscription.unsubscribe();
    }
  }

  ngOnInit() {
    this.consigmentsFilter.Consecutive = this.consignmentId;
    this.consigmentsFilter.ScheduledStartDate = this.dateFilter;
    this.validateFlowsForSave();
  }

  ngAfterViewInit() {
    this.min = new Date();
    this.max = new Date(2030, 12, 31);
  }

  show(typePanel, startDate) {
    this.loadingScreenService.startLoading();
    this.clearForm();
    this.typePanel = typePanel;
    this.startDate = startDate;
    typePanel == 'event' ? this.getManeuversOfEvent() : this.getManeuversOfConsignment();
  }

  getManeuversOfConsignment() {
    this.getConsignments(this.consigmentsFilter)
      .then((data: Array<any>) => {
        if (!isNullOrUndefined(data) && data.length > 0) {
          if (!isNullOrUndefined(data[0].flows)) {
            this.consignment = data[0];
            if ((this.datePipe.transform(new Date(this.startDate), 'yyyy-MM-dd') >= this.datePipe.transform(new Date(this.consignment.scheduledStartDate), 'yyyy-MM-dd')) &&
              (this.datePipe.transform(new Date(this.startDate), 'yyyy-MM-dd') <= this.datePipe.transform(new Date(this.consignment.scheduledEndDate), 'yyyy-MM-dd'))) {
              this.maneuversToClone = this.consignment.flows;
              this.setDatesMinAndMax();
              $('#cloneManeuversId').modal('show');
              $('#cloneManeuversId').draggable({ handle: ".modalHeaderModify" });
              this.modalShow = true;
              this.loadingScreenService.stopLoading();
            } else {
              this.loadingScreenService.stopLoading();
              const alertModel = new SioAlertModel({ type: "info", title: "No es posible clonar la maniobra", text: 'La fecha de inicio programada se encuentra por fuera de los tiempos programados de la consignación asociada.' });
              this.sioAlertService.alert(alertModel);
            }
          } else {
            this.errorDataNullClone();
          }
        } else {
          this.errorDataNullClone();
        }
      })
  }

  getConsignments(consigmentsFilter) {
    return new Promise((resolve) => {
      this.maneuversService.get(consigmentsFilter)
        .then((data) => {
          resolve(data);
        })
        .catch((error) => {
          this.loadingScreenService.stopLoading();
          this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    });
  }

  errorDataNullClone() {
    this.loadingScreenService.stopLoading();
    const alertModel = new SioAlertModel({ type: "info", title: "No es posible clonar maniobras", text: 'No existen maniobras que clonar para el día de hoy.' });
    this.sioAlertService.alert(alertModel);
  }

  getManeuversOfEvent() {
    this.eventManerversControllerService.getLastEvents(this.eventId)
      .then((data) => {
        if (!isNullOrUndefined(data) && data.length > 0) {
          if (!isNullOrUndefined(data[0].flows)) {
            this.event = data[0];
            this.maneuversToClone = this.event.flows;
            this.setDatesMinAndMax();
            $('#cloneManeuversId').modal('show');
            $('#cloneManeuversId').draggable({ handle: ".modalHeaderModify" });
            this.modalShow = true;
            this.loadingScreenService.stopLoading();
          } else {
            this.errorDataNullClone();
          }
        } else {
          this.errorDataNullClone();
        }
      })
      .catch((error) => {
        this.loadingScreenService.stopLoading();
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  setDatesMinAndMax() {
    if (this.typePanel != 'event') {
      this.min = new Date(this.datePipe.transform(new Date(this.startDate), 'yyyy-M-d'));
      this.max = new Date(this.datePipe.transform(this.consignment.scheduledEndDate, 'yyyy-M-d'));
    } else {
      this.min = new Date(this.datePipe.transform(new Date(this.startDate), 'yyyy-M-d'));
      this.max = new Date("2099-12-31");
    }
  }

  valueChangeDate(event) {
    let dateSelectedTransform = this.datePipe.transform(event, 'dd/MM/yyyy');
    let dateIsPresentInArray = this.datesForClone.findIndex(dateIsPresentItem => dateIsPresentItem.dateSelectedWithFormat == dateSelectedTransform);
    if (dateIsPresentInArray == -1) {
      this.datesForClone.push({ 'dateSelectedWithFormat': dateSelectedTransform, 'dateSelected': event });
    } else {
      this.datesForClone.splice(dateIsPresentInArray, 1);
    }
    this.datesForClone = this.sortingByMinorDate(this.datesForClone);
    this.orderDatesToShow(this.datesForClone);
  }

  dateClick() {
    this.dateValue = null;
  }

  orderDatesToShow(datesToshow: Array<any>) {
    this.datesToShow = [];
    datesToshow.forEach(dateToShow => {
      if (this.datesToShow.length > 0) {
        let dateRightUndefinedIndex = this.datesToShow.findIndex(dateShowItem => dateShowItem.dateRight == undefined);
        dateRightUndefinedIndex != -1 ? this.datesToShow[dateRightUndefinedIndex].dateRight = dateToShow.dateSelectedWithFormat + ' ' + this.daysForWeek[new Date(dateToShow.dateSelected).getDay()] :
          this.datesToShow.push({ dateLeft: dateToShow.dateSelectedWithFormat + ' ' + this.daysForWeek[new Date(dateToShow.dateSelected).getDay()], dateRight: undefined });
      } else {
        this.datesToShow.push({ dateLeft: dateToShow.dateSelectedWithFormat + ' ' + this.daysForWeek[new Date(dateToShow.dateSelected).getDay()], dateRight: undefined });
      }
    });
  }

  sortingByMinorDate(datesToClone) {
    let utils = this.utils;
    datesToClone.sort(function (a, b) {
      a = utils.convertDateToNumberWithHour(a.dateSelected);
      b = utils.convertDateToNumberWithHour(b.dateSelected);
      return a - b;
    });
    return datesToClone;
  }

  onchangeCheckClone(maneuverCheck) {
    if (this.flowsToClone.length > 0) {
      let flowToCloneIndex = this.flowsToClone.findIndex(flowToClone => flowToClone.consecutive == maneuverCheck.consecutive);
      flowToCloneIndex == -1 ? this.flowsToClone.push(maneuverCheck) : this.flowsToClone.splice(flowToCloneIndex, 1);
    } else {
      this.flowsToClone.push(maneuverCheck);
    }
  }

  sortingFlowByMinorHour(flowsToClone) {
    flowsToClone.sort(function (a, b) {
      let dateA = new Date(a.startDate);
      let dateB = new Date(b.startDate);
      a = ('0' + dateA.getHours()).slice(-2) + ('0' + dateA.getMinutes()).slice(-2);
      b = ('0' + dateB.getHours()).slice(-2) + ('0' + dateB.getMinutes()).slice(-2);
      return a - b;
    });
    return flowsToClone;
  }

  cloneManeversByDates() {
    this.loadingScreenService.startLoading();
    let idsFlows = this.flowsToClone.map(flow => flow.flowId);
    this.contFlowsToValidate = 0;
    this.validateFlowToSave = false;
    this.dataCompleteForClone = [];
    this.getFlows(idsFlows)
      .then(() => {
        this.actionsServiceEvent.validateTransitionsForClone(true);
      });
  }

  validateFlowsForSave() {
    this.cloneSubscription = this.actionsServiceEvent.onchangevalidateTransitionsForClone.subscribe({
      next: (res: any) => {
        let actionValidated = undefined;
        this.getLastAndAfterActions(this.dataCompleteForClone[this.contFlowsToValidate].flowToClone)
          .then((actionsDB) => {
            if (!isNullOrUndefined(actionsDB)) {
              actionValidated = this.validateTransitions(this.dataCompleteForClone[this.contFlowsToValidate].flowToClone.actions, actionsDB);
              if (actionValidated.error) {
                this.getErrorDatDb(actionValidated, this.dataCompleteForClone[this.contFlowsToValidate].flowToClone, this.dataCompleteForClone[this.contFlowsToValidate].idFlow);
              } else {
                this.saveManeuver(this.dataCompleteForClone[this.contFlowsToValidate].flowToClone);
              }
            } else {
              this.saveManeuver(this.dataCompleteForClone[this.contFlowsToValidate].flowToClone);
            }
          });
      }
    });
  }

  saveManeuver(flowToSave) {
    this.flowService.saveFlow(flowToSave, this.validated.USUARIO_CND)
      .then(() => {
        if (this.contFlowsToValidate == (this.dataCompleteForClone.length - 1)) {
          this.loadingScreenService.stopLoading();
          this.showMessageOfConfirmation();
        }
        else {
          this.contFlowsToValidate++
          this.actionsServiceEvent.validateTransitionsForClone(true);
        }
      })
      .catch((error) => {
        this.loadingScreenService.stopLoading();
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  validateTransitions(actions, actionsDb) {
    let actionValidated = undefined
    for (let k = 0; k < 2; k++) {
      let actionCheck = k == 0 ? actions[0] : actions[actions.length - 1];
      this.actionsDbToValidate = k == 0 ? actionsDb.actionsBefore : actionsDb.actionsAfter;
      actionValidated = this.createUtils.checkTransitionFirstAction(this.actionsDbToValidate, actionCheck, this.matrices, k == 0 ? undefined : true);
      if (actionValidated.error) {
        break;
      }
    }
    return actionValidated;
  }

  getFlows(idsFlows) {
    return new Promise((resolve) => {
      let cont = 0;
      this.flowsToCloneComplete = [];
      idsFlows.forEach(idFlow => {
        this.flowService.getFlowById(idFlow).subscribe((data) => {
          this.flowsToCloneComplete.push(data);
          cont++;
          if (cont == idsFlows.length) {
            this.flowsToCloneComplete = this.sortingFlowByMinorHour(this.flowsToCloneComplete);
            this.getDataCopleteFlowsByDate();
            resolve(true)
          }
        })
      });
    });
  }

  getDataCopleteFlowsByDate() {
    for (let i = 0; i < this.datesForClone.length; i++) {
      for (let j = 0; j < this.flowsToCloneComplete.length; j++) {
        this.dataCompleteForClone.push({ idFlow: this.flowsToCloneComplete[j].id, flowToClone: this.getDataFlowToClone(this.flowsToCloneComplete[j], this.datesForClone[i]) });
      }
    }
  }

  getDataFlowToClone(flowToClone, dateToClone) {
    let flow = new FlowModel();
    let actions = [];
    flow.flowTypeId = flowToClone.flowTypeId;
    flow.consignmentId = flowToClone.consignmentId;
    flow.startDate = this.setFormatDates(dateToClone, flowToClone.startDate.substring(11, 16));
    flow.endDate = this.setFormatDates(dateToClone, flowToClone.endDate.substring(11, 16));
    flow.realStartDate = null;
    flow.realEndDate = null;
    flow.statusTypeId = this.validated['CREAR_MANIOBRA_APROBADA'] ? environment.approved : environment.created;
    flow.userEditing = flowToClone.userEditing;
    flow.description = flowToClone.description;
    flow.eventId = flowToClone.eventId;
    flow.statusAuthorizationId = environment.type_values.statusAuthorizationNeither;
    flowToClone.actions.forEach(action => {
      const actionsParams = new CreateActionsParams();
      actionsParams.elementId = action.elementId;
      actionsParams.PriorAuthorizationValue = action.withPriorAuthorization;
      actionsParams.order = action.order;
      actionsParams.type = action.actionType.typeId;
      actionsParams.actionTypeId = action.actionTypeId;
      actionsParams.consignmentId = action.consignmentId;
      actionsParams.isNew = true;
      actionsParams.originPanelId = action.originPanelId;
      actionsParams.elementName = action.elementName;
      actionsParams.elementTypeId = action.elementTypeId;
      actionsParams.elementCompanyName = action.elementCompanyName;
      actionsParams.elementCompanyShortName = action.elementCompanyShortName;
      actionsParams.system = action.system;
      let actionCreate = this.createUtils.createActionModel(actionsParams)
      actionCreate.scheduledStartDate = this.setFormatDates(dateToClone, action.scheduledStartDate.substring(11, 16));
      actionCreate.instructionTime = null;
      actionCreate.instructionTimeChecked = false;
      actionCreate.occurrenceTime = null;
      actionCreate.occurrenceTimeChecked = false;
      actionCreate.confirmationTime = null;
      actionCreate.confirmationTimeChecked = false;
      actionCreate.statusTypeId = this.validated['CREAR_MANIOBRA_APROBADA'] ? environment.type_values.statusApprovedAction : environment.type_values.statusCreateAction;
      actions.push(actionCreate);
    });
    flow.actions = actions;
    return flow;
  }

  setFormatDates(date, hour) {
    let dateConcat = this.datePipe.transform(date.dateSelected, 'MM-dd-yyyy');
    dateConcat = dateConcat + ' ' + hour;
    return dateConcat;
  }

  getLastAndAfterActions(flowToClone) {
    return new Promise((resolve) => {
      if (flowToClone.actions.length == 0) {
        resolve(undefined);
      } else {
        var promises = [];
        let actionsDb = { actionsBefore: [], actionsAfter: [] }
        for (let i = 0; i < 2; i++) {
          if (i == 0) {
            promises.push(
              this.actionService.getLastAcionsTransitionsByElementsByScheduleStartDate([flowToClone.actions[0].elementId], flowToClone.actions[0].scheduledStartDate, flowToClone.statusTypeId, flowToClone.id)
                .then((actionsBeforeDb: Array<any>) => {
                  actionsDb.actionsBefore = actionsBeforeDb;
                })
                .catch((error) => {
                  this.loadingScreenService.stopLoading();
                  this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
                })
            );
          } else if (i == 1) {
            let dataActionForConsult = { "element": flowToClone.actions[flowToClone.actions.length - 1].elementId, "date": flowToClone.actions[flowToClone.actions.length - 1].scheduledStartDate, "IdAction": flowToClone.actions[flowToClone.actions.length - 1].id };
            promises.push(
              this.actionService.getLastActionsAroundByElement(dataActionForConsult)
                .then((actionsAfterDb) => {
                  actionsDb.actionsAfter = actionsAfterDb.lastActionsAfter;
                })
                .catch((error) => {
                  this.loadingScreenService.stopLoading();
                  this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
                })
            );
          }
        }
        Promise.all(promises).then(() => {
          resolve(actionsDb);
        });
      }
    });
  }

  getErrorDatDb(actionValidated, flowToCloneComplete, idFlow) {
    let actionDb = this.actionsDbToValidate.find(action => action.actionId == actionValidated.errorData.idActionDB);
    this.actionsServiceEventSuscription = this.actionsServiceEvent.onchangeErrorInTransition.subscribe({
      next: (res: any) => {
        let statusValue = this.statusAction.find(item => item.id == actionDb.action.statusTypeId);
        actionValidated.errorData.status = statusValue.value;
        actionValidated.errorData.scheduledDate = actionDb.action.scheduledStartDate;
        actionValidated.errorData.instruction = actionDb.action.instructionTime;
        actionValidated.errorData.ocurrence = actionDb.action.occurrenceTime;
        actionValidated.errorData.transition = actionDb.action.actionType.value;
        actionValidated.errorData.flowConsecutive = !isNullOrUndefined(actionDb.action.flow) ? actionDb.action.flow.consecutive : null;
        actionValidated.errorData.routerLink = this.getPageRoute(actionDb);
        let consecutiveFlow = this.flowsToCloneComplete.find(flow => flow.id == idFlow).consecutive;
        this.actionValidatedError = actionValidated;
        this.loadingScreenService.stopLoading();
        this.showErrorValidateTransitions(flowToCloneComplete, consecutiveFlow);
      }
    });
    if (actionDb.action.originPanelId == environment.actionOriginPanelIdConsignments) {
      this.getConsignments({ consecutive: actionDb.action.flow.consignmentId })
        .then((data) => {
          this.consignmentError = data[0];
          this.actionsServiceEvent.errorInTransition(true);
        });
    } else {
      this.actionsServiceEvent.errorInTransition(true);
    }
  }

  showErrorValidateTransitions(flowToCloneComplete, consecutiveFlow) {
    let message = '';
    let route = '';
    if (!isNullOrUndefined(this.actionValidatedError.errorData.routerLink.route)) {
      route = "<span>" +
        "<a style='color: #440099' target='_blank' href=" + this.actionValidatedError.errorData.routerLink.route + ">" + this.actionValidatedError.errorData.routerLink.name + "</a>" +
        "</span>"
    } else {
      route = "<span><a style='color: #440099' target='_blank'>" + this.actionValidatedError.errorData.routerLink.name + "</a></span>"
    }
    let maneuverError = "<br/><span><strong>P:&nbsp;</strong>" + this.utils.convertDateddMMyyyy(this.actionValidatedError.errorData.scheduledDate) + "<br/></span>";
    if (!isNullOrUndefined(this.actionValidatedError.errorData.instruction)) {
      maneuverError = maneuverError + "<span><strong>I:&nbsp;</strong>" + this.utils.convertDateddMMyyyy(this.actionValidatedError.errorData.instruction) + "</span>";
    }
    if (!isNullOrUndefined(this.actionValidatedError.errorData.ocurrence)) {
      maneuverError = maneuverError + "<span><strong>&nbsp;&nbsp;O:&nbsp;</strong>" + this.utils.convertDateddMMyyyy(this.actionValidatedError.errorData.ocurrence) + "</span>"
    }
    maneuverError = maneuverError + "<br/><span><strong>Acción:&nbsp;</strong>" + this.actionValidatedError.errorData.transition + "<br/></span>" +
      "<strong>Estado acción:&nbsp;</strong>" + this.actionValidatedError.errorData.status +
      "<span><br/>" +
      "<strong>Panel de origen:&nbsp;</strong>(" +
      route +
      ")</span>"

    message = message + "<p align='left'>No es posible clonar la secuencia de maniobra " + consecutiveFlow +
      " para el día " + this.utils.convertDateddMMyyyy(flowToCloneComplete.startDate) +
      " porque presenta un conflicto respecto a la siguiente secuencia de maniobra." + maneuverError + "<br/>" +
      "<strong>" + this.actionValidatedError.errorData.matrixTransitionName + ":&nbsp;" + "</strong>" + this.actionValidatedError.errorData.matrixNumber + "</p>";
    const alertModel = new SioAlertModel(
      {
        type: "error",
        title: "",
        html: message
      }
    );
    this.sioAlertService.alert(alertModel).then(result => {
      this.actionsServiceEventSuscription.unsubscribe();
    });
  }

  showMessageOfConfirmation() {
    const mns = 'Las secuencias de maniobra se han clonado de forma exitosa para los dias seleccionados';
    const alertModel = new SioAlertModel(
      {
        type: "success",
        title: "",
        text: mns
      }
    );
    this.sioAlertService.alert(alertModel)
      .then(() => {
        $('#cloneManeuversId').modal('hide');
      });
  }

  getPageRoute(actionError): any {
    let pageRoute = {};
    switch (actionError.action.originPanelId) {
      case environment.actionOriginPanelIdConsignments:
        if (!isNullOrUndefined(actionError.action.flow)) {
          let consignmentGroupNumber = isNullOrUndefined(this.consignmentError.flowConsignmentGroup) ? '0' : this.consignmentError.flowConsignmentGroup.groupNumber;
          let route = "/maniobras/maneuvers/" + this.consignmentError.consecutive + "/" + actionError.action.flowId + "/" +
            consignmentGroupNumber + "/" + this.consignmentError.actualStatusId + "/" +
            this.datePipe.transform(actionError.action.flow.startDate, "MM-dd-yyyy");
          pageRoute = { "route": route, "name": actionError.action.flow.consecutive };
        } else {
          pageRoute = { "route": null, "name": "Histórico" };
        }
        break;
      case environment.actionOriginPanelIdEvents:
        if (!isNullOrUndefined(actionError.action.flow)) {
          pageRoute = { "route": "/maniobras/event/" + actionError.action.flowId, "name": actionError.action.flow.consecutive };
        } else {
          pageRoute = { "route": null, "name": "Histórico" };
        }
        break;
      case environment.actionOriginPanelIdVoltageControl:
        pageRoute = { "route": null, "name": "Voltaje" };
        break;
      case environment.actionOriginPanelIdHistorical:
        pageRoute = { "route": null, "name": "Histórico" };
        break;
    }
    return pageRoute;
  }

  clearForm() {
    this.flowsToClone = [];
    this.flowsToCloneComplete = [];
    this.datesForClone = [];
    this.datesToShow = [];
    this.dateValue = null;
    this.maneuversToClone = [];
  }

  /**
   * Agrega tipo de filtrado a compontente grid por columna
   * @param args captura eventos en grids
   */
  begin(args: any): void {
    if (args.requestType == "filtering" && !isNullOrUndefined(args.currentFilteringColumn)) {
      args.columns.forEach(col => { col.operator = col.field != 'typeId' ? 'contains' : 'startswith'; });// set the “contains” operator for the columns
    }
  }
}
