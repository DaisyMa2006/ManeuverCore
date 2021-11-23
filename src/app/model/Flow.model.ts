import {Deserializable} from '../model/deserializable'
import {ActionsModel} from './Actions.model'
import {TypeValuesModel} from './type-values.model'
import { ElementModel } from './element.model';
import { NotificationModel } from './notification.model';

export class FlowModel extends Deserializable {
  id: string;
  actions:Array<ActionsModel>;
  flowType:TypeValuesModel;
  flowTypeId: string;
  consignmentId: string;
  consecutive: string;
  startDate:string;
  endDate: string;
  realStartDate: string;
  realEndDate: string;
  description: string;
  statusTypeId: string;
  statusType:TypeValuesModel;
  userEditing: string;
  eventId: string;
  removeTimeValidation: boolean;
  elementsForPersistInDb: Array<ElementModel>;
  additionalElements: Array<ElementModel>;
  StatusAuthorization: TypeValuesModel;
  statusAuthorizationId: string;

  //#region Informacion Adicional
  notification?: NotificationModel;
  //#endregion
}
