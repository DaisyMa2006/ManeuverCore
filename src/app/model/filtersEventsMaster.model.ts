import { Deserializable } from "./deserializable";

export class FiltersEventsMasters extends Deserializable {
    dateFrom: string;
    dateTo: string;
    companyIds: Array<any>;
    cndClasifications: Array<any>;
}