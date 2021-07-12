import { Deserializable } from './deserializable'

export class ActionTypeModel extends Deserializable {
    id: string;
    type: string;
    typeId: string;
    value: string;
    description:string;
    order:number;
}



