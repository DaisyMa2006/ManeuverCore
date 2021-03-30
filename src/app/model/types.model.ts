import {Deserializable} from '../model/deserializable'
import { TypeValuesModel } from './type-values.model';

export class TypesModel extends Deserializable{
    id: string;
    name: string;    
    description:string
    typeValues: TypeValuesModel;
}