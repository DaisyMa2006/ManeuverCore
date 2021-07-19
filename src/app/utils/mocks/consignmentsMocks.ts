export class ConsignamentsMocks {
   loadConsignamentMock(){
      return consignmentsMocks;
   }
   loadConsignamentMockReport(){
      return consignmentsMocksReport;
   }
}

const consignmentsMocksReport = {
   "id": "517ab029-1e05-433a-ba63-08d9498a043d",
   "consecutive": "M0004254",
   "flow": {
      "id": "517ab029-1e05-433a-ba63-08d9498a043d",
      "flowTypeId": "6b09a971-3403-4e85-a131-74ebff7b6ba9",
      "consignmentId": "C0191306",
      "consecutive": "M0004254",
      "startDate": "2021-07-19T00:00:00",
      "endDate": "2021-07-19T00:05:00",
      "statusTypeId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
      "userEditing": "SIO-Pruebas01",
      "description": "MORATO - USAQUEN 1 115 kV",
      "realStartDate": null,
      "realEndDate": null,
      "flowType": null,
      "statusType": {
         "id": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
         "type": null,
         "typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
         "value": "Aprobada",
         "description": "Aprobada",
         "order": 2,
         "disabled": false
      },
      "eventId": null,
      "event": null,
      "actions": null,
      "removeTimeValidation": false,
      "consignmentImpact": null,
      "consignmentGroup": null,
      "creationTime": "2021-07-19T12:17:40.4327493"
   }
}
const consignmentsMocks: Array<any> = [
   {
      "id": "C0097843",
      "consecutive": "C0097843",
      "consignmentGroup": null,
      "scheduledStartDate": "2013-08-15T08:00:00",
      "scheduledEndDate": "2013-09-17T17:00:00",
      "realStartDate": "2013-09-15T08:00:00",
      "realEndDate": "2013-09-16T17:00:00",
      "flag": {
         "flagStartColor": "gray",
         "flagStartColorId": "gray",
         "flagEndColor": "blue",
         "flagEndColorId": "blue"
       },
      "colorId": "Amarilla",
      "color": {
         "id": "Amarilla",
         "value": "Amarilla",
         "description": "Amarilla"
      },
      "levelImpactId": null,
      "levelImpact": {
         "id": null,
         "value": null,
         "description": null
      },
      "entryTypeId": "FueraPSM",
      "entryType": {
         "id": "FueraPSM",
         "value": "FueraPSM",
         "description": "FueraPSM"
      },
      "actualStatusId": "Aprobada",
      "actualStatus": {
         "id": "Aprobada",
         "value": "Aprobada",
         "description": "Aprobada"
      },
      "causeStatusChangeId": "RelAgente",
      "causeRealStartDateChangeId": "RelAgente",
      "causeRealEndDateChangeId": "RelAgente",
      "statusChangeDate": "2020-05-07T09:50:00",
      "statusChangeObservation": "hu",
      "causeStatusChange": {
         "id": "RelAgente",
         "value": "RelAgente",
         "description": "RelAgente"
      },
      "causeRealStartDateChange": {
         "id": "RelAgente",
         "value": "RelAgente",
         "description": "RelAgente"
      },
      "causeRealEndDateChange": {
         "id": "RelAgente",
         "value": "RelAgente",
         "description": "RelAgente"
      },
      "affectations": [
         {
            "id": "A0121336",
            "affectationTypeId": "affId",
            "affectationType": {
               "id": "affId",
               "value": "(AP) - DesenergizadaAterrizada",
               "description": "(AP) - DesenergizadaAterrizada"
            },
            "consignmentId": "C0097843",
            "elementId": "Bar0034",
            "element": {
               "id": "Bar0034",
               "code": null,
               "name": "CHIVOR 3 230 kV",
               "system": "ND",
               "typeId": "SegmentoBarra",
               "subareaId": "Are0017",
               "subareaName": "Bogota",
               "substations": "ND",
               "companyId": "Cia5844",
               "companyName": "ISA INTERCOLOMBIA S.A. E.S.P.",
               "companyShortName": "INTERCOLOMBIA"
            },
            "scheduledStartDate": "2013-09-17T08:00:00",
            "scheduledEndDate": "2013-09-17T17:00:00",
            "realStartDate": "2013-09-17T08:00:00",
            "realEndDate": null,
            "causeRealStartDateChangeId": "Cau0163",
            "causeRealStartDateChange": {
               "id": "Cau0163",
               "value": "Cau0163",
               "description": "Cau0163"
            },
            "causeRealEndDateChangeId": null,
            "causeRealEndDateChange": {
               "id": null,
               "value": null,
               "description": null
            },
            "affectationDetail": null,
            "flag": {
               "flagStartColor": "gray",
               "flagStartColorId": "gray",
               "flagEndColor": "blue",
               "flagEndColorId": "blue"
             },
            "flagStartColor": "gray",
            "flagEndColor": "blue",
            "aditionalInfo": null
         },
         {
            "id": "A0121339",
            "affectationTypeId": "affId",
            "affectationType": {
               "id": "affId",
               "value": "(EA) - Desenergizada",
               "description": "(EA) - Desenergizada"
            },
            "consignmentId": "C0097843",
            "elementId": "Bah0326",
            "element": {
               "id": "Bah0326",
               "code": null,
               "name": "BAHIA TRANSFERENCIA 1 CHIVOR 230 kV",
               "system": "ND",
               "typeId": "BahiaTransferencia",
               "subareaId": "Are0017",
               "subareaName": "Bogota",
               "substations": "ND",
               "companyId": "Cia5844",
               "companyName": "ISA INTERCOLOMBIA S.A. E.S.P.",
               "companyShortName": "INTERCOLOMBIA"
            },
            "scheduledStartDate": "2013-08-17T08:00:00",
            "scheduledEndDate": "2013-09-17T17:00:00",
            "realStartDate": "2013-09-17T08:00:00",
            "realEndDate": null,
            "causeRealStartDateChangeId": "Cau0163",
            "causeRealStartDateChange": {
               "id": "Cau0163",
               "value": "Cau0163",
               "description": "Cau0163"
            },
            "causeRealEndDateChangeId": null,
            "causeRealEndDateChange": {
               "id": null,
               "value": null,
               "description": null
            },
            "affectationDetail": null,
            "flag": {
               "flagStartColor": "gray",
               "flagStartColorId": "gray",
               "flagEndColor": "blue",
               "flagEndColorId": "blue"
             },
            "flagStartColor": "gray",
            "flagEndColor": "blue",
            "aditionalInfo": null
         }
      ],
      "elementId": "Beq0376",
      "element": {
         "id": "Beq0376",
         "code": null,
         "name": "BARRA CHIVOR 230 KV",
         "system": "ND",
         "typeId": "BarraEquivalente",
         "subareaId": "Are0017",
         "subareaName": "Bogota",
         "substations": "ND",
         "companyId": "Cia5844",
         "companyName": "ISA INTERCOLOMBIA S.A. E.S.P.",
         "companyShortName": "INTERCOLOMBIA"
      },
      "flagStartColor": "gray",
      "flagEndColor": "gray",
      "flows": [
         {
            "flowId": "466882ce-0ac4-4fb9-15f3-08d7f6ac4aee",
            "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
            "flowStatusName": "En Ejecución",
            "startDate": "2020-05-13T00:00:00",
            "endDate": "2020-05-13T00:00:00",
            "consecutive": "M0000938",
            "description": null,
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
            "flowId": "69d7135c-746c-4726-1f70-08d7fb12b2b5",
            "flowStatusId": "ac652d90-474a-49c2-ac66-70d158202f25",
            "flowStatusName": "Creada",
            "startDate": "2020-05-13T00:00:00",
            "endDate": "2020-05-13T00:00:00",
            "consecutive": "M0000953",
            "description": null,
            "statusType": {
               "id": "ac652d90-474a-49c2-ac66-70d158202f25",
               "type": null,
               "typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value": "Creada",
               "description": "Creada",
               "order": 1,
               "disabled": false
            },
            "classColor": "maneuver-create"
         }
      ],
      "consignmentImpact": {
         "id": "00000000-0000-0000-0000-000000000000",
         "consignmentId": null,
         "date": "0001-01-01T00:00:00",
         "operativeImpact": false,
         "operativeImpactManually": false,
         "recele": false
      },
      "flowConsignmentGroup": {
         "id": "00000000-0000-0000-0000-000000000000",
         "consignmentId": null,
         "date": "0001-01-01T00:00:00",
         "groupNumber": 0,
         "flowGroupConsecutive": null
      }
   }
]

