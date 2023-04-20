import { Deserializable } from "./deserializable";
import { ElementModel } from "./element.model";
import { SubsystemModel } from "./Subsystem.model";

export class SubsystemElementModel extends Deserializable {
    id: string;
    elementId: string;
    subSystemId: string;
    element: ElementModel;
    subsystem: SubsystemModel;
}