import { Deserializable } from "./deserializable";

export class FiltersZoneModel extends Deserializable {
    dateFrom: string;
    dateTo: string;
    elementId: string;
    agent: string;
    rangeDateBetweenZone?: boolean;
    statusExclude?: Array<string>;
}