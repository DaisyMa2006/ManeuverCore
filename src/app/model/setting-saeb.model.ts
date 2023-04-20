import { Deserializable } from './deserializable'

export class SettingSAEB extends Deserializable {
    id: string;
    elementId: string;
    elementName: string;
    maneuverTime?: number;
    encapsulated?: boolean;
    compensation?: boolean;
    dateCompensation?: Date;
    dateModification?: Date;
    userName: string;
}