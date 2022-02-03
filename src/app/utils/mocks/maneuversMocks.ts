export class maneuversMocksService {
   loadConsignamentMock(){
      return dataConsignamentMock;
   }
   loadEditConsignamentMock(){
      return dataMockEditListener;
   }
   loadDataConsignacionValidateMock(){
      return dataConsignacionValidate;
   }
}

const dataConsignamentMock: Array<any> = [
   {
      "id": "C0176764",
      "consecutive": "C0176764",
      "consignmentGroup": null,
      "scheduledStartDate": "2020-05-06T00:00:00",
      "scheduledEndDate": "2020-05-26T05:00:00",
      "realStartDate": "2020-05-06T00:01:00",
      "realEndDate": null,
      "colorId": "Amarilla",
      "receleError": false,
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
      "causeRealStartDateChangeId": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
      "causeRealEndDateChangeId": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
      "statusChangeDate": "2020-05-08T19:23:00",
      "statusChangeObservation": null,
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
            "id": "A0273803",
            "affectationTypeId": "affId",
            "affectationType": {
               "id": "affId",
               "value": "(EA) - Desenergizada",
               "description": "(EA) - Desenergizada"
            },
            "consignmentId": "C0176764",
            "elementId": "Lin0590",
            "element": {
               "id": "Lin0590",
               "code": null,
               "name": "SAN MARCOS (VALLE) - GUACHAL 2 115 kV",
               "system": "ND",
               "typeId": "Linea",
               "subareaId": "Are0032",
               "subareaName": "Valle",
               "substations": "ND",
               "companyId": "Cia0017",
               "companyName": "CELSIA COLOMBIA S.A. E.S.P.",
               "companyShortName": "CELSIA COLOMBIA"
            },
            "scheduledStartDate": "2020-05-13T00:00:00",
            "scheduledEndDate": "2020-05-13T05:00:00",
            "realStartDate": "2020-05-13T00:02:00",
            "realEndDate": null,
            "causeRealStartDateChangeId": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
            "causeRealStartDateChange": {
               "id": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
               "value": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
               "description": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3"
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
         },
         {
            "id": "A0273801",
            "affectationTypeId": "affId",
            "affectationType": {
               "id": "affId",
               "value": "(EA) - Desenergizada",
               "description": "(EA) - Desenergizada"
            },
            "consignmentId": "C0176764",
            "elementId": "Bah0983",
            "element": {
               "id": "Bah0983",
               "code": null,
               "name": "BL2 SAN MARCOS (VALLE) A GUACHAL 115 kV",
               "system": "ND",
               "typeId": "BahiaLinea",
               "subareaId": "Are0032",
               "subareaName": "Valle",
               "substations": "ND",
               "companyId": "Cia0017",
               "companyName": "CELSIA COLOMBIA S.A. E.S.P.",
               "companyShortName": "CELSIA COLOMBIA"
            },
            "scheduledStartDate": "2020-05-13T00:00:00",
            "scheduledEndDate": "2020-05-13T05:00:00",
            "realStartDate": null,
            "realEndDate": null,
            "causeRealStartDateChangeId": null,
            "causeRealStartDateChange": {
               "id": null,
               "value": null,
               "description": null
            },
            "causeRealEndDateChangeId": null,
            "causeRealEndDateChange": {
               "id": null,
               "value": null,
               "description": null
            },
            "affectationDetail": null,
            "flagStartColor": "blue",
            "flagEndColor": "blue",
            "aditionalInfo": null,
            "flag": {
               "flagStartColor": "blue",
               "flagStartColorId": "blue",
               "flagEndColor": "blue",
               "flagEndColorId": "blue"
            }
         },
         {
            "id": "A0273787",
            "affectationTypeId": "affId",
            "affectationType": {
               "id": "affId",
               "value": "(AP) - Desenergizada",
               "description": "(AP) - Desenergizada"
            },
            "consignmentId": "C0176764",
            "elementId": "Bah5832",
            "element": {
               "id": "Bah5832",
               "code": null,
               "name": "SAN MARCOS CAMPO M020 115 KV",
               "system": "ND",
               "typeId": "BahiaCentral",
               "subareaId": "Are0032",
               "subareaName": "Valle",
               "substations": "ND",
               "companyId": "Cia0017",
               "companyName": "CELSIA COLOMBIA S.A. E.S.P.",
               "companyShortName": "CELSIA COLOMBIA"
            },
            "scheduledStartDate": "2020-05-13T00:00:00",
            "scheduledEndDate": "2020-05-13T05:00:00",
            "realStartDate": null,
            "realEndDate": null,
            "causeRealStartDateChangeId": null,
            "causeRealStartDateChange": {
               "id": null,
               "value": null,
               "description": null
            },
            "causeRealEndDateChangeId": null,
            "causeRealEndDateChange": {
               "id": null,
               "value": null,
               "description": null
            },
            "affectationDetail": null,
            "flagStartColor": "blue",
            "flagEndColor": "blue",
            "aditionalInfo": null,
            "flag": {
               "flagStartColor": "blue",
               "flagStartColorId": "blue",
               "flagEndColor": "blue",
               "flagEndColorId": "blue"
            }
         },
         {
            "id": "A0273802",
            "affectationTypeId": "affId",
            "affectationType": {
               "id": "affId",
               "value": "(EA) - Desenergizada",
               "description": "(EA) - Desenergizada"
            },
            "consignmentId": "C0176764",
            "elementId": "Bah1373",
            "element": {
               "id": "Bah1373",
               "code": null,
               "name": "BL2 GUACHAL A SAN MARCOS (VALLE) 115 kV",
               "system": "ND",
               "typeId": "BahiaLinea",
               "subareaId": "Are0032",
               "subareaName": "Valle",
               "substations": "ND",
               "companyId": "Cia0017",
               "companyName": "CELSIA COLOMBIA S.A. E.S.P.",
               "companyShortName": "CELSIA COLOMBIA"
            },
            "scheduledStartDate": "2020-05-13T00:00:00",
            "scheduledEndDate": "2020-05-13T05:00:00",
            "realStartDate": null,
            "realEndDate": null,
            "causeRealStartDateChangeId": null,
            "causeRealStartDateChange": {
               "id": null,
               "value": null,
               "description": null
            },
            "causeRealEndDateChangeId": null,
            "causeRealEndDateChange": {
               "id": null,
               "value": null,
               "description": null
            },
            "affectationDetail": null,
            "flagStartColor": "blue",
            "flagEndColor": "blue",
            "aditionalInfo": null,
            "flag": {
               "flagStartColor": "blue",
               "flagStartColorId": "blue",
               "flagEndColor": "blue",
               "flagEndColorId": "blue"
            }
         }
      ],
      "elementId": "Bah5832",
      "element": {
         "id": "Bah5832",
         "code": null,
         "name": "SAN MARCOS CAMPO M020 115 KV",
         "system": "ND",
         "typeId": "BahiaCentral",
         "subareaId": "Are0032",
         "subareaName": "Valle",
         "substations": "ND",
         "companyId": "Cia0017",
         "companyName": "CELSIA COLOMBIA S.A. E.S.P.",
         "companyShortName": "CELSIA COLOMBIA"
      },
      "flagStartColor": "gray",
      "flagEndColor": "",
      "flows": [],
      "consignmentImpact": {
         "id": "00000000-0000-0000-0000-000000000000",
         "consignmentId": null,
         "date": "0001-01-01T00:00:00",
         "operativeImpact": false,
         "operativeImpactManually": false,
         "recele": false,
         "preAuthorization": true
      },
      "flowConsignmentGroup": {
         "id": "00000000-0000-0000-0000-000000000000",
         "consignmentId": null,
         "date": "0001-01-01T00:00:00",
         "groupNumber": 0,
         "flowGroupConsecutive": null
      },
      "maintenanceOrigin": "Normal",
      "descriptionWork": "Mantenimiento preventivo\nMantenimiento correctivo",
      "observations": "Cambio de ajustes en control de equipos FACTS\nRD en esta y otras consignaciones simultáneas es NO simultáneo",
      "observationCnd": "CELSIA COLOMBIA S.A. E.S.P. debe informar a los agentes involucrados o afectados por esta intervención.\nNo trabajar en periodos de máxima demanda P19, P20 y P21",
      "conditionEmergency": null,
      "observationEmergency": null,
      "param": "NO",
      "flag": {
         "flagStartColor": "gray",
         "flagStartColorId": "gray",
         "flagEndColor": "",
         "flagEndColorId": ""
      }
   },
   {
      "index": "0",
      "id": "C0107138",
      "consecutive": "C0107138",
      "consignmentGroup": null,
      "scheduledStartDate": "2020-03-15T06:00:00",
      "scheduledEndDate": "2020-03-27T17:30:00",
      "realStartDate": "2020-03-15T06:52:00",
      "updateDate": "2020-03-27T17:30:00",
      "updateRealDate": "2020-03-15T06:52:00",
      "receleError": false,
      "realEndDate": null,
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
      "causeRealStartDateChangeId": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
      "causeRealEndDateChangeId": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
      "statusChangeDate": "2020-07-08T16:25:15",
      "statusChangeObservation": "",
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
          "id": "A0142193",
          "affectationTypeId": "(EA) - DesenergizadaAterrizada",
          "affectationType": {
            "id": "affId",
            "value": "(EA) - DesenergizadaAterrizada",
            "description": "(EA) - DesenergizadaAterrizada"
          },
          "consignmentId": "C0107138",
          "elementId": "Bah0909",
          "element": {
            "id": "Bah0909",
            "code": null,
            "name": "BL1 MUÑA A SAN CARLOS (BOGOTA) 115 kV",
            "system": "ND",
            "typeId": "BahiaLinea",
            "subareaId": "Are0017",
            "subareaName": "Bogota",
            "substations": "ND",
            "companyId": "Cia0056",
            "companyName": "CODENSA S.A. E.S.P.",
            "companyShortName": "CODENSA"
          },
          "scheduledStartDate": "2020-03-15T06:00:00",
          "scheduledEndDate": "2020-03-27T17:30:00",
          "realStartDate": "2020-03-15T07:00:00",
          "realEndDate": null,
          "causeRealStartDateChangeId": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
          "causeRealStartDateChange": {
            "id": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
            "value": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
            "description": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3"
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
      "elementId": "Lin0061",
      "element": {
        "id": "Lin0061",
        "code": null,
        "name": "MUÑA - SAN CARLOS (BOGOTA) 1 115 kV",
        "system": "ND",
        "typeId": "Linea",
        "subareaId": "Are0017",
        "subareaName": "Bogota",
        "substations": "ND",
        "companyId": "Cia0056",
        "companyName": "CODENSA S.A. E.S.P.",
        "companyShortName": "CODENSA"
      },
      "flagStartColor": "gray",
      "flagEndColor": "blue",
      "flows": [
        {
          "flowId": "f93e728c-c2fa-49db-7651-08d7d28299f7",
          "flowStatusId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
          "flowStatusName": "Aprobada",
          "startDate": "2020-03-28T00:00:00",
          "endDate": "2020-03-28T00:00:00",
          "realStartDate": null,
          "realEndDate": null,
          "consecutive": "M0001610",
          "description": null,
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
          "flowId": "64bdd26d-2d8e-4eeb-b46f-08d7d4be11da",
          "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
          "flowStatusName": "En Ejecución",
          "startDate": "2020-03-30T00:00:00",
          "endDate": "2020-03-30T00:00:00",
          "realStartDate": "2020-03-30T10:32:00",
          "realEndDate": null,
          "consecutive": "M0001618",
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
          "flowId": "eb01d801-986d-470d-b471-08d7d4be11da",
          "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
          "flowStatusName": "En Ejecución",
          "startDate": "2020-03-30T00:00:00",
          "endDate": "2020-03-30T00:00:00",
          "realStartDate": "2020-03-30T10:47:00",
          "realEndDate": null,
          "consecutive": "M0001620",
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
          "flowId": "0a1e6a2a-ebe6-4c7c-b478-08d7d4be11da",
          "flowStatusId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
          "flowStatusName": "Aprobada",
          "startDate": "2020-03-30T00:00:00",
          "endDate": "2020-03-30T00:00:00",
          "realStartDate": null,
          "realEndDate": null,
          "consecutive": "M0001627",
          "description": null,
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
          "flowId": "cbdf4cc0-b3f3-4de1-ac11-08d8241d6397",
          "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
          "flowStatusName": "En Ejecución",
          "startDate": "2020-07-09T00:00:00",
          "endDate": "2020-07-09T06:00:00",
          "realStartDate": "2020-07-09T21:40:00",
          "realEndDate": null,
          "consecutive": "M0002636",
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
          "flowId": "133f90ff-447c-4862-ac14-08d8241d6397",
          "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
          "flowStatusName": "En Ejecución",
          "startDate": "2020-07-09T00:00:00",
          "endDate": "2020-07-09T02:00:00",
          "realStartDate": "2020-07-09T23:23:00",
          "realEndDate": null,
          "consecutive": "M0002639",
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
          "flowId": "0d84287b-0a81-402e-ac1c-08d8241d6397",
          "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
          "flowStatusName": "En Ejecución",
          "startDate": "2020-07-10T00:00:00",
          "endDate": "2020-07-10T00:00:00",
          "realStartDate": "2020-07-10T09:53:00",
          "realEndDate": null,
          "consecutive": "M0002647",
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
          "flowId": "2033ba9c-0545-4dce-ac21-08d8241d6397",
          "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
          "flowStatusName": "En Ejecución",
          "startDate": "2020-07-10T00:00:00",
          "endDate": "2020-07-10T00:00:00",
          "realStartDate": "2020-07-10T10:37:00",
          "realEndDate": null,
          "consecutive": "M0002652",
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
          "flowId": "fb59793a-b5ee-4772-ac22-08d8241d6397",
          "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
          "flowStatusName": "En Ejecución",
          "startDate": "2020-07-10T00:00:00",
          "endDate": "2020-07-10T01:00:00",
          "realStartDate": "2020-07-10T10:57:00",
          "realEndDate": null,
          "consecutive": "M0002653",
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
          "flowId": "45ca5126-ece9-4d1a-976f-08d82c0b3808",
          "flowStatusId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
          "flowStatusName": "Aprobada",
          "startDate": "2020-07-20T00:00:00",
          "endDate": "2020-07-20T00:00:00",
          "realStartDate": null,
          "realEndDate": null,
          "consecutive": "M0002794",
          "description": null,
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
          "flowId": "e68bc28e-d2b0-48f4-f6a4-08d8329b93a5",
          "flowStatusId": "ac652d90-474a-49c2-ac66-70d158202f25",
          "flowStatusName": "Creada",
          "startDate": "2020-07-30T00:00:00",
          "endDate": "2020-07-30T00:00:00",
          "realStartDate": null,
          "realEndDate": null,
          "consecutive": "M0002916",
          "description": "",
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
        },
        {
          "flowId": "972cf6a3-57f9-4d35-f6a5-08d8329b93a5",
          "flowStatusId": "ac652d90-474a-49c2-ac66-70d158202f25",
          "flowStatusName": "Creada",
          "startDate": "2020-07-30T00:00:00",
          "endDate": "2020-07-30T00:00:00",
          "realStartDate": null,
          "realEndDate": null,
          "consecutive": "M0002917",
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
        },
        {
          "flowId": "b87c7d4b-58f1-4b5f-f6a6-08d8329b93a5",
          "flowStatusId": "ac652d90-474a-49c2-ac66-70d158202f25",
          "flowStatusName": "Creada",
          "startDate": "2020-07-30T00:00:00",
          "endDate": "2020-07-30T00:00:00",
          "realStartDate": null,
          "realEndDate": null,
          "consecutive": "M0002918",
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
        },
        {
          "flowId": "e411c33a-2d0e-4519-f6a7-08d8329b93a5",
          "flowStatusId": "ac652d90-474a-49c2-ac66-70d158202f25",
          "flowStatusName": "Creada",
          "startDate": "2020-07-30T00:00:00",
          "endDate": "2020-07-31T00:02:00",
          "realStartDate": null,
          "realEndDate": null,
          "consecutive": "M0002919",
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
        },
        {
          "flowId": "7a7ffecf-7ece-4dcd-f6aa-08d8329b93a5",
          "flowStatusId": "ac652d90-474a-49c2-ac66-70d158202f25",
          "flowStatusName": "Creada",
          "startDate": "2020-07-31T00:00:00",
          "endDate": "2020-07-31T00:00:00",
          "realStartDate": null,
          "realEndDate": null,
          "consecutive": "M0002922",
          "description": "",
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
        },
        {
          "flowId": "bfcec5d4-b075-4415-f6ac-08d8329b93a5",
          "flowStatusId": "ac652d90-474a-49c2-ac66-70d158202f25",
          "flowStatusName": "Creada",
          "startDate": "2020-07-31T00:00:00",
          "endDate": "2020-07-31T00:00:00",
          "realStartDate": null,
          "realEndDate": null,
          "consecutive": "M0002924",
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
        "recele": false,
        "receleConsecutiveByDate": 0
      },
      "flowConsignmentGroup": {
        "id": "00000000-0000-0000-0000-000000000000",
        "consignmentId": null,
        "date": "0001-01-01T00:00:00",
        "groupNumber": 0,
        "flowGroupConsecutive": null
      },
      "maintenanceOrigin": "MtoMayor",
      "descriptionWork": "Trabajos asociados al origen de mantenimiento de la consignación",
      "observations": "Ninguna",
      "observationCnd": "CODENSA S.A. E.S.P. debe informar a los agentes involucrados o afectados por esta intervención.\r\nNo trabajar en periodos de máxima demanda P19, P20 y P21.",
      "conditionEmergency": null,
      "observationEmergency": null,
      "param": "SI",
      "flag": {
        "flagStartColor": "gray",
        "flagStartColorId": "gray",
        "flagEndColor": "blue",
        "flagEndColorId": "blue"
      }
    }
]

const dataMockEditListener = 
   [
      {
         "id": "C0176764",
         "consecutive": "C0176764",
         "consignmentGroup": null,
         "scheduledStartDate": "2020-05-06T00:00:00",
         "scheduledEndDate": "2020-05-26T05:00:00",
         "realStartDate": "2020-05-06T00:01:00",
         "realEndDate": null,
         "receleError":false,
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
         "causeRealStartDateChangeId": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
         "causeRealEndDateChangeId": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
         "statusChangeDate": "2020-05-08T19:23:00",
         "statusChangeObservation": null,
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
               "id": "A0273803",
               "affectationTypeId": "affId",
               "affectationType": {
                  "id": "affId",
                  "value": "(EA) - Desenergizada",
                  "description": "(EA) - Desenergizada"
               },
               "consignmentId": "C0176764",
               "elementId": "Lin0590",
               "element": {
                  "id": "Lin0590",
                  "code": null,
                  "name": "SAN MARCOS (VALLE) - GUACHAL 2 115 kV",
                  "system": "ND",
                  "typeId": "Linea",
                  "subareaId": "Are0032",
                  "subareaName": "Valle",
                  "substations": "ND",
                  "companyId": "Cia0017",
                  "companyName": "CELSIA COLOMBIA S.A. E.S.P.",
                  "companyShortName": "CELSIA COLOMBIA"
               },
               "scheduledStartDate": "2020-05-13T00:00:00",
               "scheduledEndDate": "2020-05-13T05:00:00",
               "realStartDate": "2020-05-13T00:02:00",
               "realEndDate": null,
               "causeRealStartDateChangeId": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
               "causeRealStartDateChange": {
                  "id": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
                  "value": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
                  "description": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3"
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
            },
            {
               "id": "A0273801",
               "affectationTypeId": "affId",
               "affectationType": {
                  "id": "affId",
                  "value": "(EA) - Desenergizada",
                  "description": "(EA) - Desenergizada"
               },
               "consignmentId": "C0176764",
               "elementId": "Bah0983",
               "element": {
                  "id": "Bah0983",
                  "code": null,
                  "name": "BL2 SAN MARCOS (VALLE) A GUACHAL 115 kV",
                  "system": "ND",
                  "typeId": "BahiaLinea",
                  "subareaId": "Are0032",
                  "subareaName": "Valle",
                  "substations": "ND",
                  "companyId": "Cia0017",
                  "companyName": "CELSIA COLOMBIA S.A. E.S.P.",
                  "companyShortName": "CELSIA COLOMBIA"
               },
               "scheduledStartDate": "2020-05-13T00:00:00",
               "scheduledEndDate": "2020-05-13T05:00:00",
               "realStartDate": null,
               "realEndDate": null,
               "causeRealStartDateChangeId": null,
               "causeRealStartDateChange": {
                  "id": null,
                  "value": null,
                  "description": null
               },
               "causeRealEndDateChangeId": null,
               "causeRealEndDateChange": {
                  "id": null,
                  "value": null,
                  "description": null
               },
               "affectationDetail": null,
               "flagStartColor": "blue",
               "flagEndColor": "blue",
               "aditionalInfo": null,
               "flag": {
                  "flagStartColor": "blue",
                  "flagStartColorId": "blue",
                  "flagEndColor": "blue",
                  "flagEndColorId": "blue"
               }
            },
            {
               "id": "A0273787",
               "affectationTypeId": "affId",
               "affectationType": {
                  "id": "affId",
                  "value": "(AP) - Desenergizada",
                  "description": "(AP) - Desenergizada"
               },
               "consignmentId": "C0176764",
               "elementId": "Bah5832",
               "element": {
                  "id": "Bah5832",
                  "code": null,
                  "name": "SAN MARCOS CAMPO M020 115 KV",
                  "system": "ND",
                  "typeId": "BahiaCentral",
                  "subareaId": "Are0032",
                  "subareaName": "Valle",
                  "substations": "ND",
                  "companyId": "Cia0017",
                  "companyName": "CELSIA COLOMBIA S.A. E.S.P.",
                  "companyShortName": "CELSIA COLOMBIA"
               },
               "scheduledStartDate": "2020-05-13T00:00:00",
               "scheduledEndDate": "2020-05-13T05:00:00",
               "realStartDate": null,
               "realEndDate": null,
               "causeRealStartDateChangeId": null,
               "causeRealStartDateChange": {
                  "id": null,
                  "value": null,
                  "description": null
               },
               "causeRealEndDateChangeId": null,
               "causeRealEndDateChange": {
                  "id": null,
                  "value": null,
                  "description": null
               },
               "affectationDetail": null,
               "flagStartColor": "blue",
               "flagEndColor": "blue",
               "aditionalInfo": null,
               "flag": {
                  "flagStartColor": "blue",
                  "flagStartColorId": "blue",
                  "flagEndColor": "blue",
                  "flagEndColorId": "blue"
               }
            },
            {
               "id": "A0273802",
               "affectationTypeId": "affId",
               "affectationType": {
                  "id": "affId",
                  "value": "(EA) - Desenergizada",
                  "description": "(EA) - Desenergizada"
               },
               "consignmentId": "C0176764",
               "elementId": "Bah1373",
               "element": {
                  "id": "Bah1373",
                  "code": null,
                  "name": "BL2 GUACHAL A SAN MARCOS (VALLE) 115 kV",
                  "system": "ND",
                  "typeId": "BahiaLinea",
                  "subareaId": "Are0032",
                  "subareaName": "Valle",
                  "substations": "ND",
                  "companyId": "Cia0017",
                  "companyName": "CELSIA COLOMBIA S.A. E.S.P.",
                  "companyShortName": "CELSIA COLOMBIA"
               },
               "scheduledStartDate": "2020-05-13T00:00:00",
               "scheduledEndDate": "2020-05-13T05:00:00",
               "realStartDate": null,
               "realEndDate": null,
               "causeRealStartDateChangeId": null,
               "causeRealStartDateChange": {
                  "id": null,
                  "value": null,
                  "description": null
               },
               "causeRealEndDateChangeId": null,
               "causeRealEndDateChange": {
                  "id": null,
                  "value": null,
                  "description": null
               },
               "affectationDetail": null,
               "flagStartColor": "blue",
               "flagEndColor": "blue",
               "aditionalInfo": null,
               "flag": {
                  "flagStartColor": "blue",
                  "flagStartColorId": "blue",
                  "flagEndColor": "blue",
                  "flagEndColorId": "blue"
               }
            }
         ],
         "elementId": "Bah5832",
         "element": {
            "id": "Bah5832",
            "code": null,
            "name": "SAN MARCOS CAMPO M020 115 KV",
            "system": "ND",
            "typeId": "BahiaCentral",
            "subareaId": "Are0032",
            "subareaName": "Valle",
            "substations": "ND",
            "companyId": "Cia0017",
            "companyName": "CELSIA COLOMBIA S.A. E.S.P.",
            "companyShortName": "CELSIA COLOMBIA"
         },
         "flagStartColor": "gray",
         "flagEndColor": "",
         "flows": [],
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
         "maintenanceOrigin": "Normal",
         "descriptionWork": "Mantenimiento preventivo\nMantenimiento correctivo",
         "observations": "Cambio de ajustes en control de equipos FACTS\nRD en esta y otras consignaciones simultáneas es NO simultáneo",
         "observationCnd": "CELSIA COLOMBIA S.A. E.S.P. debe informar a los agentes involucrados o afectados por esta intervención.\nNo trabajar en periodos de máxima demanda P19, P20 y P21",
         "conditionEmergency": null,
         "observationEmergency": null,
         "param": "NO",
         "flag": {
            "flagStartColor": "gray",
            "flagStartColorId": "gray",
            "flagEndColor": "",
            "flagEndColorId": ""
         }
      }
   ]

  export const dataWithValueMockEditListener = { 
   "value":[
      {
         "id": "C0176764",
         "consecutive": "C0176764",
         "consignmentGroup": null,
         "scheduledStartDate": "2020-05-06T00:00:00",
         "scheduledEndDate": "2020-05-26T05:00:00",
         "realStartDate": "2020-05-06T00:01:00",
         "realEndDate": null,
         "receleError":false,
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
         "causeRealStartDateChangeId": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
         "causeRealEndDateChangeId": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
         "statusChangeDate": "2020-05-08T19:23:00",
         "statusChangeObservation": null,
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
               "id": "A0273803",
               "affectationTypeId": "affId",
               "affectationType": {
                  "id": "affId",
                  "value": "(EA) - Desenergizada",
                  "description": "(EA) - Desenergizada"
               },
               "consignmentId": "C0176764",
               "elementId": "Lin0590",
               "element": {
                  "id": "Lin0590",
                  "code": null,
                  "name": "SAN MARCOS (VALLE) - GUACHAL 2 115 kV",
                  "system": "ND",
                  "typeId": "Linea",
                  "subareaId": "Are0032",
                  "subareaName": "Valle",
                  "substations": "ND",
                  "companyId": "Cia0017",
                  "companyName": "CELSIA COLOMBIA S.A. E.S.P.",
                  "companyShortName": "CELSIA COLOMBIA"
               },
               "scheduledStartDate": "2020-05-13T00:00:00",
               "scheduledEndDate": "2020-05-13T05:00:00",
               "realStartDate": "2020-05-13T00:02:00",
               "realEndDate": null,
               "causeRealStartDateChangeId": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
               "causeRealStartDateChange": {
                  "id": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
                  "value": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
                  "description": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3"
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
            },
            {
               "id": "A0273801",
               "affectationTypeId": "affId",
               "affectationType": {
                  "id": "affId",
                  "value": "(EA) - Desenergizada",
                  "description": "(EA) - Desenergizada"
               },
               "consignmentId": "C0176764",
               "elementId": "Bah0983",
               "element": {
                  "id": "Bah0983",
                  "code": null,
                  "name": "BL2 SAN MARCOS (VALLE) A GUACHAL 115 kV",
                  "system": "ND",
                  "typeId": "BahiaLinea",
                  "subareaId": "Are0032",
                  "subareaName": "Valle",
                  "substations": "ND",
                  "companyId": "Cia0017",
                  "companyName": "CELSIA COLOMBIA S.A. E.S.P.",
                  "companyShortName": "CELSIA COLOMBIA"
               },
               "scheduledStartDate": "2020-05-13T00:00:00",
               "scheduledEndDate": "2020-05-13T05:00:00",
               "realStartDate": null,
               "realEndDate": null,
               "causeRealStartDateChangeId": null,
               "causeRealStartDateChange": {
                  "id": null,
                  "value": null,
                  "description": null
               },
               "causeRealEndDateChangeId": null,
               "causeRealEndDateChange": {
                  "id": null,
                  "value": null,
                  "description": null
               },
               "affectationDetail": null,
               "flagStartColor": "blue",
               "flagEndColor": "blue",
               "aditionalInfo": null,
               "flag": {
                  "flagStartColor": "blue",
                  "flagStartColorId": "blue",
                  "flagEndColor": "blue",
                  "flagEndColorId": "blue"
               }
            },
            {
               "id": "A0273787",
               "affectationTypeId": "affId",
               "affectationType": {
                  "id": "affId",
                  "value": "(AP) - Desenergizada",
                  "description": "(AP) - Desenergizada"
               },
               "consignmentId": "C0176764",
               "elementId": "Bah5832",
               "element": {
                  "id": "Bah5832",
                  "code": null,
                  "name": "SAN MARCOS CAMPO M020 115 KV",
                  "system": "ND",
                  "typeId": "BahiaCentral",
                  "subareaId": "Are0032",
                  "subareaName": "Valle",
                  "substations": "ND",
                  "companyId": "Cia0017",
                  "companyName": "CELSIA COLOMBIA S.A. E.S.P.",
                  "companyShortName": "CELSIA COLOMBIA"
               },
               "scheduledStartDate": "2020-05-13T00:00:00",
               "scheduledEndDate": "2020-05-13T05:00:00",
               "realStartDate": null,
               "realEndDate": null,
               "causeRealStartDateChangeId": null,
               "causeRealStartDateChange": {
                  "id": null,
                  "value": null,
                  "description": null
               },
               "causeRealEndDateChangeId": null,
               "causeRealEndDateChange": {
                  "id": null,
                  "value": null,
                  "description": null
               },
               "affectationDetail": null,
               "flagStartColor": "blue",
               "flagEndColor": "blue",
               "aditionalInfo": null,
               "flag": {
                  "flagStartColor": "blue",
                  "flagStartColorId": "blue",
                  "flagEndColor": "blue",
                  "flagEndColorId": "blue"
               }
            },
            {
               "id": "A0273802",
               "affectationTypeId": "affId",
               "affectationType": {
                  "id": "affId",
                  "value": "(EA) - Desenergizada",
                  "description": "(EA) - Desenergizada"
               },
               "consignmentId": "C0176764",
               "elementId": "Bah1373",
               "element": {
                  "id": "Bah1373",
                  "code": null,
                  "name": "BL2 GUACHAL A SAN MARCOS (VALLE) 115 kV",
                  "system": "ND",
                  "typeId": "BahiaLinea",
                  "subareaId": "Are0032",
                  "subareaName": "Valle",
                  "substations": "ND",
                  "companyId": "Cia0017",
                  "companyName": "CELSIA COLOMBIA S.A. E.S.P.",
                  "companyShortName": "CELSIA COLOMBIA"
               },
               "scheduledStartDate": "2020-05-13T00:00:00",
               "scheduledEndDate": "2020-05-13T05:00:00",
               "realStartDate": null,
               "realEndDate": null,
               "causeRealStartDateChangeId": null,
               "causeRealStartDateChange": {
                  "id": null,
                  "value": null,
                  "description": null
               },
               "causeRealEndDateChangeId": null,
               "causeRealEndDateChange": {
                  "id": null,
                  "value": null,
                  "description": null
               },
               "affectationDetail": null,
               "flagStartColor": "blue",
               "flagEndColor": "blue",
               "aditionalInfo": null,
               "flag": {
                  "flagStartColor": "blue",
                  "flagStartColorId": "blue",
                  "flagEndColor": "blue",
                  "flagEndColorId": "blue"
               }
            }
         ],
         "elementId": "Bah5832",
         "element": {
            "id": "Bah5832",
            "code": null,
            "name": "SAN MARCOS CAMPO M020 115 KV",
            "system": "ND",
            "typeId": "BahiaCentral",
            "subareaId": "Are0032",
            "subareaName": "Valle",
            "substations": "ND",
            "companyId": "Cia0017",
            "companyName": "CELSIA COLOMBIA S.A. E.S.P.",
            "companyShortName": "CELSIA COLOMBIA"
         },
         "flagStartColor": "gray",
         "flagEndColor": "",
         "flows": [],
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
         "maintenanceOrigin": "Normal",
         "descriptionWork": "Mantenimiento preventivo\nMantenimiento correctivo",
         "observations": "Cambio de ajustes en control de equipos FACTS\nRD en esta y otras consignaciones simultáneas es NO simultáneo",
         "observationCnd": "CELSIA COLOMBIA S.A. E.S.P. debe informar a los agentes involucrados o afectados por esta intervención.\nNo trabajar en periodos de máxima demanda P19, P20 y P21",
         "conditionEmergency": null,
         "observationEmergency": null,
         "param": "NO",
         "flag": {
            "flagStartColor": "gray",
            "flagStartColorId": "gray",
            "flagEndColor": "",
            "flagEndColorId": ""
         }
      }
   ]}
  export const dataWithValueMockEditListenerTwo = { 
   "value":[
      {
         "index": "0",
         "id": "C0107138",
         "consecutive": "C0107138",
         "consignmentGroup": null,
         "scheduledStartDate": "2020-03-15T06:00:00",
         "scheduledEndDate": "2020-03-27T17:30:00",
         "realStartDate": "2020-03-15T06:52:00",
         "updateDate": "2020-03-27T17:30:00",
         "updateRealDate": "2020-03-15T06:52:00",
         "receleError": false,
         "realEndDate": null,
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
         "causeRealStartDateChangeId": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
         "causeRealEndDateChangeId": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
         "statusChangeDate": "2020-07-08T16:25:15",
         "statusChangeObservation": "",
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
             "id": "A0142193",
             "affectationTypeId": "(EA) - DesenergizadaAterrizada",
             "affectationType": {
               "id": "affId",
               "value": "(EA) - DesenergizadaAterrizada",
               "description": "(EA) - DesenergizadaAterrizada"
             },
             "consignmentId": "C0107138",
             "elementId": "Bah0909",
             "element": {
               "id": "Bah0909",
               "code": null,
               "name": "BL1 MUÑA A SAN CARLOS (BOGOTA) 115 kV",
               "system": "ND",
               "typeId": "BahiaLinea",
               "subareaId": "Are0017",
               "subareaName": "Bogota",
               "substations": "ND",
               "companyId": "Cia0056",
               "companyName": "CODENSA S.A. E.S.P.",
               "companyShortName": "CODENSA"
             },
             "scheduledStartDate": "2020-03-15T06:00:00",
             "scheduledEndDate": "2020-03-27T17:30:00",
             "realStartDate": "2020-03-15T07:00:00",
             "realEndDate": null,
             "causeRealStartDateChangeId": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
             "causeRealStartDateChange": {
               "id": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
               "value": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
               "description": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3"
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
         "elementId": "Lin0061",
         "element": {
           "id": "Lin0061",
           "code": null,
           "name": "MUÑA - SAN CARLOS (BOGOTA) 1 115 kV",
           "system": "ND",
           "typeId": "Linea",
           "subareaId": "Are0017",
           "subareaName": "Bogota",
           "substations": "ND",
           "companyId": "Cia0056",
           "companyName": "CODENSA S.A. E.S.P.",
           "companyShortName": "CODENSA"
         },
         "flagStartColor": "gray",
         "flagEndColor": "blue",
         "flows": [
           {
             "flowId": "f93e728c-c2fa-49db-7651-08d7d28299f7",
             "flowStatusId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
             "flowStatusName": "Aprobada",
             "startDate": "2020-03-28T00:00:00",
             "endDate": "2020-03-28T00:00:00",
             "realStartDate": null,
             "realEndDate": null,
             "consecutive": "M0001610",
             "description": null,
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
             "flowId": "64bdd26d-2d8e-4eeb-b46f-08d7d4be11da",
             "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
             "flowStatusName": "En Ejecución",
             "startDate": "2020-03-30T00:00:00",
             "endDate": "2020-03-30T00:00:00",
             "realStartDate": "2020-03-30T10:32:00",
             "realEndDate": null,
             "consecutive": "M0001618",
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
             "flowId": "eb01d801-986d-470d-b471-08d7d4be11da",
             "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
             "flowStatusName": "En Ejecución",
             "startDate": "2020-03-30T00:00:00",
             "endDate": "2020-03-30T00:00:00",
             "realStartDate": "2020-03-30T10:47:00",
             "realEndDate": null,
             "consecutive": "M0001620",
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
             "flowId": "0a1e6a2a-ebe6-4c7c-b478-08d7d4be11da",
             "flowStatusId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
             "flowStatusName": "Aprobada",
             "startDate": "2020-03-30T00:00:00",
             "endDate": "2020-03-30T00:00:00",
             "realStartDate": null,
             "realEndDate": null,
             "consecutive": "M0001627",
             "description": null,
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
             "flowId": "cbdf4cc0-b3f3-4de1-ac11-08d8241d6397",
             "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
             "flowStatusName": "En Ejecución",
             "startDate": "2020-07-09T00:00:00",
             "endDate": "2020-07-09T06:00:00",
             "realStartDate": "2020-07-09T21:40:00",
             "realEndDate": null,
             "consecutive": "M0002636",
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
             "flowId": "133f90ff-447c-4862-ac14-08d8241d6397",
             "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
             "flowStatusName": "En Ejecución",
             "startDate": "2020-07-09T00:00:00",
             "endDate": "2020-07-09T02:00:00",
             "realStartDate": "2020-07-09T23:23:00",
             "realEndDate": null,
             "consecutive": "M0002639",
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
             "flowId": "0d84287b-0a81-402e-ac1c-08d8241d6397",
             "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
             "flowStatusName": "En Ejecución",
             "startDate": "2020-07-10T00:00:00",
             "endDate": "2020-07-10T00:00:00",
             "realStartDate": "2020-07-10T09:53:00",
             "realEndDate": null,
             "consecutive": "M0002647",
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
             "flowId": "2033ba9c-0545-4dce-ac21-08d8241d6397",
             "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
             "flowStatusName": "En Ejecución",
             "startDate": "2020-07-10T00:00:00",
             "endDate": "2020-07-10T00:00:00",
             "realStartDate": "2020-07-10T10:37:00",
             "realEndDate": null,
             "consecutive": "M0002652",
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
             "flowId": "fb59793a-b5ee-4772-ac22-08d8241d6397",
             "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
             "flowStatusName": "En Ejecución",
             "startDate": "2020-07-10T00:00:00",
             "endDate": "2020-07-10T01:00:00",
             "realStartDate": "2020-07-10T10:57:00",
             "realEndDate": null,
             "consecutive": "M0002653",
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
             "flowId": "45ca5126-ece9-4d1a-976f-08d82c0b3808",
             "flowStatusId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
             "flowStatusName": "Aprobada",
             "startDate": "2020-07-20T00:00:00",
             "endDate": "2020-07-20T00:00:00",
             "realStartDate": null,
             "realEndDate": null,
             "consecutive": "M0002794",
             "description": null,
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
             "flowId": "e68bc28e-d2b0-48f4-f6a4-08d8329b93a5",
             "flowStatusId": "ac652d90-474a-49c2-ac66-70d158202f25",
             "flowStatusName": "Creada",
             "startDate": "2020-07-30T00:00:00",
             "endDate": "2020-07-30T00:00:00",
             "realStartDate": null,
             "realEndDate": null,
             "consecutive": "M0002916",
             "description": "",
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
           },
           {
             "flowId": "972cf6a3-57f9-4d35-f6a5-08d8329b93a5",
             "flowStatusId": "ac652d90-474a-49c2-ac66-70d158202f25",
             "flowStatusName": "Creada",
             "startDate": "2020-07-30T00:00:00",
             "endDate": "2020-07-30T00:00:00",
             "realStartDate": null,
             "realEndDate": null,
             "consecutive": "M0002917",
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
           },
           {
             "flowId": "b87c7d4b-58f1-4b5f-f6a6-08d8329b93a5",
             "flowStatusId": "ac652d90-474a-49c2-ac66-70d158202f25",
             "flowStatusName": "Creada",
             "startDate": "2020-07-30T00:00:00",
             "endDate": "2020-07-30T00:00:00",
             "realStartDate": null,
             "realEndDate": null,
             "consecutive": "M0002918",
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
           },
           {
             "flowId": "e411c33a-2d0e-4519-f6a7-08d8329b93a5",
             "flowStatusId": "ac652d90-474a-49c2-ac66-70d158202f25",
             "flowStatusName": "Creada",
             "startDate": "2020-07-30T00:00:00",
             "endDate": "2020-07-31T00:02:00",
             "realStartDate": null,
             "realEndDate": null,
             "consecutive": "M0002919",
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
           },
           {
             "flowId": "7a7ffecf-7ece-4dcd-f6aa-08d8329b93a5",
             "flowStatusId": "ac652d90-474a-49c2-ac66-70d158202f25",
             "flowStatusName": "Creada",
             "startDate": "2020-07-31T00:00:00",
             "endDate": "2020-07-31T00:00:00",
             "realStartDate": null,
             "realEndDate": null,
             "consecutive": "M0002922",
             "description": "",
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
           },
           {
             "flowId": "bfcec5d4-b075-4415-f6ac-08d8329b93a5",
             "flowStatusId": "ac652d90-474a-49c2-ac66-70d158202f25",
             "flowStatusName": "Creada",
             "startDate": "2020-07-31T00:00:00",
             "endDate": "2020-07-31T00:00:00",
             "realStartDate": null,
             "realEndDate": null,
             "consecutive": "M0002924",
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
           "recele": false,
           "receleConsecutiveByDate": 0
         },
         "flowConsignmentGroup": {
           "id": "00000000-0000-0000-0000-000000000000",
           "consignmentId": null,
           "date": "0001-01-01T00:00:00",
           "groupNumber": 0,
           "flowGroupConsecutive": null
         },
         "maintenanceOrigin": "MtoMayor",
         "descriptionWork": "Trabajos asociados al origen de mantenimiento de la consignación",
         "observations": "Ninguna",
         "observationCnd": "CODENSA S.A. E.S.P. debe informar a los agentes involucrados o afectados por esta intervención.\r\nNo trabajar en periodos de máxima demanda P19, P20 y P21.",
         "conditionEmergency": null,
         "observationEmergency": null,
         "param": "SI",
         "flag": {
           "flagStartColor": "gray",
           "flagStartColorId": "gray",
           "flagEndColor": "blue",
           "flagEndColorId": "blue"
         }
      }
   ]}

const dataConsignacionValidate = {
   "index": "0",
   "id": "C0107138",
   "consecutive": "C0107138",
   "consignmentGroup": null,
   "scheduledStartDate": "2020-03-15T06:00:00",
   "scheduledEndDate": "2020-03-27T17:30:00",
   "realStartDate": "2020-03-15T06:52:00",
   "realEndDate": null,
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
   "causeRealStartDateChangeId": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
   "causeRealEndDateChangeId": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
   "statusChangeDate": "2020-07-08T16:25:15",
   "statusChangeObservation": "",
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
       "id": "A0142193",
       "affectationTypeId": "(EA) - DesenergizadaAterrizada",
       "affectationType": {
         "id": "affId",
         "value": "(EA) - DesenergizadaAterrizada",
         "description": "(EA) - DesenergizadaAterrizada"
       },
       "consignmentId": "C0107138",
       "elementId": "Bah0909",
       "element": {
         "id": "Bah0909",
         "code": null,
         "name": "BL1 MUÑA A SAN CARLOS (BOGOTA) 115 kV",
         "system": "ND",
         "typeId": "BahiaLinea",
         "subareaId": "Are0017",
         "subareaName": "Bogota",
         "substations": "ND",
         "companyId": "Cia0056",
         "companyName": "CODENSA S.A. E.S.P.",
         "companyShortName": "CODENSA"
       },
       "scheduledStartDate": "2020-03-15T06:00:00",
       "scheduledEndDate": "2020-03-27T17:30:00",
       "realStartDate": "2020-03-15T07:00:00",
       "realEndDate": null,
       "causeRealStartDateChangeId": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
       "causeRealStartDateChange": {
         "id": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
         "value": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3",
         "description": "F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3"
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
   "elementId": "Lin0061",
   "element": {
     "id": "Lin0061",
     "code": null,
     "name": "MUÑA - SAN CARLOS (BOGOTA) 1 115 kV",
     "system": "ND",
     "typeId": "Linea",
     "subareaId": "Are0017",
     "subareaName": "Bogota",
     "substations": "ND",
     "companyId": "Cia0056",
     "companyName": "CODENSA S.A. E.S.P.",
     "companyShortName": "CODENSA"
   },
   "flagStartColor": "gray",
   "flagEndColor": "blue",
   "flows": [
     {
       "flowId": "f93e728c-c2fa-49db-7651-08d7d28299f7",
       "flowStatusId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
       "flowStatusName": "Aprobada",
       "startDate": "2020-03-28T00:00:00",
       "endDate": "2020-03-28T00:00:00",
       "realStartDate": null,
       "realEndDate": null,
       "consecutive": "M0001610",
       "description": null,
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
       "flowId": "64bdd26d-2d8e-4eeb-b46f-08d7d4be11da",
       "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
       "flowStatusName": "En Ejecución",
       "startDate": "2020-03-30T00:00:00",
       "endDate": "2020-03-30T00:00:00",
       "realStartDate": "2020-03-30T10:32:00",
       "realEndDate": null,
       "consecutive": "M0001618",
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
       "flowId": "eb01d801-986d-470d-b471-08d7d4be11da",
       "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
       "flowStatusName": "En Ejecución",
       "startDate": "2020-03-30T00:00:00",
       "endDate": "2020-03-30T00:00:00",
       "realStartDate": "2020-03-30T10:47:00",
       "realEndDate": null,
       "consecutive": "M0001620",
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
       "flowId": "0a1e6a2a-ebe6-4c7c-b478-08d7d4be11da",
       "flowStatusId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
       "flowStatusName": "Aprobada",
       "startDate": "2020-03-30T00:00:00",
       "endDate": "2020-03-30T00:00:00",
       "realStartDate": null,
       "realEndDate": null,
       "consecutive": "M0001627",
       "description": null,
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
       "flowId": "cbdf4cc0-b3f3-4de1-ac11-08d8241d6397",
       "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
       "flowStatusName": "En Ejecución",
       "startDate": "2020-07-09T00:00:00",
       "endDate": "2020-07-09T06:00:00",
       "realStartDate": "2020-07-09T21:40:00",
       "realEndDate": null,
       "consecutive": "M0002636",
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
       "flowId": "133f90ff-447c-4862-ac14-08d8241d6397",
       "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
       "flowStatusName": "En Ejecución",
       "startDate": "2020-07-09T00:00:00",
       "endDate": "2020-07-09T02:00:00",
       "realStartDate": "2020-07-09T23:23:00",
       "realEndDate": null,
       "consecutive": "M0002639",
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
       "flowId": "0d84287b-0a81-402e-ac1c-08d8241d6397",
       "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
       "flowStatusName": "En Ejecución",
       "startDate": "2020-07-10T00:00:00",
       "endDate": "2020-07-10T00:00:00",
       "realStartDate": "2020-07-10T09:53:00",
       "realEndDate": null,
       "consecutive": "M0002647",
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
       "flowId": "2033ba9c-0545-4dce-ac21-08d8241d6397",
       "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
       "flowStatusName": "En Ejecución",
       "startDate": "2020-07-10T00:00:00",
       "endDate": "2020-07-10T00:00:00",
       "realStartDate": "2020-07-10T10:37:00",
       "realEndDate": null,
       "consecutive": "M0002652",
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
       "flowId": "fb59793a-b5ee-4772-ac22-08d8241d6397",
       "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
       "flowStatusName": "En Ejecución",
       "startDate": "2020-07-10T00:00:00",
       "endDate": "2020-07-10T01:00:00",
       "realStartDate": "2020-07-10T10:57:00",
       "realEndDate": null,
       "consecutive": "M0002653",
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
       "flowId": "45ca5126-ece9-4d1a-976f-08d82c0b3808",
       "flowStatusId": "8ffeeb36-49d5-4345-8240-bfa85c70fc78",
       "flowStatusName": "Aprobada",
       "startDate": "2020-07-20T00:00:00",
       "endDate": "2020-07-20T00:00:00",
       "realStartDate": null,
       "realEndDate": null,
       "consecutive": "M0002794",
       "description": null,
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
       "flowId": "e68bc28e-d2b0-48f4-f6a4-08d8329b93a5",
       "flowStatusId": "ac652d90-474a-49c2-ac66-70d158202f25",
       "flowStatusName": "Creada",
       "startDate": "2020-07-30T00:00:00",
       "endDate": "2020-07-30T00:00:00",
       "realStartDate": null,
       "realEndDate": null,
       "consecutive": "M0002916",
       "description": "",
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
     },
     {
       "flowId": "972cf6a3-57f9-4d35-f6a5-08d8329b93a5",
       "flowStatusId": "ac652d90-474a-49c2-ac66-70d158202f25",
       "flowStatusName": "Creada",
       "startDate": "2020-07-30T00:00:00",
       "endDate": "2020-07-30T00:00:00",
       "realStartDate": null,
       "realEndDate": null,
       "consecutive": "M0002917",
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
     },
     {
       "flowId": "b87c7d4b-58f1-4b5f-f6a6-08d8329b93a5",
       "flowStatusId": "ac652d90-474a-49c2-ac66-70d158202f25",
       "flowStatusName": "Creada",
       "startDate": "2020-07-30T00:00:00",
       "endDate": "2020-07-30T00:00:00",
       "realStartDate": null,
       "realEndDate": null,
       "consecutive": "M0002918",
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
     },
     {
       "flowId": "e411c33a-2d0e-4519-f6a7-08d8329b93a5",
       "flowStatusId": "ac652d90-474a-49c2-ac66-70d158202f25",
       "flowStatusName": "Creada",
       "startDate": "2020-07-30T00:00:00",
       "endDate": "2020-07-31T00:02:00",
       "realStartDate": null,
       "realEndDate": null,
       "consecutive": "M0002919",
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
     },
     {
       "flowId": "7a7ffecf-7ece-4dcd-f6aa-08d8329b93a5",
       "flowStatusId": "ac652d90-474a-49c2-ac66-70d158202f25",
       "flowStatusName": "Creada",
       "startDate": "2020-07-31T00:00:00",
       "endDate": "2020-07-31T00:00:00",
       "realStartDate": null,
       "realEndDate": null,
       "consecutive": "M0002922",
       "description": "",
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
     },
     {
       "flowId": "bfcec5d4-b075-4415-f6ac-08d8329b93a5",
       "flowStatusId": "ac652d90-474a-49c2-ac66-70d158202f25",
       "flowStatusName": "Creada",
       "startDate": "2020-07-31T00:00:00",
       "endDate": "2020-07-31T00:00:00",
       "realStartDate": null,
       "realEndDate": null,
       "consecutive": "M0002924",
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
     "recele": false,
     "receleConsecutiveByDate": 0
   },
   "flowConsignmentGroup": {
     "id": "00000000-0000-0000-0000-000000000000",
     "consignmentId": null,
     "date": "0001-01-01T00:00:00",
     "groupNumber": 0,
     "flowGroupConsecutive": null
   },
   "maintenanceOrigin": "MtoMayor",
   "descriptionWork": "Trabajos asociados al origen de mantenimiento de la consignación",
   "observations": "Ninguna",
   "observationCnd": "CODENSA S.A. E.S.P. debe informar a los agentes involucrados o afectados por esta intervención.\r\nNo trabajar en periodos de máxima demanda P19, P20 y P21.",
   "conditionEmergency": null,
   "observationEmergency": null,
   "param": "SI",
   "flag": {
     "flagStartColor": "gray",
     "flagStartColorId": "gray",
     "flagEndColor": "blue",
     "flagEndColorId": "blue"
   }
 }

 export const editManeuverModeListener ={
  "flow":{
    "flowId": "f93e728c-c2fa-49db-7651-08d7d28299f7",
    "consignmentId":"C0107138",
    "flowStatusId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
    "flowStatusName": "En Ejecución",
    "startDate": "2020-03-28T00:00:00",
    "endDate": "2020-03-28T00:00:00",
    "realStartDate": null,
    "realEndDate": null,
    "consecutive": "M0001610",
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
    "statusTypeId": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
    "classColor": "maneuver-late"
  },
  "message": "flujo actualizado desde actions/updateFields"
 }