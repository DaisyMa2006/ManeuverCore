import { Deserializable } from "./deserializable";

export class ErrorFileElementsModel extends Deserializable {
    elementName: string;
    elementError: string;
    elementsCreated: string;
    "Element": string = "0K";
    "name": string = "0K";
    "system": string = "0K";
    "encapsulated": string = "0K";
    "typeId": string = "0K";
    "companySName": string = "0K";
    "subarea": string = "0K";
    "TensionSE": string = "0K";
    "Subestation": string = "0K";
    "SubSystem1": string = "0K";
    "SubSystem2": string = "0K";
    "SubSystem3": string = "0K";
}