import { Deserializable } from '../model/deserializable'
import { SubsystemElementModel } from '../model/SubsystemElement.model'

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
    maneuverTime: number;
    consignable: boolean;
    encapsulated: boolean;
    penalized: boolean;
    qualityScheme: boolean;
    metaQuality: string;
    claseOrig: string;
    areaId: string;
    areaName: string;
    voltageLevel: number;
    aditionalInfo: string;
    substationid: string;
    substationName: string;
    cano: string;
    sioSubsystemElements: Array<SubsystemElementModel>;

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
        this.maneuverTime = null;
        this.consignable = null;
        this.encapsulated = null;
        this.penalized = null;
        this.qualityScheme = null;
        this.metaQuality = null;
        this.claseOrig = null;
        this.areaId = null;
        this.areaName = null;
        this.voltageLevel = null;
        this.aditionalInfo = null;
        this.substationid = null;
        this.substationName = null;
        this.cano = null;
        this.sioSubsystemElements = [];
    }
}
