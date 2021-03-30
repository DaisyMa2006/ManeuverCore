import {Deserializable} from './deserializable';
import {TypeValuesModel} from './type-values.model';

export class RecomendedActionForVoltageControlModel extends Deserializable {
    dateTime: string;
    elementType: string;
    elementId: string;
    elementName: string;
    lastAction: string;
    action: TypeValuesModel;
    lastStatus: string;
}