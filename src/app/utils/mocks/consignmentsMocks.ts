export class ConsignamentsMocks {
   loadConsignamentMock(){
      return consignmentsMocks;
   }
   loadConsignamentMockReport(){
      return consignmentsMocksReport;
   }
   loadAffectationsView() {
      return affectationsViewMocks;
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
      "causeStatusChangeId": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
      "causeRealStartDateChangeId": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
      "causeRealEndDateChangeId": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
      "statusChangeDate": "2020-05-07T09:50:00",
      "statusChangeObservation": "hu",
      "causeStatusChange": {
         "id": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
         "value": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
         "description": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3"
      },
      "causeRealStartDateChange": {
         "id": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
         "value": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
         "description": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3"
      },
      "causeRealEndDateChange": {
         "id": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
         "value": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
         "description": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3"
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
            "causeRealStartDateChangeId": "EA4F8B43-32FA-4268-8D95-C5B4EA5C3B6E",
            "causeRealStartDateChange": {
               "id": "EA4F8B43-32FA-4268-8D95-C5B4EA5C3B6E",
               "value": "EA4F8B43-32FA-4268-8D95-C5B4EA5C3B6E",
               "description": "EA4F8B43-32FA-4268-8D95-C5B4EA5C3B6E"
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
            "causeRealStartDateChangeId": "EA4F8B43-32FA-4268-8D95-C5B4EA5C3B6E",
            "causeRealStartDateChange": {
               "id": "EA4F8B43-32FA-4268-8D95-C5B4EA5C3B6E",
               "value": "EA4F8B43-32FA-4268-8D95-C5B4EA5C3B6E",
               "description": "EA4F8B43-32FA-4268-8D95-C5B4EA5C3B6E"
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
      "elementId": "Beq0801",
      "element": {
         "id": "Beq0801",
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
      },
      "maintenanceOrigin": "Expansion",
      "descriptionWork": "Trabajos asociados al origen de mantenimiento de la consignación",
      "observations": "Bajo esta consignación no se energizan nuevos activos\nProyecto de expansión asociado: GENP-449_Cambio de Nivel de Tension San jose\nNinguna",
      "observationCnd": "CODENSA S.A. E.S.P. debe informar a los agentes involucrados o afectados por esta intervención.\nNo trabajar en periodos de máxima demanda P19, P20 y P21",
      "conditionEmergency": null,
      "observationEmergency": null
   }
]
export const consignmentsGroupListMocks: Array<any> = [
   {
      "id": "C0180057",
      "consecutive": "C0180057",
      "consignmentGroup": null,
      "scheduledStartDate": "2021-03-10T00:00:00",
      "scheduledEndDate": "2021-04-08T23:59:00",
      "realStartDate": "2021-03-10T00:00:00",
      "realEndDate": null,
      "colorId": "Amarilla",
      "color": {
         "id": "Amarilla",
         "value": "Amarilla",
         "description": "Amarilla"
      },
      "levelImpactId": "Niv0005",
      "levelImpact": {
         "id": "Niv0005",
         "value": "Niv0005",
         "description": "Niv0005"
      },
      "entryTypeId": "Plan",
      "entryType": {
         "id": "Plan",
         "value": "Plan",
         "description": "Plan"
      },
      "actualStatusId": "EnEjecucion",
      "actualStatus": {
         "id": "EnEjecucion",
         "value": "EnEjecucion",
         "description": "EnEjecucion"
      },
      "causeStatusChangeId": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
      "statusChangeDate": "2021-03-10T00:36:00",
      "updateDate": "2021-03-10T00:36:00",
      "updateRealDate": null,
      "statusChangeObservation": null,
      "causeStatusChange": {
         "id": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
         "value": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
         "description": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3"
      },
      "affectations": [
         {
            "id": "A0277256",
            "affectationTypeId": "(AP) - DesenergizadaParcial",
            "affectationType": {
               "id": "affId",
               "value": "(AP) - DesenergizadaParcial",
               "description": "(AP) - DesenergizadaParcial"
            },
            "consignmentId": "C0180057",
            "elementId": "Lin0409",
            "element": {
               "id": "Lin0409",
               "code": null,
               "name": "SAN FACON - SAN JOSE (BOGOTA) 1 57.5 kV",
               "system": "ND",
               "typeId": "Linea",
               "subareaId": "Are0017",
               "subareaName": "Bogota",
               "substations": "ND",
               "substationList": [],
               "companyId": "Cia0056",
               "companyName": "CODENSA S.A. E.S.P.",
               "companyShortName": "CODENSA",
               "cano": "ND",
               "maneuverTime": null,
               "voltageLevel": null,
               "consignable": "ND",
               "encapsulated": false,
               "penalized": false,
               "qualityScheme": null,
               "aditionalInfoList": {
                  "effectiveCapacity": null,
                  "investorNumber": null,
                  "group": null
               }
            },
            "scheduledStartDate": "2021-03-10T00:00:00",
            "scheduledEndDate": "2021-04-08T23:59:00",
            "realStartDate": "2021-03-10T00:00:00",
            "realEndDate": null,
            "causeRealStartDateChangeId": "",
            "causeRealStartDateChange": {
               "id": "",
               "value": "",
               "description": ""
            },
            "causeRealEndDateChangeId": null,
            "causeRealEndDateChange": {
               "id": null,
               "value": null,
               "description": null
            },
            "affectationDetail": null,
            "flagStartColor": "gray",
            "flagEndColor": "blue",
            "aditionalInfo": "Línea57_5KV_Provisional_CONCORD-SANFACON"
         }
      ],
      "elementId": "Lin0409",
      "element": {
         "id": "Lin0409",
         "code": null,
         "name": "SAN FACON - SAN JOSE (BOGOTA) 1 57.5 kV",
         "system": "ND",
         "typeId": "Linea",
         "subareaId": "Are0017",
         "subareaName": "Bogota",
         "substations": "ND",
         "substationList": [],
         "companyId": "Cia0056",
         "companyName": "CODENSA S.A. E.S.P.",
         "companyShortName": "CODENSA",
         "cano": "ND",
         "maneuverTime": null,
         "voltageLevel": null,
         "consignable": "ND",
         "encapsulated": false,
         "penalized": false,
         "qualityScheme": null,
         "aditionalInfoList": {
            "effectiveCapacity": null,
            "investorNumber": null,
            "group": null
         }
      },
      "flagStartColor": "gray",
      "flagEndColor": "blue",
      "flows": [
         {
            "flowId": "2e89cd9c-298e-40a6-b443-08d97796d77a",
            "flowStatusId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
            "flowStatusName": "Aprobada",
            "startDate": "2021-09-14T03:00:00",
            "endDate": "2021-09-14T03:00:00",
            "realStartDate": null,
            "realEndDate": null,
            "consecutive": "M0004396",
            "description": "MORATO - USAQUEN 1 115 kV",
            "statusType": {
               "id": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
               "type": null,
               "typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value": "Aprobada",
               "description": "Aprobada",
               "order": 2,
               "disabled": false
            }
         },
         {
            "flowId": "6799c6a8-03e5-475c-39d9-08d9873c011d",
            "flowStatusId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
            "flowStatusName": "Aprobada",
            "startDate": "2021-10-04T00:00:00",
            "endDate": "2021-10-04T00:05:00",
            "realStartDate": null,
            "realEndDate": null,
            "consecutive": "M0004445",
            "description": "SAN FACON - SAN JOSE (BOGOTA) 1 57.5 kV",
            "statusType": {
               "id": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
               "type": null,
               "typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value": "Aprobada",
               "description": "Aprobada",
               "order": 2,
               "disabled": false
            }
         }
      ],
      "consignmentImpact": {
         "id": "ade8bf23-682c-4b9c-d203-08d988d92fac",
         "consignmentId": "C0180057",
         "date": "2021-10-06T00:00:00",
         "operativeImpact": true,
         "hasOperativeImpact": "Si",
         "operativeImpactManually": false,
         "lockedAuthorization": true,
         "hasAuthorization": "No",
         "lockedAuthorizationManually": false,
         "recele": false,
         "hasRECELE": "No",
         "receleConsecutiveByDate": 0,
         "suspencion": true,
         "hasSuspencion": "Si",
         "npc": true,
         "hasNPC": "Si",
         "dna": true
      },
      "flowConsignmentGroup": {
         "id": "d8a02883-5002-43b3-6f97-08d988e04cde",
         "consignmentId": "C0180057",
         "date": "2021-10-06T00:00:00",
         "groupNumber": 1,
         "flowGroupConsecutive": "GF0000506"
      },
      "maintenanceOrigin": "Expansion",
      "descriptionWork": "Trabajos asociados al origen de mantenimiento de la consignación",
      "observations": "Bajo esta consignación no se energizan nuevos activos\nProyecto de expansión asociado: GENP-449_Cambio de Nivel de Tension San jose\nNinguna",
      "observationCnd": "CODENSA S.A. E.S.P. debe informar a los agentes involucrados o afectados por esta intervención.\nNo trabajar en periodos de máxima demanda P19, P20 y P21",
      "conditionEmergency": null,
      "observationEmergency": null
   },
   {
      "id": "C0191306",
      "consecutive": "C0191306",
      "consignmentGroup": null,
      "scheduledStartDate": "2021-03-06T05:00:00",
      "scheduledEndDate": "2021-03-22T23:59:00",
      "realStartDate": "2021-03-06T05:00:00",
      "realEndDate": null,
      "colorId": "Amarilla",
      "color": {
         "id": "Amarilla",
         "value": "Amarilla",
         "description": "Amarilla"
      },
      "levelImpactId": "Niv0005",
      "levelImpact": {
         "id": "Niv0005",
         "value": "Niv0005",
         "description": "Niv0005"
      },
      "entryTypeId": "FueraPSM",
      "entryType": {
         "id": "FueraPSM",
         "value": "FueraPSM",
         "description": "FueraPSM"
      },
      "actualStatusId": "EnEjecucion",
      "actualStatus": {
         "id": "EnEjecucion",
         "value": "EnEjecucion",
         "description": "EnEjecucion"
      },
      "causeStatusChangeId": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
      "statusChangeDate": "2021-03-06T00:10:00",
      "updateDate": "2021-03-06T00:10:00",
      "updateRealDate": null,
      "statusChangeObservation": null,
      "causeStatusChange": {
         "id": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
         "value": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
         "description": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3"
      },
      "affectations": [
         {
            "id": "T0016107",
            "affectationTypeId": "(TDC) - Traslado de Carga",
            "affectationType": {
               "id": "affId",
               "value": "(TDC) - Traslado de Carga",
               "description": "(TDC) - Traslado de Carga"
            },
            "consignmentId": "C0191306",
            "elementId": "Beq0009",
            "element": {
               "id": "Beq0009",
               "code": null,
               "name": "ARANJUE1",
               "system": "ND",
               "typeId": "Demanda",
               "subareaId": "Are0017",
               "subareaName": "Bogota",
               "substations": "ND",
               "substationList": [],
               "companyId": "Cia0056",
               "companyName": "CODENSA S.A. E.S.P.",
               "companyShortName": "CODENSA",
               "cano": "ND",
               "maneuverTime": null,
               "voltageLevel": null,
               "consignable": "ND",
               "encapsulated": false,
               "penalized": false,
               "qualityScheme": null,
               "aditionalInfoList": {
                  "effectiveCapacity": null,
                  "investorNumber": null,
                  "group": null
               }
            },
            "scheduledStartDate": "2021-03-06T05:00:00",
            "scheduledEndDate": "2021-03-09T17:29:00",
            "realStartDate": "2021-03-06T05:00:00",
            "realEndDate": null,
            "causeRealStartDateChangeId": "",
            "causeRealStartDateChange": {
               "id": "",
               "value": "",
               "description": ""
            },
            "causeRealEndDateChangeId": null,
            "causeRealEndDateChange": {
               "id": null,
               "value": null,
               "description": null
            },
            "affectationDetail": null,
            "flagStartColor": "gray",
            "flagEndColor": "blue",
            "aditionalInfo": "MORATO_1 : 2 MW"
         },
         {
            "id": "T0016103",
            "affectationTypeId": "(TDC) - Traslado de Carga",
            "affectationType": {
               "id": "affId",
               "value": "(TDC) - Traslado de Carga",
               "description": "(TDC) - Traslado de Carga"
            },
            "consignmentId": "C0191306",
            "elementId": "Beq0011",
            "element": {
               "id": "Beq0011",
               "code": null,
               "name": "AUTOPIS1",
               "system": "ND",
               "typeId": "Demanda",
               "subareaId": "Are0017",
               "subareaName": "Bogota",
               "substations": "ND",
               "substationList": [],
               "companyId": "Cia0056",
               "companyName": "CODENSA S.A. E.S.P.",
               "companyShortName": "CODENSA",
               "cano": "ND",
               "maneuverTime": null,
               "voltageLevel": null,
               "consignable": "ND",
               "encapsulated": false,
               "penalized": false,
               "qualityScheme": null,
               "aditionalInfoList": {
                  "effectiveCapacity": null,
                  "investorNumber": null,
                  "group": null
               }
            },
            "scheduledStartDate": "2021-03-06T05:00:00",
            "scheduledEndDate": "2021-03-09T17:29:00",
            "realStartDate": "2021-03-06T05:00:00",
            "realEndDate": null,
            "causeRealStartDateChangeId": "",
            "causeRealStartDateChange": {
               "id": "",
               "value": "",
               "description": ""
            },
            "causeRealEndDateChangeId": null,
            "causeRealEndDateChange": {
               "id": null,
               "value": null,
               "description": null
            },
            "affectationDetail": null,
            "flagStartColor": "gray",
            "flagEndColor": "blue",
            "aditionalInfo": "MORATO_1 : 8 MW"
         },
         {
            "id": "T0016104",
            "affectationTypeId": "(TDC) - Traslado de Carga",
            "affectationType": {
               "id": "affId",
               "value": "(TDC) - Traslado de Carga",
               "description": "(TDC) - Traslado de Carga"
            },
            "consignmentId": "C0191306",
            "elementId": "Beq0023",
            "element": {
               "id": "Beq0023",
               "code": null,
               "name": "BOLIVIA1",
               "system": "ND",
               "typeId": "Demanda",
               "subareaId": "Are0017",
               "subareaName": "Bogota",
               "substations": "ND",
               "substationList": [],
               "companyId": "Cia0056",
               "companyName": "CODENSA S.A. E.S.P.",
               "companyShortName": "CODENSA",
               "cano": "ND",
               "maneuverTime": null,
               "voltageLevel": null,
               "consignable": "ND",
               "encapsulated": false,
               "penalized": false,
               "qualityScheme": null,
               "aditionalInfoList": {
                  "effectiveCapacity": null,
                  "investorNumber": null,
                  "group": null
               }
            },
            "scheduledStartDate": "2021-03-06T05:00:00",
            "scheduledEndDate": "2021-03-09T17:29:00",
            "realStartDate": "2021-03-06T05:00:00",
            "realEndDate": null,
            "causeRealStartDateChangeId": "",
            "causeRealStartDateChange": {
               "id": "",
               "value": "",
               "description": ""
            },
            "causeRealEndDateChangeId": null,
            "causeRealEndDateChange": {
               "id": null,
               "value": null,
               "description": null
            },
            "affectationDetail": null,
            "flagStartColor": "gray",
            "flagEndColor": "blue",
            "aditionalInfo": "MORATO_1 : 3 MW"
         },
         {
            "id": "T0016102",
            "affectationTypeId": "(TDC) - Traslado de Carga",
            "affectationType": {
               "id": "affId",
               "value": "(TDC) - Traslado de Carga",
               "description": "(TDC) - Traslado de Carga"
            },
            "consignmentId": "C0191306",
            "elementId": "Beq0040",
            "element": {
               "id": "Beq0040",
               "code": null,
               "name": "CASTELL1",
               "system": "ND",
               "typeId": "Demanda",
               "subareaId": "Are0017",
               "subareaName": "Bogota",
               "substations": "ND",
               "substationList": [],
               "companyId": "Cia0056",
               "companyName": "CODENSA S.A. E.S.P.",
               "companyShortName": "CODENSA",
               "cano": "ND",
               "maneuverTime": null,
               "voltageLevel": null,
               "consignable": "ND",
               "encapsulated": false,
               "penalized": false,
               "qualityScheme": null,
               "aditionalInfoList": {
                  "effectiveCapacity": null,
                  "investorNumber": null,
                  "group": null
               }
            },
            "scheduledStartDate": "2021-03-06T05:00:00",
            "scheduledEndDate": "2021-03-09T17:29:00",
            "realStartDate": "2021-03-06T05:00:00",
            "realEndDate": null,
            "causeRealStartDateChangeId": "",
            "causeRealStartDateChange": {
               "id": "",
               "value": "",
               "description": ""
            },
            "causeRealEndDateChangeId": null,
            "causeRealEndDateChange": {
               "id": null,
               "value": null,
               "description": null
            },
            "affectationDetail": null,
            "flagStartColor": "gray",
            "flagEndColor": "blue",
            "aditionalInfo": "MORATO_1 : 10 MW"
         },
         {
            "id": "T0016109",
            "affectationTypeId": "(TDC) - Traslado de Carga",
            "affectationType": {
               "id": "affId",
               "value": "(TDC) - Traslado de Carga",
               "description": "(TDC) - Traslado de Carga"
            },
            "consignmentId": "C0191306",
            "elementId": "Beq0350",
            "element": {
               "id": "Beq0350",
               "code": null,
               "name": "FLORCOD1",
               "system": "ND",
               "typeId": "Demanda",
               "subareaId": "Are0017",
               "subareaName": "Bogota",
               "substations": "ND",
               "substationList": [],
               "companyId": "Cia0056",
               "companyName": "CODENSA S.A. E.S.P.",
               "companyShortName": "CODENSA",
               "cano": "ND",
               "maneuverTime": null,
               "voltageLevel": null,
               "consignable": "ND",
               "encapsulated": false,
               "penalized": false,
               "qualityScheme": null,
               "aditionalInfoList": {
                  "effectiveCapacity": null,
                  "investorNumber": null,
                  "group": null
               }
            },
            "scheduledStartDate": "2021-03-06T05:00:00",
            "scheduledEndDate": "2021-03-09T17:29:00",
            "realStartDate": "2021-03-06T05:00:00",
            "realEndDate": null,
            "causeRealStartDateChangeId": "",
            "causeRealStartDateChange": {
               "id": "",
               "value": "",
               "description": ""
            },
            "causeRealEndDateChangeId": null,
            "causeRealEndDateChange": {
               "id": null,
               "value": null,
               "description": null
            },
            "affectationDetail": null,
            "flagStartColor": "gray",
            "flagEndColor": "blue",
            "aditionalInfo": "MORATO_1 : 3 MW"
         },
         {
            "id": "A0299108",
            "affectationTypeId": "(AP) - DesenergizadaAterrizada",
            "affectationType": {
               "id": "affId",
               "value": "(AP) - DesenergizadaAterrizada",
               "description": "(AP) - DesenergizadaAterrizada"
            },
            "consignmentId": "C0191306",
            "elementId": "Lin0306",
            "element": {
               "id": "Lin0306",
               "code": null,
               "name": "MORATO - USAQUEN 1 115 kV",
               "system": "ND",
               "typeId": "Linea",
               "subareaId": "Are0017",
               "subareaName": "Bogota",
               "substations": "ND",
               "substationList": [],
               "companyId": "Cia0056",
               "companyName": "CODENSA S.A. E.S.P.",
               "companyShortName": "CODENSA",
               "cano": "ND",
               "maneuverTime": null,
               "voltageLevel": null,
               "consignable": "ND",
               "encapsulated": false,
               "penalized": false,
               "qualityScheme": null,
               "aditionalInfoList": {
                  "effectiveCapacity": null,
                  "investorNumber": null,
                  "group": null
               }
            },
            "scheduledStartDate": "2021-03-06T05:00:00",
            "scheduledEndDate": "2021-03-09T17:29:00",
            "realStartDate": "2021-03-06T05:00:00",
            "realEndDate": null,
            "causeRealStartDateChangeId": "",
            "causeRealStartDateChange": {
               "id": "",
               "value": "",
               "description": ""
            },
            "causeRealEndDateChangeId": null,
            "causeRealEndDateChange": {
               "id": null,
               "value": null,
               "description": null
            },
            "affectationDetail": null,
            "flagStartColor": "gray",
            "flagEndColor": "blue",
            "aditionalInfo": null
         },
         {
            "id": "T0016105",
            "affectationTypeId": "(TDC) - Traslado de Carga",
            "affectationType": {
               "id": "affId",
               "value": "(TDC) - Traslado de Carga",
               "description": "(TDC) - Traslado de Carga"
            },
            "consignmentId": "C0191306",
            "elementId": "Beq0180",
            "element": {
               "id": "Beq0180",
               "code": null,
               "name": "SALITRE1",
               "system": "ND",
               "typeId": "Demanda",
               "subareaId": "Are0017",
               "subareaName": "Bogota",
               "substations": "ND",
               "substationList": [],
               "companyId": "Cia0056",
               "companyName": "CODENSA S.A. E.S.P.",
               "companyShortName": "CODENSA",
               "cano": "ND",
               "maneuverTime": null,
               "voltageLevel": null,
               "consignable": "ND",
               "encapsulated": false,
               "penalized": false,
               "qualityScheme": null,
               "aditionalInfoList": {
                  "effectiveCapacity": null,
                  "investorNumber": null,
                  "group": null
               }
            },
            "scheduledStartDate": "2021-03-06T05:00:00",
            "scheduledEndDate": "2021-03-09T17:29:00",
            "realStartDate": "2021-03-06T05:00:00",
            "realEndDate": null,
            "causeRealStartDateChangeId": "",
            "causeRealStartDateChange": {
               "id": "",
               "value": "",
               "description": ""
            },
            "causeRealEndDateChangeId": null,
            "causeRealEndDateChange": {
               "id": null,
               "value": null,
               "description": null
            },
            "affectationDetail": null,
            "flagStartColor": "gray",
            "flagEndColor": "blue",
            "aditionalInfo": "MORATO_1 : 10 MW"
         },
         {
            "id": "T0016108",
            "affectationTypeId": "(TDC) - Traslado de Carga",
            "affectationType": {
               "id": "affId",
               "value": "(TDC) - Traslado de Carga",
               "description": "(TDC) - Traslado de Carga"
            },
            "consignmentId": "C0191306",
            "elementId": "Beq0203",
            "element": {
               "id": "Beq0203",
               "code": null,
               "name": "SUBA___1",
               "system": "ND",
               "typeId": "Demanda",
               "subareaId": "Are0017",
               "subareaName": "Bogota",
               "substations": "ND",
               "substationList": [],
               "companyId": "Cia0056",
               "companyName": "CODENSA S.A. E.S.P.",
               "companyShortName": "CODENSA",
               "cano": "ND",
               "maneuverTime": null,
               "voltageLevel": null,
               "consignable": "ND",
               "encapsulated": false,
               "penalized": false,
               "qualityScheme": null,
               "aditionalInfoList": {
                  "effectiveCapacity": null,
                  "investorNumber": null,
                  "group": null
               }
            },
            "scheduledStartDate": "2021-03-06T05:00:00",
            "scheduledEndDate": "2021-03-09T17:29:00",
            "realStartDate": "2021-03-06T05:00:00",
            "realEndDate": null,
            "causeRealStartDateChangeId": "",
            "causeRealStartDateChange": {
               "id": "",
               "value": "",
               "description": ""
            },
            "causeRealEndDateChangeId": null,
            "causeRealEndDateChange": {
               "id": null,
               "value": null,
               "description": null
            },
            "affectationDetail": null,
            "flagStartColor": "gray",
            "flagEndColor": "blue",
            "aditionalInfo": "MORATO_1 : 1 MW"
         },
         {
            "id": "T0016106",
            "affectationTypeId": "(TDC) - Traslado de Carga",
            "affectationType": {
               "id": "affId",
               "value": "(TDC) - Traslado de Carga",
               "description": "(TDC) - Traslado de Carga"
            },
            "consignmentId": "C0191306",
            "elementId": "Beq0208",
            "element": {
               "id": "Beq0208",
               "code": null,
               "name": "TIBABUY1",
               "system": "ND",
               "typeId": "Demanda",
               "subareaId": "Are0017",
               "subareaName": "Bogota",
               "substations": "ND",
               "substationList": [],
               "companyId": "Cia0056",
               "companyName": "CODENSA S.A. E.S.P.",
               "companyShortName": "CODENSA",
               "cano": "ND",
               "maneuverTime": null,
               "voltageLevel": null,
               "consignable": "ND",
               "encapsulated": false,
               "penalized": false,
               "qualityScheme": null,
               "aditionalInfoList": {
                  "effectiveCapacity": null,
                  "investorNumber": null,
                  "group": null
               }
            },
            "scheduledStartDate": "2021-03-06T05:00:00",
            "scheduledEndDate": "2021-03-09T17:29:00",
            "realStartDate": "2021-03-06T05:00:00",
            "realEndDate": null,
            "causeRealStartDateChangeId": "",
            "causeRealStartDateChange": {
               "id": "",
               "value": "",
               "description": ""
            },
            "causeRealEndDateChangeId": null,
            "causeRealEndDateChange": {
               "id": null,
               "value": null,
               "description": null
            },
            "affectationDetail": null,
            "flagStartColor": "gray",
            "flagEndColor": "blue",
            "aditionalInfo": "MORATO_1 : 1 MW"
         },
         {
            "id": "A0299109",
            "affectationTypeId": "(AP) - DesenergizadaParcial",
            "affectationType": {
               "id": "affId",
               "value": "(AP) - DesenergizadaParcial",
               "description": "(AP) - DesenergizadaParcial"
            },
            "consignmentId": "C0191306",
            "elementId": "Lin0306",
            "element": {
               "id": "Lin0306",
               "code": null,
               "name": "MORATO - USAQUEN 1 115 kV",
               "system": "ND",
               "typeId": "Linea",
               "subareaId": "Are0017",
               "subareaName": "Bogota",
               "substations": "ND",
               "substationList": [],
               "companyId": "Cia0056",
               "companyName": "CODENSA S.A. E.S.P.",
               "companyShortName": "CODENSA",
               "cano": "ND",
               "maneuverTime": null,
               "voltageLevel": null,
               "consignable": "ND",
               "encapsulated": false,
               "penalized": false,
               "qualityScheme": null,
               "aditionalInfoList": {
                  "effectiveCapacity": null,
                  "investorNumber": null,
                  "group": null
               }
            },
            "scheduledStartDate": "2021-03-09T17:30:00",
            "scheduledEndDate": "2021-03-22T23:59:00",
            "realStartDate": "2021-03-09T17:30:00",
            "realEndDate": null,
            "causeRealStartDateChangeId": "",
            "causeRealStartDateChange": {
               "id": "",
               "value": "",
               "description": ""
            },
            "causeRealEndDateChangeId": null,
            "causeRealEndDateChange": {
               "id": null,
               "value": null,
               "description": null
            },
            "affectationDetail": null,
            "flagStartColor": "gray",
            "flagEndColor": "blue",
            "aditionalInfo": "EnergizaLineaSALITREUSAQUENTMORATO115kV"
         }
      ],
      "elementId": "Lin0306",
      "element": {
         "id": "Lin0306",
         "code": null,
         "name": "MORATO - USAQUEN 1 115 kV",
         "system": "ND",
         "typeId": "Linea",
         "subareaId": "Are0017",
         "subareaName": "Bogota",
         "substations": "ND",
         "substationList": [],
         "companyId": "Cia0056",
         "companyName": "CODENSA S.A. E.S.P.",
         "companyShortName": "CODENSA",
         "cano": "ND",
         "maneuverTime": null,
         "voltageLevel": null,
         "consignable": "ND",
         "encapsulated": false,
         "penalized": false,
         "qualityScheme": null,
         "aditionalInfoList": {
            "effectiveCapacity": null,
            "investorNumber": null,
            "group": null
         }
      },
      "flagStartColor": "gray",
      "flagEndColor": "blue",
      "flows": [
         {
            "flowId": "2e89cd9c-298e-40a6-b443-08d97796d77a",
            "flowStatusId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
            "flowStatusName": "Aprobada",
            "startDate": "2021-09-14T03:00:00",
            "endDate": "2021-09-14T03:00:00",
            "realStartDate": null,
            "realEndDate": null,
            "consecutive": "M0004396",
            "description": "MORATO - USAQUEN 1 115 kV",
            "statusType": {
               "id": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
               "type": null,
               "typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value": "Aprobada",
               "description": "Aprobada",
               "order": 2,
               "disabled": false
            }
         },
         {
            "flowId": "6799c6a8-03e5-475c-39d9-08d9873c011d",
            "flowStatusId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
            "flowStatusName": "Aprobada",
            "startDate": "2021-10-04T00:00:00",
            "endDate": "2021-10-04T00:05:00",
            "realStartDate": null,
            "realEndDate": null,
            "consecutive": "M0004445",
            "description": "SAN FACON - SAN JOSE (BOGOTA) 1 57.5 kV",
            "statusType": {
               "id": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
               "type": null,
               "typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
               "value": "Aprobada",
               "description": "Aprobada",
               "order": 2,
               "disabled": false
            }
         }
      ],
      "consignmentImpact": {
         "id": "5304f85a-c36c-4573-d1f8-08d988d92fac",
         "consignmentId": "C0191306",
         "date": "2021-10-06T00:00:00",
         "operativeImpact": true,
         "hasOperativeImpact": "Si",
         "operativeImpactManually": false,
         "lockedAuthorization": true,
         "hasAuthorization": "No",
         "lockedAuthorizationManually": false,
         "recele": false,
         "hasRECELE": "No",
         "receleConsecutiveByDate": 0,
         "suspencion": true,
         "hasSuspencion": "Si",
         "npc": false,
         "hasNPC": "No",
         "dna": true
      },
      "flowConsignmentGroup": {
         "id": "5741856a-0d08-4e4e-6f96-08d988e04cde",
         "consignmentId": "C0191306",
         "date": "2021-10-06T00:00:00",
         "groupNumber": 1,
         "flowGroupConsecutive": "GF0000506"
      },
      "maintenanceOrigin": "Normal",
      "descriptionWork": "Trabajos asociados al origen de mantenimiento de la consignación",
      "observations": "Reconfiguración en la red eléctrica",
      "observationCnd": "CODENSA S.A. E.S.P. debe informar a los agentes involucrados o afectados por esta intervención.\nNo trabajar en periodos de máxima demanda P19, P20 y P21",
      "conditionEmergency": null,
      "observationEmergency": null
   }
]

const affectationsViewMocks: Array<any> = [
	{
		"id": "A0299243",
		"consignmentId": "C0186113",
		"type": "Inicio",
		"date": "2021-03-18T07:00:00",
		"flagColor": "gray",
		"affectationName": "(AP) - DesenergizadaParcial",
		"details": "ENERGIZADO POR B200",
		"elementId": "Bah0269",
		"elementTypeId": "BahiaTrafo",
		"elementName": "BT JAMONDINO 1 150 MVA 230 kV",
		"elementCompanyId": "Cia5844",
		"elementCompanyName": "ISA INTERCOLOMBIA S.A. E.S.P.",
		"elementCompanyShortName": "INTERCOLOMBIA",
		"consignment": {
			"id": "C0186113",
			"consecutive": "C0186113",
			"consignmentGroup": null,
			"scheduledStartDate": "2021-03-18T07:00:00",
			"scheduledEndDate": "2021-03-22T17:30:00",
			"realStartDate": "2021-03-18T07:00:00",
			"realEndDate": null,
			"colorId": "Amarilla",
			"color": {
				"id": "Amarilla",
				"value": "Amarilla",
				"description": "Amarilla"
			},
			"levelImpactId": "Niv0006",
			"levelImpact": {
				"id": "Niv0006",
				"value": "Niv0006",
				"description": "Niv0006"
			},
			"entryTypeId": "Plan",
			"entryType": {
				"id": "Plan",
				"value": "Plan",
				"description": "Plan"
			},
			"actualStatusId": "EnEjecucion",
			"actualStatus": {
				"id": "EnEjecucion",
				"value": "EnEjecucion",
				"description": "EnEjecucion"
			},
			"causeStatusChangeId": "RelAgente",
			"statusChangeDate": "2021-03-18T03:05:00",
			"updateDate": "2021-03-18T03:05:00",
			"updateRealDate": null,
			"statusChangeObservation": null,
			"causeStatusChange": {
				"id": "RelAgente",
				"value": "RelAgente",
				"description": "RelAgente"
			},
			"affectations": [
				{
					"id": "A0299243",
					"affectationTypeId": "(AP) - DesenergizadaParcial",
					"affectationType": {
						"id": "affId",
						"value": "(AP) - DesenergizadaParcial",
						"description": "(AP) - DesenergizadaParcial"
					},
					"consignmentId": "C0186113",
					"elementId": "Bah0269",
					"element": {
						"id": "Bah0269",
						"code": null,
						"name": "BT JAMONDINO 1 150 MVA 230 kV",
						"system": "ND",
						"typeId": "BahiaTrafo",
						"subareaId": "Are0019",
						"subareaName": "Cauca-Narino",
						"substations": "ND",
						"substationList": [],
						"companyId": "Cia5844",
						"companyName": "ISA INTERCOLOMBIA S.A. E.S.P.",
						"companyShortName": "INTERCOLOMBIA",
						"cano": "ND",
						"maneuverTime": null,
						"voltageLevel": null,
						"consignable": "ND",
						"encapsulated": false,
						"penalized": false,
						"qualityScheme": null,
						"aditionalInfoList": {
							"effectiveCapacity": null,
							"investorNumber": null,
							"group": null
						}
					},
					"scheduledStartDate": "2021-03-18T07:00:00",
					"scheduledEndDate": "2021-03-19T17:00:00",
					"realStartDate": "2021-03-18T07:00:00",
					"realEndDate": null,
					"causeRealStartDateChangeId": "",
					"causeRealStartDateChange": {
						"id": "",
						"value": "",
						"description": ""
					},
					"causeRealEndDateChangeId": null,
					"causeRealEndDateChange": {
						"id": null,
						"value": null,
						"description": null
					},
					"affectationDetail": null,
					"flagStartColor": "gray",
					"flagEndColor": "blue",
					"aditionalInfo": "ENERGIZADO POR B200",
					"flag": {
						"flagStartColor": "gray",
						"flagStartColorId": "gray",
						"flagEndColor": "blue",
						"flagEndColorId": "blue"
					}
				}
			],
			"elementId": "Bah0269",
			"element": {
				"id": "Bah0269",
				"code": null,
				"name": "BT JAMONDINO 1 150 MVA 230 kV",
				"system": "ND",
				"typeId": "BahiaTrafo",
				"subareaId": "Are0019",
				"subareaName": "Cauca-Narino",
				"substations": "ND",
				"substationList": [],
				"companyId": "Cia5844",
				"companyName": "ISA INTERCOLOMBIA S.A. E.S.P.",
				"companyShortName": "INTERCOLOMBIA",
				"cano": "ND",
				"maneuverTime": null,
				"voltageLevel": null,
				"consignable": "ND",
				"encapsulated": false,
				"penalized": false,
				"qualityScheme": null,
				"aditionalInfoList": {
					"effectiveCapacity": null,
					"investorNumber": null,
					"group": null
				}
			},
			"flagStartColor": "gray",
			"flagEndColor": "blue",
			"flows": [
				{
					"flowId": "3a2b5f0f-f3ad-48a9-cf56-08d9b0225194",
					"flowStatusId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
					"flowStatusName": "Aprobada",
					"startDate": "2021-11-24T16:34:00",
					"endDate": "2021-11-25T16:34:00",
					"realStartDate": null,
					"realEndDate": null,
					"consecutive": "M0004663",
					"description": "BT JAMONDINO 1 150 MVA 230 kV",
					"statusType": {
						"id": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
						"type": null,
						"typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
						"value": "Aprobada",
						"description": "Aprobada",
						"order": 2,
						"disabled": false
					},
					"statusAuthorizationId": "215b6ae6-e38e-4c1b-966d-67cb3b966600",
					"statusAuthorization": {
						"id": "215b6ae6-e38e-4c1b-966d-67cb3b966600",
						"type": null,
						"typeId": "e64f95da-91bf-4f7e-912b-89fd9904df08",
						"value": "Ninguna",
						"description": "Ninguna",
						"order": 3,
						"disabled": false
					},
					"classColor": "maneuver-late"
				}
			],
			"consignmentImpact": {
				"id": "00000000-0000-0000-0000-000000000000",
				"consignmentId": null,
				"date": "0001-01-01T00:00:00",
				"operativeImpact": false,
				"hasOperativeImpact": "No",
				"operativeImpactManually": false,
				"recele": false,
				"receleConsecutiveByDate": 0,
				"suspencion": false,
				"hasSuspencion": false,
				"npc": false,
				"hasNPC": false,
				"dna": null
			},
			"flowConsignmentGroup": {
				"id": "00000000-0000-0000-0000-000000000000",
				"consignmentId": null,
				"date": "0001-01-01T00:00:00",
				"groupNumber": 0,
				"flowGroupConsecutive": null
			},
			"maintenanceOrigin": "MtoMayor",
			"descriptionWork": "Mantenimiento correctivo",
			"observations": "Ninguna",
			"observationCnd": "ISA INTERCOLOMBIA S.A. E.S.P. debe informar a los agentes involucrados o afectados por esta intervención.\\nNo trabajar en periodos de máxima demanda P19, P20 y P21",
			"conditionEmergency": null,
			"observationEmergency": null,
			"param": "SI",
			"receleError": false,
			"flowStatusField": "Aprobada",
			"flag": {
				"flagStartColor": "gray",
				"flagStartColorId": "gray",
				"flagEndColor": "blue",
				"flagEndColorId": "blue"
			},
			"flagAuthorization": "Ninguna"
		},
		"consignmentImpact": {
			"id": "00000000-0000-0000-0000-000000000000",
			"consignmentId": null,
			"date": "0001-01-01T00:00:00",
			"operativeImpact": false,
			"hasOperativeImpact": "No",
			"operativeImpactManually": false,
			"recele": false,
			"receleConsecutiveByDate": 0,
			"suspencion": false,
			"hasSuspencion": false,
			"npc": false,
			"hasNPC": false,
			"dna": null
		},
		"receleError": false,
		"actualStatus": {
			"id": "EnEjecucion",
			"value": "EnEjecucion",
			"description": "EnEjecucion"
		},
		"flowConsignmentGroup": {
			"id": "00000000-0000-0000-0000-000000000000",
			"consignmentId": null,
			"date": "0001-01-01T00:00:00",
			"groupNumber": 0,
			"flowGroupConsecutive": null
		},
		"flows": [
			{
				"flowId": "3a2b5f0f-f3ad-48a9-cf56-08d9b0225194",
				"flowStatusId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
				"flowStatusName": "Aprobada",
				"startDate": "2021-11-24T16:34:00",
				"endDate": "2021-11-25T16:34:00",
				"realStartDate": null,
				"realEndDate": null,
				"consecutive": "M0004663",
				"description": "BT JAMONDINO 1 150 MVA 230 kV",
				"statusType": {
					"id": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
					"type": null,
					"typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
					"value": "Aprobada",
					"description": "Aprobada",
					"order": 2,
					"disabled": false
				},
				"statusAuthorizationId": "215b6ae6-e38e-4c1b-966d-67cb3b966600",
				"statusAuthorization": {
					"id": "215b6ae6-e38e-4c1b-966d-67cb3b966600",
					"type": null,
					"typeId": "e64f95da-91bf-4f7e-912b-89fd9904df08",
					"value": "Ninguna",
					"description": "Ninguna",
					"order": 3,
					"disabled": false
				},
				"classColor": "maneuver-late"
			}
		]
	},
	{
		"id": "A0304139",
		"consignmentId": "C0193834",
		"type": "Inicio",
		"date": "2021-03-18T07:00:00",
		"flagColor": "gray",
		"affectationName": "(AP) - DesenergizadaAterrizada",
		"details": null,
		"elementId": "Lin1219",
		"elementTypeId": "Linea",
		"elementName": "EL TIGRE - LA CRUZADA 1 110 kV",
		"elementCompanyId": "Cia0021",
		"elementCompanyName": "EMPRESAS PUBLICAS DE MEDELLIN E.S.P.",
		"elementCompanyShortName": "EEPPM",
		"consignment": {
			"id": "C0193834",
			"consecutive": "C0193834",
			"consignmentGroup": null,
			"scheduledStartDate": "2021-03-18T07:00:00",
			"scheduledEndDate": "2021-03-18T17:30:00",
			"realStartDate": "2021-03-18T07:00:00",
			"realEndDate": null,
			"colorId": "Amarilla",
			"color": {
				"id": "Amarilla",
				"value": "Amarilla",
				"description": "Amarilla"
			},
			"levelImpactId": "Niv0005",
			"levelImpact": {
				"id": "Niv0005",
				"value": "Niv0005",
				"description": "Niv0005"
			},
			"entryTypeId": "FueraPSM",
			"entryType": {
				"id": "FueraPSM",
				"value": "FueraPSM",
				"description": "FueraPSM"
			},
			"actualStatusId": "EnEjecucion",
			"actualStatus": {
				"id": "EnEjecucion",
				"value": "EnEjecucion",
				"description": "EnEjecucion"
			},
			"causeStatusChangeId": "RelAgente",
			"statusChangeDate": "2021-03-18T03:08:00",
			"updateDate": "2021-03-18T03:08:00",
			"updateRealDate": null,
			"statusChangeObservation": null,
			"causeStatusChange": {
				"id": "RelAgente",
				"value": "RelAgente",
				"description": "RelAgente"
			},
			"affectations": [
				{
					"id": "A0304139",
					"affectationTypeId": "(AP) - DesenergizadaAterrizada",
					"affectationType": {
						"id": "affId",
						"value": "(AP) - DesenergizadaAterrizada",
						"description": "(AP) - DesenergizadaAterrizada"
					},
					"consignmentId": "C0193834",
					"elementId": "Lin1219",
					"element": {
						"id": "Lin1219",
						"code": null,
						"name": "EL TIGRE - LA CRUZADA 1 110 kV",
						"system": "ND",
						"typeId": "Linea",
						"subareaId": "Are0015",
						"subareaName": "Antioquia",
						"substations": "ND",
						"substationList": [],
						"companyId": "Cia0021",
						"companyName": "EMPRESAS PUBLICAS DE MEDELLIN E.S.P.",
						"companyShortName": "EEPPM",
						"cano": "ND",
						"maneuverTime": null,
						"voltageLevel": null,
						"consignable": "ND",
						"encapsulated": false,
						"penalized": false,
						"qualityScheme": null,
						"aditionalInfoList": {
							"effectiveCapacity": null,
							"investorNumber": null,
							"group": null
						}
					},
					"scheduledStartDate": "2021-03-18T07:00:00",
					"scheduledEndDate": "2021-03-18T17:30:00",
					"realStartDate": "2021-03-18T07:00:00",
					"realEndDate": null,
					"causeRealStartDateChangeId": "",
					"causeRealStartDateChange": {
						"id": "",
						"value": "",
						"description": ""
					},
					"causeRealEndDateChangeId": null,
					"causeRealEndDateChange": {
						"id": null,
						"value": null,
						"description": null
					},
					"affectationDetail": null,
					"flagStartColor": "gray",
					"flagEndColor": "blue",
					"aditionalInfo": null,
					"flag": {
						"flagStartColor": "gray",
						"flagStartColorId": "gray",
						"flagEndColor": "blue",
						"flagEndColorId": "blue"
					}
				}
			],
			"elementId": "Lin1219",
			"element": {
				"id": "Lin1219",
				"code": null,
				"name": "EL TIGRE - LA CRUZADA 1 110 kV",
				"system": "ND",
				"typeId": "Linea",
				"subareaId": "Are0015",
				"subareaName": "Antioquia",
				"substations": "ND",
				"substationList": [],
				"companyId": "Cia0021",
				"companyName": "EMPRESAS PUBLICAS DE MEDELLIN E.S.P.",
				"companyShortName": "EEPPM",
				"cano": "ND",
				"maneuverTime": null,
				"voltageLevel": null,
				"consignable": "ND",
				"encapsulated": false,
				"penalized": false,
				"qualityScheme": null,
				"aditionalInfoList": {
					"effectiveCapacity": null,
					"investorNumber": null,
					"group": null
				}
			},
			"flagStartColor": "gray",
			"flagEndColor": "blue",
			"flows": [
				{
					"flowId": "31471f0c-f36c-4c4f-27ad-08d9af809df5",
					"flowStatusId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
					"flowStatusName": "Aprobada",
					"startDate": "2021-11-24T00:00:00",
					"endDate": "2021-11-24T00:05:00",
					"realStartDate": null,
					"realEndDate": null,
					"consecutive": "M0004639",
					"description": "EL TIGRE - LA CRUZADA 1 110 kV",
					"statusType": {
						"id": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
						"type": null,
						"typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
						"value": "Aprobada",
						"description": "Aprobada",
						"order": 2,
						"disabled": false
					},
					"statusAuthorizationId": "215b6ae6-e38e-4c1b-966d-67cb3b966600",
					"statusAuthorization": {
						"id": "215b6ae6-e38e-4c1b-966d-67cb3b966600",
						"type": null,
						"typeId": "e64f95da-91bf-4f7e-912b-89fd9904df08",
						"value": "Ninguna",
						"description": "Ninguna",
						"order": 3,
						"disabled": false
					},
					"classColor": "maneuver-late"
				},
				{
					"flowId": "388f2c85-4c87-421b-2c72-08d9b354e7ea",
					"flowStatusId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
					"flowStatusName": "Aprobada",
					"startDate": "2021-11-29T00:00:00",
					"endDate": "2021-11-29T00:05:00",
					"realStartDate": null,
					"realEndDate": null,
					"consecutive": "M0004676",
					"description": "EL TIGRE - LA CRUZADA 1 110 kV",
					"statusType": {
						"id": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
						"type": null,
						"typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
						"value": "Aprobada",
						"description": "Aprobada",
						"order": 2,
						"disabled": false
					},
					"statusAuthorizationId": "215b6ae6-e38e-4c1b-966d-67cb3b966600",
					"statusAuthorization": {
						"id": "215b6ae6-e38e-4c1b-966d-67cb3b966600",
						"type": null,
						"typeId": "e64f95da-91bf-4f7e-912b-89fd9904df08",
						"value": "Ninguna",
						"description": "Ninguna",
						"order": 3,
						"disabled": false
					},
					"classColor": "maneuver-late"
				}
			],
			"consignmentImpact": {
				"id": "00000000-0000-0000-0000-000000000000",
				"consignmentId": null,
				"date": "0001-01-01T00:00:00",
				"operativeImpact": false,
				"hasOperativeImpact": "No",
				"operativeImpactManually": false,
				"recele": false,
				"hasRECELE": "No",
				"receleConsecutiveByDate": 0,
				"suspencion": false,
				"hasSuspencion": "No",
				"npc": false,
				"hasNPC": "No",
				"dna": null
			},
			"flowConsignmentGroup": {
				"id": "00000000-0000-0000-0000-000000000000",
				"consignmentId": null,
				"date": "0001-01-01T00:00:00",
				"groupNumber": 0,
				"flowGroupConsecutive": null
			},
			"maintenanceOrigin": "Expansion",
			"descriptionWork": "Trabajos asociados al origen de mantenimiento de la consignación",
			"observations": "Bajo esta consignación no se energizan nuevos activos\\nProyecto de expansión asociado: UPME01-2013_Sogamoso-Norte-NvaEsperanza500kV\\nNinguna",
			"observationCnd": "EMPRESAS PUBLICAS DE MEDELLIN E.S.P. debe informar a los agentes involucrados o afectados por esta intervención.",
			"conditionEmergency": null,
			"observationEmergency": null,
			"param": "SI",
			"receleError": false,
			"flowStatusField": "Aprobada",
			"flag": {
				"flagStartColor": "gray",
				"flagStartColorId": "gray",
				"flagEndColor": "blue",
				"flagEndColorId": "blue"
			},
			"flagAuthorization": "Ninguna"
		},
		"consignmentImpact": {
			"id": "00000000-0000-0000-0000-000000000000",
			"consignmentId": null,
			"date": "0001-01-01T00:00:00",
			"operativeImpact": false,
			"hasOperativeImpact": "No",
			"operativeImpactManually": false,
			"recele": false,
			"hasRECELE": "No",
			"receleConsecutiveByDate": 0,
			"suspencion": false,
			"hasSuspencion": "No",
			"npc": false,
			"hasNPC": "No",
			"dna": null
		},
		"receleError": false,
		"actualStatus": {
			"id": "EnEjecucion",
			"value": "EnEjecucion",
			"description": "EnEjecucion"
		},
		"flowConsignmentGroup": {
			"id": "00000000-0000-0000-0000-000000000000",
			"consignmentId": null,
			"date": "0001-01-01T00:00:00",
			"groupNumber": 0,
			"flowGroupConsecutive": null
		},
		"flows": [
			{
				"flowId": "31471f0c-f36c-4c4f-27ad-08d9af809df5",
				"flowStatusId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
				"flowStatusName": "Aprobada",
				"startDate": "2021-11-24T00:00:00",
				"endDate": "2021-11-24T00:05:00",
				"realStartDate": null,
				"realEndDate": null,
				"consecutive": "M0004639",
				"description": "EL TIGRE - LA CRUZADA 1 110 kV",
				"statusType": {
					"id": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
					"type": null,
					"typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
					"value": "Aprobada",
					"description": "Aprobada",
					"order": 2,
					"disabled": false
				},
				"statusAuthorizationId": "215b6ae6-e38e-4c1b-966d-67cb3b966600",
				"statusAuthorization": {
					"id": "215b6ae6-e38e-4c1b-966d-67cb3b966600",
					"type": null,
					"typeId": "e64f95da-91bf-4f7e-912b-89fd9904df08",
					"value": "Ninguna",
					"description": "Ninguna",
					"order": 3,
					"disabled": false
				},
				"classColor": "maneuver-late"
			},
			{
				"flowId": "388f2c85-4c87-421b-2c72-08d9b354e7ea",
				"flowStatusId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
				"flowStatusName": "Aprobada",
				"startDate": "2021-11-29T00:00:00",
				"endDate": "2021-11-29T00:05:00",
				"realStartDate": null,
				"realEndDate": null,
				"consecutive": "M0004676",
				"description": "EL TIGRE - LA CRUZADA 1 110 kV",
				"statusType": {
					"id": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
					"type": null,
					"typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
					"value": "Aprobada",
					"description": "Aprobada",
					"order": 2,
					"disabled": false
				},
				"statusAuthorizationId": "215b6ae6-e38e-4c1b-966d-67cb3b966600",
				"statusAuthorization": {
					"id": "215b6ae6-e38e-4c1b-966d-67cb3b966600",
					"type": null,
					"typeId": "e64f95da-91bf-4f7e-912b-89fd9904df08",
					"value": "Ninguna",
					"description": "Ninguna",
					"order": 3,
					"disabled": false
				},
				"classColor": "maneuver-late"
			}
		]
	}
]