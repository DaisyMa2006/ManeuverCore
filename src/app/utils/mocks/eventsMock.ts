import { EventsModel } from 'src/app/model/events.model'
import { FlowModel } from 'src/app/model/Flow.model'

export const eventEditMock: Array<any> = [
   {
      "id": "635069c1-c640-4e17-05fd-08d7f2c89487",
      "eventTypeId": "4d66f919-f674-40c8-acc7-3073330f8179",
      "consecutive": "E0001778",
      "date": "2020-05-09T13:55:00",
      "statusTypeId": "47c1e6db-6432-4f07-a415-933094b8fb25",
      "elementId": null,
      "elementName": null,
      "elementSubareaName": null,
      "causeTypeId": "47cb7f9c-c229-4894-b140-67828534b6fe",
      "description": "Hola mundo",
      "eventType": {
         "id": "4d66f919-f674-40c8-acc7-3073330f8179",
         "type": null,
         "typeId": "37914056-0109-40ea-961e-98bfdb2bc4bc",
         "value": "Maniobra Operativa",
         "description": "Maniobra Operativa",
         "order": 1,
         "disabled": false
      },
      "statusType": {
         "id": "47c1e6db-6432-4f07-a415-933094b8fb25",
         "type": null,
         "typeId": "02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
         "value": "Creado",
         "description": "Evento Creado",
         "order": 1,
         "disabled": false
      },
      "causeType": {
         "id": "47cb7f9c-c229-4894-b140-67828534b6fe",
         "type": null,
         "typeId": "1aa3d7d5-ea56-4df0-8e9e-b7d4e0888901",
         "value": "Condición Operativa",
         "description": "Condición Operativa",
         "order": 2,
         "disabled": false
      },
      "flowIds": [],
      "element": null
   }
]
export const eventMock: Array<any> = [
   {
      "id": "311a6b02-3346-43c1-4ba1-08d98d7c2c1b",
      "actionsTemporary": [
         [{
            "instructionTimeChecked": true,
            "occurrenceTimeChecked": true,
            "confirmationTimeChecked": true,
            "withPriorAuthorization": false,
            "hidden": false,
            "locked": false,
            "errorElement": false,
            "errorActionsOne": false,
            "errorActionsTwo": false,
            "modeEdition": false,
            "completed": true,
            "error": false,
            "blockTime": true,
            "isNew": true,
            "active": true,
            "deleted": false,
            "selected": false,
            "disabledInstructionTime": false,
            "timesLocked": false,
            "optionsAreVisible": false,
            "aditionalFieldIsVisible": false,
            "disabledAction": false,
            "id": "12bca405-680a-718e-9250-ae036855f929",
            "eventId": "311a6b02-3346-43c1-4ba1-08d98d7c2c1b",
            "actionObjectId": "870538a2-801a-c054-08f0-6f2f5d48f685",
            "actionTypeId": "f1871341-78e5-40e0-b3ae-ac80c2c32916",
            "confirmationTime": "2021-12-21T09:04",
            "instructionTime": null,
            "occurrenceTime": null,
            "userEditing": null,
            "elementId": "Trf1730",
            "elementTypeId": "Transformador",
            "elementCompanyName": "CELSIA COLOMBIA S.A. E.S.P.",
            "elementCompanyShortName": "CELSIA COLOMBIA",
            "available": "12/21/2021 09:05",
            "dna": "203.00",
            "description": "melendez"
         },
         {
            "instructionTimeChecked": true,
            "occurrenceTimeChecked": true,
            "confirmationTimeChecked": false,
            "withPriorAuthorization": false,
            "hidden": false,
            "locked": false,
            "errorElement": false,
            "errorActionsOne": false,
            "errorActionsTwo": false,
            "modeEdition": false,
            "completed": true,
            "error": false,
            "blockTime": true,
            "isNew": true,
            "active": true,
            "deleted": false,
            "selected": false,
            "disabledInstructionTime": false,
            "timesLocked": false,
            "optionsAreVisible": false,
            "aditionalFieldIsVisible": false,
            "disabledAction": false,
            "id": "2ef4414c-6302-fd53-d686-47e6a0234ddd",
            "eventId": "311a6b02-3346-43c1-4ba1-08d98d7c2c1b",
            "actionObjectId": "870538a2-801a-c054-08f0-6f2f5d48f685",
            "actionTypeId": "df866346-4a16-4aa9-86f9-2f83c8599ca7",
            "occurrenceTime": "2021-12-21T09:04",
            "instructionTime": "2021-12-21T09:04",
            "userEditing": null,
            "elementId": "Trf1730",
            "elementTypeId": "Transformador",
            "elementCompanyName": "CELSIA COLOMBIA S.A. E.S.P.",
            "elementCompanyShortName": "CELSIA COLOMBIA",
            "available": "12/21/2021 09:05",
            "dna": "203.00",
            "description": "melendez"
         }]
      ],
      "eventTypeId": "4d66f919-f674-40c8-acc7-3073330f8179",
      "consecutive": "E0001778",
      "date": "2020-05-07T15:52:00",
      "statusTypeId": "47c1e6db-6432-4f07-a415-933094b8fb25",
      "elementId": null,
      "infoAditional": { 'description': null },
      "elementName": null,
      "elementSubareaName": null,
      "causeTypeId": "47cb7f9c-c229-4894-b140-67828534b6fe",
      "description": null,
      "elementObject": {
         "id": '123',
         "name": 'asdf',
         "subareaName": 'fdsa'
      },
      "eventType": {
         "id": "4d66f919-f674-40c8-acc7-3073330f8179",
         "type": null,
         "typeId": "37914056-0109-40ea-961e-98bfdb2bc4bc",
         "value": "Maniobra Operativa",
         "description": "Maniobra Operativa",
         "order": 1,
         "disabled": false
      },
      "statusType": {
         "id": "47c1e6db-6432-4f07-a415-933094b8fb25",
         "type": null,
         "typeId": "02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
         "value": "Creado",
         "description": "Evento Creado",
         "order": 1,
         "disabled": false
      },
      "causeType": {
         "id": "47cb7f9c-c229-4894-b140-67828534b6fe",
         "type": null,
         "typeId": "1aa3d7d5-ea56-4df0-8e9e-b7d4e0888901",
         "value": "Condición Operativa",
         "description": "Condición Operativa",
         "order": 2,
         "disabled": false
      },
      "flowIds": [],
      "flows": [
         {
            "flowId": "da4b64c8-4e3c-4524-f147-08d80c02c9e2",
            "flowStatusId": "ac652d90-474a-49c2-ac66-70d158202f25",
            "flowStatusName": "Creada",
            "startDate": "2020-06-08T19:07:00",
            "endDate": "2020-06-08T19:07:00",
            "consecutive": "M0002416",
            "description": "esto es una prueba con 50 caracteres para la manio",
            "statusType": {
               "id": "ac652d90-474a-49c2-ac66-70d158202f25",
               "type": null,
               "typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value": "Creada",
               "description": "Creada",
               "order": 1,
               "disabled": false
            }
         }
      ],
      "element": null
   }
]
export const eventActionTemporaryMock: Array<any> = 
[
   {
     "id": "3ac96924-30f0-4b46-688b-08d994a3dc27",
     "eventTypeId": "cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
     "consecutive": "E0002063",
     "date": "2021-10-21T10:01:00",
     "statusTypeId": "eca63cb3-0f3d-43b8-a388-8851766ceef6",
     "elementId": "Grp0006",
     "elementName": "BETANIA",
     "elementSubareaName": "Huila-Tolima",
     "causeTypeId": "cd88361b-bbfa-4b66-bbee-24924680fa5b",
     "description": "p1",
     "eventType": {
       "id": "cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
       "type": null,
       "typeId": "37914056-0109-40ea-961e-98bfdb2bc4bc",
       "value": "Evento red de transporte",
       "description": "Evento red de transporte",
       "order": 2,
       "disabled": false
     },
     "statusType": {
       "id": "eca63cb3-0f3d-43b8-a388-8851766ceef6",
       "type": null,
       "typeId": "02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
       "value": "En ejecución",
       "description": "Evento En ejecución",
       "order": 2,
       "disabled": false
     },
     "causeType": {
       "id": "cd88361b-bbfa-4b66-bbee-24924680fa5b",
       "type": null,
       "typeId": "b2753e45-3871-4a9d-bd99-7c4f8f57b020",
       "value": "Tornado – catastrofes naturales",
       "description": "Tornado – catastrofes naturales",
       "order": 13,
       "disabled": false
     },
     "cndClassificationId": "17513abb-c58e-4004-a8f3-eb46b966b6bd",
     "cndClassification": null,
     "cano": false,
     "hasDNA": false,
     "hasFrecuencyEvents": false,
     "hasVoltageEvents": false,
     "flowIds": [
       "e7760b83-d7ae-4b4c-70ff-08d99953b0f3",
       "7804a252-29a3-48ad-778c-08d992fa57a5",
       "2066380c-1ff8-44e2-7932-08d9989760b2",
       "4c36dc2f-f6b2-495b-70fe-08d99953b0f3",
       "6af7ae2b-845c-4762-7100-08d99953b0f3",
       "78cd9475-7708-4e3b-32b5-08d9aed2a4e5"
     ],
     "flows": [
       {
         "flowId": "e7760b83-d7ae-4b4c-70ff-08d99953b0f3",
         "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
         "flowStatusName": "En Ejecución",
         "startDate": "2021-10-21T10:01:00",
         "endDate": "2021-10-21T10:06:00",
         "consecutive": "M0004597",
         "description": "Fun edic",
         "statusType": {
           "id": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
           "type": null,
           "typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
           "value": "En Ejecución",
           "description": "En Ejecución",
           "order": 3,
           "disabled": false
         },
         "classColor": "maneuver-inaction"
       },
       {
         "flowId": "7804a252-29a3-48ad-778c-08d992fa57a5",
         "flowStatusId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
         "flowStatusName": "Aprobada",
         "startDate": "2021-10-21T10:01:00",
         "endDate": "2021-10-21T10:06:00",
         "consecutive": "M0004549",
         "description": "BETANIA",
         "statusType": {
           "id": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
           "type": null,
           "typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
           "value": "Aprobada",
           "description": "Aprobada",
           "order": 2,
           "disabled": false
         },
         "classColor": "maneuver-late"
       },
       {
         "flowId": "2066380c-1ff8-44e2-7932-08d9989760b2",
         "flowStatusId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
         "flowStatusName": "Aprobada",
         "startDate": "2021-10-21T10:01:00",
         "endDate": "2021-10-21T10:06:00",
         "consecutive": "M0004570",
         "description": "BETANIA",
         "statusType": {
           "id": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
           "type": null,
           "typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
           "value": "Aprobada",
           "description": "Aprobada",
           "order": 2,
           "disabled": false
         },
         "classColor": "maneuver-late"
       },
       {
         "flowId": "4c36dc2f-f6b2-495b-70fe-08d99953b0f3",
         "flowStatusId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
         "flowStatusName": "Aprobada",
         "startDate": "2021-10-21T10:01:00",
         "endDate": "2021-10-21T10:06:00",
         "consecutive": "M0004596",
         "description": "copiar y eliminar",
         "statusType": {
           "id": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
           "type": null,
           "typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
           "value": "Aprobada",
           "description": "Aprobada",
           "order": 2,
           "disabled": false
         },
         "classColor": "maneuver-late"
       },
       {
         "flowId": "6af7ae2b-845c-4762-7100-08d99953b0f3",
         "flowStatusId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
         "flowStatusName": "Aprobada",
         "startDate": "2021-10-21T10:01:00",
         "endDate": "2021-10-21T10:06:00",
         "consecutive": "M0004598",
         "description": "func Drag&Drop",
         "statusType": {
           "id": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
           "type": null,
           "typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
           "value": "Aprobada",
           "description": "Aprobada",
           "order": 2,
           "disabled": false
         },
         "classColor": "maneuver-late"
       },
       {
         "flowId": "78cd9475-7708-4e3b-32b5-08d9aed2a4e5",
         "flowStatusId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
         "flowStatusName": "Aprobada",
         "startDate": "2021-10-21T10:01:00",
         "endDate": "2021-10-21T10:06:00",
         "consecutive": "M0004631",
         "description": "BETANIA",
         "statusType": {
           "id": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
           "type": null,
           "typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
           "value": "Aprobada",
           "description": "Aprobada",
           "order": 2,
           "disabled": false
         },
         "classColor": "maneuver-late"
       }
     ],
     "actionsTemporary": [
       [
         {
           "id": "5afee5ff-894f-4618-534e-08d9b028838d",
           "eventId": "3ac96924-30f0-4b46-688b-08d994a3dc27",
           "notificationId": null,
           "actionObjectId": "0a58aa59-7855-ebc6-3b60-6067d069757a",
           "actionTypeId": "f1871341-78e5-40e0-b3ae-ac80c2c32916",
           "actionType": null,
           "flowId": null,
           "flow": null,
           "scheduledStartDate": null,
           "elementId": "Lin1038",
           "elementTypeId": "Linea",
           "elementName": null,
           "elementCompanyName": "ISA INTERCOLOMBIA S.A. E.S.P.",
           "elementCompanyShortName": "INTERCOLOMBIA",
           "instructionTime": "2021-11-25T09:28:00",
           "occurrenceTime": "2021-11-25T09:29:00",
           "confirmationTime": "2021-11-25T09:29:00",
           "available": "2021-11-25T09:28:00",
           "dna": "125.36",
           "causeStatusId": null,
           "causeStatus": null,
           "consignmentId": null,
           "causeChangeAvailabilityId": null,
           "causeChangeAvailability": null,
           "newAvailability": null,
           "elementCausingId": null,
           "compact": false,
           "modeEdition": false,
           "causeSuspendedExecutionId": null,
           "causeSuspendedExecution": null,
           "fileDocumentNumber": null,
           "associatedActionId": null,
           "causeOperationalId": null,
           "causeOperational": null,
           "controlVQId": null,
           "controlVQ": null,
           "teleprotectionId": null,
           "teleprotection": null,
           "finalElement": null,
           "percentage": null,
           "instructionTimeChecked": null,
           "occurrenceTimeChecked": null,
           "confirmationTimeChecked": null,
           "order": 0,
           "parentTimeActionId": null,
           "parentTypeTimeAssociatedId": null,
           "parentTypeTimeAssociated": null,
           "typeTimeAssociatedId": null,
           "typeTimeAssociated": null,
           "withPriorAuthorization": true,
           "isVoltageControl": false,
           "hidden": false,
           "description": "san CARLOS",
           "verificationNote": null,
           "statusTypeId": "00000000-0000-0000-0000-000000000000",
           "statusType": null,
           "locked": null,
           "lockedByActionId": null,
           "lockedByAction": null,
           "system": null,
           "originPanelId": null,
           "originPanel": null,
           "causeOrigin": null,
           "additionalFieldsValue": null,
           "espId": null,
           "espName": null,
           "espElementId": null,
           "creationTime": "2021-11-25T10:30:30.1883883",
           "unavailableActionId": null,
           "subSystemUnavailableAction": null,
           "cneZone": false,
           "fuel": null,
           "fuelName": null,
           "fuelCEN": null,
           "plantCEN": null
         },
         {
           "id": "63768f23-0023-4534-534f-08d9b028838d",
           "eventId": "3ac96924-30f0-4b46-688b-08d994a3dc27",
           "notificationId": null,
           "actionObjectId": "0a58aa59-7855-ebc6-3b60-6067d069757a",
           "actionTypeId": "df866346-4a16-4aa9-86f9-2f83c8599ca7",
           "actionType": null,
           "flowId": null,
           "flow": null,
           "scheduledStartDate": null,
           "elementId": "Lin1038",
           "elementTypeId": "Linea",
           "elementName": null,
           "elementCompanyName": "ISA INTERCOLOMBIA S.A. E.S.P.",
           "elementCompanyShortName": "INTERCOLOMBIA",
           "instructionTime": "2021-11-25T10:29:00",
           "occurrenceTime": "2021-11-25T10:29:00",
           "confirmationTime": "2021-11-25T10:29:00",
           "available": "2021-11-25T09:28:00",
           "dna": "125.36",
           "causeStatusId": null,
           "causeStatus": null,
           "consignmentId": null,
           "compact": false,
           "modeEdition": false,
           "causeChangeAvailabilityId": null,
           "causeChangeAvailability": null,
           "newAvailability": null,
           "elementCausingId": null,
           "causeSuspendedExecutionId": null,
           "causeSuspendedExecution": null,
           "fileDocumentNumber": null,
           "associatedActionId": null,
           "causeOperationalId": null,
           "causeOperational": null,
           "controlVQId": null,
           "controlVQ": null,
           "teleprotectionId": null,
           "teleprotection": null,
           "finalElement": null,
           "percentage": null,
           "instructionTimeChecked": null,
           "occurrenceTimeChecked": null,
           "confirmationTimeChecked": null,
           "order": 0,
           "parentTimeActionId": null,
           "parentTypeTimeAssociatedId": null,
           "parentTypeTimeAssociated": null,
           "typeTimeAssociatedId": null,
           "typeTimeAssociated": null,
           "withPriorAuthorization": false,
           "isVoltageControl": false,
           "hidden": false,
           "description": "san CARLOS",
           "verificationNote": null,
           "statusTypeId": "00000000-0000-0000-0000-000000000000",
           "statusType": null,
           "locked": null,
           "lockedByActionId": null,
           "lockedByAction": null,
           "system": null,
           "originPanelId": null,
           "originPanel": null,
           "causeOrigin": null,
           "additionalFieldsValue": null,
           "espId": null,
           "espName": null,
           "espElementId": null,
           "creationTime": "2021-11-25T10:30:30.2152073",
           "unavailableActionId": null,
           "subSystemUnavailableAction": null,
           "cneZone": false,
           "fuel": null,
           "fuelName": null,
           "fuelCEN": null,
           "plantCEN": null
         }
       ],
       [
         {
           "id": "d7eb47e0-503f-415a-5350-08d9b028838d",
           "eventId": "3ac96924-30f0-4b46-688b-08d994a3dc27",
           "notificationId": null,
           "actionObjectId": "7b2e0c63-508b-753c-83e0-4342969e7c6c",
           "actionTypeId": "c706edba-da80-4e40-ba77-977e47143e4a",
           "actionType": null,
           "flowId": null,
           "flow": null,
           "scheduledStartDate": null,
           "elementId": "Trf1730",
           "elementTypeId": "Transformador",
           "elementName": null,
           "elementCompanyName": "CELSIA COLOMBIA S.A. E.S.P.",
           "elementCompanyShortName": "CELSIA COLOMBIA",
           "instructionTime": "2021-11-25T10:40:00",
           "occurrenceTime": "2021-11-25T10:40:00",
           "confirmationTime": "2021-11-25T10:40:00",
           "available": "2021-11-25T10:29:00",
           "dna": "856.22",
           "causeStatusId": null,
           "causeStatus": null,
           "consignmentId": null,
           "compact": false,
           "modeEdition": false,
           "causeChangeAvailabilityId": null,
           "causeChangeAvailability": null,
           "newAvailability": null,
           "elementCausingId": null,
           "causeSuspendedExecutionId": null,
           "causeSuspendedExecution": null,
           "fileDocumentNumber": null,
           "associatedActionId": null,
           "causeOperationalId": null,
           "causeOperational": null,
           "controlVQId": null,
           "controlVQ": null,
           "teleprotectionId": null,
           "teleprotection": null,
           "finalElement": null,
           "percentage": null,
           "instructionTimeChecked": null,
           "occurrenceTimeChecked": null,
           "confirmationTimeChecked": null,
           "order": 0,
           "parentTimeActionId": null,
           "parentTypeTimeAssociatedId": null,
           "parentTypeTimeAssociated": null,
           "typeTimeAssociatedId": null,
           "typeTimeAssociated": null,
           "withPriorAuthorization": false,
           "isVoltageControl": false,
           "hidden": false,
           "description": "abonado",
           "verificationNote": null,
           "statusTypeId": "00000000-0000-0000-0000-000000000000",
           "statusType": null,
           "locked": null,
           "lockedByActionId": null,
           "lockedByAction": null,
           "system": null,
           "originPanelId": null,
           "originPanel": null,
           "causeOrigin": null,
           "additionalFieldsValue": null,
           "espId": null,
           "espName": null,
           "espElementId": null,
           "creationTime": "2021-11-25T10:32:12.9864027",
           "unavailableActionId": null,
           "subSystemUnavailableAction": null,
           "cneZone": false,
           "fuel": null,
           "fuelName": null,
           "fuelCEN": null,
           "plantCEN": null
         },
         {
           "id": "7589af47-865a-4875-5351-08d9b028838d",
           "eventId": "3ac96924-30f0-4b46-688b-08d994a3dc27",
           "notificationId": null,
           "actionObjectId": "7b2e0c63-508b-753c-83e0-4342969e7c6c",
           "actionTypeId": "6adc442e-27ac-4ea0-9d50-c254a01c507f",
           "actionType": null,
           "flowId": null,
           "flow": null,
           "scheduledStartDate": null,
           "elementId": "Trf1730",
           "elementTypeId": "Transformador",
           "elementName": null,
           "elementCompanyName": "CELSIA COLOMBIA S.A. E.S.P.",
           "elementCompanyShortName": "CELSIA COLOMBIA",
           "instructionTime": "2021-11-25T10:30:00",
           "occurrenceTime": "2021-11-25T10:30:00",
           "confirmationTime": "2021-11-25T10:30:00",
           "available": "2021-11-25T10:29:00",
           "dna": "856.22",
           "causeStatusId": null,
           "causeStatus": null,
           "consignmentId": null,
           "compact": false,
           "modeEdition": false,
           "causeChangeAvailabilityId": null,
           "causeChangeAvailability": null,
           "newAvailability": null,
           "elementCausingId": null,
           "causeSuspendedExecutionId": null,
           "causeSuspendedExecution": null,
           "fileDocumentNumber": null,
           "associatedActionId": null,
           "causeOperationalId": null,
           "causeOperational": null,
           "controlVQId": null,
           "controlVQ": null,
           "teleprotectionId": null,
           "teleprotection": null,
           "finalElement": null,
           "percentage": null,
           "instructionTimeChecked": null,
           "occurrenceTimeChecked": null,
           "confirmationTimeChecked": null,
           "order": 0,
           "parentTimeActionId": null,
           "parentTypeTimeAssociatedId": null,
           "parentTypeTimeAssociated": null,
           "typeTimeAssociatedId": null,
           "typeTimeAssociated": null,
           "withPriorAuthorization": false,
           "isVoltageControl": false,
           "hidden": false,
           "description": "abonado",
           "verificationNote": null,
           "statusTypeId": "00000000-0000-0000-0000-000000000000",
           "statusType": null,
           "locked": null,
           "lockedByActionId": null,
           "lockedByAction": null,
           "system": null,
           "originPanelId": null,
           "originPanel": null,
           "causeOrigin": null,
           "additionalFieldsValue": null,
           "espId": null,
           "espName": null,
           "espElementId": null,
           "creationTime": "2021-11-25T10:32:13.0005151",
           "unavailableActionId": null,
           "subSystemUnavailableAction": null,
           "cneZone": false,
           "fuel": null,
           "fuelName": null,
           "fuelCEN": null,
           "plantCEN": null
         }
       ]
     ],
     "element": null,
     "elementObject": {
       "id": "Grp0006",
       "name": "BETANIA",
       "subareaName": "Huila-Tolima"
     },
     "infoAditional": {
       "description": "p1"
     }
   },
   {
     "id": "d003c664-93b3-478b-3f93-08d988e22626",
     "eventTypeId": "cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
     "consecutive": "E0002057",
     "date": "2021-09-30T13:05:00",
     "statusTypeId": "eca63cb3-0f3d-43b8-a388-8851766ceef6",
     "elementId": "Lin1426",
     "elementName": "SAN ANTONIO - SOCHAGOTA 1 230 kV",
     "elementSubareaName": "Boyaca-Casanare",
     "causeTypeId": null,
     "description": "456",
     "eventType": {
       "id": "cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
       "type": null,
       "typeId": "37914056-0109-40ea-961e-98bfdb2bc4bc",
       "value": "Evento red de transporte",
       "description": "Evento red de transporte",
       "order": 2,
       "disabled": false
     },
     "statusType": {
       "id": "eca63cb3-0f3d-43b8-a388-8851766ceef6",
       "type": null,
       "typeId": "02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
       "value": "En ejecución",
       "description": "Evento En ejecución",
       "order": 2,
       "disabled": false
     },
     "causeType": null,
     "cndClassificationId": "17513abb-c58e-4004-a8f3-eb46b966b6bd",
     "cndClassification": null,
     "cano": false,
     "hasDNA": false,
     "hasFrecuencyEvents": false,
     "hasVoltageEvents": false,
     "flowIds": [
       "10210c43-4abc-4397-b1d1-08d98a8195a8",
       "293fbb89-b63a-4a4e-4144-08d988e2606d",
       "32ea7473-1f6c-41c1-4149-08d988e2606d",
       "8d9ff849-78ce-49db-b1e2-08d98a8195a8",
       "4f775cbf-49ef-43fd-b1e3-08d98a8195a8"
     ],
     "flows": [
       {
         "flowId": "10210c43-4abc-4397-b1d1-08d98a8195a8",
         "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
         "flowStatusName": "En Ejecución",
         "startDate": "2021-09-30T13:05:00",
         "endDate": "2021-09-30T13:10:00",
         "consecutive": "M0004471",
         "description": "SAN ANTONIO - SOCHAGOTA 1 230 kV",
         "statusType": {
           "id": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
           "type": null,
           "typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
           "value": "En Ejecución",
           "description": "En Ejecución",
           "order": 3,
           "disabled": false
         },
         "classColor": "maneuver-inaction"
       },
       {
         "flowId": "293fbb89-b63a-4a4e-4144-08d988e2606d",
         "flowStatusId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
         "flowStatusName": "Aprobada",
         "startDate": "2021-09-30T13:05:00",
         "endDate": "2021-09-30T13:10:00",
         "consecutive": "M0004457",
         "description": "SAN ANTONIO - SOCHAGOTA 1 230 kV",
         "statusType": {
           "id": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
           "type": null,
           "typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
           "value": "Aprobada",
           "description": "Aprobada",
           "order": 2,
           "disabled": false
         },
         "classColor": "maneuver-late"
       },
       {
         "flowId": "32ea7473-1f6c-41c1-4149-08d988e2606d",
         "flowStatusId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
         "flowStatusName": "Aprobada",
         "startDate": "2021-09-30T13:05:00",
         "endDate": "2021-09-30T13:10:00",
         "consecutive": "M0004462",
         "description": "prueba qa",
         "statusType": {
           "id": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
           "type": null,
           "typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
           "value": "Aprobada",
           "description": "Aprobada",
           "order": 2,
           "disabled": false
         },
         "classColor": "maneuver-late"
       },
       {
         "flowId": "8d9ff849-78ce-49db-b1e2-08d98a8195a8",
         "flowStatusId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
         "flowStatusName": "Aprobada",
         "startDate": "2021-09-30T13:05:00",
         "endDate": "2021-09-30T13:10:00",
         "consecutive": "M0004488",
         "description": "SAN ANTONIO - SOCHAGOTA 1 230 kV",
         "statusType": {
           "id": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
           "type": null,
           "typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
           "value": "Aprobada",
           "description": "Aprobada",
           "order": 2,
           "disabled": false
         },
         "classColor": "maneuver-late"
       },
       {
         "flowId": "4f775cbf-49ef-43fd-b1e3-08d98a8195a8",
         "flowStatusId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
         "flowStatusName": "Aprobada",
         "startDate": "2021-09-30T13:05:00",
         "endDate": "2021-09-30T13:10:00",
         "consecutive": "M0004489",
         "description": "SAN ANTONIO - SOCHAGOTA 1 230 kV",
         "statusType": {
           "id": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
           "type": null,
           "typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
           "value": "Aprobada",
           "description": "Aprobada",
           "order": 2,
           "disabled": false
         },
         "classColor": "maneuver-late"
       }
     ],
     "actionsTemporary": [
       [
         {
           "id": "9a13a21b-9934-4890-41b5-08d9b03c0a52",
           "eventId": "d003c664-93b3-478b-3f93-08d988e22626",
           "notificationId": null,
           "actionObjectId": "ac2b8b7d-9992-5482-f38f-01a7ddb46f3a",
           "actionTypeId": "f1871341-78e5-40e0-b3ae-ac80c2c32916",
           "actionType": null,
           "flowId": null,
           "flow": null,
           "scheduledStartDate": null,
           "elementId": "Aso2043",
           "elementTypeId": "AsociadoCND",
           "elementName": null,
           "elementCompanyName": "XM S.A E.S.P",
           "elementCompanyShortName": "XM",
           "instructionTime": null,
           "occurrenceTime": null,
           "confirmationTime": null,
           "available": null,
           "dna": null,
           "causeStatusId": null,
           "causeStatus": null,
           "consignmentId": null,
           "causeChangeAvailabilityId": null,
           "causeChangeAvailability": null,
           "newAvailability": null,
           "elementCausingId": null,
           "causeSuspendedExecutionId": null,
           "causeSuspendedExecution": null,
           "fileDocumentNumber": null,
           "associatedActionId": null,
           "causeOperationalId": null,
           "causeOperational": null,
           "controlVQId": null,
           "controlVQ": null,
           "teleprotectionId": null,
           "teleprotection": null,
           "finalElement": null,
           "percentage": null,
           "instructionTimeChecked": null,
           "occurrenceTimeChecked": null,
           "confirmationTimeChecked": null,
           "order": 0,
           "parentTimeActionId": null,
           "parentTypeTimeAssociatedId": null,
           "parentTypeTimeAssociated": null,
           "typeTimeAssociatedId": null,
           "typeTimeAssociated": null,
           "withPriorAuthorization": false,
           "isVoltageControl": false,
           "hidden": false,
           "description": null,
           "verificationNote": null,
           "statusTypeId": "00000000-0000-0000-0000-000000000000",
           "statusType": null,
           "locked": null,
           "lockedByActionId": null,
           "lockedByAction": null,
           "system": null,
           "originPanelId": null,
           "originPanel": null,
           "causeOrigin": null,
           "additionalFieldsValue": null,
           "espId": null,
           "espName": null,
           "espElementId": null,
           "creationTime": "2021-11-25T12:50:16.7052761",
           "unavailableActionId": null,
           "subSystemUnavailableAction": null,
           "cneZone": false,
           "fuel": null,
           "fuelName": null,
           "fuelCEN": null,
           "plantCEN": null
         },
         {
           "id": "d73414d1-b88b-4eb4-41b6-08d9b03c0a52",
           "eventId": "d003c664-93b3-478b-3f93-08d988e22626",
           "notificationId": null,
           "actionObjectId": "ac2b8b7d-9992-5482-f38f-01a7ddb46f3a",
           "actionTypeId": "df866346-4a16-4aa9-86f9-2f83c8599ca7",
           "actionType": null,
           "flowId": null,
           "flow": null,
           "scheduledStartDate": null,
           "elementId": "Aso2043",
           "elementTypeId": "AsociadoCND",
           "elementName": null,
           "elementCompanyName": "XM S.A E.S.P",
           "elementCompanyShortName": "XM",
           "instructionTime": null,
           "occurrenceTime": null,
           "confirmationTime": null,
           "available": null,
           "dna": null,
           "causeStatusId": null,
           "causeStatus": null,
           "consignmentId": null,
           "causeChangeAvailabilityId": null,
           "causeChangeAvailability": null,
           "newAvailability": null,
           "elementCausingId": null,
           "causeSuspendedExecutionId": null,
           "causeSuspendedExecution": null,
           "fileDocumentNumber": null,
           "associatedActionId": null,
           "causeOperationalId": null,
           "causeOperational": null,
           "controlVQId": null,
           "controlVQ": null,
           "teleprotectionId": null,
           "teleprotection": null,
           "finalElement": null,
           "percentage": null,
           "instructionTimeChecked": null,
           "occurrenceTimeChecked": null,
           "confirmationTimeChecked": null,
           "order": 0,
           "parentTimeActionId": null,
           "parentTypeTimeAssociatedId": null,
           "parentTypeTimeAssociated": null,
           "typeTimeAssociatedId": null,
           "typeTimeAssociated": null,
           "withPriorAuthorization": false,
           "isVoltageControl": false,
           "hidden": false,
           "description": null,
           "verificationNote": null,
           "statusTypeId": "00000000-0000-0000-0000-000000000000",
           "statusType": null,
           "locked": null,
           "lockedByActionId": null,
           "lockedByAction": null,
           "system": null,
           "originPanelId": null,
           "originPanel": null,
           "causeOrigin": null,
           "additionalFieldsValue": null,
           "espId": null,
           "espName": null,
           "espElementId": null,
           "creationTime": "2021-11-25T12:50:16.7926792",
           "unavailableActionId": null,
           "subSystemUnavailableAction": null,
           "cneZone": false,
           "fuel": null,
           "fuelName": null,
           "fuelCEN": null,
           "plantCEN": null
         }
       ]
     ],
     "element": null,
     "elementObject": {
       "id": "Lin1426",
       "name": "SAN ANTONIO - SOCHAGOTA 1 230 kV",
       "subareaName": "Boyaca-Casanare"
     },
     "infoAditional": {
       "description": "456"
     }
   },
   {
     "id": "c7ac07b4-e5c4-4c78-7d09-08d96c80321f",
     "eventTypeId": "cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
     "consecutive": "E0002037",
     "date": "2021-09-01T09:25:00",
     "statusTypeId": "eca63cb3-0f3d-43b8-a388-8851766ceef6",
     "elementId": "Aso2046",
     "elementName": "ABONADO PUNTO A PUNTO XM  EBSA SOGAMOSO",
     "elementSubareaName": "Antioquia",
     "causeTypeId": "668f037e-bdcb-435a-932c-19b8c259821d",
     "description": "prueba",
     "eventType": {
       "id": "cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
       "type": null,
       "typeId": "37914056-0109-40ea-961e-98bfdb2bc4bc",
       "value": "Evento red de transporte",
       "description": "Evento red de transporte",
       "order": 2,
       "disabled": false
     },
     "statusType": {
       "id": "eca63cb3-0f3d-43b8-a388-8851766ceef6",
       "type": null,
       "typeId": "02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
       "value": "En ejecución",
       "description": "Evento En ejecución",
       "order": 2,
       "disabled": false
     },
     "causeType": {
       "id": "668f037e-bdcb-435a-932c-19b8c259821d",
       "type": null,
       "typeId": "1b9f75bd-9533-4892-8d53-7bf56525419b",
       "value": "Quema o fuego",
       "description": "Quema o fuego",
       "order": 0,
       "disabled": false
     },
     "cndClassificationId": "b233e378-9a53-49cd-beb4-bedec8b26548",
     "cndClassification": null,
     "cano": false,
     "hasDNA": false,
     "hasFrecuencyEvents": false,
     "hasVoltageEvents": false,
     "flowIds": [
       "bbfab3c6-ef2a-4dbb-4e1c-08d96e45b4cd",
       "f5c97ae8-da98-44cb-39dd-08d97133723c",
       "7c271364-d144-4dec-8001-08d9713d5184",
       "2bedd7fd-9a77-40d3-7fff-08d9713d5184"
     ],
     "flows": [
       {
         "flowId": "bbfab3c6-ef2a-4dbb-4e1c-08d96e45b4cd",
         "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
         "flowStatusName": "En Ejecución",
         "startDate": "2021-09-01T09:25:00",
         "endDate": "2021-09-01T09:30:00",
         "consecutive": "M0004380",
         "description": "ABONADO PUNTO A PUNTO XM  EBSA SOGAMOSO",
         "statusType": {
           "id": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
           "type": null,
           "typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
           "value": "En Ejecución",
           "description": "En Ejecución",
           "order": 3,
           "disabled": false
         },
         "classColor": "maneuver-inaction"
       },
       {
         "flowId": "f5c97ae8-da98-44cb-39dd-08d97133723c",
         "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
         "flowStatusName": "En Ejecución",
         "startDate": "2021-09-01T09:25:00",
         "endDate": "2021-09-01T09:30:00",
         "consecutive": "M0004381",
         "description": "ABONADO PUNTO A PUNTO XM  EBSA SOGAMOSO",
         "statusType": {
           "id": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
           "type": null,
           "typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
           "value": "En Ejecución",
           "description": "En Ejecución",
           "order": 3,
           "disabled": false
         },
         "classColor": "maneuver-inaction"
       },
       {
         "flowId": "7c271364-d144-4dec-8001-08d9713d5184",
         "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
         "flowStatusName": "En Ejecución",
         "startDate": "2021-09-01T09:25:00",
         "endDate": "2021-09-01T09:30:00",
         "consecutive": "M0004385",
         "description": "ABONADO PUNTO A PUNTO XM  EBSA SOGAMOSO",
         "statusType": {
           "id": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
           "type": null,
           "typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
           "value": "En Ejecución",
           "description": "En Ejecución",
           "order": 3,
           "disabled": false
         },
         "classColor": "maneuver-inaction"
       },
       {
         "flowId": "2bedd7fd-9a77-40d3-7fff-08d9713d5184",
         "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
         "flowStatusName": "En Ejecución",
         "startDate": "2021-09-06T09:25:00",
         "endDate": "2021-09-06T09:30:00",
         "consecutive": "M0004383",
         "description": "ABONADO PUNTO A PUNTO XM  EBSA SOGAMOSO",
         "statusType": {
           "id": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
           "type": null,
           "typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
           "value": "En Ejecución",
           "description": "En Ejecución",
           "order": 3,
           "disabled": false
         },
         "classColor": "maneuver-inaction"
       }
     ],
     "actionsTemporary": [],
     "element": null,
     "elementObject": {
       "id": "Aso2046",
       "name": "ABONADO PUNTO A PUNTO XM  EBSA SOGAMOSO",
       "subareaName": "Antioquia"
     },
     "infoAditional": {
       "description": "prueba"
     }
   }
 ]

export const actionsTemporaryValidated: Array<any> = [
   {
      "instructionTimeChecked": true,
      "occurrenceTimeChecked": true,
      "confirmationTimeChecked": true,
      "operativeTimeChecked ": false,
      "operative":null,
      "withPriorAuthorization": false,
      "hidden": false,
      "locked": false,
      "errorElement": false,
      "errorActionsOne": false,
      "errorActionsTwo": false,
      "modeEdition": false,
      "completed": true,
      "error": false,
      "blockTime": true,
      "isNew": true,
      "active": true,
      "deleted": false,
      "selected": false,
      "disabledInstructionTime": false,
      "timesLocked": false,
      "optionsAreVisible": false,
      "aditionalFieldIsVisible": false,
      "disabledAction": false,
      "id": "12bca405-680a-718e-9250-ae036855f929",
      "eventId": "311a6b02-3346-43c1-4ba1-08d98d7c2c1b",
      "actionObjectId": "870538a2-801a-c054-08f0-6f2f5d48f685",
      "actionTypeId": "f1871341-78e5-40e0-b3ae-ac80c2c32916",
      "confirmationTime": "2021-12-21T09:04",
      "instructionTime": null,
      "occurrenceTime": null,
      "userEditing": null,
      "elementId": "Trf1730",
      "elementTypeId": "Transformador",
      "elementCompanyName": "CELSIA COLOMBIA S.A. E.S.P.",
      "elementCompanyShortName": "CELSIA COLOMBIA",
      "available": "12/21/2021 09:05",
      "dna": "203.00",
      "description": "melendez",
      "massProcessing": true
   },
   {
      "instructionTimeChecked": true,
      "occurrenceTimeChecked": true,
      "confirmationTimeChecked": false,
      "operativeTimeChecked ": false,
      "operative":null,
      "withPriorAuthorization": false,
      "hidden": false,
      "locked": false,
      "errorElement": false,
      "errorActionsOne": false,
      "errorActionsTwo": false,
      "modeEdition": false,
      "completed": true,
      "error": false,
      "blockTime": true,
      "isNew": true,
      "active": true,
      "deleted": false,
      "selected": false,
      "disabledInstructionTime": false,
      "timesLocked": false,
      "optionsAreVisible": false,
      "aditionalFieldIsVisible": false,
      "disabledAction": false,
      "id": "2ef4414c-6302-fd53-d686-47e6a0234ddd",
      "eventId": "311a6b02-3346-43c1-4ba1-08d98d7c2c1b",
      "actionObjectId": "870538a2-801a-c054-08f0-6f2f5d48f685",
      "actionTypeId": "df866346-4a16-4aa9-86f9-2f83c8599ca7",
      "occurrenceTime": "2021-12-21T09:04",
      "instructionTime": "2021-12-21T09:04",
      "userEditing": null,
      "elementId": "Trf1730",
      "elementTypeId": "Transformador",
      "elementCompanyName": "CELSIA COLOMBIA S.A. E.S.P.",
      "elementCompanyShortName": "CELSIA COLOMBIA",
      "available": "12/21/2021 09:05",
      "dna": "203.00",
      "description": "melendez",
      "massProcessing": true
   }
]
export const actionsTemporaryValidatedForDefault: Array<any> = [
   {
      "instructionTimeChecked": false,
      "occurrenceTimeChecked": false,
      "confirmationTimeChecked": false,
      "withPriorAuthorization": false,
      "hidden": false,
      "locked": false,
      "errorElement": false,
      "errorActionsOne": false,
      "errorActionsTwo": false,
      "modeEdition": false,
      "completed": true,
      "error": false,
      "blockTime": true,
      "isNew": true,
      "active": true,
      "deleted": false,
      "selected": false,
      "disabledInstructionTime": false,
      "timesLocked": false,
      "optionsAreVisible": false,
      "aditionalFieldIsVisible": false,
      "disabledAction": false,
      "id": "12bca405-680a-718e-9250-ae036855f929",
      "eventId": "311a6b02-3346-43c1-4ba1-08d98d7c2c1b",
      "actionObjectId": "870538a2-801a-c054-08f0-6f2f5d48f685",
      "actionTypeId": "f1871341-78e5-40e0-b3ae-ac80c2c32916",
      "confirmationTime": null,
      "instructionTime": null,
      "occurrenceTime": null,
      "userEditing": null,
      "elementId": null,
      "elementTypeId": null,
      "elementCompanyName": null,
      "elementCompanyShortName": null,
      "available": null,
      "dna": null,
      "description": null,
      "massProcessing": true
   },
   {
      "instructionTimeChecked": false,
      "occurrenceTimeChecked": false,
      "confirmationTimeChecked": false,
      "withPriorAuthorization": false,
      "hidden": false,
      "locked": false,
      "errorElement": false,
      "errorActionsOne": false,
      "errorActionsTwo": false,
      "modeEdition": false,
      "completed": true,
      "error": false,
      "blockTime": true,
      "isNew": true,
      "active": true,
      "deleted": false,
      "selected": false,
      "disabledInstructionTime": false,
      "timesLocked": false,
      "optionsAreVisible": false,
      "aditionalFieldIsVisible": false,
      "disabledAction": false,
      "id": "2ef4414c-6302-fd53-d686-47e6a0234ddd",
      "eventId": "311a6b02-3346-43c1-4ba1-08d98d7c2c1b",
      "actionObjectId": "870538a2-801a-c054-08f0-6f2f5d48f685",
      "actionTypeId": "df866346-4a16-4aa9-86f9-2f83c8599ca7",
      "confirmationTime": null,
      "instructionTime": null,
      "occurrenceTime": null,
      "userEditing": null,
      "elementId": null,
      "elementTypeId": null,
      "elementCompanyName": null,
      "elementCompanyShortName": null,
      "available": null,
      "dna": null,
      "description": null,
      "massProcessing": true
   }
]

const addEvent: any = {
   "id": "e966b606-55ee-4602-6d6f-08d7f41b5907",
   "eventTypeId": "c7507829-5f3b-496f-b235-c08deb2ead2e",
   "consecutive": "E0001780",
   "date": "2020-05-09T08:17:00",
   "statusTypeId": "47c1e6db-6432-4f07-a415-933094b8fb25",
   "elementId": "Aso2076",
   "elementName": "ABONADO PUNTO A PUNTO XM BETANIA",
   "elementSubareaName": "Antioquia",
   "causeTypeId": "686cc479-d48e-471d-a24b-27189df661f7",
   "description": "test",
   "eventType": {
      "id": "c7507829-5f3b-496f-b235-c08deb2ead2e",
      "type": null,
      "typeId": "37914056-0109-40ea-961e-98bfdb2bc4bc",
      "value": "Evento Forzado",
      "description": "Evento Forzado",
      "order": 2,
      "disabled": false
   },
   "statusType": {
      "id": "47c1e6db-6432-4f07-a415-933094b8fb25",
      "type": null,
      "typeId": "02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
      "value": "Creado",
      "description": "Evento Creado",
      "order": 1,
      "disabled": false
   },
   "causeType": {
      "id": "686cc479-d48e-471d-a24b-27189df661f7",
      "type": null,
      "typeId": "1aa3d7d5-ea56-4df0-8e9e-b7d4e0888901",
      "value": "Catástrofe Natural",
      "description": "Catástrofe Natural",
      "order": 4,
      "disabled": false
   },
   "flowIds": null,
   "element": {
      "id": "Aso2076",
      "name": "ABONADO PUNTO A PUNTO XM BETANIA",
      "system": "NA",
      "typeId": "AsociadoCND",
      "subareaId": "Are0015",
      "subareaName": "Antioquia",
      "substations": "SEDE ISA",
      "companyId": "Cia0296",
      "companyName": "XM S.A E.S.P",
      "companyShortName": "XM",
      "encapsulated": false,
      "penalized": false,
      "company": {
         "id": "Cia0296",
         "name": "XM S.A E.S.P",
         "shorName": "XM",
         "nit": "900042857-1"
      },
      "substation": {
         "id": "ND",
         "name": "ND",
         "subareaId": "ND",
         "subarea": {
            "id": "ND",
            "name": "ND",
            "areaId": "ND",
            "area": {
               "id": "ND",
               "name": "ND"
            }
         }
      },
      "type": {
         "id": "ND",
         "name": "ND",
         "element": []
      },
      "substationId": "ND"
   }
}

export const detailedCausesMock = JSON.parse(`
   [
      {
         "description":"Otros",
         "data":[
            {
               "id":"6f2a0fbe-dd9d-4bb5-be40-ebcf6a015b09",
               "type":null,
               "typeId":"96b577f1-25ea-40cd-8516-c6d3a34f7cb8",
               "value":"No establecida",
               "description":"No establecida",
               "order":0,
               "disabled":false
            }
         ]
      },
      {
         "description":"Sistema electrico de potencia",
         "data":[
            {
               "id":"c3027598-4c25-46a9-8e61-04f0a200591c",
               "type":null,
               "typeId":"bfcdf803-be2e-4761-b1bf-cbf4569af39d",
               "value":"Sobrecarga",
               "description":"Sobrecarga",
               "order":0,
               "disabled":false
            },
            {
               "id":"5312611b-5033-4a90-a8de-eb0355359215",
               "type":null,
               "typeId":"bfcdf803-be2e-4761-b1bf-cbf4569af39d",
               "value":"Sobrevoltaje",
               "description":"Sobrevoltaje",
               "order":1,
               "disabled":false
            },
            {
               "id":"5d895178-4621-4eb7-970e-7f004df33d02",
               "type":null,
               "typeId":"bfcdf803-be2e-4761-b1bf-cbf4569af39d",
               "value":"Bajo o Ausencia de Voltaje",
               "description":"Bajo o Ausencia de Voltaje",
               "order":2,
               "disabled":false
            },
            {
               "id":"c81a1a76-69d0-46a9-b3ca-5da75ec72f15",
               "type":null,
               "typeId":"bfcdf803-be2e-4761-b1bf-cbf4569af39d",
               "value":"Oscilacion de potencia",
               "description":"Oscilacion de potencia",
               "order":3,
               "disabled":false
            },
            {
               "id":"4a029d41-742d-4a12-9adb-3ff47850c7d5",
               "type":null,
               "typeId":"bfcdf803-be2e-4761-b1bf-cbf4569af39d",
               "value":"Operación de Esquema Suplementario - Sistémico",
               "description":"Operación de Esquema Suplementario - Sistémico",
               "order":4,
               "disabled":false
            },
            {
               "id":"5548d11f-5da3-43fc-a489-c4a69ff6f268",
               "type":null,
               "typeId":"bfcdf803-be2e-4761-b1bf-cbf4569af39d",
               "value":"Actuacion de esquema especial (EDAC)",
               "description":"Actuacion de esquema especial (EDAC)",
               "order":5,
               "disabled":false
            },
            {
               "id":"3f70634d-136f-4409-867b-1c3cd8d18141",
               "type":null,
               "typeId":"bfcdf803-be2e-4761-b1bf-cbf4569af39d",
               "value":"Sobre / Baja Frecuencia",
               "description":"Sobre / Baja Frecuencia",
               "order":6,
               "disabled":false
            },
            {
               "id":"db94ad3b-51c6-432b-b302-6d6f2d671de1",
               "type":null,
               "typeId":"bfcdf803-be2e-4761-b1bf-cbf4569af39d",
               "value":"Topologica",
               "description":"Topologica",
               "order":7,
               "disabled":false
            },
            {
               "id":"bd8e3f94-7c57-4f9a-be81-82d30ae8c728",
               "type":null,
               "typeId":"bfcdf803-be2e-4761-b1bf-cbf4569af39d",
               "value":"Otros - sistema electrico de potencia",
               "description":"Otros - sistema electrico de potencia",
               "order":8,
               "disabled":false
            },
            {
               "id":"b7605a79-440d-465c-b1fd-aa8366497ce4",
               "type":null,
               "typeId":"bfcdf803-be2e-4761-b1bf-cbf4569af39d",
               "value":"Sobrepotencia de envio / recibo",
               "description":"Sobrepotencia de envio / recibo",
               "order":9,
               "disabled":false
            },
            {
               "id":"c85564c1-1530-4792-9345-af69cec4d0db",
               "type":null,
               "typeId":"bfcdf803-be2e-4761-b1bf-cbf4569af39d",
               "value":"Pérdida de Sincronismo",
               "description":"Pérdida de Sincronismo",
               "order":10,
               "disabled":false
            },
            {
               "id":"4153c7da-a10d-4343-87e7-6123682fb6eb",
               "type":null,
               "typeId":"bfcdf803-be2e-4761-b1bf-cbf4569af39d",
               "value":"Actuación esquemas suplementarios",
               "description":"Actuación esquemas suplementarios",
               "order":11,
               "disabled":false
            }
         ]
      },
      {
         "description":"Sistemas secundarios, proteccion, teleproteccion y control",
         "data":[
            {
               "id":"7d1e1b64-a65f-4392-8a11-f18dfe4c2482",
               "type":null,
               "typeId":"876e5122-46fd-4bb5-ac79-c8586150f28e",
               "value":"Falla - equipo de teleproteccion",
               "description":"Falla - equipo de teleproteccion",
               "order":0,
               "disabled":false
            },
            {
               "id":"2c1f15a1-dd94-4036-a470-4468dcdfc3a2",
               "type":null,
               "typeId":"876e5122-46fd-4bb5-ac79-c8586150f28e",
               "value":"Falla proteccion de otro elemento",
               "description":"Falla proteccion de otro elemento",
               "order":1,
               "disabled":false
            },
            {
               "id":"080afeab-951b-4a61-9297-1f07c1a8aa20",
               "type":null,
               "typeId":"876e5122-46fd-4bb5-ac79-c8586150f28e",
               "value":"Falla en el elemento o activo protegido",
               "description":"Falla en el elemento o activo protegido",
               "order":2,
               "disabled":false
            },
            {
               "id":"4268cbf5-59de-4ee4-9776-bbe86793889d",
               "type":null,
               "typeId":"876e5122-46fd-4bb5-ac79-c8586150f28e",
               "value":"Actuacion directa proteccion de otro elemento",
               "description":"Actuacion directa proteccion de otro elemento",
               "order":3,
               "disabled":false
            },
            {
               "id":"7a45460c-1cf6-4a9e-b6bb-818f322e3f8b",
               "type":null,
               "typeId":"876e5122-46fd-4bb5-ac79-c8586150f28e",
               "value":"Operacion como respaldo",
               "description":"Operacion como respaldo",
               "order":4,
               "disabled":false
            },
            {
               "id":"5566d8ac-9f71-418a-84a5-7ca2bb3e52fe",
               "type":null,
               "typeId":"876e5122-46fd-4bb5-ac79-c8586150f28e",
               "value":"Esquema Suplementario - Local",
               "description":"Esquema Suplementario - Local",
               "order":5,
               "disabled":false
            },
            {
               "id":"69d7906a-bcc2-48b9-a728-6fd3f389f0cc",
               "type":null,
               "typeId":"876e5122-46fd-4bb5-ac79-c8586150f28e",
               "value":"Esquema de teleproteccion",
               "description":"Esquema de teleproteccion",
               "order":6,
               "disabled":false
            },
            {
               "id":"5a58020a-5648-4821-97e7-40586599444e",
               "type":null,
               "typeId":"876e5122-46fd-4bb5-ac79-c8586150f28e",
               "value":"Relé de protección",
               "description":"Relé de protección",
               "order":7,
               "disabled":false
            },
            {
               "id":"1d4192b0-4aa2-4605-a4ea-6b95c1f4148f",
               "type":null,
               "typeId":"876e5122-46fd-4bb5-ac79-c8586150f28e",
               "value":"Armonicos secundarios",
               "description":"Armonicos secundarios",
               "order":8,
               "disabled":false
            },
            {
               "id":"0d5fb59b-2e44-4a77-9b8d-f9149b6a7686",
               "type":null,
               "typeId":"876e5122-46fd-4bb5-ac79-c8586150f28e",
               "value":"Saturacion CT auxiliar",
               "description":"Saturacion CT auxiliar",
               "order":9,
               "disabled":false
            },
            {
               "id":"f80cac8d-8e0a-47c7-bfb5-7b4f7abb6c1c",
               "type":null,
               "typeId":"876e5122-46fd-4bb5-ac79-c8586150f28e",
               "value":"Ruido o señal espuria de teleproteccion",
               "description":"Ruido o señal espuria de teleproteccion",
               "order":10,
               "disabled":false
            },
            {
               "id":"1470df76-83b0-4aa6-9ab2-6611f05d5dfb",
               "type":null,
               "typeId":"876e5122-46fd-4bb5-ac79-c8586150f28e",
               "value":"Daño fibra optica",
               "description":"Daño fibra optica",
               "order":11,
               "disabled":false
            },
            {
               "id":"1fbb62b8-f993-4974-bd77-f5be864815ac",
               "type":null,
               "typeId":"876e5122-46fd-4bb5-ac79-c8586150f28e",
               "value":"Interferencia en equipos de proteccion",
               "description":"Interferencia en equipos de proteccion",
               "order":12,
               "disabled":false
            },
            {
               "id":"0e0459ad-331f-421d-b9bd-07a48dd1e177",
               "type":null,
               "typeId":"876e5122-46fd-4bb5-ac79-c8586150f28e",
               "value":"Sistemas de alimentación CC/AC",
               "description":"Sistemas de alimentación CC/AC",
               "order":13,
               "disabled":false
            },
            {
               "id":"926718f1-c2de-44f9-b6ec-65a18219053f",
               "type":null,
               "typeId":"876e5122-46fd-4bb5-ac79-c8586150f28e",
               "value":"Otros - Sistemas secundarios, Protección, Teleprotección y Control",
               "description":"Otros - Sistemas secundarios, Protección, Teleprotección y Control",
               "order":14,
               "disabled":false
            },
            {
               "id":"0ff119dc-c6c9-4da0-ad8e-095ab6550ea2",
               "type":null,
               "typeId":"876e5122-46fd-4bb5-ac79-c8586150f28e",
               "value":"Desbalance de corriente tierra",
               "description":"Desbalance de corriente tierra",
               "order":15,
               "disabled":false
            },
            {
               "id":"dffb6a71-51a3-485c-821a-35e8d9f25578",
               "type":null,
               "typeId":"876e5122-46fd-4bb5-ac79-c8586150f28e",
               "value":"Desbalance de voltaje a tierra",
               "description":"Desbalance de voltaje a tierra",
               "order":16,
               "disabled":false
            },
            {
               "id":"c513b5da-0ea0-40a3-9e41-0c3351652914",
               "type":null,
               "typeId":"876e5122-46fd-4bb5-ac79-c8586150f28e",
               "value":"Coordinación o aiustes de protecciones de áctivos del STN",
               "description":"Coordinación o aiustes de protecciones de áctivos del STN",
               "order":17,
               "disabled":false
            },
            {
               "id":"8a7d97ba-0f23-48fe-8f3f-5a76f62b33d2",
               "type":null,
               "typeId":"876e5122-46fd-4bb5-ac79-c8586150f28e",
               "value":"Coordinación o aiustes de protecciones de activos del STR",
               "description":"Coordinación o aiustes de protecciones de activos del STR",
               "order":18,
               "disabled":false
            },
            {
               "id":"0d75fd44-7e58-41b6-b474-bff4e3324da3",
               "type":null,
               "typeId":"876e5122-46fd-4bb5-ac79-c8586150f28e",
               "value":"Coordinación o ajustes de proteccionesde activos de Generación",
               "description":"Coordinación o ajustes de proteccionesde activos de Generación",
               "order":19,
               "disabled":false
            },
            {
               "id":"0873341e-e3a7-484d-ad39-97f149f2ab98",
               "type":null,
               "typeId":"876e5122-46fd-4bb5-ac79-c8586150f28e",
               "value":"Operacion correcta protecciones de las bahias",
               "description":"Operacion correcta protecciones de las bahias",
               "order":20,
               "disabled":false
            },
            {
               "id":"5eea8d3a-11a9-4c03-b75b-1b9025726b89",
               "type":null,
               "typeId":"876e5122-46fd-4bb5-ac79-c8586150f28e",
               "value":"Sistema de Control",
               "description":"Sistema de Control",
               "order":21,
               "disabled":false
            },
            {
               "id":"8f336023-cb95-4df4-aac1-387ffb655dfe",
               "type":null,
               "typeId":"876e5122-46fd-4bb5-ac79-c8586150f28e",
               "value":"Falta de la señal permisiva",
               "description":"Falta de la señal permisiva",
               "order":22,
               "disabled":false
            }
         ]
      },
      {
         "description":"Cableado secundario AC o DC",
         "data":[
            {
               "id":"77b2a5ca-79b3-45dc-ac1e-3e98136310e3",
               "type":null,
               "typeId":"453ef0b1-27a0-4fd1-931c-b13f97f89de0",
               "value":"Corto circuito en cableado AC",
               "description":"Corto circuito en cableado AC",
               "order":0,
               "disabled":false
            },
            {
               "id":"6c54c109-b3a8-4d4f-88a7-323c2411f4f5",
               "type":null,
               "typeId":"453ef0b1-27a0-4fd1-931c-b13f97f89de0",
               "value":"Corto circuito en cableado DC o control",
               "description":"Corto circuito en cableado DC o control",
               "order":1,
               "disabled":false
            },
            {
               "id":"51035fdb-7ff7-46a8-8095-8770888b62ca",
               "type":null,
               "typeId":"453ef0b1-27a0-4fd1-931c-b13f97f89de0",
               "value":"Circuito abierto en cableado AC",
               "description":"Circuito abierto en cableado AC",
               "order":2,
               "disabled":false
            },
            {
               "id":"3a3edcab-5a57-4420-9cd5-9aeeabe0f8ee",
               "type":null,
               "typeId":"453ef0b1-27a0-4fd1-931c-b13f97f89de0",
               "value":"Circuito abierto en cableado DC o control",
               "description":"Circuito abierto en cableado DC o control",
               "order":3,
               "disabled":false
            },
            {
               "id":"fb6a68cc-ffc2-4f87-90b7-40453d74e179",
               "type":null,
               "typeId":"453ef0b1-27a0-4fd1-931c-b13f97f89de0",
               "value":"Fusible quemado en cableado AC",
               "description":"Fusible quemado en cableado AC",
               "order":4,
               "disabled":false
            },
            {
               "id":"5388568a-7c41-4d2a-b3c5-71f9a102e830",
               "type":null,
               "typeId":"453ef0b1-27a0-4fd1-931c-b13f97f89de0",
               "value":"Fusible quemado en cableado DC",
               "description":"Fusible quemado en cableado DC",
               "order":5,
               "disabled":false
            },
            {
               "id":"94f0b039-c530-4586-b4d3-9b9a007c0315",
               "type":null,
               "typeId":"453ef0b1-27a0-4fd1-931c-b13f97f89de0",
               "value":"Diodo dañado",
               "description":"Diodo dañado",
               "order":6,
               "disabled":false
            },
            {
               "id":"08713720-4af7-4824-b6ee-071138eddaaa",
               "type":null,
               "typeId":"453ef0b1-27a0-4fd1-931c-b13f97f89de0",
               "value":"Otros - cableado AC o DC secundarios",
               "description":"Otros - cableado AC o DC secundarios",
               "order":7,
               "disabled":false
            }
         ]
      },
      {
         "description":"Cuerpos, objetos extraños y atentados",
         "data":[
            {
               "id":"40c8c666-b3e8-4b31-96de-94da4060d02a",
               "type":null,
               "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
               "value":"Alta vegetacion",
               "description":"Alta vegetacion",
               "order":0,
               "disabled":false
            },
            {
               "id":"d6e3cb32-b1d1-4cdd-b89d-98a0939e3f38",
               "type":null,
               "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
               "value":"Accidente con humano",
               "description":"Accidente con humano",
               "order":1,
               "disabled":false
            },
            {
               "id":"186dfa99-d5c8-4c39-8e86-3bff119ea63b",
               "type":null,
               "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
               "value":"Vehiculos",
               "description":"Vehiculos",
               "order":2,
               "disabled":false
            },
            {
               "id":"e40f409b-f678-4906-82e3-f067f26952a0",
               "type":null,
               "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
               "value":"Aeronaves",
               "description":"Aeronaves",
               "order":3,
               "disabled":false
            },
            {
               "id":"43b3616d-08ec-41d6-bde6-46bd97206eac",
               "type":null,
               "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
               "value":"Objetos extraños",
               "description":"Objetos extraños",
               "order":4,
               "disabled":false
            },
            {
               "id":"541f73f5-25fc-45e5-b97c-d13cb0709316",
               "type":null,
               "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
               "value":"Animales",
               "description":"Animales",
               "order":5,
               "disabled":false
            },
            {
               "id":"b25a68fb-bdb9-4987-a7a1-8189abd92d09",
               "type":null,
               "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
               "value":"Cruce conductores multicircuito",
               "description":"Cruce conductores multicircuito",
               "order":6,
               "disabled":false
            },
            {
               "id":"f0fc0bab-287e-4488-8d77-749e189eb43e",
               "type":null,
               "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
               "value":"AMI (Acto Mal Intencionado)",
               "description":"AMI (Acto Mal Intencionado)",
               "order":7,
               "disabled":false
            },
            {
               "id":"7c3072da-2b79-427a-9749-7c7baafc3a14",
               "type":null,
               "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
               "value":"AMI - atentado torre de emergencia",
               "description":"AMI - atentado torre de emergencia",
               "order":8,
               "disabled":false
            },
            {
               "id":"b3fc3f7a-6c35-4fc8-b527-6d35482eda77",
               "type":null,
               "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
               "value":"AMI - atentado aislador",
               "description":"AMI - atentado aislador",
               "order":9,
               "disabled":false
            },
            {
               "id":"8721245b-0d4a-4b71-aca6-d7d2461687b9",
               "type":null,
               "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
               "value":"AMI - atentado conductor o cable",
               "description":"AMI - atentado conductor o cable",
               "order":10,
               "disabled":false
            },
            {
               "id":"739d5c4c-8986-4cae-8748-4d45858b403c",
               "type":null,
               "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
               "value":"AMI - atentado subestacion",
               "description":"AMI - atentado subestacion",
               "order":11,
               "disabled":false
            },
            {
               "id":"ad74bc94-357e-45e0-a14c-287b44e16d6d",
               "type":null,
               "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
               "value":"AMI (acto mal intencionado) – otros",
               "description":"AMI (acto mal intencionado) – otros",
               "order":12,
               "disabled":false
            },
            {
               "id":"51dd551a-9686-493c-a526-179bf88c2e5e",
               "type":null,
               "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
               "value":"Otros - cuerpos u objetos extraños",
               "description":"Otros - cuerpos u objetos extraños",
               "order":13,
               "disabled":false
            },
            {
               "id":"4f1ce706-4a56-41cc-9ae4-c5c90e058eed",
               "type":null,
               "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
               "value":"Pruebas de fallas en vivo",
               "description":"Pruebas de fallas en vivo",
               "order":14,
               "disabled":false
            }
         ]
      },
      {
         "description":"Equipos, accesorios e instalaciones de potencia",
         "data":[
            {
               "id":"a01f2781-3578-49f6-a878-165cb3258ca1",
               "type":null,
               "typeId":"ece5491b-2a6e-45cc-b59a-725049efb5e3",
               "value":"Explosion o  Incendio",
               "description":"Explosion o  Incendio",
               "order":0,
               "disabled":false
            },
            {
               "id":"89938083-46fc-49c9-9d5d-fdd1b89df7c6",
               "type":null,
               "typeId":"ece5491b-2a6e-45cc-b59a-725049efb5e3",
               "value":"Falla Generador",
               "description":"Falla Generador",
               "order":1,
               "disabled":false
            },
            {
               "id":"d65162ea-5103-4d32-8e76-40879375aad9",
               "type":null,
               "typeId":"ece5491b-2a6e-45cc-b59a-725049efb5e3",
               "value":"Falla en equipo de medida PT/CT",
               "description":"Falla en equipo de medida PT/CT",
               "order":2,
               "disabled":false
            },
            {
               "id":"e3d234f9-14de-4287-a99b-4e73583f13a8",
               "type":null,
               "typeId":"ece5491b-2a6e-45cc-b59a-725049efb5e3",
               "value":"Falla en equipo inductivo / capacitivo",
               "description":"Falla en equipo inductivo / capacitivo",
               "order":3,
               "disabled":false
            },
            {
               "id":"251234f1-c144-4ad2-82a0-944b6bc786e2",
               "type":null,
               "typeId":"ece5491b-2a6e-45cc-b59a-725049efb5e3",
               "value":"Falla descargador de sobretensiones",
               "description":"Falla descargador de sobretensiones",
               "order":4,
               "disabled":false
            },
            {
               "id":"9f4d3a85-f798-4644-b9b5-6c515599335c",
               "type":null,
               "typeId":"ece5491b-2a6e-45cc-b59a-725049efb5e3",
               "value":"Falla en Cables",
               "description":"Falla en Cables",
               "order":5,
               "disabled":false
            },
            {
               "id":"2ca59f74-9c8c-4a54-bdf9-08083672228d",
               "type":null,
               "typeId":"ece5491b-2a6e-45cc-b59a-725049efb5e3",
               "value":"Falla de Seccionador",
               "description":"Falla de Seccionador",
               "order":6,
               "disabled":false
            },
            {
               "id":"e730fa59-fd3a-4d93-8b91-bedeacb7d12e",
               "type":null,
               "typeId":"ece5491b-2a6e-45cc-b59a-725049efb5e3",
               "value":"Falla de Interruptor",
               "description":"Falla de Interruptor",
               "order":7,
               "disabled":false
            },
            {
               "id":"826cbb9c-0917-4a19-a4bd-7abb337f612d",
               "type":null,
               "typeId":"ece5491b-2a6e-45cc-b59a-725049efb5e3",
               "value":"Falla en herrajes - conectores",
               "description":"Falla en herrajes - conectores",
               "order":8,
               "disabled":false
            },
            {
               "id":"4762a525-3563-45f5-ab7b-9dff699c9983",
               "type":null,
               "typeId":"ece5491b-2a6e-45cc-b59a-725049efb5e3",
               "value":"Falla en Aislador",
               "description":"Falla en Aislador",
               "order":9,
               "disabled":false
            },
            {
               "id":"0812077a-5216-4a17-a060-4e59fb7ffef2",
               "type":null,
               "typeId":"ece5491b-2a6e-45cc-b59a-725049efb5e3",
               "value":"Otros - equipos, accesorios e instalaciones de potencia",
               "description":"Otros - equipos, accesorios e instalaciones de potencia",
               "order":10,
               "disabled":false
            }
         ]
      },
      {
         "description":"Fenomenos naturales",
         "data":[
            {
               "id":"48ec6dd8-5f1c-48e7-a97c-527279479897",
               "type":null,
               "typeId":"b2753e45-3871-4a9d-bd99-7c4f8f57b020",
               "value":"Descarga atmosferica",
               "description":"Descarga atmosferica",
               "order":0,
               "disabled":false
            },
            {
               "id":"d0c11d24-b9f2-438a-af3d-3cde6ef33ada",
               "type":null,
               "typeId":"b2753e45-3871-4a9d-bd99-7c4f8f57b020",
               "value":"Vendaval",
               "description":"Vendaval",
               "order":1,
               "disabled":false
            },
            {
               "id":"2f62b6ea-8142-428a-986b-5bc61410a1fc",
               "type":null,
               "typeId":"b2753e45-3871-4a9d-bd99-7c4f8f57b020",
               "value":"Inundacion",
               "description":"Inundacion",
               "order":2,
               "disabled":false
            },
            {
               "id":"97b34818-cca4-43c3-9e85-d8fdc1e6d31d",
               "type":null,
               "typeId":"b2753e45-3871-4a9d-bd99-7c4f8f57b020",
               "value":"Lluvia torrencial",
               "description":"Lluvia torrencial",
               "order":3,
               "disabled":false
            },
            {
               "id":"3f0f8cef-b932-4c19-95fd-2710c969d1c1",
               "type":null,
               "typeId":"b2753e45-3871-4a9d-bd99-7c4f8f57b020",
               "value":"Deslizamiento del terreno",
               "description":"Deslizamiento del terreno",
               "order":4,
               "disabled":false
            },
            {
               "id":"a15d7be0-bbb7-4dba-9502-e83bfb676b40",
               "type":null,
               "typeId":"b2753e45-3871-4a9d-bd99-7c4f8f57b020",
               "value":"Sismo",
               "description":"Sismo",
               "order":5,
               "disabled":false
            },
            {
               "id":"0f462bd1-0529-4f48-8572-15feaf97f9e7",
               "type":null,
               "typeId":"b2753e45-3871-4a9d-bd99-7c4f8f57b020",
               "value":"Erosion volcanica - catastrofes naturales",
               "description":"Erosion volcanica - catastrofes naturales",
               "order":6,
               "disabled":false
            },
            {
               "id":"900abe08-4870-4599-bc2c-1d384f41200c",
               "type":null,
               "typeId":"b2753e45-3871-4a9d-bd99-7c4f8f57b020",
               "value":"Erosion fluvial - catastrofes naturales",
               "description":"Erosion fluvial - catastrofes naturales",
               "order":7,
               "disabled":false
            },
            {
               "id":"ed372992-6cc3-4c45-9398-44400742a01e",
               "type":null,
               "typeId":"b2753e45-3871-4a9d-bd99-7c4f8f57b020",
               "value":"Erosion glacial - catastrofes naturales",
               "description":"Erosion glacial - catastrofes naturales",
               "order":8,
               "disabled":false
            },
            {
               "id":"db5e9d02-9829-43be-b07e-8f1ad02f2a64",
               "type":null,
               "typeId":"b2753e45-3871-4a9d-bd99-7c4f8f57b020",
               "value":"Temblor de tierra",
               "description":"Temblor de tierra",
               "order":9,
               "disabled":false
            },
            {
               "id":"a2fba6cb-66ef-4d61-9860-eb8797524984",
               "type":null,
               "typeId":"b2753e45-3871-4a9d-bd99-7c4f8f57b020",
               "value":"Maremoto – catastrofes naturales",
               "description":"Maremoto – catastrofes naturales",
               "order":10,
               "disabled":false
            },
            {
               "id":"3a8821e8-4f97-4512-bd6c-2e4782920366",
               "type":null,
               "typeId":"b2753e45-3871-4a9d-bd99-7c4f8f57b020",
               "value":"Huracan  - catastrofes naturales",
               "description":"Huracan  - catastrofes naturales",
               "order":11,
               "disabled":false
            },
            {
               "id":"55ac2a64-229a-4280-88d0-e63a5c33f4e8",
               "type":null,
               "typeId":"b2753e45-3871-4a9d-bd99-7c4f8f57b020",
               "value":"Ciclon – catastrofes naturales",
               "description":"Ciclon – catastrofes naturales",
               "order":12,
               "disabled":false
            },
            {
               "id":"cd88361b-bbfa-4b66-bbee-24924680fa5b",
               "type":null,
               "typeId":"b2753e45-3871-4a9d-bd99-7c4f8f57b020",
               "value":"Tornado – catastrofes naturales",
               "description":"Tornado – catastrofes naturales",
               "order":13,
               "disabled":false
            },
            {
               "id":"ef59d5c7-0c48-4fc8-8f61-54e9f94fae93",
               "type":null,
               "typeId":"b2753e45-3871-4a9d-bd99-7c4f8f57b020",
               "value":"Otros - Fenomenos Naturales",
               "description":"Otros - Fenomenos Naturales",
               "order":14,
               "disabled":false
            }
         ]
      },
      {
         "description":"Humanos",
         "data":[
            {
               "id":"37bd09eb-3c8c-48bd-925d-cfc9e4299ba1",
               "type":null,
               "typeId":"1fa575cb-4994-4b2a-bbe8-4581d20c250c",
               "value":"Maniobra indebida",
               "description":"Maniobra indebida",
               "order":0,
               "disabled":false
            },
            {
               "id":"797b9935-64cf-493d-906e-73100500aa97",
               "type":null,
               "typeId":"1fa575cb-4994-4b2a-bbe8-4581d20c250c",
               "value":"Cierre fuera de sincronismo – humano",
               "description":"Cierre fuera de sincronismo – humano",
               "order":1,
               "disabled":false
            },
            {
               "id":"05a87c27-c41c-499a-99b6-8dd970a249ef",
               "type":null,
               "typeId":"1fa575cb-4994-4b2a-bbe8-4581d20c250c",
               "value":"Error ejecucion de ajuste de proteccion",
               "description":"Error ejecucion de ajuste de proteccion",
               "order":2,
               "disabled":false
            },
            {
               "id":"40dcd255-1379-4cf3-83b1-b5f717bc94d7",
               "type":null,
               "typeId":"1fa575cb-4994-4b2a-bbe8-4581d20c250c",
               "value":"Error especificacion de ajuste de proteccion",
               "description":"Error especificacion de ajuste de proteccion",
               "order":3,
               "disabled":false
            },
            {
               "id":"2101c557-9c77-4f38-b17e-2ddc34517038",
               "type":null,
               "typeId":"1fa575cb-4994-4b2a-bbe8-4581d20c250c",
               "value":"Error de diseño de cableado AC",
               "description":"Error de diseño de cableado AC",
               "order":4,
               "disabled":false
            },
            {
               "id":"0716f08f-c0c6-4be6-ac5f-77552a194a22",
               "type":null,
               "typeId":"1fa575cb-4994-4b2a-bbe8-4581d20c250c",
               "value":"Error de diseño de cableado DC o control",
               "description":"Error de diseño de cableado DC o control",
               "order":5,
               "disabled":false
            },
            {
               "id":"85990eb9-2826-4fbb-8605-713c4d78d1f6",
               "type":null,
               "typeId":"1fa575cb-4994-4b2a-bbe8-4581d20c250c",
               "value":"Error en cableado de AC",
               "description":"Error en cableado de AC",
               "order":6,
               "disabled":false
            },
            {
               "id":"b4b9dbc6-fe46-45bb-99ed-bbac7a4eb5f9",
               "type":null,
               "typeId":"1fa575cb-4994-4b2a-bbe8-4581d20c250c",
               "value":"Error en cableado de DC o control",
               "description":"Error en cableado de DC o control",
               "order":7,
               "disabled":false
            },
            {
               "id":"d6ed9aa0-187f-4fa1-b629-82b5900885bd",
               "type":null,
               "typeId":"1fa575cb-4994-4b2a-bbe8-4581d20c250c",
               "value":"Error en marquillado, señalizacion o planos",
               "description":"Error en marquillado, señalizacion o planos",
               "order":8,
               "disabled":false
            },
            {
               "id":"ff3a4229-2116-4755-8d53-c38de4aa9261",
               "type":null,
               "typeId":"1fa575cb-4994-4b2a-bbe8-4581d20c250c",
               "value":"Error de diseño control coordinado",
               "description":"Error de diseño control coordinado",
               "order":9,
               "disabled":false
            },
            {
               "id":"3d696911-9fc0-46f4-992e-b73c1f328246",
               "type":null,
               "typeId":"1fa575cb-4994-4b2a-bbe8-4581d20c250c",
               "value":"Error de programacion control coordinado",
               "description":"Error de programacion control coordinado",
               "order":10,
               "disabled":false
            },
            {
               "id":"579c5f6c-5cba-49a8-8bd1-a72c178f0053",
               "type":null,
               "typeId":"1fa575cb-4994-4b2a-bbe8-4581d20c250c",
               "value":"Accidental en consignacion local",
               "description":"Accidental en consignacion local",
               "order":11,
               "disabled":false
            },
            {
               "id":"2a877de2-ed9e-4dbc-aa64-0037b99fbc81",
               "type":null,
               "typeId":"1fa575cb-4994-4b2a-bbe8-4581d20c250c",
               "value":"Accidental en consignacion nacional",
               "description":"Accidental en consignacion nacional",
               "order":12,
               "disabled":false
            },
            {
               "id":"1016ebab-9345-490b-b8b7-b0b42f05d451",
               "type":null,
               "typeId":"1fa575cb-4994-4b2a-bbe8-4581d20c250c",
               "value":"Accidental sin consignacion",
               "description":"Accidental sin consignacion",
               "order":13,
               "disabled":false
            },
            {
               "id":"1336ef72-da68-45b9-807f-327017ad287d",
               "type":null,
               "typeId":"1fa575cb-4994-4b2a-bbe8-4581d20c250c",
               "value":"Otros – humanos",
               "description":"Otros – humanos",
               "order":14,
               "disabled":false
            },
            {
               "id":"4f0ef669-7d53-4d9a-b123-7b8c02ea92a0",
               "type":null,
               "typeId":"1fa575cb-4994-4b2a-bbe8-4581d20c250c",
               "value":"Caida de arbol por actividades de la empresa",
               "description":"Caida de arbol por actividades de la empresa",
               "order":15,
               "disabled":false
            },
            {
               "id":"c70cf705-f50b-443b-ba37-f5fa32a7831a",
               "type":null,
               "typeId":"1fa575cb-4994-4b2a-bbe8-4581d20c250c",
               "value":"Caida de arbol por actividades de otra empresa",
               "description":"Caida de arbol por actividades de otra empresa",
               "order":16,
               "disabled":false
            },
            {
               "id":"02396a2e-eeed-4d36-ba87-a4d25aef9dd9",
               "type":null,
               "typeId":"1fa575cb-4994-4b2a-bbe8-4581d20c250c",
               "value":"Energizacion con equipo aterrizado",
               "description":"Energizacion con equipo aterrizado",
               "order":17,
               "disabled":false
            },
            {
               "id":"63f1b061-7394-45bd-953e-eae1cf72bc6a",
               "type":null,
               "typeId":"1fa575cb-4994-4b2a-bbe8-4581d20c250c",
               "value":"Error conexion primaria - inversion secuencia fases",
               "description":"Error conexion primaria - inversion secuencia fases",
               "order":18,
               "disabled":false
            }
         ]
      },
      {
         "description":"Medio ambiente",
         "data":[
            {
               "id":"668f037e-bdcb-435a-932c-19b8c259821d",
               "type":null,
               "typeId":"1b9f75bd-9533-4892-8d53-7bf56525419b",
               "value":"Quema o fuego",
               "description":"Quema o fuego",
               "order":0,
               "disabled":false
            },
            {
               "id":"346afcd9-35df-4392-ab28-632fec94872b",
               "type":null,
               "typeId":"1b9f75bd-9533-4892-8d53-7bf56525419b",
               "value":"Contaminación",
               "description":"Contaminación",
               "order":1,
               "disabled":false
            },
            {
               "id":"e2430f57-c274-4303-9167-4e15ec8ab4ca",
               "type":null,
               "typeId":"1b9f75bd-9533-4892-8d53-7bf56525419b",
               "value":"Otras - medio ambiente",
               "description":"Otras - medio ambiente",
               "order":2,
               "disabled":false
            }
         ]
      },
      {
         "description":"Origen no forzado",
         "data":[
            {
               "id":"18d66732-e749-48a1-ad4d-bfe63abcef25",
               "type":null,
               "typeId":"611b26d7-4a15-4fe5-aa89-0f7f4b468329",
               "value":"Mantenimiento predictivo y/o preventivo",
               "description":"Mantenimiento predictivo y/o preventivo",
               "order":0,
               "disabled":false
            },
            {
               "id":"b8100e1a-856f-4184-a432-bc0c81d99130",
               "type":null,
               "typeId":"611b26d7-4a15-4fe5-aa89-0f7f4b468329",
               "value":"Mantenimiento correctivo",
               "description":"Mantenimiento correctivo",
               "order":1,
               "disabled":false
            },
            {
               "id":"3615c37a-8938-417b-99dc-d465a44e40ab",
               "type":null,
               "typeId":"611b26d7-4a15-4fe5-aa89-0f7f4b468329",
               "value":"Proyectos de expansion",
               "description":"Proyectos de expansion",
               "order":2,
               "disabled":false
            },
            {
               "id":"a5405d29-d2bc-43d9-9c18-74ef7e8a48cc",
               "type":null,
               "typeId":"611b26d7-4a15-4fe5-aa89-0f7f4b468329",
               "value":"Solicitud centro nacional de despacho",
               "description":"Solicitud centro nacional de despacho",
               "order":3,
               "disabled":false
            },
            {
               "id":"6551eb44-bf30-4482-bbd7-1a7fd1bb4a14",
               "type":null,
               "typeId":"611b26d7-4a15-4fe5-aa89-0f7f4b468329",
               "value":"Solicitud Otra Empresa",
               "description":"Solicitud Otra Empresa",
               "order":4,
               "disabled":false
            },
            {
               "id":"01f2f9c5-b85f-4a46-b50e-1a268c9479fd",
               "type":null,
               "typeId":"611b26d7-4a15-4fe5-aa89-0f7f4b468329",
               "value":"Operacion Automatica (VQ, PLC, Automatismo)",
               "description":"Operacion Automatica (VQ, PLC, Automatismo)",
               "order":5,
               "disabled":false
            },
            {
               "id":"f1443133-8112-4677-a190-61b743e4976e",
               "type":null,
               "typeId":"611b26d7-4a15-4fe5-aa89-0f7f4b468329",
               "value":"Consecuencia AMI (acto mal intencionado)",
               "description":"Consecuencia AMI (acto mal intencionado)",
               "order":6,
               "disabled":false
            },
            {
               "id":"cf5d8fed-a4c2-43aa-a983-64a3503f37ea",
               "type":null,
               "typeId":"611b26d7-4a15-4fe5-aa89-0f7f4b468329",
               "value":"Consecuencia catastrofe natural",
               "description":"Consecuencia catastrofe natural",
               "order":7,
               "disabled":false
            },
            {
               "id":"58b0239c-c653-4fc9-9850-873187bae179",
               "type":null,
               "typeId":"611b26d7-4a15-4fe5-aa89-0f7f4b468329",
               "value":"Modificaciones Solicitadas por POT",
               "description":"Modificaciones Solicitadas por POT",
               "order":8,
               "disabled":false
            },
            {
               "id":"3ddf6d0b-5d0b-4c0d-8721-4abe0fe68e26",
               "type":null,
               "typeId":"611b26d7-4a15-4fe5-aa89-0f7f4b468329",
               "value":"Mantenimiento Elemento Adicional",
               "description":"Mantenimiento Elemento Adicional",
               "order":9,
               "disabled":false
            },
            {
               "id":"cbebc91b-eefc-4774-afae-a30b93af11db",
               "type":null,
               "typeId":"611b26d7-4a15-4fe5-aa89-0f7f4b468329",
               "value":"Solicitado por entidades estatales",
               "description":"Solicitado por entidades estatales",
               "order":10,
               "disabled":false
            }
         ]
      }
   ]
   `)

export const classificationListMock = JSON.parse(`
   [
      {
         "id":"b233e378-9a53-49cd-beb4-bedec8b26548",
         "type":null,
         "typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c",
         "value":"FREC - Eventos con variación de frecuencia por fuera de rango",
         "description":"FREC - Eventos con variación de frecuencia por fuera de rango[1]",
         "order":0,
         "disabled":false
      },
      {
         "id":"17513abb-c58e-4004-a8f3-eb46b966b6bd",
         "type":null,
         "typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c",
         "value":"STN INT - Conexiones Internacionales",
         "description":"STN INT - Conexiones Internacionales[0]",
         "order":1,
         "disabled":false
      },
      {
         "id":"e60b93c1-dd16-41bc-884f-183561e0d7f7",
         "type":null,
         "typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c",
         "value":"STN > N-1 - Eventos de Red, excepto dobles circuitos",
         "description":"STN > N-1 - Eventos de Red, excepto dobles circuitos[0]",
         "order":2,
         "disabled":false
      },
      {
         "id":"a6c41ee4-666c-42a5-b687-66903ca26f13",
         "type":null,
         "typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c",
         "value":"STN N-1 - Eventos de red contingencia sencilla",
         "description":"STN N-1 - Eventos de red contingencia sencilla[0]",
         "order":3,
         "disabled":false
      },
      {
         "id":"ce972fc6-c075-4c34-aef1-afaee46908a2",
         "type":null,
         "typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c",
         "value":"STN CNG - Eventos bajo consignación",
         "description":"STN CNG - Eventos bajo consignación[1]",
         "order":4,
         "disabled":false
      },
      {
         "id":"bfd8329a-115f-4a3f-9c31-9380f6cea1ad",
         "type":null,
         "typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c",
         "value":"STN DNA ÁREA - Eventos del STN con DNA en área o Subárea",
         "description":"STN DNA ÁREA - Eventos del STN con DNA en área o Subárea[1]",
         "order":5,
         "disabled":false
      },
      {
         "id":"bc8cc560-8961-4554-9219-c0b881f98303",
         "type":null,
         "typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c",
         "value":"STR DNA ÁREA - Eventos del STR con DNA en área o Subárea",
         "description":"STR DNA ÁREA - Eventos del STR con DNA en área o Subárea[0]",
         "order":6,
         "disabled":false
      },
      {
         "id":"088d265a-b6db-4a0b-aec3-4c9305bfc3b4",
         "type":null,
         "typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c",
         "value":"EVN TEN - Eventos con variación de tensión por fuera de rango",
         "description":"EVN TEN - Eventos con variación de tensión por fuera de rango[1]",
         "order":7,
         "disabled":false
      },
      {
         "id":"cafa3cc9-d128-467b-a95f-323c9966d452",
         "type":null,
         "typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c",
         "value":"ORD - Eventos con solicitud de análisis del operador de red",
         "description":"ORD - Eventos con solicitud de análisis del operador de red[0]",
         "order":8,
         "disabled":false
      },
      {
         "id":"cba2db6b-e8e5-48b8-b8de-5017533609aa",
         "type":null,
         "typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c",
         "value":"EVN BAR - Eventos con desconexión todos los elementos de una barra",
         "description":"EVN BAR - Eventos con desconexión todos los elementos de una barra[0]",
         "order":9,
         "disabled":false
      },
      {
         "id":"fbdf91e5-723a-497f-9d88-73c90401b83d",
         "type":null,
         "typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c",
         "value":"OPE - Eventos Operativos",
         "description":"OPE - Eventos Operativos[1]",
         "order":10,
         "disabled":false
      },
      {
         "id":"e8ae4b30-bf67-424e-9e06-231e212ec40c",
         "type":null,
         "typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c",
         "value":"SOL AGNT - Eventos con solicitud de análisis del Agente",
         "description":"SOL AGNT - Eventos con solicitud de análisis del Agente[1]",
         "order":11,
         "disabled":false
      },
      {
         "id":"d0141075-89da-4c4e-a8d1-3db948ad20df",
         "type":null,
         "typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c",
         "value":"SOL CND - Eventos con solicitud de análisis del CND",
         "description":"SOL CND - Eventos con solicitud de análisis del CND[1]",
         "order":12,
         "disabled":false
      },
      {
         "id":"ca25eaf8-bed6-455e-90a9-e4ff96bd379d",
         "type":null,
         "typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c",
         "value":"STR > N-1 - Eventos de Red STR excepto dobles circuitos",
         "description":"STR > N-1 - Eventos de Red STR excepto dobles circuitos[1]",
         "order":13,
         "disabled":false
      },
      {
         "id":"fa22e224-6ea3-4669-b668-5e1204d04b2c",
         "type":null,
         "typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c",
         "value":"STR N-1 - Eventos de Red STR contingencia sencilla",
         "description":"STR N-1 - Eventos de Red STR contingencia sencilla[1]",
         "order":14,
         "disabled":false
      },
      {
         "id":"1a23203f-8b7e-48da-b06a-b8d4ae9299de",
         "type":null,
         "typeId":"0ac5afc6-5496-4e71-b669-851d5b65e72c",
         "value":"STR CNG - Eventos STR bajo consignacion",
         "description":"STR CNG - Eventos STR bajo consignacion[1]",
         "order":15,
         "disabled":false
      }
   ]
   `)

export const eventWithData = JSON.parse(`{
      "date":"11/26/2020 09:25",
      "hasDNA":true,
      "hasFrecuencyEvents":false,
      "hasVoltageEvents":false,
      "statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25",
      "eventTypeId":"4d66f919-f674-40c8-acc7-3073330f8179",
      "elementId":"Aso2110",
      "elementName":"ABONADO PUNTO A PUNTO  XM CARLOS LLERAS RPO",
      "elementSubareaName":"No Definida",
      "CANO":true,
      "CNDClassificationId":"17513abb-c58e-4004-a8f3-eb46b966b6bd",
      "causeTypeId":"77b2a5ca-79b3-45dc-ac1e-3e98136310e3",
      "description":"test"
   }`)

export const flowsMock = JSON.parse(`
   [
      {
         "flowId":"2f156575-27da-4f37-a00d-08d89574626f",
         "flowStatusId":"82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
         "flowStatusName":"En Ejecución",
         "startDate":"2020-12-01T15:00:00",
         "endDate":"2020-12-01T15:00:00",
         "consecutive":"M0003455",
         "description":"",
         "statusType":{
            "id":"82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
            "type":null,
            "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
            "value":"En Ejecución",
            "description":"En Ejecución",
            "order":3,
            "disabled":false
         },
         "classColor":"maneuver-inaction"
      },
      {
         "flowId":"c26f8e42-5712-4c73-ad9d-08d897a05fd3",
         "flowStatusId":"ac652d90-474a-49c2-ac66-70d158202f25",
         "flowStatusName":"Creada",
         "startDate":"2020-12-01T15:00:00",
         "endDate":"2020-12-01T15:00:00",
         "consecutive":"M0003470",
         "description":null,
         "statusType":{
            "id":"ac652d90-474a-49c2-ac66-70d158202f25",
            "type":null,
            "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
            "value":"Creada",
            "description":"Creada",
            "order":1,
            "disabled":false
         },
         "classColor":"maneuver-create"
      },
      {
         "flowId":"1ce24f5e-32b1-488e-ad9e-08d897a05fd3",
         "flowStatusId":"ac652d90-474a-49c2-ac66-70d158202f25",
         "flowStatusName":"Creada",
         "startDate":"2020-12-01T15:00:00",
         "endDate":"2020-12-01T15:00:00",
         "consecutive":"M0003471",
         "description":null,
         "statusType":{
            "id":"ac652d90-474a-49c2-ac66-70d158202f25",
            "type":null,
            "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
            "value":"Creada",
            "description":"Creada",
            "order":1,
            "disabled":false
         },
         "classColor":"maneuver-create"
      },
      {
         "flowId":"b3a4f088-647e-4f07-ad9f-08d897a05fd3",
         "flowStatusId":"ac652d90-474a-49c2-ac66-70d158202f25",
         "flowStatusName":"Creada",
         "startDate":"2020-12-01T15:00:00",
         "endDate":"2020-12-01T15:00:00",
         "consecutive":"M0003472",
         "description":"",
         "statusType":{
            "id":"ac652d90-474a-49c2-ac66-70d158202f25",
            "type":null,
            "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
            "value":"Creada",
            "description":"Creada",
            "order":1,
            "disabled":false
         },
         "classColor":"maneuver-create"
      },
      {
         "flowId":"b35b14b1-2795-4dd6-ada0-08d897a05fd3",
         "flowStatusId":"ac652d90-474a-49c2-ac66-70d158202f25",
         "flowStatusName":"Creada",
         "startDate":"2020-12-01T15:00:00",
         "endDate":"2020-12-01T15:00:00",
         "consecutive":"M0003473",
         "description":null,
         "statusType":{
            "id":"ac652d90-474a-49c2-ac66-70d158202f25",
            "type":null,
            "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
            "value":"Creada",
            "description":"Creada",
            "order":1,
            "disabled":false
         },
         "classColor":"maneuver-create"
      }
   ]
   `)

export const modalFlowDataMock = JSON.parse(`
   [
      {
         "id":"f08b47e4-8d5a-4f9d-83e0-08d8962c15bb",
         "eventTypeId":"cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
         "consecutive":"E0001891",
         "date":"2020-12-01T15:00:00",
         "statusTypeId":"eca63cb3-0f3d-43b8-a388-8851766ceef6",
         "elementId":"Aso2110",
         "elementName":"ABONADO PUNTO A PUNTO  XM CARLOS LLERAS RPO",
         "elementSubareaName":"No Definida",
         "causeTypeId":"40c8c666-b3e8-4b31-96de-94da4060d02a",
         "description":null,
         "eventType":{
            "id":"cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
            "type":null,
            "typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc",
            "value":"Evento red de transporte",
            "description":"Evento red de transporte",
            "order":2,
            "disabled":false
         },
         "statusType":{
            "id":"eca63cb3-0f3d-43b8-a388-8851766ceef6",
            "type":null,
            "typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
            "value":"En ejecución",
            "description":"Evento En ejecución",
            "order":2,
            "disabled":false
         },
         "causeType":{
            "id":"40c8c666-b3e8-4b31-96de-94da4060d02a",
            "type":null,
            "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
            "value":"Alta vegetacion",
            "description":"Alta vegetacion",
            "order":0,
            "disabled":false
         },
         "cndClassificationId":"b233e378-9a53-49cd-beb4-bedec8b26548",
         "cndClassification":null,
         "cano":null,
         "hasDNA":false,
         "hasFrecuencyEvents":false,
         "hasVoltageEvents":false,
         "flowIds":[
            "2f156575-27da-4f37-a00d-08d89574626f",
            "c26f8e42-5712-4c73-ad9d-08d897a05fd3",
            "1ce24f5e-32b1-488e-ad9e-08d897a05fd3",
            "b3a4f088-647e-4f07-ad9f-08d897a05fd3",
            "b35b14b1-2795-4dd6-ada0-08d897a05fd3"
         ],
         "flows":[
            {
               "flowId":"2f156575-27da-4f37-a00d-08d89574626f",
               "flowStatusId":"82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
               "flowStatusName":"En Ejecución",
               "startDate":"2020-12-01T15:00:00",
               "endDate":"2020-12-01T15:00:00",
               "consecutive":"M0003455",
               "description":"",
               "statusType":{
                  "id":"82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
                  "type":null,
                  "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
                  "value":"En Ejecución",
                  "description":"En Ejecución",
                  "order":3,
                  "disabled":false
               },
               "classColor":"maneuver-inaction"
            },
            {
               "flowId":"c26f8e42-5712-4c73-ad9d-08d897a05fd3",
               "flowStatusId":"ac652d90-474a-49c2-ac66-70d158202f25",
               "flowStatusName":"Creada",
               "startDate":"2020-12-01T15:00:00",
               "endDate":"2020-12-01T15:00:00",
               "consecutive":"M0003470",
               "description":null,
               "statusType":{
                  "id":"ac652d90-474a-49c2-ac66-70d158202f25",
                  "type":null,
                  "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
                  "value":"Creada",
                  "description":"Creada",
                  "order":1,
                  "disabled":false
               },
               "classColor":"maneuver-create"
            },
            {
               "flowId":"1ce24f5e-32b1-488e-ad9e-08d897a05fd3",
               "flowStatusId":"ac652d90-474a-49c2-ac66-70d158202f25",
               "flowStatusName":"Creada",
               "startDate":"2020-12-01T15:00:00",
               "endDate":"2020-12-01T15:00:00",
               "consecutive":"M0003471",
               "description":null,
               "statusType":{
                  "id":"ac652d90-474a-49c2-ac66-70d158202f25",
                  "type":null,
                  "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
                  "value":"Creada",
                  "description":"Creada",
                  "order":1,
                  "disabled":false
               },
               "classColor":"maneuver-create"
            },
            {
               "flowId":"b3a4f088-647e-4f07-ad9f-08d897a05fd3",
               "flowStatusId":"ac652d90-474a-49c2-ac66-70d158202f25",
               "flowStatusName":"Creada",
               "startDate":"2020-12-01T15:00:00",
               "endDate":"2020-12-01T15:00:00",
               "consecutive":"M0003472",
               "description":"",
               "statusType":{
                  "id":"ac652d90-474a-49c2-ac66-70d158202f25",
                  "type":null,
                  "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
                  "value":"Creada",
                  "description":"Creada",
                  "order":1,
                  "disabled":false
               },
               "classColor":"maneuver-create"
            },
            {
               "flowId":"b35b14b1-2795-4dd6-ada0-08d897a05fd3",
               "flowStatusId":"ac652d90-474a-49c2-ac66-70d158202f25",
               "flowStatusName":"Creada",
               "startDate":"2020-12-01T15:00:00",
               "endDate":"2020-12-01T15:00:00",
               "consecutive":"M0003473",
               "description":null,
               "statusType":{
                  "id":"ac652d90-474a-49c2-ac66-70d158202f25",
                  "type":null,
                  "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
                  "value":"Creada",
                  "description":"Creada",
                  "order":1,
                  "disabled":false
               },
               "classColor":"maneuver-create"
            }
         ],
         "element":{
            "id":"Aso2110",
            "code":null,
            "name":"ABONADO PUNTO A PUNTO  XM CARLOS LLERAS RPO",
            "system":"Otros Equipos",
            "typeId":"AsociadoCND",
            "subareaId":"",
            "subareaName":"No Definida",
            "substations":"SEDE ISA",
            "substationList":[
               {
                  "id":"Sub0347",
                  "name":"SEDE ISA"
               }
            ],
            "companyId":"Cia0296",
            "companyName":"XM S.A E.S.P",
            "companyShortName":"XM"
         },
         "elementObject":{
            "id":"Aso2110",
            "name":"ABONADO PUNTO A PUNTO  XM CARLOS LLERAS RPO",
            "subareaName":"No Definida"
         },
         "infoAditional":{
            "description":null
         }
      }
   ]
   `)

export const dataFlowMock: FlowModel = JSON.parse(`
   {
      "index":"0",
      "id":"f08b47e4-8d5a-4f9d-83e0-08d8962c15bb",
      "eventTypeId":"cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
      "consecutive":"E0001891",
      "date":"2020-12-01T15:00:00",
      "statusTypeId":"eca63cb3-0f3d-43b8-a388-8851766ceef6",
      "elementId":"Aso2110",
      "elementName":"ABONADO PUNTO A PUNTO  XM CARLOS LLERAS RPO",
      "elementSubareaName":"No Definida",
      "causeTypeId":"40c8c666-b3e8-4b31-96de-94da4060d02a",
      "description":null,
      "eventType":{
         "id":"cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
         "type":null,
         "typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc",
         "value":"Evento red de transporte",
         "description":"Evento red de transporte",
         "order":2,
         "disabled":false
      },
      "statusType":{
         "id":"eca63cb3-0f3d-43b8-a388-8851766ceef6",
         "type":null,
         "typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
         "value":"En ejecución",
         "description":"Evento En ejecución",
         "order":2,
         "disabled":false
      },
      "causeType":{
         "id":"40c8c666-b3e8-4b31-96de-94da4060d02a",
         "type":null,
         "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
         "value":"Alta vegetacion",
         "description":"Alta vegetacion",
         "order":0,
         "disabled":false
      },
      "cndClassificationId":"b233e378-9a53-49cd-beb4-bedec8b26548",
      "cndClassification":null,
      "cano":null,
      "hasDNA":false,
      "hasFrecuencyEvents":false,
      "hasVoltageEvents":false,
      "flowIds":[
         "2f156575-27da-4f37-a00d-08d89574626f"
      ],
      "flows":[
         {
            "flowId":"2f156575-27da-4f37-a00d-08d89574626f",
            "flowStatusId":"82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
            "flowStatusName":"En Ejecución",
            "startDate":"2020-12-01T15:00:00",
            "endDate":"2020-12-01T15:00:00",
            "consecutive":"M0003455",
            "description":"",
            "statusType":{
               "id":"82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
               "type":null,
               "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value":"En Ejecución",
               "description":"En Ejecución",
               "order":3,
               "disabled":false
            },
            "classColor":"maneuver-inaction"
         }
      ],
      "element":null,
      "elementObject":{
         "id":"Aso2110",
         "name":"ABONADO PUNTO A PUNTO  XM CARLOS LLERAS RPO",
         "subareaName":"No Definida"
      },
      "infoAditional":{
         "description":null
      }
   }
   `)

export const flowToSaveMock: FlowModel = JSON.parse(`
   {
      "consignmentId":"E0001891",
      "startDate":"12/01/2020 15:00",
      "endDate":"12/01/2020 15:00",
      "eventId":"f08b47e4-8d5a-4f9d-83e0-08d8962c15bb",
      "flowTypeId":"52439E58-84BB-437E-A463-2D533F645345",
      "statusTypeId":"ac652d90-474a-49c2-ac66-70d158202f25",
      "realStartDate":null,
      "realEndDate":null,
      "actions":[
         
      ]
   }
   `)

export const eventsMock: Array<EventsModel> = JSON.parse(`
[
   {
      "id":"f08b47e4-8d5a-4f9d-83e0-08d8962c15bb",
      "eventTypeId":"cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
      "consecutive":"E0001891",
      "date":"2020-12-01T15:00:00",
      "statusTypeId":"eca63cb3-0f3d-43b8-a388-8851766ceef6",
      "elementId":"Aso2110",
      "elementName":"ABONADO PUNTO A PUNTO  XM CARLOS LLERAS RPO",
      "elementSubareaName":"No Definida",
      "causeTypeId":"40c8c666-b3e8-4b31-96de-94da4060d02a",
      "description":null,
      "eventType":{
         "id":"cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
         "type":null,
         "typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc",
         "value":"Evento red de transporte",
         "description":"Evento red de transporte",
         "order":2,
         "disabled":false
      },
      "statusType":{
         "id":"eca63cb3-0f3d-43b8-a388-8851766ceef6",
         "type":null,
         "typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
         "value":"En ejecución",
         "description":"Evento En ejecución",
         "order":2,
         "disabled":false
      },
      "causeType":{
         "id":"40c8c666-b3e8-4b31-96de-94da4060d02a",
         "type":null,
         "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
         "value":"Alta vegetacion",
         "description":"Alta vegetacion",
         "order":0,
         "disabled":false
      },
      "cndClassificationId":"b233e378-9a53-49cd-beb4-bedec8b26548",
      "cndClassification":null,
      "cano":null,
      "hasDNA":false,
      "hasFrecuencyEvents":false,
      "hasVoltageEvents":false,
      "flowIds":[
         "2f156575-27da-4f37-a00d-08d89574626f",
         "c26f8e42-5712-4c73-ad9d-08d897a05fd3",
         "1ce24f5e-32b1-488e-ad9e-08d897a05fd3",
         "b3a4f088-647e-4f07-ad9f-08d897a05fd3",
         "b35b14b1-2795-4dd6-ada0-08d897a05fd3",
         "d151016a-a4cd-42f3-ada1-08d897a05fd3",
         "e771b02b-525d-435a-ada2-08d897a05fd3",
         "ee2f2dae-9d84-4c64-ada3-08d897a05fd3",
         "f358c98b-3b19-480c-ada6-08d897a05fd3",
         "26874541-6567-48df-ada7-08d897a05fd3",
         "a955e679-291f-4cff-9570-08d89ac0d648"
      ],
      "flows":[
         {
            "flowId":"2f156575-27da-4f37-a00d-08d89574626f",
            "flowStatusId":"82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
            "flowStatusName":"En Ejecución",
            "startDate":"2020-12-01T15:00:00",
            "endDate":"2020-12-01T15:00:00",
            "consecutive":"M0003455",
            "description":"",
            "statusType":{
               "id":"82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
               "type":null,
               "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value":"En Ejecución",
               "description":"En Ejecución",
               "order":3,
               "disabled":false
            }
         },
         {
            "flowId":"c26f8e42-5712-4c73-ad9d-08d897a05fd3",
            "flowStatusId":"ac652d90-474a-49c2-ac66-70d158202f25",
            "flowStatusName":"Creada",
            "startDate":"2020-12-01T15:00:00",
            "endDate":"2020-12-01T15:00:00",
            "consecutive":"M0003470",
            "description":null,
            "statusType":{
               "id":"ac652d90-474a-49c2-ac66-70d158202f25",
               "type":null,
               "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value":"Creada",
               "description":"Creada",
               "order":1,
               "disabled":false
            }
         },
         {
            "flowId":"1ce24f5e-32b1-488e-ad9e-08d897a05fd3",
            "flowStatusId":"ac652d90-474a-49c2-ac66-70d158202f25",
            "flowStatusName":"Creada",
            "startDate":"2020-12-01T15:00:00",
            "endDate":"2020-12-01T15:00:00",
            "consecutive":"M0003471",
            "description":null,
            "statusType":{
               "id":"ac652d90-474a-49c2-ac66-70d158202f25",
               "type":null,
               "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value":"Creada",
               "description":"Creada",
               "order":1,
               "disabled":false
            }
         },
         {
            "flowId":"b3a4f088-647e-4f07-ad9f-08d897a05fd3",
            "flowStatusId":"ac652d90-474a-49c2-ac66-70d158202f25",
            "flowStatusName":"Creada",
            "startDate":"2020-12-01T15:00:00",
            "endDate":"2020-12-01T15:00:00",
            "consecutive":"M0003472",
            "description":"texto prueba texto pruebatexto pruebatexto pruebat",
            "statusType":{
               "id":"ac652d90-474a-49c2-ac66-70d158202f25",
               "type":null,
               "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value":"Creada",
               "description":"Creada",
               "order":1,
               "disabled":false
            }
         },
         {
            "flowId":"b35b14b1-2795-4dd6-ada0-08d897a05fd3",
            "flowStatusId":"ac652d90-474a-49c2-ac66-70d158202f25",
            "flowStatusName":"Creada",
            "startDate":"2020-12-01T15:00:00",
            "endDate":"2020-12-01T15:00:00",
            "consecutive":"M0003473",
            "description":null,
            "statusType":{
               "id":"ac652d90-474a-49c2-ac66-70d158202f25",
               "type":null,
               "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value":"Creada",
               "description":"Creada",
               "order":1,
               "disabled":false
            }
         },
         {
            "flowId":"d151016a-a4cd-42f3-ada1-08d897a05fd3",
            "flowStatusId":"ac652d90-474a-49c2-ac66-70d158202f25",
            "flowStatusName":"Creada",
            "startDate":"2020-12-01T15:00:00",
            "endDate":"2020-12-01T15:00:00",
            "consecutive":"M0003474",
            "description":null,
            "statusType":{
               "id":"ac652d90-474a-49c2-ac66-70d158202f25",
               "type":null,
               "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value":"Creada",
               "description":"Creada",
               "order":1,
               "disabled":false
            }
         },
         {
            "flowId":"e771b02b-525d-435a-ada2-08d897a05fd3",
            "flowStatusId":"224b989e-3eec-4c2b-9178-548ec15b60dd",
            "flowStatusName":"Finalizada",
            "startDate":"2020-12-01T15:00:00",
            "endDate":"2020-12-01T15:00:00",
            "consecutive":"M0003475",
            "description":"",
            "statusType":{
               "id":"224b989e-3eec-4c2b-9178-548ec15b60dd",
               "type":null,
               "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value":"Finalizada",
               "description":"Finalizada",
               "order":6,
               "disabled":false
            }
         },
         {
            "flowId":"ee2f2dae-9d84-4c64-ada3-08d897a05fd3",
            "flowStatusId":"ac652d90-474a-49c2-ac66-70d158202f25",
            "flowStatusName":"Creada",
            "startDate":"2020-12-01T15:00:00",
            "endDate":"2020-12-01T15:00:00",
            "consecutive":"M0003476",
            "description":null,
            "statusType":{
               "id":"ac652d90-474a-49c2-ac66-70d158202f25",
               "type":null,
               "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value":"Creada",
               "description":"Creada",
               "order":1,
               "disabled":false
            }
         },
         {
            "flowId":"f358c98b-3b19-480c-ada6-08d897a05fd3",
            "flowStatusId":"ac652d90-474a-49c2-ac66-70d158202f25",
            "flowStatusName":"Creada",
            "startDate":"2020-12-01T15:00:00",
            "endDate":"2020-12-01T15:00:00",
            "consecutive":"M0003479",
            "description":"",
            "statusType":{
               "id":"ac652d90-474a-49c2-ac66-70d158202f25",
               "type":null,
               "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value":"Creada",
               "description":"Creada",
               "order":1,
               "disabled":false
            }
         },
         {
            "flowId":"26874541-6567-48df-ada7-08d897a05fd3",
            "flowStatusId":"ac652d90-474a-49c2-ac66-70d158202f25",
            "flowStatusName":"Creada",
            "startDate":"2020-12-01T15:00:00",
            "endDate":"2020-12-01T15:00:00",
            "consecutive":"M0003480",
            "description":"",
            "statusType":{
               "id":"ac652d90-474a-49c2-ac66-70d158202f25",
               "type":null,
               "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value":"Creada",
               "description":"Creada",
               "order":1,
               "disabled":false
            }
         },
         {
            "flowId":"a955e679-291f-4cff-9570-08d89ac0d648",
            "flowStatusId":"ac652d90-474a-49c2-ac66-70d158202f25",
            "flowStatusName":"Creada",
            "startDate":"2020-12-01T15:00:00",
            "endDate":"2020-12-01T15:00:00",
            "consecutive":"M0003481",
            "description":null,
            "statusType":{
               "id":"ac652d90-474a-49c2-ac66-70d158202f25",
               "type":null,
               "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value":"Creada",
               "description":"Creada",
               "order":1,
               "disabled":false
            }
         }
      ],
      "element":{
         "id":"Aso2110",
         "code":null,
         "name":"ABONADO PUNTO A PUNTO  XM CARLOS LLERAS RPO",
         "system":"Otros Equipos",
         "typeId":"AsociadoCND",
         "subareaId":"",
         "subareaName":"No Definida",
         "substations":"SEDE ISA",
         "substationList":[
            {
               "id":"Sub0347",
               "name":"SEDE ISA"
            }
         ],
         "companyId":"Cia0296",
         "companyName":"XM S.A E.S.P",
         "companyShortName":"XM"
      }
   }
]
`)

export const flowsEventMock: Array<any> = JSON.parse(`
[
   {
      "flows":[
         {
            "flowId":"2f156575-27da-4f37-a00d-08d89574626f",
            "flowStatusId":"82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
            "flowStatusName":"En Ejecución",
            "startDate":"2020-12-01T15:00:00",
            "endDate":"2020-12-01T15:00:00",
            "consecutive":"M0003455",
            "description":"",
            "statusType":{
               "id":"82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
               "type":null,
               "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value":"En Ejecución",
               "description":"En Ejecución",
               "order":3,
               "disabled":false
            }
         },
         {
            "flowId":"c26f8e42-5712-4c73-ad9d-08d897a05fd3",
            "flowStatusId":"ac652d90-474a-49c2-ac66-70d158202f25",
            "flowStatusName":"Creada",
            "startDate":"2020-12-01T15:00:00",
            "endDate":"2020-12-01T15:00:00",
            "consecutive":"M0003470",
            "description":null,
            "statusType":{
               "id":"ac652d90-474a-49c2-ac66-70d158202f25",
               "type":null,
               "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value":"Creada",
               "description":"Creada",
               "order":1,
               "disabled":false
            }
         },
         {
            "flowId":"1ce24f5e-32b1-488e-ad9e-08d897a05fd3",
            "flowStatusId":"ac652d90-474a-49c2-ac66-70d158202f25",
            "flowStatusName":"Creada",
            "startDate":"2020-12-01T15:00:00",
            "endDate":"2020-12-01T15:00:00",
            "consecutive":"M0003471",
            "description":null,
            "statusType":{
               "id":"ac652d90-474a-49c2-ac66-70d158202f25",
               "type":null,
               "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value":"Creada",
               "description":"Creada",
               "order":1,
               "disabled":false
            }
         },
         {
            "flowId":"b3a4f088-647e-4f07-ad9f-08d897a05fd3",
            "flowStatusId":"ac652d90-474a-49c2-ac66-70d158202f25",
            "flowStatusName":"Creada",
            "startDate":"2020-12-01T15:00:00",
            "endDate":"2020-12-01T15:00:00",
            "consecutive":"M0003472",
            "description":"texto prueba texto pruebatexto pruebatexto pruebat",
            "statusType":{
               "id":"ac652d90-474a-49c2-ac66-70d158202f25",
               "type":null,
               "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value":"Creada",
               "description":"Creada",
               "order":1,
               "disabled":false
            }
         },
         {
            "flowId":"b35b14b1-2795-4dd6-ada0-08d897a05fd3",
            "flowStatusId":"ac652d90-474a-49c2-ac66-70d158202f25",
            "flowStatusName":"Creada",
            "startDate":"2020-12-01T15:00:00",
            "endDate":"2020-12-01T15:00:00",
            "consecutive":"M0003473",
            "description":null,
            "statusType":{
               "id":"ac652d90-474a-49c2-ac66-70d158202f25",
               "type":null,
               "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value":"Creada",
               "description":"Creada",
               "order":1,
               "disabled":false
            }
         },
         {
            "flowId":"d151016a-a4cd-42f3-ada1-08d897a05fd3",
            "flowStatusId":"ac652d90-474a-49c2-ac66-70d158202f25",
            "flowStatusName":"Creada",
            "startDate":"2020-12-01T15:00:00",
            "endDate":"2020-12-01T15:00:00",
            "consecutive":"M0003474",
            "description":null,
            "statusType":{
               "id":"ac652d90-474a-49c2-ac66-70d158202f25",
               "type":null,
               "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value":"Creada",
               "description":"Creada",
               "order":1,
               "disabled":false
            }
         },
         {
            "flowId":"e771b02b-525d-435a-ada2-08d897a05fd3",
            "flowStatusId":"224b989e-3eec-4c2b-9178-548ec15b60dd",
            "flowStatusName":"Finalizada",
            "startDate":"2020-12-01T15:00:00",
            "endDate":"2020-12-01T15:00:00",
            "consecutive":"M0003475",
            "description":"",
            "statusType":{
               "id":"224b989e-3eec-4c2b-9178-548ec15b60dd",
               "type":null,
               "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value":"Finalizada",
               "description":"Finalizada",
               "order":6,
               "disabled":false
            }
         },
         {
            "flowId":"ee2f2dae-9d84-4c64-ada3-08d897a05fd3",
            "flowStatusId":"ac652d90-474a-49c2-ac66-70d158202f25",
            "flowStatusName":"Creada",
            "startDate":"2020-12-01T15:00:00",
            "endDate":"2020-12-01T15:00:00",
            "consecutive":"M0003476",
            "description":null,
            "statusType":{
               "id":"ac652d90-474a-49c2-ac66-70d158202f25",
               "type":null,
               "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value":"Creada",
               "description":"Creada",
               "order":1,
               "disabled":false
            }
         },
         {
            "flowId":"f358c98b-3b19-480c-ada6-08d897a05fd3",
            "flowStatusId":"ac652d90-474a-49c2-ac66-70d158202f25",
            "flowStatusName":"Creada",
            "startDate":"2020-12-01T15:00:00",
            "endDate":"2020-12-01T15:00:00",
            "consecutive":"M0003479",
            "description":"",
            "statusType":{
               "id":"ac652d90-474a-49c2-ac66-70d158202f25",
               "type":null,
               "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value":"Creada",
               "description":"Creada",
               "order":1,
               "disabled":false
            }
         },
         {
            "flowId":"26874541-6567-48df-ada7-08d897a05fd3",
            "flowStatusId":"ac652d90-474a-49c2-ac66-70d158202f25",
            "flowStatusName":"Creada",
            "startDate":"2020-12-01T15:00:00",
            "endDate":"2020-12-01T15:00:00",
            "consecutive":"M0003480",
            "description":"",
            "statusType":{
               "id":"ac652d90-474a-49c2-ac66-70d158202f25",
               "type":null,
               "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value":"Creada",
               "description":"Creada",
               "order":1,
               "disabled":false
            }
         },
         {
            "flowId":"a955e679-291f-4cff-9570-08d89ac0d648",
            "flowStatusId":"ac652d90-474a-49c2-ac66-70d158202f25",
            "flowStatusName":"Creada",
            "startDate":"2020-12-01T15:00:00",
            "endDate":"2020-12-01T15:00:00",
            "consecutive":"M0003481",
            "description":null,
            "statusType":{
               "id":"ac652d90-474a-49c2-ac66-70d158202f25",
               "type":null,
               "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value":"Creada",
               "description":"Creada",
               "order":1,
               "disabled":false
            }
         }
      ]
   }
]
`)

export const rowSelectedMock: Array<any> = JSON.parse(`
[
   {
      "id":"3a79ebde-19ba-428d-2e1c-08d89ae7c65a",
      "eventTypeId":"cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
      "consecutive":"E0001907",
      "date":"2020-12-07T14:41:00",
      "statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25",
      "elementId":null,
      "elementName":null,
      "elementSubareaName":null,
      "causeTypeId":"40c8c666-b3e8-4b31-96de-94da4060d02a",
      "description":null,
      "eventType":{
         "id":"cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
         "type":null,
         "typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc",
         "value":"Evento red de transporte",
         "description":"Evento red de transporte",
         "order":2,
         "disabled":false
      },
      "statusType":{
         "id":"47c1e6db-6432-4f07-a415-933094b8fb25",
         "type":null,
         "typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
         "value":"Creado",
         "description":"Evento Creado",
         "order":1,
         "disabled":false
      },
      "causeType":{
         "id":"40c8c666-b3e8-4b31-96de-94da4060d02a",
         "type":null,
         "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
         "value":"Alta vegetacion",
         "description":"Alta vegetacion",
         "order":0,
         "disabled":false
      },
      "cndClassificationId":null,
      "cndClassification":null,
      "cano":null,
      "hasDNA":false,
      "hasFrecuencyEvents":false,
      "hasVoltageEvents":false,
      "flowIds":[
         
      ],
      "flows":[
         
      ],
      "element":null,
      "elementObject":{
         "id":null,
         "name":null,
         "subareaName":null
      },
      "infoAditional":{
         "description":null
      }
   },
   {
      "id":"0079ebde-19ba-428d-2e1c-08d89ae7c65a",
      "eventTypeId":"cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
      "consecutive":"E0001907",
      "date":"2020-12-07T14:41:00",
      "statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25",
      "elementId":null,
      "elementName":null,
      "elementSubareaName":null,
      "causeTypeId":"40c8c666-b3e8-4b31-96de-94da4060d02a",
      "description":null,
      "eventType":{
         "id":"cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
         "type":null,
         "typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc",
         "value":"Evento red de transporte",
         "description":"Evento red de transporte",
         "order":2,
         "disabled":false
      },
      "statusType":{
         "id":"47c1e6db-6432-4f07-a415-933094b8fb25",
         "type":null,
         "typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
         "value":"Creado",
         "description":"Evento Creado",
         "order":1,
         "disabled":false
      },
      "causeType":{
         "id":"40c8c666-b3e8-4b31-96de-94da4060d02a",
         "type":null,
         "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
         "value":"Alta vegetacion",
         "description":"Alta vegetacion",
         "order":0,
         "disabled":false
      },
      "cndClassificationId":null,
      "cndClassification":null,
      "cano":null,
      "hasDNA":false,
      "hasFrecuencyEvents":false,
      "hasVoltageEvents":false,
      "flowIds":[
         
      ],
      "flows":[
         
      ],
      "element":null,
      "elementObject":{
         "id":null,
         "name":null,
         "subareaName":null
      },
      "infoAditional":{
         "description":null
      }
   }
]
`)

export const argRowSelectedMock = JSON.parse(`
{
   "data":{
      "id":"3a79ebde-19ba-428d-2e1c-08d89ae7c65a",
      "eventTypeId":"cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
      "consecutive":"E0001907",
      "date":"2020-12-07T14:41:00",
      "statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25",
      "elementId":null,
      "elementName":null,
      "elementSubareaName":null,
      "causeTypeId":"40c8c666-b3e8-4b31-96de-94da4060d02a",
      "description":null,
      "eventType":{
         "id":"cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
         "type":null,
         "typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc",
         "value":"Evento red de transporte",
         "description":"Evento red de transporte",
         "order":2,
         "disabled":false
      },
      "statusType":{
         "id":"47c1e6db-6432-4f07-a415-933094b8fb25",
         "type":null,
         "typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
         "value":"Creado",
         "description":"Evento Creado",
         "order":1,
         "disabled":false
      },
      "causeType":{
         "id":"40c8c666-b3e8-4b31-96de-94da4060d02a",
         "type":null,
         "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
         "value":"Alta vegetacion",
         "description":"Alta vegetacion",
         "order":0,
         "disabled":false
      },
      "cndClassificationId":null,
      "cndClassification":null,
      "cano":null,
      "hasDNA":false,
      "hasFrecuencyEvents":false,
      "hasVoltageEvents":false,
      "flowIds":[
         
      ],
      "flows":[
         
      ],
      "element":null,
      "elementObject":{
         "id":null,
         "name":null,
         "subareaName":null
      },
      "infoAditional":{
         "description":null
      }
   },
   "rowIndex":0,
   "row":{
      
   },
   "target":{
      
   },
   "foreignKeyData":{
      
   },
   "name":"rowSelected"
}
`)

export const argRowDeselectedMock = JSON.parse(`
{
   "rowIndex":[
      0
   ],
   "data":[
      {
         "id":"3a79ebde-19ba-428d-2e1c-08d89ae7c65a",
         "eventTypeId":"cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
         "consecutive":"E0001907",
         "date":"2020-12-07T14:41:00",
         "statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25",
         "elementId":null,
         "elementName":null,
         "elementSubareaName":null,
         "causeTypeId":"40c8c666-b3e8-4b31-96de-94da4060d02a",
         "description":null,
         "eventType":{
            "id":"cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
            "type":null,
            "typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc",
            "value":"Evento red de transporte",
            "description":"Evento red de transporte",
            "order":2,
            "disabled":false
         },
         "statusType":{
            "id":"47c1e6db-6432-4f07-a415-933094b8fb25",
            "type":null,
            "typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
            "value":"Creado",
            "description":"Evento Creado",
            "order":1,
            "disabled":false
         },
         "causeType":{
            "id":"40c8c666-b3e8-4b31-96de-94da4060d02a",
            "type":null,
            "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
            "value":"Alta vegetacion",
            "description":"Alta vegetacion",
            "order":0,
            "disabled":false
         },
         "cndClassificationId":null,
         "cndClassification":null,
         "cano":null,
         "hasDNA":false,
         "hasFrecuencyEvents":false,
         "hasVoltageEvents":false,
         "flowIds":[
            
         ],
         "flows":[
            
         ],
         "element":null,
         "elementObject":{
            "id":null,
            "name":null,
            "subareaName":null
         },
         "infoAditional":{
            "description":null
         }
      }
   ],
   "row":[
      {
         
      }
   ],
   "foreignKeyData":[
      {
         
      }
   ],
   "cancel":false,
   "target":{
      
   },
   "isInteracted":true,
   "name":"rowDeselected"
}
`)

export const argActionCompleteMock = JSON.parse(`
{
   "dialog":{"width":null},
   "requestType":"beginEdit",
   "rowData":{
      "id":"f08b47e4-8d5a-4f9d-83e0-08d8962c15bb",
      "eventTypeId":"cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
      "consecutive":"E0001891",
      "date":"12/01/2020 15:00",
      "statusTypeId":"eca63cb3-0f3d-43b8-a388-8851766ceef6",
      "elementId":"Aso2110",
      "elementName":"ABONADO PUNTO A PUNTO  XM CARLOS LLERAS RPO",
      "elementSubareaName":"No Definida",
      "causeTypeId":"40c8c666-b3e8-4b31-96de-94da4060d02a",
      "description":null,
      "eventType":{
         "id":"cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
         "type":null,
         "typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc",
         "value":"Evento red de transporte",
         "description":"Evento red de transporte",
         "order":2,
         "disabled":false
      },
      "statusType":{
         "id":"eca63cb3-0f3d-43b8-a388-8851766ceef6",
         "type":null,
         "typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
         "value":"En ejecución",
         "description":"Evento En ejecución",
         "order":2,
         "disabled":false
      },
      "causeType":{
         "id":"40c8c666-b3e8-4b31-96de-94da4060d02a",
         "type":null,
         "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
         "value":"Alta vegetacion",
         "description":"Alta vegetacion",
         "order":0,
         "disabled":false
      },
      "cndClassificationId":"b233e378-9a53-49cd-beb4-bedec8b26548",
      "cndClassification":null,
      "cano":null,
      "hasDNA":false,
      "hasFrecuencyEvents":false,
      "hasVoltageEvents":false,
      "flowIds":[
         "2f156575-27da-4f37-a00d-08d89574626f"
      ],
      "flows":[
         {
            "flowId":"2f156575-27da-4f37-a00d-08d89574626f",
            "flowStatusId":"82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
            "flowStatusName":"En Ejecución",
            "startDate":"2020-12-01T15:00:00",
            "endDate":"2020-12-01T15:00:00",
            "consecutive":"M0003455",
            "description":"",
            "statusType":{
               "id":"82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
               "type":null,
               "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value":"En Ejecución",
               "description":"En Ejecución",
               "order":3,
               "disabled":false
            },
            "classColor":"maneuver-inaction"
         }
      ],
      "element":null,
      "elementObject":{
         "id":"Aso2110",
         "name":"ABONADO PUNTO A PUNTO  XM CARLOS LLERAS RPO",
         "subareaName":"No Definida"
      },
      "infoAditional":{
         "description":null
      }
   }
}
`)

export const dataAfterListSecuencesMock = JSON.parse(`
[
   {
      "id":"3a79ebde-19ba-428d-2e1c-08d89ae7c65a",
      "eventTypeId":"cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
      "consecutive":"E0001907",
      "date":"2020-12-07T14:41:00",
      "statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25",
      "elementId":null,
      "elementName":null,
      "elementSubareaName":null,
      "causeTypeId":"40c8c666-b3e8-4b31-96de-94da4060d02a",
      "description":null,
      "eventType":{
         "id":"cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
         "type":null,
         "typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc",
         "value":"Evento red de transporte",
         "description":"Evento red de transporte",
         "order":2,
         "disabled":false
      },
      "statusType":{
         "id":"47c1e6db-6432-4f07-a415-933094b8fb25",
         "type":null,
         "typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
         "value":"Creado",
         "description":"Evento Creado",
         "order":1,
         "disabled":false
      },
      "causeType":{
         "id":"40c8c666-b3e8-4b31-96de-94da4060d02a",
         "type":null,
         "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
         "value":"Alta vegetacion",
         "description":"Alta vegetacion",
         "order":0,
         "disabled":false
      },
      "cndClassificationId":null,
      "cndClassification":null,
      "cano":null,
      "hasDNA":false,
      "hasFrecuencyEvents":false,
      "hasVoltageEvents":false,
      "flowIds":[
         
      ],
      "flows":[
         
      ],
      "element":null,
      "elementObject":{
         "id":null,
         "name":null,
         "subareaName":null
      },
      "infoAditional":{
         "description":null
      }
   },
   {
      "id":"f08b47e4-8d5a-4f9d-83e0-08d8962c15bb",
      "eventTypeId":"cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
      "consecutive":"E0001891",
      "date":"2020-12-01T15:00:00",
      "statusTypeId":"eca63cb3-0f3d-43b8-a388-8851766ceef6",
      "elementId":"Aso2110",
      "elementName":"ABONADO PUNTO A PUNTO  XM CARLOS LLERAS RPO",
      "elementSubareaName":"No Definida",
      "causeTypeId":"40c8c666-b3e8-4b31-96de-94da4060d02a",
      "description":null,
      "eventType":{
         "id":"cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
         "type":null,
         "typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc",
         "value":"Evento red de transporte",
         "description":"Evento red de transporte",
         "order":2,
         "disabled":false
      },
      "statusType":{
         "id":"eca63cb3-0f3d-43b8-a388-8851766ceef6",
         "type":null,
         "typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
         "value":"En ejecución",
         "description":"Evento En ejecución",
         "order":2,
         "disabled":false
      },
      "causeType":{
         "id":"40c8c666-b3e8-4b31-96de-94da4060d02a",
         "type":null,
         "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
         "value":"Alta vegetacion",
         "description":"Alta vegetacion",
         "order":0,
         "disabled":false
      },
      "cndClassificationId":"b233e378-9a53-49cd-beb4-bedec8b26548",
      "cndClassification":null,
      "cano":null,
      "hasDNA":false,
      "hasFrecuencyEvents":false,
      "hasVoltageEvents":false,
      "flowIds":[
         "2f156575-27da-4f37-a00d-08d89574626f"
      ],
      "flows":[
         {
            "flowId":"2f156575-27da-4f37-a00d-08d89574626f",
            "flowStatusId":"82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
            "flowStatusName":"En Ejecución",
            "startDate":"2020-12-01T15:00:00",
            "endDate":"2020-12-01T15:00:00",
            "consecutive":"M0003455",
            "description":"",
            "statusType":{
               "id":"82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
               "type":null,
               "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value":"En Ejecución",
               "description":"En Ejecución",
               "order":3,
               "disabled":false
            }
         }
      ],
      "element":null,
      "elementObject":{
         "id":"Aso2110",
         "name":"ABONADO PUNTO A PUNTO  XM CARLOS LLERAS RPO",
         "subareaName":"No Definida"
      },
      "infoAditional":{
         "description":null
      }
   }
]
`)

export const eventAllDataMock = JSON.parse(`
{
   "id":"f69add7e-c33b-4749-8e74-08d89c914b76",
   "eventTypeId":"856f1c06-97ab-4379-82a0-3548aefc0516",
   "consecutive":"E0001955",
   "date":"2020-12-09T17:53:00",
   "statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25",
   "elementId":"Aso2046",
   "elementName":"ABONADO PUNTO A PUNTO XM  EBSA SOGAMOSO",
   "elementSubareaName":"Antioquia",
   "causeTypeId":"251234f1-c144-4ad2-82a0-944b6bc786e2",
   "description":"test",
   "eventType":{
      "id":"856f1c06-97ab-4379-82a0-3548aefc0516",
      "type":null,
      "typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc",
      "value":"Reporte DNA",
      "description":"Reporte DNA",
      "order":3,
      "disabled":false
   },
   "statusType":{
      "id":"47c1e6db-6432-4f07-a415-933094b8fb25",
      "type":null,
      "typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
      "value":"Creado",
      "description":"Evento Creado",
      "order":1,
      "disabled":false
   },
   "causeType":{
      "id":"251234f1-c144-4ad2-82a0-944b6bc786e2",
      "type":null,
      "typeId":"ece5491b-2a6e-45cc-b59a-725049efb5e3",
      "value":"Falla descargador de sobretensiones",
      "description":"Falla descargador de sobretensiones",
      "order":4,
      "disabled":false
   },
   "cndClassificationId":"17513abb-c58e-4004-a8f3-eb46b966b6bd",
   "cndClassification":null,
   "cano":false,
   "hasDNA":true,
   "hasFrecuencyEvents":true,
   "hasVoltageEvents":true,
   "flowIds":[
      
   ],
   "flows":[
      
   ],
   "element":{
      "id":"Aso2046",
      "code":null,
      "name":"ABONADO PUNTO A PUNTO XM  EBSA SOGAMOSO",
      "system":"Otros Equipos",
      "typeId":"AsociadoCND",
      "subareaId":"Are0015",
      "subareaName":"Antioquia",
      "substations":"SEDE ISA",
      "substationList":[
         {
            "id":"Sub0347",
            "name":"SEDE ISA"
         }
      ],
      "companyId":"Cia0296",
      "companyName":"XM S.A E.S.P",
      "companyShortName":"XM",
      "esquemaCalidad": "Str"
   },
   "elementObject":{
      "id":"Aso2046",
      "name":"ABONADO PUNTO A PUNTO XM  EBSA SOGAMOSO",
      "subareaName":"Antioquia"
   },
   "infoAditional":{
      "description":"test"
   }
}
`)

export const eventNullParametersMock = JSON.parse(`
{
   "id":"f69add7e-c33b-4749-8e74-08d89c914b76",
   "eventTypeId":"856f1c06-97ab-4379-82a0-3548aefc0516",
   "consecutive":"E0001955",
   "date":"2020-12-09T17:53:00",
   "statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25",
   "elementId":"Aso2046",
   "elementName":"ABONADO PUNTO A PUNTO XM  EBSA SOGAMOSO",
   "elementSubareaName":"Antioquia",
   "causeTypeId":"1",
   "description":"test",
   "eventType":{
      "id":"856f1c06-97ab-4379-82a0-3548aefc0516",
      "type":null,
      "typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc",
      "value":"Reporte DNA",
      "description":"Reporte DNA",
      "order":3,
      "disabled":false
   },
   "statusType":{
      "id":"47c1e6db-6432-4f07-a415-933094b8fb25",
      "type":null,
      "typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
      "value":"Creado",
      "description":"Evento Creado",
      "order":1,
      "disabled":false
   },
   "causeType":{
      "id":"251234f1-c144-4ad2-82a0-944b6bc786e2",
      "type":null,
      "typeId":"ece5491b-2a6e-45cc-b59a-725049efb5e3",
      "value":"Falla descargador de sobretensiones",
      "description":"Falla descargador de sobretensiones",
      "order":4,
      "disabled":false
   },
   "cndClassificationId":"1",
   "cndClassification":null,
   "cano":false,
   "hasDNA":true,
   "hasFrecuencyEvents":true,
   "hasVoltageEvents":true,
   "flowIds":[
      
   ],
   "flows":[
      
   ],
   "element":{
      "id":"Aso2046",
      "code":null,
      "name":"ABONADO PUNTO A PUNTO XM  EBSA SOGAMOSO",
      "system":"Otros Equipos",
      "typeId":"AsociadoCND",
      "subareaId":"Are0015",
      "subareaName":"Antioquia",
      "substations":"SEDE ISA",
      "substationList":[
         {
            "id":"Sub0347",
            "name":"SEDE ISA"
         }
      ],
      "companyId":"Cia0296",
      "companyName":"XM S.A E.S.P",
      "companyShortName":"XM"
   },
   "elementObject":{
      "id":"Aso2046",
      "name":"ABONADO PUNTO A PUNTO XM  EBSA SOGAMOSO",
      "subareaName":"Antioquia"
   },
   "infoAditional":{
      "description":"test"
   }
}
`)

export const eventUpdatedMock = JSON.parse(`
{
   "id":"760f447f-bb09-4f8b-c2c1-08d89ded3870",
   "eventTypeId":"4d66f919-f674-40c8-acc7-3073330f8179",
   "consecutive":"E0001974",
   "date":"2020-12-14T08:53:00",
   "statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25",
   "elementId":null,
   "elementName":null,
   "elementSubareaName":null,
   "causeTypeId":"40c8c666-b3e8-4b31-96de-94da4060d02a",
   "description":"test",
   "eventType":{
      "id":"4d66f919-f674-40c8-acc7-3073330f8179",
      "type":null,
      "typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc",
      "value":"Maniobra Operativa",
      "description":"Maniobra Operativa",
      "order":1,
      "disabled":false
   },
   "statusType":{
      "id":"47c1e6db-6432-4f07-a415-933094b8fb25",
      "type":null,
      "typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
      "value":"Creado",
      "description":"Evento Creado",
      "order":1,
      "disabled":false
   },
   "causeType":{
      "id":"40c8c666-b3e8-4b31-96de-94da4060d02a",
      "type":null,
      "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
      "value":"Alta vegetacion",
      "description":"Alta vegetacion",
      "order":0,
      "disabled":false
   },
   "cndClassificationId":null,
   "cndClassification":null,
   "cano":null,
   "hasDNA":true,
   "hasFrecuencyEvents":false,
   "hasVoltageEvents":false,
   "flowIds":[
      
   ],
   "flows":[
      
   ],
   "element":null,
   "elementObject":{
      "id":null,
      "name":null,
      "subareaName":null
   },
   "infoAditional":{
      "description":"test"
   }
}
`)

export const eventsListGridMock = JSON.parse(`
[
   {
      "id":"760f447f-bb09-4f8b-c2c1-08d89ded3870",
      "eventTypeId":"4d66f919-f674-40c8-acc7-3073330f8179",
      "consecutive":"E0001974",
      "date":"2020-12-14T08:53:00",
      "elementId":null,
      "elementName":null,
      "elementSubareaName":null,
      "causeTypeId":"40c8c666-b3e8-4b31-96de-94da4060d02a",
      "description":null,
      "eventType":{
         "id":"4d66f919-f674-40c8-acc7-3073330f8179",
         "type":null,
         "typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc",
         "value":"Maniobra Operativa",
         "description":"Maniobra Operativa",
         "order":1,
         "disabled":false
      },
      "statusType":{
         "id":"47c1e6db-6432-4f07-a415-933094b8fb25",
         "type":null,
         "typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
         "value":"Creado",
         "description":"Evento Creado",
         "order":1,
         "disabled":false
      },
      "causeType":{
         "id":"40c8c666-b3e8-4b31-96de-94da4060d02a",
         "type":null,
         "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
         "value":"Alta vegetacion",
         "description":"Alta vegetacion",
         "order":0,
         "disabled":false
      },
      "cndClassificationId":null,
      "cndClassification":null,
      "cano":null,
      "hasDNA":false,
      "hasFrecuencyEvents":false,
      "hasVoltageEvents":false,
      "flowIds":[
         
      ],
      "flows":[
         
      ],
      "element":null,
      "elementObject":{
         "id":null,
         "name":null,
         "subareaName":null
      },
      "infoAditional":{
         "description":"test"
      }
   },
   {
      "id":"f08b47e4-8d5a-4f9d-83e0-08d8962c15bb",
      "eventTypeId":"cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
      "consecutive":"E0001891",
      "date":"2020-12-01T15:00:00",
      "statusTypeId":"eca63cb3-0f3d-43b8-a388-8851766ceef6",
      "elementId":"Aso2110",
      "elementName":"ABONADO PUNTO A PUNTO  XM CARLOS LLERAS RPO",
      "elementSubareaName":"No Definida",
      "causeTypeId":"40c8c666-b3e8-4b31-96de-94da4060d02a",
      "description":null,
      "eventType":{
         "id":"cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
         "type":null,
         "typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc",
         "value":"Evento red de transporte",
         "description":"Evento red de transporte",
         "order":2,
         "disabled":false
      },
      "statusType":{
         "id":"eca63cb3-0f3d-43b8-a388-8851766ceef6",
         "type":null,
         "typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
         "value":"En ejecución",
         "description":"Evento En ejecución",
         "order":2,
         "disabled":false
      },
      "causeType":{
         "id":"40c8c666-b3e8-4b31-96de-94da4060d02a",
         "type":null,
         "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
         "value":"Alta vegetacion",
         "description":"Alta vegetacion",
         "order":0,
         "disabled":false
      },
      "cndClassificationId":"b233e378-9a53-49cd-beb4-bedec8b26548",
      "cndClassification":null,
      "cano":null,
      "hasDNA":false,
      "hasFrecuencyEvents":false,
      "hasVoltageEvents":false,
      "flowIds":[
         "2f156575-27da-4f37-a00d-08d89574626f"
      ],
      "flows":[
         {
            "flowId":"2f156575-27da-4f37-a00d-08d89574626f",
            "flowStatusId":"82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
            "flowStatusName":"En Ejecución",
            "startDate":"2020-12-01T15:00:00",
            "endDate":"2020-12-01T15:00:00",
            "consecutive":"M0003455",
            "description":"",
            "statusType":{
               "id":"82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
               "type":null,
               "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value":"En Ejecución",
               "description":"En Ejecución",
               "order":3,
               "disabled":false
            },
            "classColor":"maneuver-inaction"
         }
      ],
      "element":null,
      "elementObject":{
         "id":"Aso2110",
         "name":"ABONADO PUNTO A PUNTO  XM CARLOS LLERAS RPO",
         "subareaName":"No Definida"
      },
      "infoAditional":{
         "description":null
      }
   }
]
`)

export const eventDomainMock = JSON.parse(`
{
   "id":"0be327a2-2247-455d-c2c3-08d89ded3870",
   "eventTypeId":"4d66f919-f674-40c8-acc7-3073330f8179",
   "consecutive":"E0001976",
   "date":"2020-12-14T13:17:00",
   "statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25",
   "elementId":null,
   "elementName":null,
   "elementSubareaName":null,
   "causeTypeId":null,
   "description":"test",
   "eventType":{
      "id":"4d66f919-f674-40c8-acc7-3073330f8179",
      "type":null,
      "typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc",
      "value":"Maniobra Operativa",
      "description":"Maniobra Operativa",
      "order":1,
      "disabled":false
   },
   "statusType":{
      "id":"47c1e6db-6432-4f07-a415-933094b8fb25",
      "type":null,
      "typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
      "value":"Creado",
      "description":"Evento Creado",
      "order":1,
      "disabled":false
   },
   "causeType":null,
   "cndClassificationId":"b233e378-9a53-49cd-beb4-bedec8b26548",
   "cndClassification":null,
   "cano":null,
   "hasDNA":false,
   "hasFrecuencyEvents":false,
   "hasVoltageEvents":false,
   "flowIds":[
      
   ],
   "element":null,
   "flows":[
      {"id":"1"}
   ]
}
`)

export const eventsArrayMock = JSON.parse(`
[
   {
      "id":"84652d3b-3c76-47c0-c2c4-08d89ded3870",
      "eventTypeId":"4d66f919-f674-40c8-acc7-3073330f8179",
      "consecutive":"E0001977",
      "date":"2020-12-14T13:18:00",
      "statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25",
      "elementId":null,
      "elementName":null,
      "elementSubareaName":null,
      "causeTypeId":"d6e3cb32-b1d1-4cdd-b89d-98a0939e3f38",
      "description":"a",
      "eventType":{
         "id":"4d66f919-f674-40c8-acc7-3073330f8179",
         "type":null,
         "typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc",
         "value":"Maniobra Operativa",
         "description":"Maniobra Operativa",
         "order":1,
         "disabled":false
      },
      "statusType":{
         "id":"47c1e6db-6432-4f07-a415-933094b8fb25",
         "type":null,
         "typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
         "value":"Creado",
         "description":"Evento Creado",
         "order":1,
         "disabled":false
      },
      "causeType":{
         "id":"d6e3cb32-b1d1-4cdd-b89d-98a0939e3f38",
         "type":null,
         "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
         "value":"Accidente con humano",
         "description":"Accidente con humano",
         "order":1,
         "disabled":false
      },
      "cndClassificationId":null,
      "cndClassification":null,
      "cano":null,
      "hasDNA":false,
      "hasFrecuencyEvents":false,
      "hasVoltageEvents":false,
      "flowIds":[
         
      ],
      "flows":[
         {"id":"1"},
         {"id":"2"}
      ],
      "element":null,
      "elementObject":{
         "id":null,
         "name":null,
         "subareaName":null
      },
      "infoAditional":{
         "description":"a"
      }
   },
   {
      "id":"0be327a2-2247-455d-c2c3-08d89ded3870",
      "eventTypeId":"4d66f919-f674-40c8-acc7-3073330f8179",
      "consecutive":"E0001976",
      "date":"2020-12-14T13:17:00",
      "statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25",
      "elementId":null,
      "elementName":null,
      "elementSubareaName":null,
      "causeTypeId":"6c54c109-b3a8-4d4f-88a7-323c2411f4f5",
      "description":"test",
      "eventType":{
         "id":"4d66f919-f674-40c8-acc7-3073330f8179",
         "type":null,
         "typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc",
         "value":"Maniobra Operativa",
         "description":"Maniobra Operativa",
         "order":1,
         "disabled":false
      },
      "statusType":{
         "id":"47c1e6db-6432-4f07-a415-933094b8fb25",
         "type":null,
         "typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
         "value":"Creado",
         "description":"Evento Creado",
         "order":1,
         "disabled":false
      },
      "causeType":{
         "id":"6c54c109-b3a8-4d4f-88a7-323c2411f4f5",
         "type":null,
         "typeId":"453ef0b1-27a0-4fd1-931c-b13f97f89de0",
         "value":"Corto circuito en cableado DC o control",
         "description":"Corto circuito en cableado DC o control",
         "order":1,
         "disabled":false
      },
      "cndClassificationId":"b233e378-9a53-49cd-beb4-bedec8b26548",
      "cndClassification":null,
      "cano":null,
      "hasDNA":false,
      "hasFrecuencyEvents":false,
      "hasVoltageEvents":false,
      "flowIds":[
         
      ],
      "flows":[
         {"id":"11"},
         {"id":"22"},
         {"id":"33"},
         {"id":"44"}
      ],
      "element":null,
      "elementObject":{
         "id":null,
         "name":null,
         "subareaName":null
      },
      "infoAditional":{
         "description":"test"
      }
   },
   {
      "id":"0fc29c58-a07e-487f-c2c2-08d89ded3870",
      "eventTypeId":"4d66f919-f674-40c8-acc7-3073330f8179",
      "consecutive":"E0001975",
      "date":"2020-12-14T13:16:00",
      "statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25",
      "elementId":null,
      "elementName":null,
      "elementSubareaName":null,
      "causeTypeId":"77b2a5ca-79b3-45dc-ac1e-3e98136310e3",
      "description":null,
      "eventType":{
         "id":"4d66f919-f674-40c8-acc7-3073330f8179",
         "type":null,
         "typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc",
         "value":"Maniobra Operativa",
         "description":"Maniobra Operativa",
         "order":1,
         "disabled":false
      },
      "statusType":{
         "id":"47c1e6db-6432-4f07-a415-933094b8fb25",
         "type":null,
         "typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
         "value":"Creado",
         "description":"Evento Creado",
         "order":1,
         "disabled":false
      },
      "causeType":{
         "id":"77b2a5ca-79b3-45dc-ac1e-3e98136310e3",
         "type":null,
         "typeId":"453ef0b1-27a0-4fd1-931c-b13f97f89de0",
         "value":"Corto circuito en cableado AC",
         "description":"Corto circuito en cableado AC",
         "order":0,
         "disabled":false
      },
      "cndClassificationId":null,
      "cndClassification":null,
      "cano":null,
      "hasDNA":false,
      "hasFrecuencyEvents":false,
      "hasVoltageEvents":false,
      "flowIds":[
         
      ],
      "flows":[
         
      ],
      "element":null,
      "elementObject":{
         "id":null,
         "name":null,
         "subareaName":null
      },
      "infoAditional":{
         "description":null
      }
   },
   {
      "id":"760f447f-bb09-4f8b-c2c1-08d89ded3870",
      "eventTypeId":"4d66f919-f674-40c8-acc7-3073330f8179",
      "consecutive":"E0001974",
      "date":"2020-12-14T08:53:00",
      "statusTypeId":"47c1e6db-6432-4f07-a415-933094b8fb25",
      "elementId":null,
      "elementName":null,
      "elementSubareaName":null,
      "causeTypeId":"40c8c666-b3e8-4b31-96de-94da4060d02a",
      "description":"test",
      "eventType":{
         "id":"4d66f919-f674-40c8-acc7-3073330f8179",
         "type":null,
         "typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc",
         "value":"Maniobra Operativa",
         "description":"Maniobra Operativa",
         "order":1,
         "disabled":false
      },
      "statusType":{
         "id":"47c1e6db-6432-4f07-a415-933094b8fb25",
         "type":null,
         "typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
         "value":"Creado",
         "description":"Evento Creado",
         "order":1,
         "disabled":false
      },
      "causeType":{
         "id":"40c8c666-b3e8-4b31-96de-94da4060d02a",
         "type":null,
         "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
         "value":"Alta vegetacion",
         "description":"Alta vegetacion",
         "order":0,
         "disabled":false
      },
      "cndClassificationId":null,
      "cndClassification":null,
      "cano":null,
      "hasDNA":true,
      "hasFrecuencyEvents":false,
      "hasVoltageEvents":false,
      "flowIds":[
         
      ],
      "flows":[
         
      ],
      "element":null,
      "elementObject":{
         "id":null,
         "name":null,
         "subareaName":null
      },
      "infoAditional":{
         "description":"test"
      }
   },
   {
      "id":"f08b47e4-8d5a-4f9d-83e0-08d8962c15bb",
      "eventTypeId":"cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
      "consecutive":"E0001891",
      "date":"2020-12-01T15:00:00",
      "statusTypeId":"eca63cb3-0f3d-43b8-a388-8851766ceef6",
      "elementId":"Aso2110",
      "elementName":"ABONADO PUNTO A PUNTO  XM CARLOS LLERAS RPO",
      "elementSubareaName":"No Definida",
      "causeTypeId":"40c8c666-b3e8-4b31-96de-94da4060d02a",
      "description":"a",
      "eventType":{
         "id":"cbd7008e-f86f-47fb-94ce-aa086b3b7f1e",
         "type":null,
         "typeId":"37914056-0109-40ea-961e-98bfdb2bc4bc",
         "value":"Evento red de transporte",
         "description":"Evento red de transporte",
         "order":2,
         "disabled":false
      },
      "statusType":{
         "id":"eca63cb3-0f3d-43b8-a388-8851766ceef6",
         "type":null,
         "typeId":"02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
         "value":"En ejecución",
         "description":"Evento En ejecución",
         "order":2,
         "disabled":false
      },
      "causeType":{
         "id":"40c8c666-b3e8-4b31-96de-94da4060d02a",
         "type":null,
         "typeId":"0d022c12-5126-4738-9813-fb7e5fa5c0a6",
         "value":"Alta vegetacion",
         "description":"Alta vegetacion",
         "order":0,
         "disabled":false
      },
      "cndClassificationId":"b233e378-9a53-49cd-beb4-bedec8b26548",
      "cndClassification":null,
      "cano":null,
      "hasDNA":false,
      "hasFrecuencyEvents":false,
      "hasVoltageEvents":false,
      "flowIds":[
         "2f156575-27da-4f37-a00d-08d89574626f"
      ],
      "flows":[
         {
            "flowId":"2f156575-27da-4f37-a00d-08d89574626f",
            "flowStatusId":"82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
            "flowStatusName":"En Ejecución",
            "startDate":"2020-12-01T15:00:00",
            "endDate":"2020-12-01T15:00:00",
            "consecutive":"M0003455",
            "description":"",
            "statusType":{
               "id":"82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
               "type":null,
               "typeId":"b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value":"En Ejecución",
               "description":"En Ejecución",
               "order":3,
               "disabled":false
            },
            "classColor":"maneuver-inaction"
         }
      ],
      "element":null,
      "elementObject":{
         "id":"Aso2110",
         "name":"ABONADO PUNTO A PUNTO  XM CARLOS LLERAS RPO",
         "subareaName":"No Definida"
      },
      "infoAditional":{
         "description":"a"
      }
   }
]
`)

export const causesEventMasters = JSON.parse(`[
   {
      "id": "bcafd0ba-0795-4df3-aec1-6d7c1c19586f",
      "type": null,
      "typeId": "d547ecb0-13e1-4a78-a8b3-8e24dc322c5d",
      "value": "Evento en el STN",
      "description": "Evento en el STN",
      "order": 1,
      "disabled": false
    },
    {
      "id": "8c0c3a72-bdbd-486e-9df8-8d357876221a",
      "type": null,
      "typeId": "d547ecb0-13e1-4a78-a8b3-8e24dc322c5d",
      "value": "Evento en el STR",
      "description": "Evento en el STR",
      "order": 2,
      "disabled": false
    },
    {
      "id": "f5de6a6f-19c8-4a37-856c-299848acb490",
      "type": null,
      "typeId": "d547ecb0-13e1-4a78-a8b3-8e24dc322c5d",
      "value": "Evento en el SDL",
      "description": "Evento en el SDL",
      "order": 3,
      "disabled": false
    },
    {
      "id": "98c506df-6703-4a49-9e56-5519ba868c68",
      "type": null,
      "typeId": "d547ecb0-13e1-4a78-a8b3-8e24dc322c5d",
      "value": "Otros",
      "description": "Otros",
      "order": 4,
      "disabled": false
    }
]`)

export const eventMasters = JSON.parse(`[
   {
      "id": "3bff9f45-78ad-44a8-7d07-08d96c80321f",
      "eventTypeId": "d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3",
      "consecutive": "M0000014",
      "date": "2021-08-28T08:06:00",
      "statusTypeId": "47c1e6db-6432-4f07-a415-933094b8fb25",
      "causeTypeId": "f5de6a6f-19c8-4a37-856c-299848acb490",
      "description": "prueba de mensajes",
      "eventType": {
        "id": "d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3",
        "type": null,
        "typeId": "37914056-0109-40ea-961e-98bfdb2bc4bc",
        "value": "Evento Maestro",
        "description": "Evento Maestro",
        "order": 6,
        "disabled": false
      },
      "statusType": {
        "id": "47c1e6db-6432-4f07-a415-933094b8fb25",
        "type": null,
        "typeId": "02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
        "value": "Creado",
        "description": "Evento Creado",
        "order": 1,
        "disabled": false
      },
      "causeType": {
        "id": "f5de6a6f-19c8-4a37-856c-299848acb490",
        "type": null,
        "typeId": "d547ecb0-13e1-4a78-a8b3-8e24dc322c5d",
        "value": "Evento en el SDL",
        "description": "Evento en el SDL",
        "order": 3,
        "disabled": false
      },
      "cndClassificationId": "e8ae4b30-bf67-424e-9e06-231e212ec40c",
      "cndClassification": {
        "id": "e8ae4b30-bf67-424e-9e06-231e212ec40c",
        "type": null,
        "typeId": "0ac5afc6-5496-4e71-b669-851d5b65e72c",
        "value": "SOL AGNT - Eventos con solicitud de análisis del Agente",
        "description": "SOL AGNT - Eventos con solicitud de análisis del Agente[1]",
        "order": 11,
        "disabled": false
      },
      "masterEventAditionalInfo": {
        "id": "a81209e1-f44a-45a5-f0cf-08d96c803245",
        "eventId": "3bff9f45-78ad-44a8-7d07-08d96c80321f",
        "companyShortName": "AURES BAJO",
        "endDate": "2021-08-28T08:06:00",
        "hasDNA": false,
        "hasCNO": true,
        "hasENS": false
      },
      "masterEventsEnergyNotSupplied": [
         {
            "id": "17f2dc75-59b0-4000-8404-7bcd6a577c00",
            "eventId": "9e7411a9-78fa-44a3-69ac-08d9f7ace872",
            "ensTypeId": "43d665a4-2d78-4958-b258-3dee23e547f8",
            "period": "3",
            "ensValue": 15.21,
            "pensValue": 21.2,
            "marketId": "Cia0084",
            "marketInitials": "BAJO PUTUMAYO ",
            "marketName": "EMPRESA DE ENERGIA DEL BAJO PUTUMAYO S.A. E.S.P.",
            "ensType": {
               "id": "43d665a4-2d78-4958-b258-3dee23e547f8",
               "type": null,
               "typeId": "af982a7c-a975-4ead-80bb-956f2ff0016f",
               "value": "Afectado",
               "description": "Afectado",
               "order": 2,
               "disabled": false
            }
         },
         {
            "id": "17f2dc7e-e100-4000-802d-9347e997af00",
            "eventId": "9e7411a9-78fa-44a3-69ac-08d9f7ace872",
            "ensTypeId": "43d665a4-2d78-4958-b258-3dee23e547f8",
            "period": "13",
            "ensValue": 963,
            "pensValue": 100,
            "marketId": "Cia0002",
            "marketInitials": "CHEC",
            "marketName": "CENTRAL HIDROELECTRICA DE CALDAS S.A. E.S.P.",
            "ensType": {
               "id": "43d665a4-2d78-4958-b258-3dee23e547f8",
               "type": null,
               "typeId": "af982a7c-a975-4ead-80bb-956f2ff0016f",
               "value": "Afectado",
               "description": "Afectado",
               "order": 2,
               "disabled": false
            }
         }
      ],
      "masterEventsActions": [
			{
				"id": "17f41b9f-b730-4000-88a0-c10f34a6f800",
				"eventId": "3503257e-fadb-49cf-34c9-08d9faf2f77d",
				"actionId": "d72e4fb1-53bb-eb14-0ba1-8838c661d4fa",
				"elementId": "Unh0022",
				"companyShortName": "EMGESA S.A.",
				"actionTypeName": "Indisponible",
				"causeOrigin": "Causa forzado",
				"occurrenceTime": "2022-01-24T13:59:00"
			}
		]
    },
    {
      "id": "1f72bd7e-75b2-4258-7d08-08d96c80321f",
      "eventTypeId": "d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3",
      "consecutive": "M0000015",
      "date": "2021-08-28T14:57:00",
      "statusTypeId": "47c1e6db-6432-4f07-a415-933094b8fb25",
      "causeTypeId": "f5de6a6f-19c8-4a37-856c-299848acb490",
      "description": "prueba de creacion con agente seleccionado",
      "eventType": {
        "id": "d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3",
        "type": null,
        "typeId": "37914056-0109-40ea-961e-98bfdb2bc4bc",
        "value": "Evento Maestro",
        "description": "Evento Maestro",
        "order": 6,
        "disabled": false
      },
      "statusType": {
        "id": "47c1e6db-6432-4f07-a415-933094b8fb25",
        "type": null,
        "typeId": "02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
        "value": "Creado",
        "description": "Evento Creado",
        "order": 1,
        "disabled": false
      },
      "causeType": {
        "id": "f5de6a6f-19c8-4a37-856c-299848acb490",
        "type": null,
        "typeId": "d547ecb0-13e1-4a78-a8b3-8e24dc322c5d",
        "value": "Evento en el SDL",
        "description": "Evento en el SDL",
        "order": 3,
        "disabled": false
      },
      "cndClassificationId": "e8ae4b30-bf67-424e-9e06-231e212ec40c",
      "cndClassification": {
        "id": "e8ae4b30-bf67-424e-9e06-231e212ec40c",
        "type": null,
        "typeId": "0ac5afc6-5496-4e71-b669-851d5b65e72c",
        "value": "SOL AGNT - Eventos con solicitud de análisis del Agente",
        "description": "SOL AGNT - Eventos con solicitud de análisis del Agente[1]",
        "order": 11,
        "disabled": false
      },
      "masterEventAditionalInfo": {
        "id": "265b0b44-57e1-4ea1-f0d0-08d96c803245",
        "eventId": "1f72bd7e-75b2-4258-7d08-08d96c80321f",
        "companyShortName": "XM",
        "endDate": "2021-08-28T14:57:00",
        "hasDNA": false,
        "hasCNO": true,
        "hasENS": false
      },
      "masterEventsEnergyNotSupplied": [
         {
            "id": "17f2dc75-59b0-4000-8404-7bcd6a577c00",
            "eventId": "9e7411a9-78fa-44a3-69ac-08d9f7ace872",
            "ensTypeId": "43d665a4-2d78-4958-b258-3dee23e547f8",
            "period": "3",
            "ensValue": 15.21,
            "pensValue": 21.2,
            "marketId": "Cia0084",
            "marketInitials": "BAJO PUTUMAYO ",
            "marketName": "EMPRESA DE ENERGIA DEL BAJO PUTUMAYO S.A. E.S.P.",
            "ensType": {
               "id": "43d665a4-2d78-4958-b258-3dee23e547f8",
               "type": null,
               "typeId": "af982a7c-a975-4ead-80bb-956f2ff0016f",
               "value": "Afectado",
               "description": "Afectado",
               "order": 2,
               "disabled": false
            }
         },
         {
            "id": "17f2dc7e-e100-4000-802d-9347e997af00",
            "eventId": "9e7411a9-78fa-44a3-69ac-08d9f7ace872",
            "ensTypeId": "43d665a4-2d78-4958-b258-3dee23e547f8",
            "period": "13",
            "ensValue": 963,
            "pensValue": 100,
            "marketId": "Cia0002",
            "marketInitials": "CHEC",
            "marketName": "CENTRAL HIDROELECTRICA DE CALDAS S.A. E.S.P.",
            "ensType": {
               "id": "43d665a4-2d78-4958-b258-3dee23e547f8",
               "type": null,
               "typeId": "af982a7c-a975-4ead-80bb-956f2ff0016f",
               "value": "Afectado",
               "description": "Afectado",
               "order": 2,
               "disabled": false
            }
         }
      ],
      "masterEventsActions": [
			{
				"id": "17f41b9f-b730-4000-88a0-c10f34a6f800",
				"eventId": "3503257e-fadb-49cf-34c9-08d9faf2f77d",
				"actionId": "d72e4fb1-53bb-eb14-0ba1-8838c661d4fa",
				"elementId": "Unh0022",
				"companyShortName": "EMGESA S.A.",
				"actionTypeName": "Indisponible",
				"causeOrigin": "Causa forzado",
				"occurrenceTime": "2022-01-24T13:59:00"
			}
		]
    }
]`)
export class mocksEventsService {
   addMock() {
      return addEvent;
   }
   loadMock() {
      return eventMock;
   }
   loadEditMock() {
      return eventEditMock;
   }
}
