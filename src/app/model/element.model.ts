import { Deserializable } from '../model/deserializable'

export class ElementModel extends Deserializable {

    id: string;
    name: string;
    substations: string;
    typeId: string;
    companyShortName: string;
    companyName: string;
    companyId: string;
    subAreaId: string;
    subareaName: string;
    system: string;
    aditionalInfoList?: any;
    esquemaCalidad: string;
    constructor() {
        super();

        this.id = null;
        this.name = null;
        this.typeId = null;
        this.companyShortName = null;
        this.companyName = null;
        this.companyId = null;
        this.subAreaId = null;
        this.subareaName = null;
        this.system = null;
        this.aditionalInfoList = null;
        this.esquemaCalidad = null;
    }
}
