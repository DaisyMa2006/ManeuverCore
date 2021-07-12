import { Deserializable } from './deserializable'

export class errorTooltipModel extends Deserializable {
  scheduledDate: string;
  instruction: string;
  ocurrence: string;
  transition: string;
  flowConsecutive: string;
  matrixTransitionName: string;
  matrixNumber: number;
  errorInDB: boolean;
  numberAction: number;
  status: string;
  route: string;
}



