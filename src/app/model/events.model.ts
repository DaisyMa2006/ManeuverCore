import { Deserializable } from './deserializable'
import { ElementModel } from './element.model';
import { TypeValuesModel } from './type-values.model';

export class EventsModel extends Deserializable {
    id: string;
    consecutive: string;
    date: string;
    statusTypeId: string;
    elementId: string;
    elementName: string;
    elementSubareaName: string;
    causeTypeId: string;
    description: string;
    eventTypeId: string;
    element: ElementModel;
    statusType:TypeValuesModel;
    eventType:TypeValuesModel;
    causeType:TypeValuesModel;
    cano: boolean;
    cndClassificationId: string;
    hasDNA: boolean;
    hasFrecuencyEvents: boolean;
    hasVoltageEvents: boolean;
    isNew: boolean;
    dna: string;
}

 

