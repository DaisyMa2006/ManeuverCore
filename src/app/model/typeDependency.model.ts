import {Deserializable} from './deserializable'

export class TypeDependency extends Deserializable{
    id: string;
    typeOriginId: string;
    typeTargetId:string;
    dependencyGroupId:string;
}