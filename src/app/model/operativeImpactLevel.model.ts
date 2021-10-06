import { Deserializable } from './deserializable';

export class OperativeImpactLevelModel extends Deserializable {
    impactId: string;
    consignmentId: string;
    date: string;
    operativeImpact: boolean;
    operativeImpactManually: boolean;
    recele: boolean;
    lockedAuthorization: boolean;
    lockedAuthorizationManually: boolean;
    receleConsecutiveByDate: boolean;
    suspencion: boolean;
    npc: boolean;
    dna: boolean;
}