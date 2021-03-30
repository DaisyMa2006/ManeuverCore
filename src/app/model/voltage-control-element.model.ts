import {Deserializable} from '../model/deserializable';
import {TypeValuesModel} from './type-values.model';

export class VoltageControlElementModel extends Deserializable {
    elementId: string;
    elementName: string;
    elementType: string;
    substation: string;
    lastStatus: string;
    lastAction: string;
    nextAction: TypeValuesModel;
}
