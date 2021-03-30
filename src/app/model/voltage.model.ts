import {Deserializable} from '../model/deserializable';
import {TypeValuesModel} from './type-values.model';

export class VoltageModel extends Deserializable {
    elementId: string;
    elementName: string;
    elementType: string;
    value: string;
    substation: string;
    lastStatus: string;
    lastAction: string;
    nextAction: TypeValuesModel;
}
