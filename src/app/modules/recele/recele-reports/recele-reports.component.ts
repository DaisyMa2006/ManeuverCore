import { DatePipe } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ReceleMocks } from '@mocks/receleMock';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { ReceleService } from 'src/app/api/services/sio/recele.service';
import { SioNotification } from 'src/app/shared/interface/notification.interface';
import { SioAlertModel } from 'src/app/shared/model/sio-alert.model';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import Utilities from 'src/app/utils/utilities';
import utils from 'src/app/utils/utils';
import { isNullOrUndefined } from 'util';
import { ReceleContentComponent } from '../recele-content/recele-content.component';
@Component({
  selector: 'recele-reports',
  templateUrl: './recele-reports.component.html',
  styleUrls: ['./recele-reports.component.scss']
})
export class ReceleReportsComponent implements OnInit {
  @ViewChild(ReceleContentComponent) receleContent: ReceleContentComponent;
  utilities = new Utilities();
  utils = new utils();
  recele = new ReceleMocks();
  receleData: any;
  consignationCollapsed: boolean = false;
  pageSize = 1;
  currentPage = 1;
  pageCount = 6;
  startPage = 0;
  pageNumber = 0;
  receleDataDay: any;
  eventType: any;
  dateReceleDataDay: any;
  consecutiveByDate: any;
  dataRoute: any;
  classAsociation: { id: number; value: any; }[];
  modeEdit: boolean = false;
  constructor(private receleServices: ReceleService,
    private datepipe: DatePipe,
    private loadingScreenService: LoadingScreenService,
    private sioAlertService: SioAlertService,
    private router: ActivatedRoute,
    private linkRoute: Router) {
      let panel = this.router.snapshot.paramMap.get("panel");
      let recele = this.router.snapshot.paramMap.get("number");
      let error = this.router.snapshot.paramMap.get("error");
    this.dataRoute = isNullOrUndefined(panel) && isNullOrUndefined(recele) ? undefined : {'returnPage': panel,'number': recele, 'errorFlagPI': error};
  }

  ngOnInit() {
    this.dateReceleDataDay = new Date();
    let date = this.datepipe.transform(this.dateReceleDataDay, 'yyyy-MM-dd');
    this.serviceReceleByDate(date);
    this.currentPage = isNullOrUndefined(this.dataRoute) ? this.currentPage : this.dataRoute.number;
  }

  serviceReceleByDate(date) {
    this.loadingScreenService.startLoading();
    this.receleServices.getValuesByDate(date).subscribe(resp => {
      if (resp.length > 0) {
        this.receleData = resp;
        this.receleDataDay = isNullOrUndefined(this.dataRoute) ? this.receleData[0] : this.receleData[this.dataRoute.number - 1];
        this.receleContent.jsonReceleForParts(this.receleDataDay);
        this.classAsociation = [{ 'id': 1, 'value': this.receleDataDay.asociation }];
        this.consecutiveByDate = this.receleDataDay.consecutiveByDate;
      } else {
        this.receleData = null;
        this.receleDataDay = null;
        this.receleContent.jsonReceleForParts(this.receleDataDay);
        this.loadingScreenService.stopLoading();
        const alertModel = new SioAlertModel(
          {
            type: "error",
            title: "Notificación",
            text: 'No se presentan recomendaciones eléctricas para el día',
            showCloseButton: false,
            showCancelButton: false,
            showConfirmButton: true
          }
        );
        this.sioAlertService.alert(alertModel).then();
      }
    },
      error => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  click(args) {
    if (args.currentPage) {
      this.pageNumber = args.currentPage;
      this.startPage = (args.currentPage - 1) * this.pageSize;
      this.receleDataDay = this.receleData.slice(this.startPage, this.startPage + this.pageSize)[0];
      this.receleContent.jsonReceleForParts(this.receleDataDay);
      this.dateReceleDataDay = this.receleDataDay.date;
      this.consecutiveByDate = this.receleDataDay.consecutiveByDate;
    }
  }

  searchReceleByDate(newDate) {
    let date = this.datepipe.transform(newDate, 'yyyy-MM-dd');
    this.serviceReceleByDate(date);
  }

  redirectLink() {
    /* istanbul ignore next */
    if (!isNullOrUndefined(this.dataRoute)) {
      if (this.dataRoute.returnPage == 'dashboard') {
        this.linkRoute.navigate(['/dashboard']);
      } else if (this.dataRoute.returnPage == 'maneuvers') {
        this.linkRoute.navigate(['/maneuvers']);
      }
    } else { this.linkRoute.navigate(['/menu']); }
  }

  changeEditMode(){
    this.modeEdit = !this.modeEdit;
  }

  clearForm(){
    this.modeEdit = this.modeEdit ? !this.modeEdit : this.modeEdit;
  }

  userMessages(type, message) {
    let notifications: SioNotification = new SioNotification();
    notifications.Message = message;
    notifications.Type = type;
    this.sioAlertService.notifications(notifications);
  }
}
