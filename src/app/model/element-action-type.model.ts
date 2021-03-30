import { Deserializable } from './deserializable'
import {ActionTypeModel} from './action-type.model'

export class ElementActionTypeModel extends Deserializable {
    id: string;
    elementType:string;
    actionTypeId:string;
    actionType: ActionTypeModel;
}



