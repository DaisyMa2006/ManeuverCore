import {Deserializable} from '../model/deserializable';

export class TypeElementModel extends Deserializable{
    id: string;
    name: string;

    constructor(){
        super();
        this.id = null;
        this.name = null;
    }
}