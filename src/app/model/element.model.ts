import {Deserializable} from '../model/deserializable'
import {TypeElementModel} from '../model/type-element.model'
import {CompanyModel} from '../model/company.model'
import {SubstationModel} from '../model/substationModel'

export class ElementModel extends Deserializable{

    id: string;
    name: string;
    // typeElement: TypeElementModel;//este no va
    // company:CompanyModel;//este no va
    // substation:SubstationModel;//este no va
    substations:string;
    typeId:string;
    companyShortName:string;
    companyName:string;
    companyId:string;
    subAreaId:string;
    subareaName:string;
    system:string;


    constructor(){
        super();

        this.id = null;
        this.name = null;
        this.typeId=null;
        this.companyShortName=null;
        this.companyName=null;
        this.companyId=null;
        this.subAreaId=null;
        this.subareaName=null;
        this.system=null;
    }
}
