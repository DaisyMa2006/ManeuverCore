import { environment } from '@environments/environment';
import * as moment from 'moment';
import { isNullOrUndefined } from 'util';
import { SioNotification } from '../shared/interface/notification.interface';
import Utils from './utils';

export default class convertString {

    lowerCaseFirstLetter = (stringValue) => {
        if (typeof stringValue !== 'string' || stringValue == undefined) return ''
        return stringValue.charAt(0).toLowerCase() + stringValue.slice(1)
    }

    functionOrderAction(array: Array<any>) {
        array.sort(function (a, b) {
            if (a.name.toLowerCase() > b.name.toLowerCase()) {
                return 1;
            }
            if (a.name.toLowerCase() > b.name.toLowerCase()) {
                return -1;
            }
            // a must be equal to b
            return 0;
        });
        return array;
    }
    parseMessageServerInMessageUser(error) {
        let message
        switch (error.status) {
            case 400:
                message = "Se ha producido un error en el servicio, refresque la página y vuelva a intentarlo.";
                break;
            case 404:
                message = "La dirección " + error.url + " no fue encontrada.";
                break;
            case 429:
                message = "Se han realizado múltiples peticiones, espere un momento y vuelva a intentarlo.";
                break;
            case 500:
                if(!isNullOrUndefined(error._body)) {
                    let errorJson = JSON.parse(error._body);
                    message = !isNullOrUndefined(errorJson.devMessage) ? errorJson.devMessage : "Error en el servidor. ";
                }else {
                    message = "Error en el servidor. ";
                }
                // message = (!isNullOrUndefined(error.error.userMessage) &&  error.error.userMessage != '') ? "Error en el servidor. " + error.error.userMessage : "Error en el servidor." ;
                break;
            case 502:
                message = "Para la dirección " + error.url + " no hubo una respuesta del servidor.";
                break;
            case 503:
                message = "El servidor no está disponible en este momento. Vuelve a intentarlo más tarde. ";
                break;
            default:
                message = error;
                break;
        }
        return message;
    }
    
    filterActions(actions: Array<any>, allCneElements: Array<any> = [], actionsEvent: Array<any> | null = []) { 
        let actionsFilter = [];          
        actions.forEach(action => {            
            if (!(allCneElements.some(cneElement => (cneElement.elementId == action.elementId && (cneElement.statusTypeId == environment.statusInForce || cneElement.statusTypeId == environment.statusApprobed))
                && action.occurrenceTime > cneElement.startDate))
                && !(allCneElements.some(cneElement => (cneElement.elementId == action.elementId && cneElement.statusTypeId == environment.statusFinished)
                && (action.occurrenceTime > cneElement.startDate && action.occurrenceTime < cneElement.endDate ))) 
                && ((action.actionTypeName == "Indisponible" || action.actionTypeName == "Disponible") && (action.elementTypeId != "BahiaAcople" && action.elementTypeId != "Batería SAEB" ))
                ){
                if(actionsEvent == null){
                    actionsFilter.push(action);    
                }else if(!(actionsEvent && actionsEvent.some(actionEvent => actionEvent.actionId == action.id))){
                    actionsFilter.push(action);
                }
                
            }                      
        });
        return this.sortingByLessDate(actionsFilter, 'scheduledStartDate');
    }

    sortingByLessDate(actions, propertie) {
        let utils = new Utils();
        actions.sort(function (a, b) {
            a = utils.convertDateToNumberWithHour(utils.convertDate(a[propertie]));
            b = utils.convertDateToNumberWithHour(b[propertie]);
            return a - b;
        });
        return actions;
    }

    sortingByMaxDate(array, propertie) {
        let utils = new Utils();
        array.sort(function (a, b) {
            a = utils.convertDateToNumberWithHour(utils.convertDate(a[propertie]));
            b = utils.convertDateToNumberWithHour(utils.convertDate(b[propertie]));
            return b - a;
        });
        return array;
    }

    isNullOrUndefined(value) {
        return value === null || value === undefined
    }

    getIsGeneretorElement(typeElement) {
        return (typeElement == environment.disabledPriorAuthorizeElementsTypes.unidadTermica
          || typeElement == environment.disabledPriorAuthorizeElementsTypes.unidadEolica
          || typeElement == environment.disabledPriorAuthorizeElementsTypes.unidadHidraulica
          || typeElement == environment.disabledPriorAuthorizeElementsTypes.unidadSolar
          || typeElement == environment.disabledPriorAuthorizeElementsTypes.planta
          || typeElement == environment.disabledPriorAuthorizeElementsTypes.recurso)
    }
    getArrayNumbers(value : number){
        let arrayNumber : number[] = [];
        for(let i=0; i<= (value - 1); i++){
            arrayNumber.push(i);
        }
        return arrayNumber;
    }

    setDateWithFormat(date: string, formatValidate: string, formatConvert: string) {
        let dateFormat = moment(date, formatValidate, true).isValid() ? 
            moment(date, formatValidate).format(formatConvert) : date;
        return dateFormat
    }

}
