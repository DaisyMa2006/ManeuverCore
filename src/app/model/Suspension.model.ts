import { Deserializable } from './deserializable'

export class SuspensionModel extends Deserializable {
    id: string;
    startDate: string;
    endaDate: string;
    causeId: string;
    causeValue:string;
    Observation:string;
    modeEdition:boolean = false;
}



