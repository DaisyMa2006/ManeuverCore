import { environment } from '@environments/environment';
import * as moment from 'moment';
import {Deserializable} from './deserializable';
import { ElementModel } from './element.model';

export class SuspensionsModel extends Deserializable {
    id: string;
    consignmentId: string;
    startDate: string = moment().format('YYYY-MM-DDTHH:mm');
    endDate: string = null;
    causeId: string = environment.type_values.relativoAgente.id;
    causeValue: string = environment.type_values.relativoAgente.value;
    observation: string = 'Lluvias en la zona';
    isNew: boolean = false;
}
