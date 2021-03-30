import {Deserializable} from './deserializable';
import { ElementModel } from './element.model';

export class AffectationModel extends Deserializable {
    id: string;
    ScheduledStartDate: string;
    ScheduledEndDate: string;
    RealStartDate: string;
    RealEndDate: string;
    FlagStartColor: string;
    FlagEndColor: string;
    ElementId: string;
    Element: ElementModel;
    CauseRealStartDateChangeId: string;
    CauseRealEndDateChangeId: string;
    consignmentId: string;
    removeRealStartDate: boolean;
    removeRealEndDate: boolean;
}
