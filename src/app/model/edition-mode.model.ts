import {Deserializable} from '../model/deserializable'

export class EditionModeModel extends Deserializable {
  Id: string;
  FlowTypeId: string;
  ConsignmentId: string;
  WithPriorAuthorization: boolean;
  StatusTypeId: string;
  IsEditing: boolean;
  UserEditing: string;
}
