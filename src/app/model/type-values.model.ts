import {Deserializable} from '../model/deserializable'
import { TypeValueModel } from './TypeValue';

export class TypeValuesModel extends Deserializable {
    id:string;
    actionType:TypeValueModel;
    type: string;
    typeId: string;
    value: string;
    description:string;
    order:number;
    disabled:boolean;
    
    asociation: boolean;
  }