import * as moment from 'moment'
import { environment } from 'src/environments/environment';
import { isNullOrUndefined } from 'util';
import { ManiobrasModel } from '../model/maniobras.model';
import utils from '../utils/utils';
import Utilities from 'src/app/utils/utilities';

export default class UtilsSecuences {
  utils = new utils();
  realTimeResult: any;
  flowStatusList : Array<string> = [];
  utilities = new Utilities();
  //obtiene arrays segun el estado del flow
  listSecuences(data) {
    let flowOrderOne = new Array<any>();
    let flowOrderTwo = new Array<any>();
    let flowOrderThree = new Array<any>();
    data.forEach(consignament => {
      consignament.scheduledStartDate = moment(consignament.scheduledStartDate).format('YYYY-MM-DD HH:mm:ss');
      consignament.scheduledEndDate = moment(consignament.scheduledEndDate).format('YYYY-MM-DD HH:mm:ss');
      consignament.flows.forEach(flow => {
        if (flow.classColor == 'maneuver-late') {
          flowOrderOne.push(flow);
        } else if (flow.classColor == 'maneuver-inaction') {
          flowOrderTwo.push(flow);
        } else {
          flowOrderThree.push(flow);
        }
      });
      // consignament.flows = [];
      consignament.flows = this.orderSecuence(flowOrderOne, flowOrderTwo, flowOrderThree);
      flowOrderOne = [];
      flowOrderTwo = [];
      flowOrderThree = [];
    });
    return data;
  }
  //ordenamiento de secuencias de maniobras
  orderSecuence(flowOrderOne, flowOrderTwo, flowOrderThree) {
    if (flowOrderOne.length > 1)
      this.orderArray(flowOrderOne);
    if (flowOrderTwo.length > 1)
      this.orderArray(flowOrderTwo);
    if (flowOrderThree.length > 1)
      this.orderArray(flowOrderThree);
    return this.pushOrderSecuence(flowOrderOne, flowOrderTwo, flowOrderThree);
  }
  //se carga array con los flujos ordenados
  pushOrderSecuence(flowOrderOne, flowOrderTwo, flowOrderThree) {
    let orderSecuence = new Array<any>();
    flowOrderOne.forEach(item => {
      orderSecuence.push(item);
    });
    flowOrderTwo.forEach(item => {
      orderSecuence.push(item);
    });
    flowOrderThree.forEach(item => {
      orderSecuence.push(item);
    });
    return orderSecuence;
  }

  //ordena un array flow por fechas de menor a mayor
  orderArray(array) {
    let utils = this.utils;
    array.sort(function (a, b) {
      a = utils.convertDateToNumberWithHour(a.startDate);
      b = utils.convertDateToNumberWithHour(b.startDate);
      return a - b;
    });
    return array;
  }

  //Asignación de url para icono bandera en consignaciones
  asignationStructFlag(data) {
    data.forEach(item => {
      item.flag = {
        'flagStartColor': item.flagStartColor,
        'flagStartColorId': item.flagStartColor,
        'flagEndColor': item.flagEndColor,
        'flagEndColorId': item.flagEndColor,
      };

      if(!item.consignmentImpact.recele)
        item.consignmentImpact.receleConsecutiveByDate = 0;

      item.affectations.forEach(element => {
        element.flag = {
          'flagStartColor': element.flagStartColor,
          'flagStartColorId': element.flagStartColor,
          'flagEndColor': element.flagEndColor,
          'flagEndColorId': element.flagEndColor,
        }
      });

      item.flag.flagStartDateBold = item.realStartDate != item.scheduledStartDate && item.realStartDate != null ? 'true' : 'false';
      item.flag.flagEndDateBold = item.realEndDate != item.scheduledEndDate && item.realEndDate != null ? 'true' : 'false';

    });
  }

  maneuverSecuence(data: any) {
    this.flowStatusList = [];
    const min = environment.timeManeuverSecuence * 60 * 1000;
    const minDelayed = environment.delayed * 60 * 1000;
    const timeServer = moment().format('YYYY/MM/DD HH:mm:ss');
    const timeDay = timeServer.substring(11, 19);
    let dateCurrent = this.utils.convertDate(this.utils.getDateWithoutHours()).slice(0, 10);
    const dateConsult = moment((dateCurrent + ' ' + timeDay).toString()).format('YYYY/MM/DD HH:mm:ss');
    const canceledStates = ["Cancelada","Reprogramada","Ejecucion_Suspendida"];
    let inconsistencyGroups = this.setInconsistencyGroups(data,canceledStates);

    data.forEach(flowmaneuver => {
      flowmaneuver.param = '';
      flowmaneuver.receleError = false;
      if (flowmaneuver.flows !== undefined && flowmaneuver.flows.length !== 0) {
        flowmaneuver.param = 'SI';
        flowmaneuver.flows.forEach(secuenceManeuver => {
          if (flowmaneuver.flowStatusField == undefined && this.isNewStatstus(secuenceManeuver.flowStatusName)){
            this.flowStatusList.push(secuenceManeuver.flowStatusName);
            flowmaneuver.flowStatusField = secuenceManeuver.flowStatusName;
          }         
          const dateProgIni = moment((new Date(secuenceManeuver.startDate).getTime() - (min))).format('YYYY/MM/DD HH:mm:ss');
          const dateProgFin = moment((new Date(secuenceManeuver.endDate).getTime() - (minDelayed))).format('YYYY/MM/DD HH:mm:ss');
          if(!isNullOrUndefined((canceledStates.find(statusName => statusName == flowmaneuver.actualStatus.value) ) ||
           (inconsistencyGroups.find(group=>group.flowConsignmentGroup.groupNumber == flowmaneuver.flowConsignmentGroup.groupNumber)))
          && (secuenceManeuver.flowStatusName !='Finalizada' && secuenceManeuver.flowStatusName !='Cancelada' && secuenceManeuver.flowStatusName !='Validada')) {
            secuenceManeuver['classColor'] = 'maneuver-inconsistency';
          }else if ((secuenceManeuver.flowStatusName === environment.aprobadaStatusConsingment && (dateConsult >= dateProgIni)) 
                || (secuenceManeuver.flowStatusId === environment.inaction && (dateConsult >= dateProgFin))) {
            secuenceManeuver['classColor'] = 'maneuver-late';
          }else {
            secuenceManeuver['classColor'] = secuenceManeuver.flowStatusName === 'Creada' ? 'maneuver-create' :
              secuenceManeuver.flowStatusName === 'Aprobada' ? 'maneuver-approved' :
                secuenceManeuver.flowStatusName === 'Solicitada' ? 'maneuver-solicitada' :
                  secuenceManeuver.flowStatusName === 'En Ejecución' ? 'maneuver-inaction' :
                    secuenceManeuver.flowStatusName === 'Finalizada' ? 'maneuver-finished' :
                      secuenceManeuver.flowStatusName === 'Cancelada' ? 'maneuver-canceled': 'maneuver-validated';
          }
        });
      } else {
        flowmaneuver.param = 'NO';
        flowmaneuver.flowStatusField = 'Sin Secuencias';
      }
      this.listSecuences(data);
    });
    data = [...data];
  }

  setInconsistencyGroups(consigments,canceledStates){
    const inconsistencyConsigments = consigments.filter(itemconsigment=> canceledStates.some(statusName => statusName == itemconsigment.actualStatus.value));
    let inconsistencyGroups = [];
    if(inconsistencyConsigments.length > 0)
    {
      inconsistencyGroups = inconsistencyConsigments.filter(group => group.flowConsignmentGroup.groupNumber != 0);
    }
    return inconsistencyGroups;
  }


  /*Calcula bandera para la columna pre autorizacion de las consignaciones*/
  calculateFlagPreAuthorization(data) {
    data.forEach(consignment => {
      consignment.flagAuthorization = environment.flagsAuthorization.preAuthorizationNeither;
      if(consignment.flows.length > 0) {
        let preAuthorizationAll = consignment.flows.filter(itemFlow => itemFlow.statusAuthorizationId == environment.type_values.statusAuthorizationAll);
        let preAuthorizationSome = consignment.flows.filter(itemFlow => itemFlow.statusAuthorizationId == environment.type_values.statusAuthorizationSome);
        if(preAuthorizationAll.length == consignment.flows.length) {
          consignment.flagAuthorization = consignment.consignmentImpact.preAuthorization ? environment.flagsAuthorization.preAuthorizationAllInfo : environment.flagsAuthorization.preAuthorizationAll;
        }else if(preAuthorizationSome.length > 0 || preAuthorizationAll.length > 0) {
          consignment.flagAuthorization = consignment.consignmentImpact.preAuthorization ? environment.flagsAuthorization.preAuthorizationSomeInfo : environment.flagsAuthorization.preAuthorizationSome;
        }
      }
    });
  }

  /* Consulta si un estado ya está en la lista de estados posibles */
  isNewStatstus(inpuntStatus: string){
    let response = true;
    if(this.flowStatusList.length == 0){      
      response = true;
    }

    this.flowStatusList.forEach(status => {
      if(status == inpuntStatus){
        return false;
      }
    });
    return response;
  }


  /*** Oculta afectaciones de las consignaciones */
  afectationOcult(data, date) {
    const dateConvert = moment(date).format('YYYY-MM-DD');
    let affectationArray = [];
    data.forEach(consigmentAfectation => {
      affectationArray = [];
      consigmentAfectation.affectations.forEach(affectation => {
        const scheduledStartDate = moment(affectation.scheduledStartDate).format('YYYY-MM-DD');
        const scheduledEndDate = moment(affectation.scheduledEndDate).format('YYYY-MM-DD');
        const realStartDate = affectation.realStartDate !== null ? moment(affectation.realStartDate).format('YYYY-MM-DD') : affectation.realStartDate;
        const realEndDate = affectation.realEndDate !== null ? moment(affectation.realEndDate).format('YYYY-MM-DD') : affectation.realEndDate;
        if ((scheduledStartDate) <= (dateConvert) && !(((scheduledEndDate) < (dateConvert)) && ((realStartDate) == null)) &&
          !(((realEndDate) !== null) && ((realEndDate) < (dateConvert)))) {
          affectationArray.push(affectation);
        }
      });
      consigmentAfectation.affectations = affectationArray;
    });
    return data;
  }

  /**
   * trigger event real time in update
   * @param consignmentSend
   */
  editConsigmentModeListener(dataGrid, realTimeResult, dateRealTime, consignmentSend) {
    if (realTimeResult === dateRealTime) {
      if (isNullOrUndefined(consignmentSend.value)) {
        consignmentSend.forEach((dataConsignment, indexConsignmentSend) => {
          const index = dataGrid.findIndex(item => item.consecutive === dataConsignment.consecutive);
          if (index !== -1) {
            const data = consignmentSend.map((dataConsignmentItem: ManiobrasModel) => new ManiobrasModel().deserialize(dataConsignmentItem))[indexConsignmentSend];
            this.setDataRealtime(dataGrid, index, data);
          }
        });
      } else {
        consignmentSend.value.forEach((dataConsignment, indexConsignmentSend) => {
          const index = dataGrid.findIndex(item => item.consecutive === dataConsignment.consecutive);
          if (index !== -1) {
            const data = consignmentSend.value.map((consignmentSendItem: ManiobrasModel) => new ManiobrasModel().deserialize(consignmentSendItem))[indexConsignmentSend];
            this.setDataRealtime(dataGrid, index, data);
          }
        });
      }
    }
  }

  setDataRealtime(dataGrid, index: number, data: any) {  
    dataGrid[index].consignmentImpact.operativeImpact = data.consignmentImpact.operativeImpact;
    dataGrid[index].consignmentImpact.hasOperativeImpact = data.consignmentImpact.hasOperativeImpact;
    dataGrid[index].consignmentImpact.recele = data.consignmentImpact.recele;
    dataGrid[index].consignmentImpact.receleConsecutiveByDate = data.consignmentImpact.receleConsecutiveByDate;
    dataGrid[index].consignmentImpact.hasRECELE = data.consignmentImpact.hasRECELE;
    dataGrid[index].flowConsignmentGroup.id = data.flowConsignmentGroup.id;
    dataGrid[index].flowConsignmentGroup.consignmentId = data.flowConsignmentGroup.consignmentId;
    dataGrid[index].flowConsignmentGroup.date = data.flowConsignmentGroup.date;
    dataGrid[index].flowConsignmentGroup.groupNumber = data.flowConsignmentGroup.groupNumber;
    dataGrid[index].flowConsignmentGroup.flowGroupConsecutive = data.flowConsignmentGroup.flowGroupConsecutive;
    dataGrid[index].consignmentImpact.hasNPC = data.consignmentImpact.npc;
    dataGrid[index].consignmentImpact.npc = data.consignmentImpact.npc;    
    dataGrid[index].consignmentImpact.hasSuspencion = data.consignmentImpact.suspencion;
    dataGrid[index].consignmentImpact.suspencion = data.consignmentImpact.suspencion;
    dataGrid[index].consignmentImpact.dna = data.consignmentImpact.dna;
    dataGrid[index].consignmentImpact.preAuthorization = data.consignmentImpact.preAuthorization;
    //Agrega nuevas maniobras en tiempo real
    let consignmentGroup = dataGrid.filter(dc => (!this.utilities.isNullOrUndefined(dc.flowConsignmentGroup.flowGroupConsecutive) && !this.utilities.isNullOrUndefined(data.flowConsignmentGroup) 
    && (dc.flowConsignmentGroup.flowGroupConsecutive == data.flowConsignmentGroup.flowGroupConsecutive)));
    if(consignmentGroup.length > 0){
      consignmentGroup.forEach(consignment => {
        const indexInData = dataGrid.findIndex(itemConsigment => itemConsigment.id == consignment.id);
        if(indexInData != -1){     
          this.setNewFlowsInConsigments(dataGrid,indexInData,data);     
        }   
      });
    }else{
      this.setNewFlowsInConsigments(dataGrid,index,data);
    }
    this.calculateFlagPreAuthorization(dataGrid);
    this.maneuverSecuence(dataGrid);
  }
  /**
   * Agrega nuevas maniobras en tiempo real
   * @param dataGrid 
   * @param index 
   * @param data 
   */
  setNewFlowsInConsigments(dataGrid,index,data){
    if (dataGrid[index].flows.length < data.flows.length) {
      let flowsNew = Math.max(dataGrid[index].flows.length, data.flows.length);
      for (let item = 0; item < flowsNew; item++) {
        dataGrid[index].flows[item] = data.flows[item];
      }
    }
    else{
        if (dataGrid[index].flows.length > data.flows.length) {
          let itemLess = 0;
          const flowsLength = dataGrid[index].flows.length;
          for (let item = 0; item < flowsLength; item++) {
            if (!isNullOrUndefined(data.flows[item])) {
              dataGrid[index].flows[item] = data.flows[item];
            }
            else {
              dataGrid[index].flows.splice(item - itemLess, 1);
              itemLess++;
            }
          }
        }
    }
  }
  /**
   * Se actualiza data desde los flujos de maniobra
   * @param consignmentSend 
   */
  editedFromFlow(dataGrid, consignmentSend) {
    consignmentSend.forEach((dataConsignment, indexConsignmentSend) => {
      const index = dataGrid.findIndex(item => item.consecutive === dataConsignment.consecutive);
      if (index !== -1) {
        const data = consignmentSend.map((dataConsignmentItem: ManiobrasModel) => new ManiobrasModel().deserialize(dataConsignmentItem))[indexConsignmentSend];
        this.setDataRealtime(dataGrid, index, data);
        //Valida los cambios de estado en tiempo real
        if (dataGrid[index].flows.length > 0 && data.flows.length > 0) {
          dataGrid[index].flows = [...data.flows];
        }
        this.calculateFlagPreAuthorization(dataGrid);
        this.maneuverSecuence(dataGrid);
      }
    });
  }
  /**
   * trigger event real time in update
   * @param consignmentSend
   */
  editConsigmentListener(dataGrid, consignmentSend) {
    const index = dataGrid.findIndex(item => item.consecutive === consignmentSend[0].consecutive);
    if (index !== -1) {
      const data = consignmentSend.map((dataConsignment: ManiobrasModel) => new ManiobrasModel().deserialize(dataConsignment))[0];
      dataGrid[index].realStartDate = data.realStartDate;
      dataGrid[index].realEndDate = data.realEndDate;
      dataGrid[index].flagStartColor = data.flagStartColor;
      dataGrid[index].flagEndColor = data.flagEndColor;
      dataGrid[index].flag.flagStartColor = data.flagStartColor;
      dataGrid[index].flag.flagStartColorId = data.flagStartColor;
      dataGrid[index].flag.flagEndColor = data.flagEndColor;
      dataGrid[index].flag.flagEndColorId = data.flagEndColor;
      dataGrid[index].flag.flagEndDateBold = data.realEndDate != data.scheduledEndDate && data.realEndDate != null ? 'true' : 'false';
      dataGrid[index].flag.flagStartDateBold = data.realStartDate != data.scheduledStartDate && data.realStartDate != null ? 'true' : 'false';
      dataGrid[index].actualStatusId = data.actualStatusId;
      dataGrid[index].actualStatus.id = data.actualStatus.id;
      dataGrid[index].actualStatus.value = data.actualStatus.value;
      dataGrid[index].actualStatus.description = data.actualStatus.description;
      dataGrid[index].causeStatusChangeId = data.causeStatusChangeId;
      dataGrid[index].causeStatusChange.id = data.causeStatusChange.id;
      dataGrid[index].causeStatusChange.value = data.causeStatusChange.value;
      dataGrid[index].causeStatusChange.description = data.causeStatusChange.description;
      dataGrid[index].updateDate = data.updateDate;
      dataGrid[index].updateRealDate = data.updateRealDate;
      dataGrid[index].statusChangeObservation = data.statusChangeObservation;
      dataGrid[index].flows = this.updateDataFlowConsignment(dataGrid, index, data.flows);
      this.calculateFlagPreAuthorization(dataGrid);
      this.maneuverSecuence(dataGrid);
    }
  }

  updateDataFlowConsignment(dataGrid, consignmentPosition, flows) {
    let updateFlows = dataGrid[consignmentPosition].flows.map(flowItem => {
      let findFlow = flows.find(item => item.flowId == flowItem.flowId);
      if (!isNullOrUndefined(findFlow)) {
        return findFlow;
      }
    });
    return updateFlows;
  }

  /**
   * trigger event real time in update for affectation
   * @param consignmentSend
   */
  editAffectationListener(dataGrid, consignmentSend) {
    const index = dataGrid.findIndex(item => item.consecutive === consignmentSend.value[0].consecutive);
    if (index !== -1) {
      const affecttionsData = consignmentSend.value.map((dataConsignment: ManiobrasModel) => new ManiobrasModel().deserialize(dataConsignment))[0].affectations;
      for (let item = 0; item < dataGrid[index].affectations.length; item++) {
        for (let send = 0; send < affecttionsData.length; send++) {
          if (dataGrid[index].affectations[item].id == affecttionsData[send].id) {
            dataGrid[index].affectations[item].realStartDate = affecttionsData[send].realStartDate;
            dataGrid[index].affectations[item].realEndDate = affecttionsData[send].realEndDate;
            dataGrid[index].affectations[item].causeRealStartDateChangeId = affecttionsData[send].causeRealStartDateChangeId;
            dataGrid[index].affectations[item].causeRealStartDateChange.id = affecttionsData[send].causeRealStartDateChange.id;
            dataGrid[index].affectations[item].causeRealStartDateChange.value = affecttionsData[send].causeRealStartDateChange.value;
            dataGrid[index].affectations[item].causeRealStartDateChange.description = affecttionsData[send].causeRealStartDateChange.description;
            dataGrid[index].affectations[item].causeRealEndDateChangeId = affecttionsData[send].causeRealEndDateChangeId;
            dataGrid[index].affectations[item].causeRealEndDateChange.id = affecttionsData[send].causeRealEndDateChange.id;
            dataGrid[index].affectations[item].causeRealEndDateChange.value = affecttionsData[send].causeRealEndDateChange.value;
            dataGrid[index].affectations[item].causeRealEndDateChange.description = affecttionsData[send].causeRealEndDateChange.description;
            dataGrid[index].affectations[item].flagStartColor = affecttionsData[send].flagStartColor;
            dataGrid[index].affectations[item].flagEndColor = affecttionsData[send].flagEndColor;
            dataGrid[index].affectations[item].flag.flagStartColor = affecttionsData[send].flagStartColor;
            dataGrid[index].affectations[item].flag.flagStartColorId = affecttionsData[send].flagStartColor;
            dataGrid[index].affectations[item].flag.flagEndColor = affecttionsData[send].flagEndColor;
            dataGrid[index].affectations[item].flag.flagEndColorId = affecttionsData[send].flagEndColor;
            dataGrid[index].affectations[item].flag.flagEndDateAffectationBold = affecttionsData[send].scheduledEndDate != affecttionsData[send].realEndDate &&  affecttionsData[send].realEndDate != null ? "true" : "false";
            dataGrid[index].affectations[item].flag.flagStartDateAffectationBold = affecttionsData[send].scheduledStartDate != affecttionsData[send].realStartDate && affecttionsData[send].realStartDate != null ? "true" : "false";
          }
        }
      }
      dataGrid = [...dataGrid];
    }
  }

  recomendationsPiModeListener(dataGrid, recommendations) {
    let recommendationsError = recommendations.data.filter(r => !r.isOk && !isNullOrUndefined(r.isOk));
    if (recommendationsError.length > 0) {
      dataGrid.forEach((consignment, index) => {
        if (!isNullOrUndefined(consignment.consignmentImpact)) {
          let flowWithError = !isNullOrUndefined(recommendationsError.flatMap(x => x.consignmentConsecutives).find(x => x == consignment.consignmentImpact.consignmentId));
          consignment.receleError = flowWithError || consignment.receleError;
        }
      });
    }
  }

  getLowerDate(data, date, dataGrid) {
    let dataConsigment = data.flowConsignmentGroup.groupNumber != 0 ? dataGrid.filter(consignment => consignment.flowConsignmentGroup.groupNumber == data.flowConsignmentGroup.groupNumber) : [data];
    let dataAfectations = [];
    let utilsForFunction = this.utils;
    let lowerDate = null;
    dataConsigment.forEach(consignment => {
      if (!isNullOrUndefined(consignment.affectations)) {
        let dateConsignment = this.utils.convertDate(date);
        const filterAffectations = consignment.affectations.filter(item => utilsForFunction.convertDateToNumberWithHour(item.scheduledStartDate) >= utilsForFunction.convertDateToNumberWithHour(dateConsignment));
        dataAfectations = dataAfectations.concat(filterAffectations);
      }
    });
    if (!isNullOrUndefined(dataAfectations) && dataAfectations.length != 0) {
      dataAfectations.sort(function (a, b) {
        a = utilsForFunction.convertDateToNumberWithHour(a.scheduledStartDate);
        b = utilsForFunction.convertDateToNumberWithHour(b.scheduledStartDate);
        return a - b;
      });
      lowerDate = dataAfectations[0].scheduledStartDate;
    }
    return lowerDate != null ? lowerDate : this.utils.convertDate(date).slice(0, 10);
  }

  updateDataWhenLoadRecele(consignments: Array<any>, dataConsignments: Array<any>, realTimeResult, dateRealTime) {
    if (realTimeResult === dateRealTime) {
      consignments.forEach(consignment => {
        let indexConsignment = dataConsignments.findIndex(itemConsingment => itemConsingment.id == consignment.id);
        if(indexConsignment != -1) {
          this.setDataRealtime(dataConsignments, indexConsignment, consignment);
        }
      });
    }
  }

  refreshScreen() {
    window.scrollTo(window.scrollX, window.scrollY + 1);
    window.scrollTo(window.scrollX, window.scrollY - 1);
  }
}
