import { Injectable } from '@angular/core';
import { DatePipe } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class GeneralService {

  constructor(private datePipe: DatePipe) { }

  /**
   * retorna el número de milisegundos de una fecha
   * @param selector: 
   */
  toDate(value: string): any {
   return new Date(value).getTime();
 }

 /**
  * Valida el rango entre dos fechas
  * @param from: fecha inicio
  * @param nameFrom : nombre que se visualiza en pantalla para la fecha inicio
  * @param to fecha fin
  * @param nameTo nombre que se visualiza en pantalla para la fecha fin
  */
 validateDateRanges(from: string, nameFrom: string, to: string, nameTo: string) {
  return (group: any): {[key: string]: any} => {
      let startDate = group.controls[from].value;
      let endDate = group.controls[to].value;

      if ( startDate != "" && endDate == "") {
        return {
              errorDateRangeTo: `La ${nameFrom} y la ${nameTo} deben estar seleccionadas`
        };
      } else if ( startDate == "" && endDate != "") {
        return {
              errorDateRangeFrom: `La ${nameFrom} y la ${nameTo} deben estar seleccionadas`
        };
      }

      if ( startDate != "" && endDate != "") {
        if (this.toDate(startDate) > this.toDate(endDate)) {
          return {
              errorDateRangeFrom: `La ${nameFrom} debe ser menor o igual a la ${nameTo}`,
              errorDateRangeTo: `La ${nameTo} debe ser mayor a la ${nameFrom}`
          };
        }
      }

      return {};
    }
  }

  /**
  * Valida el rango entre dos fechas
  * @param from: fecha inicio
  * @param nameFrom : nombre que se visualiza en pantalla para la fecha inicio
  * @param to fecha fin
  * @param nameTo nombre que se visualiza en pantalla para la fecha fin
  */
 validateDateRangesManual(from: string, nameFrom: string, to: string, nameTo: string) {

      let messages = {'errorDateRangeFrom': null, 'errorDateRangeTo': null};

      if ((from != null && from != '0') && (to == null || to == '0')) {
        messages.errorDateRangeTo = `La ${nameFrom} y la ${nameTo}  deben estar seleccionadas`;
      } else if ( (from == null || from == '0') && (to != null && to != '0')) {
        messages.errorDateRangeFrom = `La ${nameFrom} y la ${nameTo}  deben estar seleccionadas`;
      }else  if ( (from == null || from == '0') && (to == null || to == '0')) {
        messages.errorDateRangeTo = `Este campo es obligatorio`;
        messages.errorDateRangeFrom = `Este campo es obligatorio`;
      }

      if ( (from != null && from != '0') && (to != null && to != '0')) {
        if (this.toDate(from) > this.toDate(to)) {
          messages.errorDateRangeTo = `La ${nameTo} debe ser mayor a la ${nameFrom}`;
          messages.errorDateRangeFrom = `La ${nameFrom} debe ser menor o igual a la ${nameTo}`
        }
      }
      
      return messages;
  }

  getDateRangeOfISOWeek(week, year) {
    let simple = new Date(year, 0, 1 + (week - 1) * 7);
    const dow = simple.getDay();
    let ISOweekStart = simple;
    if (dow <= 4){
      ISOweekStart.setDate(simple.getDate() - simple.getDay() + 1);
    } else {
      ISOweekStart.setDate(simple.getDate() + 8 - simple.getDay());
    }
    let ISOweekEnd = new Date(ISOweekStart);
    ISOweekEnd.setDate(ISOweekEnd.getDate() + 6);
    ISOweekEnd.setHours(23, 59, 59, 0);
    const arrayDates = new Array(ISOweekStart, ISOweekEnd);
    return arrayDates;
  }

  getWeeksYear(year) {
    const enero1 = new Date(year, 0, 1).getDay();
    const dic31 = new Date(year, 11, 31).getDay();
    if (enero1 === 4 || dic31 === 4) {
      return 53;
    } else {
      return 52;
    }
  }

}
