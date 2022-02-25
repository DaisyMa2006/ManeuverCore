import { environment } from '@environments/environment';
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
    
    filterActions(actions: Array<any>, allElements, callMethod: string) {
        let actionsFilter = [];
        actions.forEach(action => {
            let elementAction = allElements.find(itemElement => itemElement.id == action.elementId);
            if (callMethod == "opening") {
                if (action.causeOperationalId == environment.cndInstruction && elementAction.system == environment.systemSTR) {
                    actionsFilter.push(action);
                }
            } else {
                if (action.causeOperationalId == environment.eventCause && elementAction.system == environment.systemSTR) {
                    if (action.actionTypeId == environment.type_values.disponible || (action.actionTypeId == environment.indisponible && 
                        (action.causeOrigin == environment.type_values.catastrofeNatural.description || 
                            action.causeOrigin == environment.type_values.ActoTerrorismo.description ||
                            action.causeOrigin == environment.type_values.riesgoVidaHumana.description))) {
                        actionsFilter.push(action);
                    }
                }
            }
        });
        return this.sortingByLessDate(actionsFilter);
    }

    sortingByLessDate(actions) {
        let utils = new Utils();
        actions.sort(function (a, b) {
            a = utils.convertDateToNumberWithHour(utils.convertDate(a.scheduledStartDate));
            b = utils.convertDateToNumberWithHour(b.scheduledStartDate);
            return a - b;
        });
        return actions;
    }
}
