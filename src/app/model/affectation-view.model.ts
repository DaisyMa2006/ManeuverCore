import { ConsigmentGroupsModel } from "./consignmentGroups.model";
import { Deserializable } from "./deserializable";
import { OperativeImpactLevelModel } from "./operativeImpactLevel.model";
import { TypeModel } from "./type.model";

export class AffectationViewModel extends Deserializable {
    id: string;
    consignmentId: string;
    type: string;
    date: string;
    flagColor: string;
    affectationName: string;
    details: string;
    elementId: string;
    elementTypeId: string;
    elementName: string;
    elementCompanyId: string;
    elementCompanyName: string;
    elementCompanyShortName: string;
    consignment: Object;
    consignmentImpact: OperativeImpactLevelModel;
    receleError: boolean;
    actualStatus: TypeModel;
    flowConsignmentGroup: ConsigmentGroupsModel;
    flows: Array<any>;
}