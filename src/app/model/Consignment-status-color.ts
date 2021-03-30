import {Deserializable} from '../model/deserializable'

export class ConsignmentStatusColorModel extends Deserializable{
    id: string;
    value:string;
    description: string;
    icon:string;
}