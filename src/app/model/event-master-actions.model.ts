import { Deserializable } from "./deserializable";


export class MasterEventsAction extends Deserializable {
    id: string;
    eventId: string;
    actionId: string;
    elementId: string;
    elementName: string;
    elementCompanyId: string;
    companyShortName: string;    
    actionTypeName: string;
    causeOrigin: string;
    occurrenceTime: string 
}