import { Deserializable } from './deserializable';
import { ActionsModel } from './Actions.model';
import { TypeValuesModel } from './type-values.model';
import { TypicalsActionsModel } from './TypicalActions.model';

export class TypicalFlowsModel extends Deserializable {
    id: string;
    flowTypeId: string;
    elementId: string;

    actions: Array<TypicalsActionsModel>;
    flowType: TypeValuesModel;

    
    elementName: string;
    elementCompanyId: string;
    elementCompanyName: string;
    elementCompanyShortName: string;
    elementSubstations: string;
    system: string;

    statusTypeId:string;
    elementTypeId: string;

}
