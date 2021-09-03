import { Deserializable } from "./deserializable";

export class FiltersEventsMasters extends Deserializable {
    dateFrom: string;
    dateTo: string;
    companyShortNames: Array<any>;
    cndClasifications: Array<any>;
}