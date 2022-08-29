import { Deserializable } from "./deserializable";
import { SubsystemElementModel } from "./SubsystemElement.model";

export class SubsystemModel extends Deserializable {
    id: string;
    name: string;
    sioSubsystemElements: Array<SubsystemElementModel>;
}