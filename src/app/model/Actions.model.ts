import { Deserializable } from './deserializable';
import { TypeValueModel } from './TypeValue';
import { ElementModel } from './element.model';
import { environment } from 'src/environments/environment';
import { errorTooltipModel } from './error-tooltip.model';
import { NotificationModel } from './notification.model';

export class ActionsModel extends Deserializable {
    //CAMPOS DEL MODELO DE BASE DE DATOS
    id: string;
    espId: string;
    espName: string;
    agentClass: string;
    whithConfirmationTime: boolean;
    withInstructionTime: boolean;
    withOccurrencesTime: boolean;
    espElementId?: string;
    actionTypeId: string;
    flowId: string;
    scheduledStartDate: string;
    elementId: string;
    instructionTime: string;
    occurrenceTime: string;
    confirmationTime: string;
    causeStatusId: string;
    consignmentId: string;
    causeChangeAvailabilityId: string;
    newAvailability: number;
    elementCausingId: string;
    causeSuspendedExecutionId: string;
    fileDocumentNumber: string;
    associatedActionId: string;
    causeOperationalId: string;
    controlVQId: string;
    teleprotectionId: string;
    finalElement: string;
    percentage: number;
    instructionTimeChecked = false;
    occurrenceTimeChecked = false;
    confirmationTimeChecked = false;
    order: number;
    parentTimeActionId: string;
    parentTypeTimeAssociatedId: string;
    typeTimeAssociatedId: string;
    withPriorAuthorization = false;
    isVoltageControl: boolean;
    hidden = false;
    description: string;
    verificationNote: string;
    statusTypeId: string;
    locked = false;
    elementName: string;
    elementTypeId: string;
    elementCompanyName: string;
    elementCompanyShortName: string;
    lockedByActionId: string;
    system: string;
    originPanelId: string;
    causeOrigin: string;
    causeDetailCno: string;
    additionalFieldsValue;
    unavailableActionId:string;
    subSystemUnavailableAction:string;
    cneZone: boolean;
    qualityScheme: string;
    //CAMPOS ADICIONALES AL MODELO DE BASE DE DATOS
    actionType: TypeValueModel;
    dateMin: string;
    company: string;
    type: string;
    typeId: string;
    completed = true;
    error = false;
    errorIndex: number;
    errorType: any;
    index: number;
    elementType: string;
    transitions: Array<any>;
    blockTime = true;
    isNew = false;
    active = true;
    deleted = false;
    selected = false;
    disabledInstructionTime = false;
    timesLocked = false;
    statusType: TypeValueModel;
    optionsAreVisible = false;
    aditionalFieldIsVisible = false;
    flowConsecutive: string;
    position: string;
    errorData: errorTooltipModel;
    originPanel: string;
    validation: boolean;
    validationCompany: boolean;
    equiposCausantes: Array<any>;
    disabledAction: boolean = false;
    daysBetween: any;
    plantCEN: string;
    reverseNotificationGenerated: boolean;
    configurationId: number;
    configurationDesc: string;
    thermalStateId: string;
    //#region Informacion Adicional
    notification?: NotificationModel;
    disableAvailabilityField?: boolean;
    dna?: number;
    source?: string;
    //#endregion

    constructor() {
        super();
        this.instructionTimeChecked = this.actionTypeId === environment.ce;
        this.confirmationTimeChecked = this.actionTypeId === environment.ce;
    }
}

export class CreateActionsParams extends Deserializable {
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
    elementCompanyName: string;
    elementCompanyShortName: string;
    system: string;
    originPanelId: string;
    originPanel: string;
    qualityScheme: string;
}
