import {Deserializable} from '../model/deserializable'
import {TypeModel} from './type.model'

export class TypeValueModel extends Deserializable{
    id: string;
    value: string;
    type:TypeModel;
    typeId:string;
    description:string;
}