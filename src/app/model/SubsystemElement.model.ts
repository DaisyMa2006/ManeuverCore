import { Deserializable } from "./deserializable";

export class SubsystemElementModel extends Deserializable {
    id: string;
    elementId: string;
    subsystemId: string;
}