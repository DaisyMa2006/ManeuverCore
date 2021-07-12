export const filterOptions: Array<any> = JSON.parse(`[
    {
        "actionStatuses": [
          {
            "id": "6e8b871a-df99-4ef3-840f-1647f23a1ac5",
            "type": null,
            "typeId": "9a74de2f-4ba5-4456-8b1c-c7ab4535b945",
            "value": "Creada",
            "description": "Creada",
            "order": 1,
            "disabled": false
          },
          {
            "id": "2766276a-d6f7-473e-83ab-3116d7a96d3c",
            "type": null,
            "typeId": "9a74de2f-4ba5-4456-8b1c-c7ab4535b945",
            "value": "EnEjecucion",
            "description": "EnEjecucion",
            "order": 3,
            "disabled": false
          },
          {
            "id": "3b606bb9-8edd-408d-89ff-4995699241c6",
            "type": null,
            "typeId": "9a74de2f-4ba5-4456-8b1c-c7ab4535b945",
            "value": "Aprobada",
            "description": "Aprobada",
            "order": 2,
            "disabled": false
          },
          {
            "id": "749f0c3b-b419-4e0f-9838-e566c28c960c",
            "type": null,
            "typeId": "9a74de2f-4ba5-4456-8b1c-c7ab4535b945",
            "value": "Validada",
            "description": "Validada",
            "order": 6,
            "disabled": false
          }
        ],
        "originPanel": [
          {
            "id": "87c93011-6247-4a16-862f-4f8fd4cad547",
            "type": null,
            "typeId": "4c6e3327-cac2-4312-abe5-7dd335d0672f",
            "value": "Histórico",
            "description": "Histórico",
            "order": 4,
            "disabled": false
          },
          {
            "id": "286150a3-bb6d-47b3-806b-59978eda3d31",
            "type": null,
            "typeId": "4c6e3327-cac2-4312-abe5-7dd335d0672f",
            "value": "Consignaciones",
            "description": "Consignaciones",
            "order": 1,
            "disabled": false
          },
          {
            "id": "4278ab3c-2de6-40c6-b46d-b7a218126be5",
            "type": null,
            "typeId": "4c6e3327-cac2-4312-abe5-7dd335d0672f",
            "value": "Eventos",
            "description": "Eventos",
            "order": 3,
            "disabled": false
          },
          {
            "id": "61729763-ae41-480c-8573-fd3bec3e05cc",
            "type": null,
            "typeId": "4c6e3327-cac2-4312-abe5-7dd335d0672f",
            "value": "Control voltaje",
            "description": "Control voltaje",
            "order": 2,
            "disabled": false
          }
        ],
        "pairedActionTypes": [
          {
            "id": "c818de8b-fd05-4d86-bfd3-837528a152e7",
            "typeOriginId": "8ca5131a-b1c1-4365-b0cf-0b511930e0d8",
            "typeTargetId": "e40cd6ed-50a4-4163-9a51-77f67d67ef47",
            "dependencyGroupId": "d4ffe932-523c-449f-ae2d-48d83b76bb75",
            "typeOrigin": {
              "id": "8ca5131a-b1c1-4365-b0cf-0b511930e0d8",
              "type": null,
              "typeId": "e0f66166-36fb-48c0-a264-6b1b2f0c4dfe",
              "value": "Aterrizar Equipo",
              "description": "Aterrizar Equipo",
              "order": 4,
              "disabled": false
            },
            "typeTarget": {
              "id": "e40cd6ed-50a4-4163-9a51-77f67d67ef47",
              "type": null,
              "typeId": "e0f66166-36fb-48c0-a264-6b1b2f0c4dfe",
              "value": "Levantar Tierra",
              "description": "Levantar Tierra",
              "order": 19,
              "disabled": false
            },
            "dependencyGroup": null
          },
          {
            "id": "62071f3b-ab36-4b7f-9964-3b1b86eb932f",
            "typeOriginId": "72c57f05-c702-4e4e-9021-149a19999fc7",
            "typeTargetId": "36980f9f-9895-40f7-a930-7130f7c50e55",
            "dependencyGroupId": "d4ffe932-523c-449f-ae2d-48d83b76bb75",
            "typeOrigin": {
              "id": "72c57f05-c702-4e4e-9021-149a19999fc7",
              "type": null,
              "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
              "value": "Sincronizar Unidades",
              "description": "Sincronizar Unidades [Sincronizar]",
              "order": 10,
              "disabled": false
            },
            "typeTarget": {
              "id": "36980f9f-9895-40f7-a930-7130f7c50e55",
              "type": null,
              "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
              "value": "Salir de Sincronismo",
              "description": "Salir de Sincronismo",
              "order": 25,
              "disabled": false
            },
            "dependencyGroup": null
          },
          {
            "id": "42e2fad7-914e-4bb4-9ce2-1db97d123b28",
            "typeOriginId": "5ef0ea69-6adf-41b3-a8bc-1b64371a4c3e",
            "typeTargetId": "ae70bea6-50df-4419-9dac-408aeb09f990",
            "dependencyGroupId": "d4ffe932-523c-449f-ae2d-48d83b76bb75",
            "typeOrigin": {
              "id": "5ef0ea69-6adf-41b3-a8bc-1b64371a4c3e",
              "type": null,
              "typeId": "7d22d046-2880-4475-b738-5b339b8c9550",
              "value": "Inicio Riesgo de Disparo Simple",
              "description": "Inicio Riesgo de Disparo Simple [Inicio RD]",
              "order": 2,
              "disabled": false
            },
            "typeTarget": {
              "id": "ae70bea6-50df-4419-9dac-408aeb09f990",
              "type": null,
              "typeId": "7d22d046-2880-4475-b738-5b339b8c9550",
              "value": "Fin Riesgo de Disparo Simple",
              "description": "Fin Riesgo de Disparo Simple [Fin RD]",
              "order": 8,
              "disabled": false
            },
            "dependencyGroup": null
          }
        ],
        "singleActionTypes": [
          {
            "id": "0d30900e-b6aa-4e9a-a242-2643ac29ca5e",
            "type": null,
            "typeId": "e0f66166-36fb-48c0-a264-6b1b2f0c4dfe",
            "value": "Verificación",
            "description": "Verificación",
            "order": 21,
            "disabled": false
          },
          {
            "id": "76f5245a-adee-41f6-8b00-48025705bb5e",
            "type": null,
            "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
            "value": "Cambio de barra",
            "description": "Cambio de barra",
            "order": 11,
            "disabled": false
          }
        ],
        "systems": [
          "Demanda",
          "Generación",
          "Otros Equipos",
          "Sdl",
          "Stn",
          "Str"
        ],
        "companies": [
          {
            "companyName": "",
            "companyShortName": ""
          },
          {
            "companyName": "ACERIAS PAZ DEL RIO S.A.",
            "companyShortName": "ACERIAS PAZ DEL RIO"
          },
          {
            "companyName": "AES CHIVOR & CIA. S.C.A. E.S.P.",
            "companyShortName": "AES CHIVOR"
          },
          {
            "companyName": "ANDINA DE GENERACION S.A. E.S.P.",
            "companyShortName": "ANDINA DE GENERACION"
          },
          {
            "companyName": "XM S.A E.S.P",
            "companyShortName": "XM"
          }
        ],
        "elementTypes": [
          "AsociadoCND",
          "Bahia",
          "BahiaAcople",
          "BahiaCentral",
          "BahiaCompensacion",
          "BahiaLinea",
          "BahiaSeccionamiento",
          "BahiaTrafo",
          "BahiaTransferencia",
          "BarraEquivalente",
          "CanalComunicacion",
          "Capacitor",
          "Cogenerador",
          "Demanda",
          "EquipoAuxiliar",
          "Linea",
          "ModuloComun",
          "ProtDiferencial",
          "Reactor",
          "Recurso",
          "SegmentoBarra",
          "Subsistema",
          "Svc",
          "Transformador",
          "UnidadHidraulica",
          "UnidadTermica",
          "Vqc"
        ],
        "queryEllapsedTime": "2566.0622 milliseconds."
    }
]`);