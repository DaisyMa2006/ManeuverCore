import { Deserializable } from './deserializable';
import { TypeValueModel } from './TypeValue';
import { errorTooltipModel } from './error-tooltip.model';

export class TypicalsActionsModel extends Deserializable {
    //CAMPOS DEL MODELO DE BASE DE DATOS
    id: string;
    actionTypeId: string;
    typicalFlowId: string;
    elementId: string;
    espId: string;
    espName: string;
    espElementId?: string;
    order: number;
    scheduledStartDate: string;
    causeStatusId: string;
    consignmentId: string;
    causeChangeAvailabilityId: string;
    newAvailability: number = 0;
    elementCausingId: string;
    causeSuspendedExecutionId: string;
    fileDocumentNumber: string;
    associatedActionId: string;
    causeOperationalId: string;
    controlVQId: string;
    teleprotectionId: string;
    finalElement: string;
    percentage: number;
    parentTimeActionId: string;
    parentTypeTimeAssociatedId: string;
    typeTimeAssociatedId: string;
    withPriorAuthorization: boolean;
    isVoltageControl: boolean;
    hidden: boolean = false;
    description: string;
    verificationNote: string;
    elementName: string;
    elementTypeId: string;
    elementCompanyId: string;
    elementCompanyName: string;
    elementCompanyShortName: string;
    system: string;
    causeOrigin: string;
    causeDetailCno: string;
    additionalFieldsValue;
    qualityScheme: string;
    //CAMPOS ADICIONALES AL MODELO DE BASE DE DATOS
    actionType: TypeValueModel;
    elementType: string;
    index: number;
    causeStatus: TypeValueModel;
    ControlVQ: TypeValueModel;
    typeTimeAssociated: TypeValueModel;
    transitions: Array<any>
    isNew: boolean = true;
    type: string;
    error: boolean = false;
    active: boolean = true;
    errorIndex: number;
    blockTime: boolean = true;
    deleted: boolean = false;
    selected: boolean = false;
    disabledInstructionTime: boolean = false;
    optionsAreVisible: boolean = false;
    aditionalFieldIsVisible: boolean = false;
    position: string;
    locked = false;
    errorData: errorTooltipModel;
    validation: boolean;
    equiposCausantes: Array<any>;
    disabledAction: boolean = false;
}

export class CreateTypicalsActionsParams extends Deserializable {
    type: string;
    actionTypeId: string;
    elementId: string;
    date: any;
    index: number;
    consignmentId: string;
    isNew: boolean;
    PriorAuthorizationValue: boolean;
    order: number;
    parentTimeActionId: string;
    parentTypeTimeAssociatedId: string;
    typeTimeAssociatedId: string;
    idAction: string;
    elementName: string;
    elementTypeId: string;
    elementCompanyId: string;
    elementCompanyName: string;
    elementCompanyShortName: string;
    system: string;
    originPanelId: string;
    originPanel: string;
    qualityScheme: string;
}
