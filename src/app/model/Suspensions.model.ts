import { Byte } from '@angular/compiler/src/util';
import {Deserializable} from './deserializable';

export class SuspensionsModel extends Deserializable {
    id: string;
    consignmentId: string;
    startDate: string;
    endDate: string;
    causeId: string;
    causeValue: string;
    fileName: string;
    dataFile: Byte;
    observation: string;
    isNew: boolean;
    modeEdition: boolean;
}
