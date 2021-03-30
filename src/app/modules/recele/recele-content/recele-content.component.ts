import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { GridLine } from '@syncfusion/ej2-grids';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { environment } from 'src/environments/environment';
import { isNullOrUndefined } from 'util';
import { ReceleOperationalEditComponent } from './recele-operational-edit/recele-operational-edit.component';
import { ReceleEditComponent } from './recele-table/recele-edit/recele-edit.component';
import { ReceleTableComponent } from './recele-table/recele-table.component';
declare var require: any
var $ = require('jquery');
@Component({
  selector: 'recele-content',
  templateUrl: './recele-content.component.html',
  styleUrls: ['./recele-content.component.scss']
})
export class ReceleContentComponent implements OnInit {
  @Input() modeEditEmit: any;
  receleDataDay: any;
  consignationCollapsed: boolean = false;
  tensionsCollapsed: boolean = false;
  operationalCollapsed: boolean = false;
  cortesCollapsed: boolean = false;
  plantaCollapsed: boolean = false;
  agcCollapsed: boolean = false;
  tdnaCollapsed: boolean = false;
  reconfiguracionCollapsed: boolean = false;
  desconexionCollapsed: boolean = false;
  dnaCollapsed: boolean = false;
  gridLines: GridLine;
  consignament = new Array<any>();
  tensions = new Array<any>();
  cortes = new Array<any>();
  planta = new Array<any>();
  agc = new Array<any>();
  trasladoDNA = new Array<any>();
  reconfiguracion = new Array<any>();
  desconexion = new Array<any>();
  dna = new Array<any>();
  operational: any;
  @ViewChild(ReceleEditComponent) receleEdit: ReceleEditComponent;
  @ViewChild(ReceleOperationalEditComponent) receleEditOperational: ReceleOperationalEditComponent;
  @ViewChild(ReceleTableComponent) tableEdit: ReceleTableComponent;
  listConsignament = [];

  constructor(private loadingScreenService: LoadingScreenService) { }

  ngOnInit() {
    this.gridLines = 'Both';
  }
  ngAfterViewInit() {
  }

  collapseBody(body: string) {
    if (body === 'consignation') {
      this.consignationCollapsed = !this.consignationCollapsed;
    }
    else if (body === 'tensions') {
      this.tensionsCollapsed = !this.tensionsCollapsed;
    }
    else if (body === 'operational') {
      this.operationalCollapsed = !this.operationalCollapsed;
    }
    else if (body === 'cortes') {
      this.cortesCollapsed = !this.cortesCollapsed;
    }
    else if (body === 'planta') {
      this.plantaCollapsed = !this.plantaCollapsed;
    }
    else if (body === 'agc') {
      this.agcCollapsed = !this.agcCollapsed;
    }
    else if (body === 'tdna') {
      this.tdnaCollapsed = !this.tdnaCollapsed;
    }
    else if (body === 'reconfiguracion') {
      this.reconfiguracionCollapsed = !this.reconfiguracionCollapsed;
    }
    else if (body === 'desconexion') {
      this.desconexionCollapsed = !this.desconexionCollapsed;
    }
    else if (body === 'dna') {
      this.dnaCollapsed = !this.dnaCollapsed;
    }
  }

  jsonReceleForParts(receleForPage) {
    this.receleDataDay = receleForPage;
    if (!isNullOrUndefined(this.receleDataDay)) {
      this.consignament = [];
      this.tensions = [];
      this.cortes = [];
      this.operational = [];
      this.planta = [];
      this.agc = [];
      this.trasladoDNA = [];
      this.dna = [];
      this.desconexion = [];
      this.reconfiguracion = [];
      let t = 0;
      let c = 0;
      let p = 0;
      let g = 0;
      let d = 0;
      let dn = 0;
      let tdna = 0;
      let config = 0;
      receleForPage.detailsByCategory.forEach(item => {
        item.details.forEach(itemDetails => {
          let index = itemDetails.values.length;
          for (let i = 0; i < itemDetails.consignments.length; i++) {
            this.consignament.push({
              'item': 0,
              'consecutive': itemDetails.consignments[i].consecutive,
              'periods': itemDetails.consignments[i].periods,
              'elementName': itemDetails.consignments[i].elementName,
              'causal': itemDetails.consignments[i].causalIdentification,
              'values': []
            });
          }
          itemDetails.consignmentConsecutives = [];
          itemDetails.consignments.forEach(consigmentView => {
            if (!consigmentView.deleted) {
              itemDetails.consignmentConsecutives.push(consigmentView.consecutive);
            }
          });
          if (item.categoryName == environment.recele.tensiones) {
            this.tensions.push({ 'id': itemDetails.recommendationDetailId, 'category': environment.recele.tensiones, 'piFormula': itemDetails.piFormula, 'item': t + 1, 'consecutive': itemDetails.consignmentConsecutives, 'description': itemDetails.description, 'values': new Object() });
            if (index > 0) {
              itemDetails.values.forEach(itemDet => {
                this.tensions[t].values[itemDet.period] = itemDet.value;
              });
              t++;
            }
          }
          if (item.categoryName == environment.recele.cortes) {
            this.cortes.push({ 'id': itemDetails.recommendationDetailId, 'category': environment.recele.cortes, 'piFormula': itemDetails.piFormula, 'item': c + 1, 'consecutive': itemDetails.consignmentConsecutives, 'description': itemDetails.description, 'values': new Object() });
            if (index > 0) {
              itemDetails.values.forEach(itemData => {
                this.cortes[c].values[itemData.period] = itemData.value;
              });
              c++;
            }
          }
          if (item.categoryName == environment.recele.planta) {
            this.planta.push({ 'id': itemDetails.recommendationDetailId, 'category': environment.recele.planta, 'piFormula': itemDetails.piFormula, 'item': p + 1, 'consecutive': itemDetails.consignmentConsecutives, 'description': itemDetails.description, 'values': new Object() });
            if (index > 0) {
              itemDetails.values.forEach(data => {
                this.planta[p].values[data.period] = data.value;
              });
              p++;
            }
          }
          if (item.categoryName == environment.recele.AGC) {
            this.agc.push({ 'id': itemDetails.recommendationDetailId,'category': environment.recele.AGC, 'piFormula': itemDetails.piFormula, 'item': p + 1, 'consecutive': itemDetails.consignmentConsecutives, 'description': itemDetails.description, 'values': new Object() });
            if (index > 0) {
              itemDetails.values.forEach(data => {
                this.agc[g].values[data.period] = data.value;
              });
              g++;
            }
          }
          if (item.categoryName == environment.recele.trasladoDNA) {
            this.trasladoDNA.push({ 'id': itemDetails.recommendationDetailId, 'category': environment.recele.trasladoDNA, 'piFormula': itemDetails.piFormula, 'item': p + 1, 'consecutive': itemDetails.consignmentConsecutives, 'description': itemDetails.description, 'values': new Object() });
            if (index > 0) {
              itemDetails.values.forEach(data => {
                this.trasladoDNA[tdna].values[data.period] = data.value;
              });
              tdna++;
            }
          }
          if (item.categoryName == environment.recele.desconexion) {
            this.desconexion.push({ 'id': itemDetails.recommendationDetailId, 'category': environment.recele.desconexion, 'piFormula': itemDetails.piFormula, 'item': p + 1, 'consecutive': itemDetails.consignmentConsecutives, 'description': itemDetails.description, 'values': new Object() });
            if (index > 0) {
              itemDetails.values.forEach(data => {
                this.desconexion[d].values[data.period] = data.value;
              });
              d++;
            }
          }
          if (item.categoryName == environment.recele.dna) {
            this.dna.push({ 'id': itemDetails.recommendationDetailId, 'category': environment.recele.dna, 'piFormula': itemDetails.piFormula, 'item': p + 1, 'consecutive': itemDetails.consignmentConsecutives, 'description': itemDetails.description, 'values': new Object() });
            if (index > 0) {
              itemDetails.values.forEach(data => {
                this.dna[dn].values[data.period] = data.value;
              });
              dn++;
            }
          }
          if (item.categoryName == environment.recele.reconfiguracion) {
            this.reconfiguracion.push({ 'id': itemDetails.recommendationDetailId, 'category': environment.recele.reconfiguracion, 'piFormula': itemDetails.piFormula, 'item': p + 1, 'consecutive': itemDetails.consignmentConsecutives, 'description': itemDetails.description, 'values': new Object() });
            if (index > 0) {
              itemDetails.values.forEach(data => {
                this.reconfiguracion[config].values[data.period] = data.value;
              });
              config++;
            }
          }
        });
        const consignament = this.consignament.filter((number, i, arr) => arr.findIndex(tc => tc.consecutive === number.consecutive) === i);
        for (let i = 0; i < consignament.length; i++) {
          consignament[i].item = i + 1;
          if(this.listConsignament.length < consignament.length){ this.listConsignament.push({ "description": consignament[i].consecutive, "value": consignament[i].consecutive }); }
        }
        this.consignament = consignament;
        if (item.categoryName == environment.recele.operativas) {
          this.operational = item.details;
        }
      });
      this.loadingScreenService.stopLoading();
    }
  }

  emitChangeEditContent(objectDataEmit) {
    this.receleEdit.showModal(objectDataEmit.data, objectDataEmit.list);
  }

  changeEditOperational(dataObject) {
    this.receleEditOperational.showModal(dataObject,this.listConsignament);
  }

  updateRecommendationReceive(objectDataUpdate) {
    let tensionIndex = this.tensions.findIndex(item => item.id == objectDataUpdate.data.id);
    if (tensionIndex != -1) {
      this.tensions[tensionIndex] = { ...objectDataUpdate.data };
      let indexTension = this.receleDataDay.detailsByCategory.findIndex(item => item.categoryName == environment.recele.tensiones);
      this.updateDataReceleByDay(objectDataUpdate, indexTension);
    }
    let cortesIndex = this.cortes.findIndex(item => item.id == objectDataUpdate.data.id);
    if (cortesIndex != -1) {
      this.cortes[cortesIndex] = { ...objectDataUpdate.data };
      let indexCortes = this.receleDataDay.detailsByCategory.findIndex(item => item.categoryName == environment.recele.cortes);
      this.updateDataReceleByDay(objectDataUpdate, indexCortes);
    }
    let plantaIndex = this.planta.findIndex(item => item.id == objectDataUpdate.data.id);
    if (plantaIndex != -1) {
      this.planta[plantaIndex] = { ...objectDataUpdate.data };
      let indexPlanta = this.receleDataDay.detailsByCategory.findIndex(item => item.categoryName == environment.recele.planta);
      this.updateDataReceleByDay(objectDataUpdate, indexPlanta);
    }
    let agcIndex = this.agc.findIndex(item => item.id == objectDataUpdate.data.id);
    if (agcIndex != -1) {
      this.agc[agcIndex] = { ...objectDataUpdate.data };
      let indexAgc = this.receleDataDay.detailsByCategory.findIndex(item => item.categoryName == environment.recele.AGC);
      this.updateDataReceleByDay(objectDataUpdate, indexAgc);
    }
    let tdnaIndex = this.trasladoDNA.findIndex(item => item.id == objectDataUpdate.data.id);
    if (tdnaIndex != -1) {
      this.trasladoDNA[tdnaIndex] = { ...objectDataUpdate.data };
      let indexTdna = this.receleDataDay.detailsByCategory.findIndex(item => item.categoryName == environment.recele.trasladoDNA);
      this.updateDataReceleByDay(objectDataUpdate, indexTdna);
    }
    let dnaIndex = this.dna.findIndex(item => item.id == objectDataUpdate.data.id);
    if (dnaIndex != -1) {
      this.dna[dnaIndex] = { ...objectDataUpdate.data };
      let indexDna = this.receleDataDay.detailsByCategory.findIndex(item => item.categoryName == environment.recele.dna);
      this.updateDataReceleByDay(objectDataUpdate, indexDna);
    }
    let descIndex = this.desconexion.findIndex(item => item.id == objectDataUpdate.data.id);
    if (descIndex != -1) {
      this.desconexion[descIndex] = { ...objectDataUpdate.data };
      let indexDesc = this.receleDataDay.detailsByCategory.findIndex(item => item.categoryName == environment.recele.desconexion);
      this.updateDataReceleByDay(objectDataUpdate, indexDesc);
    }
    let rconfigIndex = this.reconfiguracion.findIndex(item => item.id == objectDataUpdate.data.id);
    if (rconfigIndex != -1) {
      this.reconfiguracion[rconfigIndex] = { ...objectDataUpdate.data };
      let indexReconfig = this.receleDataDay.detailsByCategory.findIndex(item => item.categoryName == environment.recele.reconfiguracion);
      this.updateDataReceleByDay(objectDataUpdate, indexReconfig);
    }
  }

  updateDataReceleByDay(objectDataUpdate, index) {
    let indexDetail = this.receleDataDay.detailsByCategory[index].details.findIndex(item => item.recommendationDetailId == objectDataUpdate.data.id);
    this.receleDataDay.detailsByCategory[index].details[indexDetail].consignmentConsecutives = objectDataUpdate.data.consecutive;
    this.receleDataDay.detailsByCategory[index].details[indexDetail].description = objectDataUpdate.data.description;
    this.receleDataDay.detailsByCategory[index].details[indexDetail].values = objectDataUpdate.values;
    this.receleDataDay.detailsByCategory[index].details[indexDetail].consignments.forEach(element => {
      element.deleted = isNullOrUndefined(objectDataUpdate.data.consecutive.find(consecutive => consecutive == element.consecutive));
    });
  }
}
