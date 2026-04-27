import { Deserializable } from "./deserializable";
import { element } from 'protractor';


export class MasterEventAditionalInfoModel extends Deserializable {
    id: string;
    eventId: string;
    elementCompanyId: string;
    companyShortName: string;
    endDate: string;
    hasDNA: boolean;
    hasCNO: boolean;
    hasENS: boolean;
}