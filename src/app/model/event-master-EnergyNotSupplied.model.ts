import { Deserializable } from "./deserializable";
import { TypeValuesModel } from "./type-values.model";


export class MasterEventsEnergyNotSupplied extends Deserializable {
    id: string;
    eventId: string;
    ensTypeId: string;
    companyShortName: string;
    period: string;
    ensValue: number;
    pensValue: number;
    marketId: string
    marketInitials: string;
    marketName: string;
    ensType: TypeValuesModel;
    publicationDate: string;
}