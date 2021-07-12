import { Deserializable } from '../model/deserializable'

export class ConsigmentGroupsModel extends Deserializable { 
  id: string;
  consignmentId: string;
  date: string;
  groupNumber: string;
  flowGroupConsecutive: string;
}
