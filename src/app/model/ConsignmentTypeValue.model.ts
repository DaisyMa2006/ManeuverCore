import {Deserializable} from '../model/deserializable'
import { TypeValueModel } from './TypeValue';

export class ConsignmentTypeValueModel extends Deserializable {

    Id: string;
    ConsignmentId: string;
    TypeValueId: string;
    TypeValue: TypeValueModel;

}