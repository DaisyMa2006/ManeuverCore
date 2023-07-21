import { Deserializable } from '../model/deserializable';
import { TypeValuesModel } from './type-values.model';
import { AffectationModel } from './Affectations.model';
import { ElementModel } from './element.model';
import { OperativeImpactLevelModel } from './operativeImpactLevel.model';
import {ConsigmentGroupsModel} from './consignmentGroups.model';

export class ConsignacionesModel extends Deserializable {
    Id: string;
    Consecutive: string;
    ConsignmentGroup: string;
    ScheduledStartDate: string;
    ScheduledEndDate: string;
    RealStartDate: string;
    RealEndDate: string;
    UpdateDate : string;
    UpdateRealDate  : string;
    FlagStartColor: string;
    FlagEndColor: string;
    CauseStatusChangeId: string;
    CauseRealStartDateChangeId: string;
    CauseRealEndDateChangeId: string;
    StatusChangeDate: string;
    StatusChangeObservation: string;
    removeRealStartDate: boolean;
    removeRealEndDate: boolean;
    // Types
    ColorId: string;
    Color: TypeValuesModel;
    LevelImpactId: string;
    LevelImpact: TypeValuesModel;
    EntryTypeId: string;
    EntryType: TypeValuesModel;
    ActualStatusId: string;
    NewStatusId: string;
    ActualStatus: TypeValuesModel;
    // Element
    ElementId: string;
    Element: ElementModel;
    // Affectations
    Affectations: Array<AffectationModel>;
    // Impact
    ConsignmentImpact: OperativeImpactLevelModel;
    // groups
    flowConsignmentGroup: ConsigmentGroupsModel;
    WithOutValidationSecuenceManeuvers: boolean;
  }
