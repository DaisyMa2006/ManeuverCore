import * as moment from 'moment'
import { isNullOrUndefined } from 'util';
export default class Utils {

  convertDate(value: any) {
    const date = new Date(value);
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day = ('0' + date.getDate()).slice(-2);
    const hour = ('0' + date.getHours()).slice(-2);
    const minutes = ('0' + date.getMinutes()).slice(-2);
    const format = [month, day, date.getFullYear()].join('/') + ' ' + hour + ':' + minutes;
    return format !== '31/12/1969' ? format : null;
  }
  /* istanbul ignore next */
  convertDateFormatServer(value: any) {
    const date = new Date(value);
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day = ('0' + date.getDate()).slice(-2);
    const hour = ('0' + date.getHours()).slice(-2);
    const minutes = ('0' + date.getMinutes()).slice(-2);
    const format = [date.getFullYear(), month, day].join('-') + 'T' + hour + ':' + minutes;
    return format !== '1969-12-31T00:00' ? format : null;
  }

  /* istanbul ignore next */
  convertStingToDate(value: any): Date | null {
    if ((typeof value === 'string') && (value.includes('/'))) {
      const str = value.split('/');
      const yearTime = str[2].split(' ');
      const hourMin = yearTime[1].split(':');

      const year = Number(yearTime[0]);
      const month = Number(str[1]) - 1;
      const day = Number(str[0]);
      const hour = Number(hourMin[0]);
      const minutes = Number(hourMin[1]);

      return new Date(year, month, day, hour, minutes);
    } 
  }
  /* istanbul ignore next */
  convertDateTimeFormatTtoDDMMAAAAHHmm(dateString: string) {
    const dateArray = dateString.split('T');
    const ddMMAAAAarray = dateArray[0].split('-');
    const timeArray = dateArray[0].split(':');
    const dd = Number(ddMMAAAAarray[2]);
    const MM = Number(ddMMAAAAarray[1]) - 1;
    const AAAA = Number(ddMMAAAAarray[0]);
    const HH = Number(timeArray[0]);
    const mm = Number(timeArray[1]);
    const resultDate = new Date(AAAA, MM, dd, HH, mm, 0, 0);
    const rpt = this.convertDateToStringDDMMAAAAHHmm(resultDate);
    return rpt;
  }
  /* istanbul ignore next */
  convertDateToNumber(value: any) {
    const date = new Date(value);
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day  = ('0' + date.getDate()).slice(-2);
    const hour  = ('0' + date.getHours()).slice(-2);
    const minutes  = ('0' + date.getMinutes()).slice(-2);
    const format = month + day + date.getFullYear() + hour + minutes;
    return format !== '31/12/1969' ? format : null;
  }
  /* istanbul ignore next */
  convertDateToNumberWithHour(value: any) {
    const date = new Date(value);
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day  = ('0' + date.getDate()).slice(-2);
    const hour  = ('0' + date.getHours()).slice(-2);
    const minutes  = ('0' + date.getMinutes()).slice(-2);
    const format = date.getFullYear() + month + day + hour + minutes;
    return format !== '31/12/1969' ? format : null;
  }

  setYearMonthDayInDate(value: any) {
    const date = new Date(value);
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day  = ('0' + date.getDate()).slice(-2);
    const format = [date.getFullYear(), month, day].join('-');
    return format !== '1967/12/31' ? format : null;
  }

  convertDateWithHours(value: any) {
    const date = new Date(value);
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day = ('0' + date.getDate()).slice(-2);
    const hour = ('0' + date.getHours()).slice(-2);
    const minutes = ('0' + date.getMinutes()).slice(-2);
    const format = [month, day, date.getFullYear()].join('/') + ' ' + hour + ':' + minutes;
    return format !== '31/12/1969' ? format : null;
  }

  convertDateddMMyyyy(value: any) {
    const date = new Date(value);
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day = ('0' + date.getDate()).slice(-2);
    const hour = ('0' + date.getHours()).slice(-2);
    const minutes = ('0' + date.getMinutes()).slice(-2);
    const format = [day, month, date.getFullYear()].join('/') + ' ' + hour + ':' + minutes;
    return format !== '31/12/1969' ? format : null;
  }

  convertDateWithoutHours(value: any) {
    const  date = new Date(value);
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day = ('0' + date.getDate()).slice(-2);
    const format = [month, day, date.getFullYear()].join('/');
    return format !== '31/12/1969' ? format : null;
  }

  getDateWithoutHours() {
    const date = new Date();
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day = ('0' + date.getDate()).slice(-2);
    const format = [month, day, date.getFullYear()].join('/');
    return format !== '12/31/1969' ? format : null;
  }

  convertDateMMddAAAA(value: any) {
    const date = new Date(value);
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day = ('0' + date.getDate()).slice(-2);
    const hour = ('0' + date.getHours()).slice(-2);
    const minutes = ('0' + date.getMinutes()).slice(-2);
    const format = [day, month, date.getFullYear()].join('/') + ' ' + hour + ':' + minutes;
    return format !== '31/12/1969' ? format : null;
  }
  convertDateMMddAAAATwo(value: any) {
    const date = new Date(value);
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day = ('0' + date.getDate()).slice(-2);
    const format = [month, day, date.getFullYear()].join('-');
    return format !== '31-12-1969' ? format : null;
  }

  convertDateToNumeric(value: any) {
    const date = new Date(value);
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day = ('0' + date.getDate()).slice(-2);
    const format = month + day + date.getFullYear();
    return format !== '31121969' ? format : null;
  }

  convertDdMMAAAAHHmmToEpochTime(dateString: string) {
    const dateArray = dateString.split(' ');
    const ddMMAAAAarray = dateArray[0].split('/');
    const timeArray = dateArray[1].split(':');
    const dd = Number(ddMMAAAAarray[0]);
    const MM = Number(ddMMAAAAarray[1]) - 1;
    const AAAA = Number(ddMMAAAAarray[2]);
    const HH = Number(timeArray[0]);
    const mm = Number(timeArray[1]);
    const resultDate = new Date(AAAA, MM, dd, HH, mm, 0, 0);
    return resultDate.getTime();
  }

  convertStringDateToEpochTime(dateString: string) {
    const resultDate = new Date(dateString);
    return resultDate.getTime();
  }

  convertDateToStringDDMMAAAAHHmm(date: Date) {
    let rpt = '';
    rpt = date.getDate() < 10 ? rpt + '0' + date.getDate() + '/' : rpt + date.getDate() + '/';
    rpt = date.getMonth() < 10 ? rpt + '0' + (date.getMonth() + 1) + '/' : rpt + (date.getMonth() + 1) + '/';
    rpt = rpt + date.getFullYear() + ' ';
    rpt = date.getHours() < 10 ? rpt + '0' + date.getHours() + ':' : rpt + date.getHours() + ':';
    rpt = date.getMinutes() < 10 ? rpt + '0' + date.getMinutes() : rpt + date.getMinutes();
    return rpt;
  }

  convertDateToAAAAMMDDHHmm(value?: any) {
    const date = !isNullOrUndefined(value) ? new Date(value) : new Date();
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day = ('0' + date.getDate()).slice(-2);
    const hour = ('0' + date.getHours()).slice(-2);
    const minutes = ('0' + date.getMinutes()).slice(-2);
    const format = [date.getFullYear(),month, day].join('-') + ' ' + hour + ':' + minutes;
    return format !== '1969/12/31' ? format : null;
  }

  setHourandMinutesInDate(value: any, newdate: any) {
    const date = new Date(value);
    const ndate = new Date(newdate);
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day = ('0' + date.getDate()).slice(-2);
    const hour = ('0' + ndate.getHours()).slice(-2);
    const minutes = ('0' + ndate.getMinutes()).slice(-2);
    const format = [month, day, date.getFullYear()].join('/') + ' ' + hour + ':' + minutes;
    return format !== '31/12/1969' ? format : null;
  }


  setHourMinutes(value: any) {
    const date = new Date(value);
    const ndate = new Date();
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day = ('0' + date.getDate()).slice(-2);
    const hour = ('0' + ndate.getHours()).slice(-2);
    const minutes = ('0' + ndate.getMinutes()).slice(-2);
    const format = [month, day, date.getFullYear()].join('/') + ' ' + hour + ':' + minutes;
    return format !== '31/12/1969' ? format : null;
  }

    //devuelve la diferencia en dias entre dos fechas
    betweenTwoDates(valueOne, valueTwo){
      let dateOne = moment(valueOne);
      let dateTwo = moment(valueTwo);
      return  dateTwo.diff(dateOne, 'days');
    }

    sortComparer (reference: number, comparer: number, action:string) {
      var sortD = action;
      var sortAsc = sortD == 'Ascending';
      if (sortAsc && reference === 0) {
        return 1;
      }
      else if (sortAsc && comparer === 0) {
        return -1;
      }
      else if (!sortAsc && reference === 0) {
        return -1;
      }
      else if (!sortAsc && comparer === 0) {
        return 1;
      } else {
        return reference - comparer;
      }
    }
  
  compareObject(object1, object2, arrayExclusion? : string[] ) {
    object1 = {...object1};
    object2 = {...object2};
    let initialValidation = null;
    if(object1 == undefined && object2 == undefined){
      initialValidation = true;
    }
    if((object1 == undefined && object2 != undefined) || (object2 == undefined && object1 != undefined)){
      initialValidation = false;
    }
    if(arrayExclusion != null && arrayExclusion.length > 0){
      arrayExclusion.forEach(elementExclusion => {
        object1[elementExclusion] = null;
        object2[elementExclusion] = null;
      });
    }
    if(initialValidation == null && JSON.stringify(object1).length != JSON.stringify(object2).length){
      initialValidation = false;
    }
    return initialValidation == null ? this.iterationForCompareObjects(object1,object2) : initialValidation;
    
  }
  iterationForCompareObjects(object1, object2){
    const keysObject = JSON.parse(JSON.stringify(Object.keys(object1)));
    let resultCompare = true;
    keysObject.forEach((element) => {
      if (resultCompare && typeof object1[element] === 'object' && object1[element] != null) {
        if (!this.compareObject(object1[element], object2[element])) {
          resultCompare = false;
          return false;
        }
      } else if(object1.length != object2.length && (JSON.stringify(object1[element]) != JSON.stringify(object2[element]))) {
        resultCompare = false;
        return false;
      }
    });
    return resultCompare;
  }
  getDifferenceArrays(array1, array2, attribute) {
    return array1.filter(object1 => {
      return !array2.some(object2 => {
        return object1[attribute] === object2[attribute];
      });
    });
  }
  filterArrayFromArrayAttributes(arrayData: any, arrayFilter, attribute: string){
    const prueba = arrayData.filter((item) => {
      return arrayFilter.indexOf(item[attribute].toUpperCase()) !== -1;
    });
    return arrayData.filter((item) => {
      return arrayFilter.indexOf(item[attribute].toUpperCase()) !== -1;
    });
  }
}
