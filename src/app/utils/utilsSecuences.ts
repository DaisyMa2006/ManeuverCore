import * as moment from 'moment'
import { environment } from 'src/environments/environment';
import { isNullOrUndefined } from 'util';
import utils from '../utils/utils';

export default class UtilsSecuences {
  utils = new utils();
  //obtiene arrays segun el estado del flow
  listSecuences(data) {
    let flowOrderOne = new Array<any>();
    let flowOrderTwo = new Array<any>();
    let flowOrderThree = new Array<any>();
    data.forEach(consignament => {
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
  
        item.affectations.forEach(element => {
          element.flag = {
            'flagStartColor': element.flagStartColor,
            'flagStartColorId': element.flagStartColor,
            'flagEndColor': element.flagEndColor,
            'flagEndColorId': element.flagEndColor,
          }
        });
      });
    }

    maneuverSecuence(data: any) {
      const min = environment.timeManeuverSecuence * 60 * 1000;
      const timeServer = moment().format('YYYY/MM/DD HH:mm:ss');
      const timeDay = timeServer.substring(11, 19);
      let dateCurrent = this.utils.convertDate(this.utils.getDateWithoutHours()).slice(0, 10);
      const dateConsult = moment((dateCurrent + ' ' + timeDay).toString()).format('YYYY/MM/DD HH:mm:ss');
      data.forEach(flowmaneuver => {
        flowmaneuver.param = '';
        flowmaneuver.receleError = false;
        if (flowmaneuver.flows !== undefined && flowmaneuver.flows.length !== 0) {
          flowmaneuver.param = 'SI';
          flowmaneuver.flows.forEach(secuenceManeuver => {
            const dateProgIni = moment((new Date(secuenceManeuver.startDate).getTime() - (min))).format('YYYY/MM/DD HH:mm:ss');
            if (secuenceManeuver.flowStatusName === environment.aprobadaStatusConsingment && (dateConsult >= dateProgIni)) {
              secuenceManeuver['classColor'] = 'maneuver-late';
            } else {
              secuenceManeuver['classColor'] = secuenceManeuver.flowStatusName === 'Creada' ? 'maneuver-create' :
                secuenceManeuver.flowStatusName === 'Aprobada' ? 'maneuver-approved' :
                  secuenceManeuver.flowStatusName === 'Solicitada' ? 'maneuver-solicitada' :
                    secuenceManeuver.flowStatusName === 'En Ejecución' ? 'maneuver-inaction' :
                      secuenceManeuver.flowStatusName === 'Cancelada' ? 'maneuver-canceled' :
                        secuenceManeuver.flowStatusName === 'Finalizada' ? 'maneuver-finished' : 'maneuver-validated';
            }
          });
        } else {
          flowmaneuver.param = 'NO';
        }
        this.listSecuences(data);
      });
    }

    getLowerDate(data, date, allConsignments) {
      let dataConsigment = data.flowConsignmentGroup.groupNumber != 0 ? allConsignments.filter(consignment => consignment.flowConsignmentGroup.groupNumber == data.flowConsignmentGroup.groupNumber) : [data];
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
}
