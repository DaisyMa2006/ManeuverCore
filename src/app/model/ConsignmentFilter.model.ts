import {Deserializable} from './deserializable'
import {TypeValuesModel} from './type-values.model'
import { AffectationModel } from './Affectations.model'
import {ConsignmentStatusColorModel} from './Consignment-status-color'
import {ElementModel} from './element.model'

export class ConsignmentFilterModel extends Deserializable {
    Consecutive: string;
    ScheduledStartDate: string;
    ActualStatusIds: Array<string>;
  }