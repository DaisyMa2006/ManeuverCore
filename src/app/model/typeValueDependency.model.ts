import {Deserializable} from '../model/deserializable'

export class TypeValueDependencyModel extends Deserializable{
    typeOriginId: string;
    typeTargetId: string;
    dependencyGroupId: string;
}