import { Deserializable } from '../model/deserializable'

export class TypicalFlowElementModel extends Deserializable {
  typicalFlowId: string;
  elementId: string;
  elementName: string;
  elementSubstations: string;
  elementTypeId: string;
  elementCompanyShortName: string;
  typicalFlowTypeId: string;
  typicalFlowTypeName: string;
  associated: boolean;
  containsInactiveElementInActions ?: boolean ;
}
