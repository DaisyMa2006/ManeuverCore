import { Deserializable } from "./deserializable";
import { ElementModel } from "./element.model";
import { MasterEventsAction } from "./event-master-actions.model";
import { MasterEventsEnergyNotSupplied } from "./event-master-EnergyNotSupplied.model";
import { MasterEventAditionalInfoModel } from "./events-masters-additionalInfo.model";
import { TypeValuesModel } from "./type-values.model";

export class EventsMastersModel extends Deserializable {
    id: string;
    consecutive: string;
    date: string;
    statusTypeId: string;
    causeTypeId: string;
    description: string;
    eventTypeId: string;
    statusType:TypeValuesModel;
    eventType:TypeValuesModel;
    causeType:TypeValuesModel;
    cndClassificationId: string;
    cndClassification: TypeValuesModel;
    ensValue: string; // se debe mapear el sprint siguiente
    masterEventAditionalInfo: MasterEventAditionalInfoModel;
    masterEventsEnergyNotSupplied : Array<MasterEventsEnergyNotSupplied>;
    masterEventsActions : Array <MasterEventsAction>;
}