import { Deserializable } from "./deserializable";

export class MarketModel extends Deserializable {    
    objID1: string;
    compania: string;
    sigla: string;

    constructor() {
        super();        
    }
}
