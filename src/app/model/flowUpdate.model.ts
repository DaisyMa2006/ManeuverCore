import { Deserializable } from "./deserializable";
import { FlowModel } from "./Flow.model";

export class FlowUpdate extends Deserializable {
	dateConsult: Date;
	flowToUpdate: FlowModel;
}