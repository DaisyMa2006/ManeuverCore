import { Deserializable } from "./deserializable";


export class MasterEventAditionalInfoModel extends Deserializable {
    id: string;
    eventId: string;
    companyShortName: string;
    endDate: string;
    hasDNA: boolean;
    hasCNO: boolean;
    hasENS: boolean;
}