import {Deserializable} from '../model/deserializable';

export class SubareaModel extends Deserializable{
    subareaId: string;
    subareaName: string;

    constructor(){
        super();
        this.subareaId = null;
        this.subareaName = null;
    }
}