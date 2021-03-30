import {Deserializable} from '../model/deserializable'
import {BlockModel} from './block.model'
export class BlockTimesModel extends Deserializable{

    instruction:boolean=true;
    occurrence:boolean=true;
    confirmation:boolean=true;    
}