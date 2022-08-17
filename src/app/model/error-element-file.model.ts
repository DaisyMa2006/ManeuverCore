import { Deserializable } from "./deserializable";
import { SubsystemElementModel } from '../model/SubsystemElement.model'

export class ErrorElementFileModel extends Deserializable {
    "Element": string = "OK";
    "name": string = "OK";
    "system": string = "OK";
    "encapsulated": string = "OK";
    "typeId": string = "OK";
    "companySName": string = "OK";
    "subarea": string = "OK";
    "TensionSE": string = "OK";
    "Subestation": string = "OK";
    "SubSystem": string = "OK";
    elementName: string;
    elementError: string;
    elementsCreated: string;
    sioSubsystemElements: Array<SubsystemElementModel>;
}