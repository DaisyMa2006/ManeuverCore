import * as moment from 'moment'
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
}
