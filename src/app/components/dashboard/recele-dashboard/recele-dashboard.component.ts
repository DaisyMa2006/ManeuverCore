import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { environment } from 'src/environments/environment';
import Utils from 'src/app/utils/utils';
import { SignalrRecelePI } from 'src/app/events/signalrRecelePI.service';
import { enableRipple } from '@syncfusion/ej2-base';
import Utilities from 'src/app/utils/utilities';
import { SioNotification } from 'src/app/shared/interface/notification.interface';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import { Router } from '@angular/router';
import { ReceleService } from 'src/app/api/services/sio/recele.service';
import { SioAlertModel } from '@shared/model/sio-alert.model';
import UtilsSecuences from '@utils/utilsSecuences';
declare var require: any;
const $ = require('jquery');
enableRipple(true);
@Component({
  selector: 'recele-dashboard',
  templateUrl: './recele-dashboard.component.html',
  styleUrls: ['./recele-dashboard.component.css']
})
export class ReceleDashboardComponent implements OnInit {
  conventions: Array<any> = [];
  recommendationsForDay: any;
  dataGrid: Array<any> = [];
  recommendations: Array<any> = [];
  utils;
  recommendationsRecelePi: Array<any> = [];
  errorFlagPI: boolean = false;
  inbucle : boolean = false;
  @Output() dataFlowsForDay = new EventEmitter();
  utilities = new Utilities();
  utilsSecuences = new UtilsSecuences();
  constructor(private receleService: ReceleService,
    private router: Router,
    private sioAlertService: SioAlertService,
    private signalrRecelePI: SignalrRecelePI,) {
    this.utils = new Utils()
  }

  ngAfterViewInit() {
    this.signalrRecelePI.broadCastListener("piComparedRecommendations", this.recomendationsPiModeListener, this);
  }

  ngOnInit() {
    this.conventions = [
      { 'convention': 'sio-icon ico-calculo-fallado', 'description': 'Cálculo fallado' },
      { 'convention': 'sio-icon ico-periodo-siguiente', 'description': 'Inicio de recomendación en el periodo siguiente' },
      { 'convention': 'sio-icon ico-recomendacion-violacion colorGrayDark', 'description': 'Recomendación con violación' },
      { 'convention': 'sio-icon ico-recomendacion-violacion colorGrayClear', 'description': 'Recomendación sin violación' },
      { 'convention': 'sio-icon ico-finaliza-recomendacion colorGrayDark', 'description': 'Finaliza recomendación en el periodo siguiente' },
    ];
    this.getReceleForCurrentDay();
    $(`#conventionsModalRecele`).draggable({ handle: ".modalHeaderModify" }); // Acciona drag a modal
    $('#recommendationsModal').draggable({ handle: '.modalHeaderModify' }); // Acciona drag a modal
  }

  ngOnDestroy(){
    this.sioAlertService.closeAlert();
  }

  recomendationsPiModeListener(recomendations) {
    this.recommendationsRecelePi = recomendations.data;
    this.transformDataReceleForCurrentDay();
    this.utilsSecuences.refreshScreen();
  }

  getReceleForCurrentDay(n = 0) {
    if ((!this.inbucle && n== 0) || (this.inbucle && n>0)){
      this.receleService.getFlowsReceleDashboard({})
      .then((data) => {
        this.recommendationsForDay = data;
        this.transformDataReceleForCurrentDay();
        this.inbucle = false;
        this.utilsSecuences.refreshScreen();
      })
      .catch(async (error) => {
        if (n > 3)  {
          const alertModel = new SioAlertModel(
            {
              type: "error",
              title: "",
              text: "No se puede recuperar la conexión con el servidor PI. Contactar con el administrador del sistema."
            }            
          );
          this.sioAlertService.alert(alertModel);
          this.inbucle = false;
        }else{          
          this.inbucle = true;
          n++;
          await this.delay(30 * n);
          this.getReceleForCurrentDay(n);
        }        
      });
    }    
  }

  delay(n){
    return new Promise(function(resolve){
        setTimeout(resolve,n*1000);
    });
  }

  transformDataReceleForCurrentDay() {
    this.dataGrid = [];
    let period = (parseInt((this.utils.convertDateToNumberWithHour(new Date())).slice(8, 10))) + 1;
    this.recommendationsForDay.forEach((itemRecele, index) => {      
      let origin: string = itemRecele.asociation;
      
      let cuts = { 'circle': '', 'recommendations': '' };
      let generation = { 'circle': '', 'recommendations': '' };
      let tension = { 'circle': '', 'recommendations': '' };
      let topology = { 'circle': '', 'recommendations': '' };
      let transferDna = { 'circle': '', 'recommendations': '' };
      let dna = { 'circle': '', 'recommendations': '' };
      let consignmentConsecutives: Array<any> = [];
      let consignments: string = '';
      let elementNAme: string = '';

      let showNextPeriodValues = itemRecele.showNextPeriodValues;

      this.errorFlagPI = false;
      itemRecele.categories.forEach(category => {
        elementNAme = category.values[0].elementNameByFirtsConsigment == null ? elementNAme : category.values[0].elementNameByFirtsConsigment;
        for (let i = 0; i < category.values.length; i++) {         
          for (let j = 0; j < category.values[i].consignmentConsecutives.length; j++) {
            if ((showNextPeriodValues && category.values[i].period != period) || (category.values[i].period == period)) {
              if (!this.utilities.isNullOrUndefined(consignmentConsecutives) && consignmentConsecutives.length > 0) {
                if (this.utilities.isNullOrUndefined(consignmentConsecutives.find(item => item == category.values[i].consignmentConsecutives[j]))) {
                  consignments = consignments + ' - ' + category.values[i].consignmentConsecutives[j];
                  consignmentConsecutives.push(category.values[i].consignmentConsecutives[j]);                  
                }
              }
              else {
                consignments = category.values[i].consignmentConsecutives[j];
                consignmentConsecutives.push(category.values[i].consignmentConsecutives[j]);
              }
            }
          }
          category.values[i] = this.setErrorPi(category.values[i]);
        }

        switch (category.name) {
          case environment.receleCategoryCuts:
            cuts.circle = this.setDataGroupsrecomendations(category.values);
            cuts.recommendations = category.values;
            break;
          case environment.receleCategoryGeneration:
            generation.circle = this.setDataGroupsrecomendations(category.values);
            generation.recommendations = category.values;
            break;
          case environment.receleCategoryTension:
            tension.circle = this.setDataGroupsrecomendations(category.values);
            tension.recommendations = category.values;
            break;
          case environment.receleCategoryTopology:
            topology.circle = this.setDataGroupsrecomendations(category.values);
            topology.recommendations = category.values;
            break;
          case environment.receleCategoryTransferDna:
            transferDna.circle = this.setDataGroupsrecomendations(category.values);
            transferDna.recommendations = category.values;
            break;
          case environment.receleCategoryDna:
            dna.circle = this.setDataGroupsrecomendations(category.values);
            dna.recommendations = category.values;
            break;
        }
      });
      
      var originSufix = itemRecele.categories[0].values[0].consignmentConsecutives.length > 1 ? '...' : ''
      origin = origin == environment.recomendationMaintenceValue ? '(' + consignments + ') ' + elementNAme + originSufix : origin + ' (' + consignments + ')';

      if(consignments != '')//esta variable solo se llena cuando la recomendacion aplica para el periodo actual o 10 min antes del siguiente
      {
        this.dataGrid.push({
          'number': itemRecele.consecutiveByDate,
          'origin': origin,
          'cuts': { 'circle': !this.utilities.isNullOrUndefined(cuts.circle) && cuts.circle != '' ? cuts.circle : 'C. Blanco', 'recommendations': cuts.recommendations },
          'generation': { 'circle': !this.utilities.isNullOrUndefined(generation.circle) && generation.circle != '' ? generation.circle : 'C. Blanco', 'recommendations': generation.recommendations },
          'tension': { 'circle': !this.utilities.isNullOrUndefined(tension.circle) && tension.circle != '' ? tension.circle : 'C. Blanco', 'recommendations': tension.recommendations },
          'topology': { 'circle': !this.utilities.isNullOrUndefined(topology.circle) && topology.circle != '' ? topology.circle : 'C. Blanco', 'recommendations': topology.recommendations },
          'transferDna': { 'circle': !this.utilities.isNullOrUndefined(transferDna.circle) && transferDna.circle != '' ? transferDna.circle : 'C. Blanco', 'recommendations': transferDna.recommendations },
          'dna': { 'circle': !this.utilities.isNullOrUndefined(dna.circle) && dna.circle != '' ? dna.circle : 'C. Blanco', 'recommendations': dna.recommendations },
          'errorFlagPI': this.errorFlagPI
        });
      }
    });
    this.dataGrid = JSON.parse(JSON.stringify(this.dataGrid));
    
  }

  setErrorPi(recomendation: any) {
    recomendation.value = recomendation.value % 1 == 0 ? recomendation.value : Number.parseFloat(recomendation.value).toFixed(2);
    let recommendationPI = this.recommendationsRecelePi.find(item => item.description == recomendation.description);
    if (!this.utilities.isNullOrUndefined(recommendationPI)) {
      if (!this.utilities.isNullOrUndefined(recommendationPI.isOk)) {
        recomendation.flagPI = recommendationPI.isOk ? null : 'breach';
        this.errorFlagPI = recommendationPI.isOk && !this.errorFlagPI ? false : true;
        recomendation.valuePI = recommendationPI.piValue;
      }
      else {
        recomendation.flagPI = 'errorPI';
      }
    }
    else {
      recomendation.flagPI = null;
    }

    return recomendation;
  }

  setDataGroupsrecomendations(valuesForCategory: Array<any>) {
    let result: any;
    let valueForCategoryFilter = valuesForCategory.filter(item => this.utilities.isNullOrUndefined(item.value));
    let valueForCategoryFilterWithArrow = valuesForCategory.filter(item => item.startNextPeriod);
    let breachWithPI = valuesForCategory.some(itemBreach => itemBreach.flagPI == 'breach');
    let errorWithPI = valuesForCategory.some(itemError => itemError.flagPI == 'errorPI');
    if (valueForCategoryFilter.length > 0 && valueForCategoryFilter.length == valuesForCategory.length) {
      result = 'C. Blanco';
      if (errorWithPI) {
        result = result + ' Slash';
      }
      else if (valueForCategoryFilterWithArrow.length > 0 && valueForCategoryFilterWithArrow.length == valuesForCategory.length) {
        result = result + ' F. Derecha';
      }
    }
    else if (!breachWithPI) {
      result = 'C. G. Claro';
      if (errorWithPI) {
        result = result + ' Slash';
      }
      else if (!this.utilities.isNullOrUndefined(valuesForCategory.find(item => item.finishCurrentPeriod || item.startNextPeriod))) {
        result = result + ' F. Derecha';
      }
    }
    else if (breachWithPI) {
      result = 'C. G. Oscuro';
      if (errorWithPI) {
        result = result + ' Slash';
      }
      else if (!this.utilities.isNullOrUndefined(valuesForCategory.find(item => item.finishCurrentPeriod || item.startNextPeriod))) {
        result = result + ' F. Derecha';
      }
    }

    return result;
  }

  getDataReceleModal(recomendacions) {
    this.recommendations = recomendacions;
  }

  begin(args: any): void {
    if (args.requestType == "filtering" && !this.utilities.isNullOrUndefined(args.currentFilteringColumn)) {
      args.columns.forEach(col => { col.operator = 'contains'; });// set the “contains” operator for the columns  
    }
  }

  userMessages(type, message) {
    let notifications: SioNotification = new SioNotification();
    notifications.Message = message;
    notifications.Type = type;
    this.sioAlertService.notifications(notifications);
  }
}
