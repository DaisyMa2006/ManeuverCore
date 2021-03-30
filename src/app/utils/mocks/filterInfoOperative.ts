export class InfomationOperative {
  loadFilterMock(){
     return filterInformationOperative;
  }
  loadRespFilterMock(){
     return respServiceFilter;
  }
  loadActionsParMock(){
     return actionsPar;
  }
  loadSelectActionsMock(){
     return selectActions;
  }
  loadListFiltersMock(){
     return loadListFilters;
  }
  loadRespStatusActionsMock(){
     return respStatusActions;
  }
}

const respStatusActions = [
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
     "id": "3b606bb9-8edd-408d-89ff-4995699241c6",
     "type": null,
     "typeId": "9a74de2f-4ba5-4456-8b1c-c7ab4535b945",
     "value": "Aprobada",
     "description": "Aprobada",
     "order": 2,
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
     "id": "15c3b334-50d9-4add-bdea-ce5563814cf3",
     "type": null,
     "typeId": "9a74de2f-4ba5-4456-8b1c-c7ab4535b945",
     "value": "Ejecutada",
     "description": "Ejecutada",
     "order": 4,
     "disabled": false
   },
   {
     "id": "6027369a-b693-487b-9498-6bec4fb10862",
     "type": null,
     "typeId": "9a74de2f-4ba5-4456-8b1c-c7ab4535b945",
     "value": "Editada",
     "description": "Editada",
     "order": 5,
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
   },
   {
     "id": "51be3d12-b830-4edd-8bec-c221afa1117c",
     "type": null,
     "typeId": "9a74de2f-4ba5-4456-8b1c-c7ab4535b945",
     "value": "Cancelada",
     "description": "Cancelada",
     "order": 7,
     "disabled": false
   }
 ]

const loadListFilters = {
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
         "id": "6027369a-b693-487b-9498-6bec4fb10862",
         "type": null,
         "typeId": "9a74de2f-4ba5-4456-8b1c-c7ab4535b945",
         "value": "Editada",
         "description": "Editada",
         "order": 5,
         "disabled": false
      },
      {
         "id": "51be3d12-b830-4edd-8bec-c221afa1117c",
         "type": null,
         "typeId": "9a74de2f-4ba5-4456-8b1c-c7ab4535b945",
         "value": "Cancelada",
         "description": "Cancelada",
         "order": 7,
         "disabled": false
      },
      {
         "id": "15c3b334-50d9-4add-bdea-ce5563814cf3",
         "type": null,
         "typeId": "9a74de2f-4ba5-4456-8b1c-c7ab4535b945",
         "value": "Ejecutada",
         "description": "Ejecutada",
         "order": 4,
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
            "description": "Sincronizar Unidades",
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
            "description": "Inicio Riesgo de Disparo Simple",
            "order": 2,
            "disabled": false
         },
         "typeTarget": {
            "id": "ae70bea6-50df-4419-9dac-408aeb09f990",
            "type": null,
            "typeId": "7d22d046-2880-4475-b738-5b339b8c9550",
            "value": "Fin Riesgo de Disparo Simple",
            "description": "Fin Riesgo de Disparo Simple",
            "order": 8,
            "disabled": false
         },
         "dependencyGroup": null
      },
      {
         "id": "25721ee2-d042-422a-81e8-9b33e554c028",
         "typeOriginId": "2fa2bee7-1338-48c4-a170-3ce876abc9c7",
         "typeTargetId": "f695f1d9-fccd-43b2-833c-e0d802ff31d0",
         "dependencyGroupId": "d4ffe932-523c-449f-ae2d-48d83b76bb75",
         "typeOrigin": {
            "id": "2fa2bee7-1338-48c4-a170-3ce876abc9c7",
            "type": null,
            "typeId": "9303ce99-f32b-47e7-99b8-d233e17e21fb",
            "value": "Cambio de disponibilidad",
            "description": "Cambio de disponibilidad",
            "order": 5,
            "disabled": false
         },
         "typeTarget": {
            "id": "f695f1d9-fccd-43b2-833c-e0d802ff31d0",
            "type": null,
            "typeId": "9303ce99-f32b-47e7-99b8-d233e17e21fb",
            "value": "Finaliza cambio de disponibilidad",
            "description": "Finaliza cambio de disponibilidad",
            "order": 11,
            "disabled": false
         },
         "dependencyGroup": null
      },
      {
         "id": "b17f85b7-447c-4cef-bd47-af81ae5a3941",
         "typeOriginId": "bf6f1fd8-c320-4a29-aada-3d1453d1c980",
         "typeTargetId": "25eeaeb3-528b-40e7-ba90-bd5df59598c6",
         "dependencyGroupId": "d4ffe932-523c-449f-ae2d-48d83b76bb75",
         "typeOrigin": {
            "id": "bf6f1fd8-c320-4a29-aada-3d1453d1c980",
            "type": null,
            "typeId": "7d22d046-2880-4475-b738-5b339b8c9550",
            "value": "Inicia Ejecución Suspendida",
            "description": "Inicia Ejecución Suspendida",
            "order": 11,
            "disabled": false
         },
         "typeTarget": {
            "id": "25eeaeb3-528b-40e7-ba90-bd5df59598c6",
            "type": null,
            "typeId": "7d22d046-2880-4475-b738-5b339b8c9550",
            "value": "Finaliza Ejecución Suspendida",
            "description": "Finaliza Ejecución Suspendida",
            "order": 12,
            "disabled": false
         },
         "dependencyGroup": null
      },
      {
         "id": "df21affe-3796-452b-936c-8fea44e03476",
         "typeOriginId": "2708dafa-440f-44be-9455-4af1ad397993",
         "typeTargetId": "fe0e1fda-ec94-4690-be63-988f70cda139",
         "dependencyGroupId": "d4ffe932-523c-449f-ae2d-48d83b76bb75",
         "typeOrigin": {
            "id": "2708dafa-440f-44be-9455-4af1ad397993",
            "type": null,
            "typeId": "e0f66166-36fb-48c0-a264-6b1b2f0c4dfe",
            "value": "Despejar Campo",
            "description": "Despejar Campo",
            "order": 3,
            "disabled": false
         },
         "typeTarget": {
            "id": "fe0e1fda-ec94-4690-be63-988f70cda139",
            "type": null,
            "typeId": "e0f66166-36fb-48c0-a264-6b1b2f0c4dfe",
            "value": "Preparar Campo",
            "description": "Preparar Campo",
            "order": 18,
            "disabled": false
         },
         "dependencyGroup": null
      },
      {
         "id": "a5db04af-9d4b-4cc6-8906-6a3a3a82b7bd",
         "typeOriginId": "d5918fdd-b954-496d-b931-4de88f052fc6",
         "typeTargetId": "42c9a9c3-ea49-4ce0-9dd2-deb98c7b46e5",
         "dependencyGroupId": "d4ffe932-523c-449f-ae2d-48d83b76bb75",
         "typeOrigin": {
            "id": "d5918fdd-b954-496d-b931-4de88f052fc6",
            "type": null,
            "typeId": "7d22d046-2880-4475-b738-5b339b8c9550",
            "value": "Inicia Trabajos en campo",
            "description": "Inicia Trabajos en campo",
            "order": 4,
            "disabled": false
         },
         "typeTarget": {
            "id": "42c9a9c3-ea49-4ce0-9dd2-deb98c7b46e5",
            "type": null,
            "typeId": "7d22d046-2880-4475-b738-5b339b8c9550",
            "value": "Finaliza Trabajos en campo",
            "description": "Finaliza Trabajos en campo",
            "order": 10,
            "disabled": false
         },
         "dependencyGroup": null
      },
      {
         "id": "fcf647b5-04c1-4fbb-b427-90a2c096b4b3",
         "typeOriginId": "de6b71b3-7247-46c2-8f1b-5001660a7d83",
         "typeTargetId": "6a2b34a5-7690-4dc4-8d55-5d2e06d4ed62",
         "dependencyGroupId": "d4ffe932-523c-449f-ae2d-48d83b76bb75",
         "typeOrigin": {
            "id": "de6b71b3-7247-46c2-8f1b-5001660a7d83",
            "type": null,
            "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
            "value": "Subir reactivos",
            "description": "Subir reactivos",
            "order": 6,
            "disabled": false
         },
         "typeTarget": {
            "id": "6a2b34a5-7690-4dc4-8d55-5d2e06d4ed62",
            "type": null,
            "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
            "value": "Bajar reactivos",
            "description": "Bajar reactivos",
            "order": 21,
            "disabled": false
         },
         "dependencyGroup": null
      },
      {
         "id": "e2195562-3d20-4483-b4c6-2a7d020581da",
         "typeOriginId": "e5cbce05-95b8-408a-bc69-5f630a1f1907",
         "typeTargetId": "23e99f1a-739b-489c-8082-fdc30a7c1173",
         "dependencyGroupId": "d4ffe932-523c-449f-ae2d-48d83b76bb75",
         "typeOrigin": {
            "id": "e5cbce05-95b8-408a-bc69-5f630a1f1907",
            "type": null,
            "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
            "value": "Inicio DNA",
            "description": "Inicio DNA",
            "order": 15,
            "disabled": false
         },
         "typeTarget": {
            "id": "23e99f1a-739b-489c-8082-fdc30a7c1173",
            "type": null,
            "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
            "value": "Finaliza DNA",
            "description": "Finaliza DNA",
            "order": 27,
            "disabled": false
         },
         "dependencyGroup": null
      },
      {
         "id": "bf225b8b-bae9-4f47-bcf5-c518d557a222",
         "typeOriginId": "d5f5e03d-b7dc-4bb7-9036-80fff24eec42",
         "typeTargetId": "a5cd1fcc-1115-45d5-a3b7-7a9a60ab4182",
         "dependencyGroupId": "d4ffe932-523c-449f-ae2d-48d83b76bb75",
         "typeOrigin": {
            "id": "d5f5e03d-b7dc-4bb7-9036-80fff24eec42",
            "type": null,
            "typeId": "7d22d046-2880-4475-b738-5b339b8c9550",
            "value": "Inicio Riesgo de Disparo Múltiple",
            "description": "Inicio Riesgo de Disparo Múltiple",
            "order": 3,
            "disabled": false
         },
         "typeTarget": {
            "id": "a5cd1fcc-1115-45d5-a3b7-7a9a60ab4182",
            "type": null,
            "typeId": "7d22d046-2880-4475-b738-5b339b8c9550",
            "value": "Fin Riesgo de Disparo Múltiple",
            "description": "Fin Riesgo de Disparo Múltiple",
            "order": 9,
            "disabled": false
         },
         "dependencyGroup": null
      },
      {
         "id": "d15c6a16-b791-48cb-ae5b-77b2713462e6",
         "typeOriginId": "3441aece-998d-400d-aefd-88589dfa8e8d",
         "typeTargetId": "844a26f7-c079-4430-881b-927724a4552a",
         "dependencyGroupId": "d4ffe932-523c-449f-ae2d-48d83b76bb75",
         "typeOrigin": {
            "id": "3441aece-998d-400d-aefd-88589dfa8e8d",
            "type": null,
            "typeId": "7d22d046-2880-4475-b738-5b339b8c9550",
            "value": "Inicia Consignación",
            "description": "Inicia Consignación",
            "order": 1,
            "disabled": false
         },
         "typeTarget": {
            "id": "844a26f7-c079-4430-881b-927724a4552a",
            "type": null,
            "typeId": "7d22d046-2880-4475-b738-5b339b8c9550",
            "value": "Finaliza Consignación",
            "description": "Finaliza Consignación",
            "order": 7,
            "disabled": false
         },
         "dependencyGroup": null
      },
      {
         "id": "d7f66620-404d-4edb-a153-34df0b6cac34",
         "typeOriginId": "343e9f0f-8ff6-4fba-a100-8934ba1967f1",
         "typeTargetId": "f0c2fb03-5737-4e7e-ae05-0117195e557a",
         "dependencyGroupId": "d4ffe932-523c-449f-ae2d-48d83b76bb75",
         "typeOrigin": {
            "id": "343e9f0f-8ff6-4fba-a100-8934ba1967f1",
            "type": null,
            "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
            "value": "Subir TAP",
            "description": "Subir TAP",
            "order": 8,
            "disabled": false
         },
         "typeTarget": {
            "id": "f0c2fb03-5737-4e7e-ae05-0117195e557a",
            "type": null,
            "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
            "value": "Bajar TAP",
            "description": "Bajar TAP",
            "order": 23,
            "disabled": false
         },
         "dependencyGroup": null
      },
      {
         "id": "88ba207c-5d04-40c1-aafc-85c356013d9f",
         "typeOriginId": "9fc1dc5b-a14d-4b04-b683-9110a55d7c61",
         "typeTargetId": "7dbd7f05-8b39-422f-9a0f-934651c03a6d",
         "dependencyGroupId": "d4ffe932-523c-449f-ae2d-48d83b76bb75",
         "typeOrigin": {
            "id": "9fc1dc5b-a14d-4b04-b683-9110a55d7c61",
            "type": null,
            "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
            "value": "Inicio traslado de carga",
            "description": "Inicio traslado de carga",
            "order": 14,
            "disabled": false
         },
         "typeTarget": {
            "id": "7dbd7f05-8b39-422f-9a0f-934651c03a6d",
            "type": null,
            "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
            "value": "Finaliza traslado de carga",
            "description": "Finaliza traslado de carga",
            "order": 26,
            "disabled": false
         },
         "dependencyGroup": null
      },
      {
         "id": "93a470ef-35ae-47ac-9857-267c3fc6b618",
         "typeOriginId": "c706edba-da80-4e40-ba77-977e47143e4a",
         "typeTargetId": "6adc442e-27ac-4ea0-9d50-c254a01c507f",
         "dependencyGroupId": "d4ffe932-523c-449f-ae2d-48d83b76bb75",
         "typeOrigin": {
            "id": "c706edba-da80-4e40-ba77-977e47143e4a",
            "type": null,
            "typeId": "9303ce99-f32b-47e7-99b8-d233e17e21fb",
            "value": "Indisponible",
            "description": "Indisponible",
            "order": 14,
            "disabled": false
         },
         "typeTarget": {
            "id": "6adc442e-27ac-4ea0-9d50-c254a01c507f",
            "type": null,
            "typeId": "9303ce99-f32b-47e7-99b8-d233e17e21fb",
            "value": "Disponible",
            "description": "Disponible",
            "order": 15,
            "disabled": false
         },
         "dependencyGroup": null
      },
      {
         "id": "2cae0f4d-0313-4abf-a3e4-2fd7e0fa2e27",
         "typeOriginId": "5680879a-0741-4810-a8f2-a7562e9cd0e7",
         "typeTargetId": "24c53388-f849-4776-af3f-cfe97fdb77b3",
         "dependencyGroupId": "d4ffe932-523c-449f-ae2d-48d83b76bb75",
         "typeOrigin": {
            "id": "5680879a-0741-4810-a8f2-a7562e9cd0e7",
            "type": null,
            "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
            "value": "Deshabilitar",
            "description": "Deshabilitar",
            "order": 2,
            "disabled": false
         },
         "typeTarget": {
            "id": "24c53388-f849-4776-af3f-cfe97fdb77b3",
            "type": null,
            "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
            "value": "Habilitar",
            "description": "Habilitar",
            "order": 17,
            "disabled": false
         },
         "dependencyGroup": null
      },
      {
         "id": "330cb6d5-2e98-486d-b057-3cf6b5e85ac6",
         "typeOriginId": "a60d8e88-feda-4bee-b7a3-a7e212ec40ad",
         "typeTargetId": "322bd6a7-ac69-46e2-8fdd-720a187af3c6",
         "dependencyGroupId": "d4ffe932-523c-449f-ae2d-48d83b76bb75",
         "typeOrigin": {
            "id": "a60d8e88-feda-4bee-b7a3-a7e212ec40ad",
            "type": null,
            "typeId": "9303ce99-f32b-47e7-99b8-d233e17e21fb",
            "value": "No Operativo",
            "description": "No Operativo",
            "order": 6,
            "disabled": false
         },
         "typeTarget": {
            "id": "322bd6a7-ac69-46e2-8fdd-720a187af3c6",
            "type": null,
            "typeId": "9303ce99-f32b-47e7-99b8-d233e17e21fb",
            "value": "Finaliza No Operativo",
            "description": "Finaliza No Operativo",
            "order": 12,
            "disabled": false
         },
         "dependencyGroup": null
      },
      {
         "id": "57dcd583-5d76-4945-ae7f-21b7af717cca",
         "typeOriginId": "d561edbd-6358-491c-baeb-a9532976189f",
         "typeTargetId": "b4bbb793-8c24-4e2d-8159-e673580e1d0c",
         "dependencyGroupId": "d4ffe932-523c-449f-ae2d-48d83b76bb75",
         "typeOrigin": {
            "id": "d561edbd-6358-491c-baeb-a9532976189f",
            "type": null,
            "typeId": "9303ce99-f32b-47e7-99b8-d233e17e21fb",
            "value": "En Servicio",
            "description": "En Servicio",
            "order": 16,
            "disabled": false
         },
         "typeTarget": {
            "id": "b4bbb793-8c24-4e2d-8159-e673580e1d0c",
            "type": null,
            "typeId": "9303ce99-f32b-47e7-99b8-d233e17e21fb",
            "value": "Fuera de Servicio",
            "description": "Fuera de Servicio",
            "order": 17,
            "disabled": false
         },
         "dependencyGroup": null
      },
      {
         "id": "ad14e363-c4ed-4f98-8c7b-c5bdf86b059d",
         "typeOriginId": "f1871341-78e5-40e0-b3ae-ac80c2c32916",
         "typeTargetId": "df866346-4a16-4aa9-86f9-2f83c8599ca7",
         "dependencyGroupId": "d4ffe932-523c-449f-ae2d-48d83b76bb75",
         "typeOrigin": {
            "id": "f1871341-78e5-40e0-b3ae-ac80c2c32916",
            "type": null,
            "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
            "value": "Abrir",
            "description": "Abrir",
            "order": 1,
            "disabled": false
         },
         "typeTarget": {
            "id": "df866346-4a16-4aa9-86f9-2f83c8599ca7",
            "type": null,
            "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
            "value": "Cerrar",
            "description": "Cerrar",
            "order": 16,
            "disabled": false
         },
         "dependencyGroup": null
      },
      {
         "id": "e5a72867-40ae-49ff-8f0f-df5db8777cae",
         "typeOriginId": "c6725cf4-7fc8-4242-aecd-b0859062a05f",
         "typeTargetId": "f1043dc9-805f-4b53-845d-f4582047fd50",
         "dependencyGroupId": "d4ffe932-523c-449f-ae2d-48d83b76bb75",
         "typeOrigin": {
            "id": "c6725cf4-7fc8-4242-aecd-b0859062a05f",
            "type": null,
            "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
            "value": "Subir Potencia Activa",
            "description": "Subir Potencia Activa",
            "order": 9,
            "disabled": false
         },
         "typeTarget": {
            "id": "f1043dc9-805f-4b53-845d-f4582047fd50",
            "type": null,
            "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
            "value": "Bajar Potencia Activa",
            "description": "Bajar Potencia Activa",
            "order": 24,
            "disabled": false
         },
         "dependencyGroup": null
      },
      {
         "id": "2a7c670e-d4a0-4012-9687-e160ed1bc99f",
         "typeOriginId": "540a34a7-b37f-4a19-a138-bc9498533abb",
         "typeTargetId": "9964402d-55e7-4e7f-8c50-36785dba87c4",
         "dependencyGroupId": "d4ffe932-523c-449f-ae2d-48d83b76bb75",
         "typeOrigin": {
            "id": "540a34a7-b37f-4a19-a138-bc9498533abb",
            "type": null,
            "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
            "value": "CONTROL VQ (AUTOMÁTICO)",
            "description": "CONTROL VQ (AUTOMÁTICO)",
            "order": 12,
            "disabled": false
         },
         "typeTarget": {
            "id": "9964402d-55e7-4e7f-8c50-36785dba87c4",
            "type": null,
            "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
            "value": "CONTROL VQ  (MANUAL)",
            "description": "CONTROL VQ  (MANUAL)",
            "order": 28,
            "disabled": false
         },
         "dependencyGroup": null
      },
      {
         "id": "ddc085be-b031-4766-97ff-e99ac7273567",
         "typeOriginId": "d11e3416-c397-478a-ac83-ce8a2a9cfad0",
         "typeTargetId": "b5f86240-4f34-4aa7-ad6d-0d4db7d6976d",
         "dependencyGroupId": "d4ffe932-523c-449f-ae2d-48d83b76bb75",
         "typeOrigin": {
            "id": "d11e3416-c397-478a-ac83-ce8a2a9cfad0",
            "type": null,
            "typeId": "e0f66166-36fb-48c0-a264-6b1b2f0c4dfe",
            "value": "Tomar Medidas de Seguridad",
            "description": "Tomar Medidas de Seguridad",
            "order": 5,
            "disabled": false
         },
         "typeTarget": {
            "id": "b5f86240-4f34-4aa7-ad6d-0d4db7d6976d",
            "type": null,
            "typeId": "e0f66166-36fb-48c0-a264-6b1b2f0c4dfe",
            "value": "Levantar Medidas de Seguridad",
            "description": "Levantar Medidas de Seguridad",
            "order": 20,
            "disabled": false
         },
         "dependencyGroup": null
      },
      {
         "id": "02eeaf26-98b8-4690-8000-01b0833654a6",
         "typeOriginId": "6b9a8c45-292d-4352-9431-fc362147072e",
         "typeTargetId": "a02085f7-1567-409a-a9ed-4c1fe57977eb",
         "dependencyGroupId": "d4ffe932-523c-449f-ae2d-48d83b76bb75",
         "typeOrigin": {
            "id": "6b9a8c45-292d-4352-9431-fc362147072e",
            "type": null,
            "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
            "value": "Subir set-point de voltaje",
            "description": "Subir set-point de voltaje",
            "order": 7,
            "disabled": false
         },
         "typeTarget": {
            "id": "a02085f7-1567-409a-a9ed-4c1fe57977eb",
            "type": null,
            "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
            "value": "Bajar set-point de voltaje",
            "description": "Bajar set-point de voltaje",
            "order": 22,
            "disabled": false
         },
         "dependencyGroup": null
      }
   ],
   "singleActionTypes": [
      {
         "id": "3a5b31f2-ce4c-4fe9-b422-177a723556ba",
         "type": null,
         "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
         "value": "Aceleracion de zonas",
         "description": "Aceleracion de zonas",
         "order": 29,
         "disabled": false
      },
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
         "id": "24688f34-23c2-421f-9e3d-318468c92828",
         "type": null,
         "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
         "value": "Teleprotecciones",
         "description": "Teleprotecciones",
         "order": 13,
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
      "AsociadoCND",
      "CanalComunicacion",
      "Cnx",
      "Demanda",
      "GrupoGen",
      "ModuloComun",
      "Otros",
      "ProtDiferencial",
      "Sdl",
      "Stn",
      "Stn-NR",
      "Str",
      "Str-NR",
      "UnidadGen"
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
         "companyName": "AURES BAJO S.A.S. E.S.P.",
         "companyShortName": "AURES BAJO"
      },
      {
         "companyName": "AXIA ENERGIA S.A.S. E.S.P.",
         "companyShortName": "AXIA ENERGIA"
      },
      {
         "companyName": "BAVARIA S.A.",
         "companyShortName": "BAVARIA"
      },
      {
         "companyName": "BRINSA S.A.",
         "companyShortName": "BRINSA"
      },
      {
         "companyName": "CADAFE",
         "companyShortName": "CADAFE"
      },
      {
         "companyName": "CCG ENERGY S.A.S. E.S.P.",
         "companyShortName": "CCG ENERGY SAS ESP"
      },
      {
         "companyName": "CELSIA COLOMBIA S.A. E.S.P.",
         "companyShortName": "CELSIA COLOMBIA"
      },
      {
         "companyName": "CELSIA S.A E.S.P.",
         "companyShortName": "CELSIA"
      },
      {
         "companyName": "CELSIA TOLIMA S.A. E.S.P.",
         "companyShortName": "CELSIA TOLIMA"
      },
      {
         "companyName": "CEMENTOS ARGOS S.A.",
         "companyShortName": "ARGOS"
      },
      {
         "companyName": "CEMEX ENERGY S.A.S E.S.P.",
         "companyShortName": "CEMEX ENERGY"
      },
      {
         "companyName": "CENTRAL HIDROELÉCTRICA CONCORDIA S.A.S. E.S.P.",
         "companyShortName": "CHC S.A.S. E.S.P."
      },
      {
         "companyName": "CENTRAL HIDROELECTRICA DE CALDAS S.A. E.S.P.",
         "companyShortName": "CHEC"
      },
      {
         "companyName": "CENTRAL HIDROELÉCTRICA EL EDÉN S.A.S. E.S.P.",
         "companyShortName": "CH EL EDEN"
      },
      {
         "companyName": "CENTRALES ELECTRICAS DE NARIÑO S.A. E.S.P.",
         "companyShortName": "CEDENAR"
      },
      {
         "companyName": "CENTRALES ELECTRICAS DEL NORTE DE SANTANDER S.A. E.S.P.",
         "companyShortName": "CENS(N.SANTANDER)"
      },
      {
         "companyName": "CIA COLOMBIANA DE CLINKER S A",
         "companyShortName": "COLCLINKER"
      },
      {
         "companyName": "CODENSA S.A. E.S.P.",
         "companyShortName": "CODENSA"
      },
      {
         "companyName": "COMPANIA DE ELECTRICIDAD DE TULUA S.A. E.S.P.",
         "companyShortName": "CETSA(TULUA)"
      },
      {
         "companyName": "COMPAÑÍA ELÉCTRICA DE SOCHAGOTA  S.A. E.S.P.",
         "companyShortName": "CES"
      },
      {
         "companyName": "COMPANIA ENERGETICA DE OCCIDENTE S.A.S. E.S.P.",
         "companyShortName": "CEO"
      },
      {
         "companyName": "CRISTALERIA PELDAR S.A.",
         "companyShortName": "PELDAR"
      },
      {
         "companyName": "DIACO S.A.",
         "companyShortName": "DIACO"
      },
      {
         "companyName": "DISTASA S.A. E.S.P.",
         "companyShortName": "DISTASA"
      },
      {
         "companyName": "EDELCA- ELECTRIFICADORA DEL CARONI",
         "companyShortName": "EDELCA"
      },
      {
         "companyName": "ELECTRIFICADORA DE SANTANDER S.A. E.S.P.",
         "companyShortName": "ESSA(SANTANDER)"
      },
      {
         "companyName": "ELECTRIFICADORA DEL CAQUETA S.A. E.S.P.",
         "companyShortName": "ELECTROCAQUETA"
      },
      {
         "companyName": "ELECTRIFICADORA DEL CARIBE S.A. E.S.P",
         "companyShortName": "ELECTRICARIBE."
      },
      {
         "companyName": "ELECTRIFICADORA DEL HUILA S.A. E.S.P.",
         "companyShortName": "ELECTROHUILA"
      },
      {
         "companyName": "ELECTRIFICADORA DEL META S.A. E.S.P.",
         "companyShortName": "EMSA(META)"
      },
      {
         "companyName": "EMGESA S.A. E.S.P.",
         "companyShortName": "EMGESA S.A."
      },
      {
         "companyName": "EMPRESA COLOMBIANA DE PETROLEOS",
         "companyShortName": "ECOPETROL"
      },
      {
         "companyName": "EMPRESA DE ENERGÍA DE ARAUCA E.S.P.",
         "companyShortName": "ENELAR E.S.P."
      },
      {
         "companyName": "EMPRESA DE ENERGIA DE BOYACA S.A. E.S.P.",
         "companyShortName": "EBSA  (BOYACA)"
      },
      {
         "companyName": "EMPRESA DE ENERGIA DE CASANARE S.A. E.S.P.",
         "companyShortName": "ENERCA S.A. E.S.P."
      },
      {
         "companyName": "EMPRESA DE ENERGIA DE PEREIRA S.A. E.S.P.",
         "companyShortName": "EEP(PEREIRA)"
      },
      {
         "companyName": "EMPRESA DE ENERGIA DEL BAJO PUTUMAYO S.A. E.S.P.",
         "companyShortName": "BAJO PUTUMAYO "
      },
      {
         "companyName": "EMPRESA DE ENERGIA DEL PUTUMAYO S.A. E.S.P.",
         "companyShortName": "PUTUMAYO"
      },
      {
         "companyName": "EMPRESA DE ENERGIA DEL QUINDIO S.A. E.S.P.",
         "companyShortName": "EDEQ(QUINDIO)"
      },
      {
         "companyName": "EMPRESA DE ENERGIA ELECTRICA DEL DEPARTAMENTO DEL GUAVIARE S.A. E.S.P.",
         "companyShortName": "ENERGUAVIARE"
      },
      {
         "companyName": "EMPRESA DE GENERACION Y PROMOCION DE ENERGIA DE ANTIOQUIA S.A. E.S.P.",
         "companyShortName": "GENMAS S.A. E.S.P."
      },
      {
         "companyName": "EMPRESA DISTRIBUIDORA DEL PACIFICO S.A. E.S.P.",
         "companyShortName": "DISPAC S.A. E.S.P."
      },
      {
         "companyName": "EMPRESA MULTIPROPOSITO DE CALARCA S.A. E.S.P.",
         "companyShortName": "MULCALARCA"
      },
      {
         "companyName": "EMPRESA MUNICIPAL DE ENERGIA ELECTRICA S.A E.S.P",
         "companyShortName": "EMEE(POPAYAN)"
      },
      {
         "companyName": "EMPRESA URRA S.A. E.S.P.",
         "companyShortName": "URRA"
      },
      {
         "companyName": "EMPRESAS MUNICIPALES DE CALI E.I.C.E. E.S.P.",
         "companyShortName": "EMCALI EICE ESP"
      },
      {
         "companyName": "EMPRESAS PUBLICAS DE MEDELLIN S.A. E.S.P.",
         "companyShortName": "EEPPM"
      },
      {
         "companyName": "ENERCO S.A. E.S.P.",
         "companyShortName": "ENERCO "
      },
      {
         "companyName": "ENERGETICA S.A. E.S.P.",
         "companyShortName": "ENERGETICA"
      },
      {
         "companyName": "ENERGIA DEL RIO PIEDRAS S.A. E.S.P",
         "companyShortName": "ENERGIA RIO PIEDRAS"
      },
      {
         "companyName": "ENERGIA DEL SUROESTE S.A. E.S.P.",
         "companyShortName": "ENERGIA DEL SUROESTE"
      },
      {
         "companyName": "ENERGIA RENOVABLE DE COLOMBIA S.A. E.S.P.",
         "companyShortName": "ENREVSA E.S.P."
      },
      {
         "companyName": "ENERTOTAL S.A. E.S.P.",
         "companyShortName": "ENERTOTAL"
      },
      {
         "companyName": "GENERADORA ALEJANDRIA S.A.S. E.S.P.",
         "companyShortName": "PCH ALEJANDRÍA"
      },
      {
         "companyName": "GENERADORA CANTAYÚS S.A.S E.S.P",
         "companyShortName": "CANTAYÚS"
      },
      {
         "companyName": "GENERADORA COLOMBIANA DE ELECTRICIDAD S.A. E.S.P.",
         "companyShortName": "GEC S.A. E.S.P."
      },
      {
         "companyName": "GENERADORA LUZMA S.A. E.S.P.",
         "companyShortName": "GENERADORA LUZMA"
      },
      {
         "companyName": "GENERADORA Y COMERCIALIZADORA DE ENERGIA DEL CARIBE S.A. E.S.P.",
         "companyShortName": "GECELCA S.A. E.S.P"
      },
      {
         "companyName": "GENERPUTUMAYO S.A.S. E.S.P.",
         "companyShortName": "GENERPUTUMAYO"
      },
      {
         "companyName": "GENERSA S.A.S. E.S.P.",
         "companyShortName": "GENERSA"
      },
      {
         "companyName": "GESTION ENERGETICA S.A. E.S.P.",
         "companyShortName": "GENSA"
      },
      {
         "companyName": "GRUPO ENERGIA BOGOTA SA ESP",
         "companyShortName": "GEB SA ESP"
      },
      {
         "companyName": "HIDROELECTRICA BARRANCAS SAS ESP",
         "companyShortName": "HIDROBARRANCAS"
      },
      {
         "companyName": "HIDROELECTRICA DEL ALTO PORCE S.A.S. E.S.P.",
         "companyShortName": "HIDRALPOR SAS ESP"
      },
      {
         "companyName": "HZ ENERGY S.A.S. E.S.P.",
         "companyShortName": "HZ ENERGY"
      },
      {
         "companyName": "IAC ENERGY S.A.S. E.S.P.",
         "companyShortName": "IAC ENERGY"
      },
      {
         "companyName": "INGENIO MAYAGUEZ S.A.",
         "companyShortName": "MAYAGUEZ"
      },
      {
         "companyName": "INTERNATIONAL COLOMBIA RESOURCES CORPORATION",
         "companyShortName": "INTERCOR"
      },
      {
         "companyName": "INTERNEXA",
         "companyShortName": "INTERNEXA"
      },
      {
         "companyName": "ISA INTERCOLOMBIA S.A. E.S.P.",
         "companyShortName": "INTERCOLOMBIA"
      },
      {
         "companyName": "ISAGEN S.A. E.S.P.",
         "companyShortName": "ISAGEN"
      },
      {
         "companyName": "LA CASCADA S.A.S. E.S.P.",
         "companyShortName": "CASCADA"
      },
      {
         "companyName": "MEXICHEM COLOMBIA S.A.S.",
         "companyShortName": "MEXICHEM"
      },
      {
         "companyName": "NITRO ENERGY COLOMBIA S.A.S. E.S.P.",
         "companyShortName": "NITRO ENERGY"
      },
      {
         "companyName": "NO REPORTADOS",
         "companyShortName": "NN"
      },
      {
         "companyName": "OPERADOR NACIONAL DE ELECTRICIDAD CENACE",
         "companyShortName": "CENACE"
      },
      {
         "companyName": "OPSIS- OFICINA DE OPERACION DE SISTEMAS INTERCONECTADOS",
         "companyShortName": "OPSIS"
      },
      {
         "companyName": "PRIME TERMOFLORES S.A. E.S.P.",
         "companyShortName": "TERMOFLORES"
      },
      {
         "companyName": "PROELECTRICA & CIA. S.C.A. E.S.P.",
         "companyShortName": "PROELECTRICA"
      },
      {
         "companyName": "PROYECTOS ENERGETICOS DEL CAUCA S.A. E.S.P.",
         "companyShortName": "PROENCA "
      },
      {
         "companyName": "RISARALDA ENERGIA S.A.S. E.S.P.",
         "companyShortName": "RISARALDA ENERGIA"
      },
      {
         "companyName": "TERMO MECHERO MORRO S.A.S E.S.P.",
         "companyShortName": "TERMO MECHERO"
      },
      {
         "companyName": "TERMOBARRANQUILLA S.A. EMPRESA DE SERVICIOS PUBLICOS",
         "companyShortName": "TEBSA S.A. (E.S.P.)"
      },
      {
         "companyName": "TERMOCANDELARIA S.C.A. - E.S.P. ",
         "companyShortName": "TERMOCANDELARIA"
      },
      {
         "companyName": "TERMOEMCALI I S.A. E.S.P.",
         "companyShortName": "TERMOEMCALI"
      },
      {
         "companyName": "TERMONORTE S.A.S. E.S.P.",
         "companyShortName": "TERMONORTE"
      },
      {
         "companyName": "TERMOPIEDRAS S.A. E.S.P.",
         "companyShortName": "TERMOPIEDRAS S.A."
      },
      {
         "companyName": "TERMOTASAJERO DOS S.A. E.S.P. ",
         "companyShortName": "TERMOTASAJERO DOS"
      },
      {
         "companyName": "TERMOTASAJERO S.A. E.S.P.",
         "companyShortName": "TERMOTASAJERO"
      },
      {
         "companyName": "TERMOVALLE S.A.S. E.S.P.",
         "companyShortName": "TERMOVALLE"
      },
      {
         "companyName": "TERMOYOPAL GENERACION 2 S.A.S E.S.P.",
         "companyShortName": "TERMOYOPAL"
      },
      {
         "companyName": "TRANSELCA S.A. E.S.P.",
         "companyShortName": "TRANSELCA"
      },
      {
         "companyName": "TRANSELECTRIC S.A.",
         "companyShortName": "TRANSELECTRIC "
      },
      {
         "companyName": "VATIA S.A. E.S.P.",
         "companyShortName": "VATIA S.A."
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
      "GrupoGeneracion",
      "Linea",
      "ModuloComun",
      "ProtDiferencial",
      "Reactor",
      "SegmentoBarra",
      "Subsistema",
      "Svc",
      "Transformador",
      "UnidadHidraulica",
      "UnidadTermica",
      "Vqc"
   ],
   "queryEllapsedTime": "14.0469 milliseconds."
}

const filterInformationOperative = {
  "dateFrom": "07/13/2020 00:00",
  "dateTo": "07/13/2020 00:00",
  "statusIds": [
     "15c3b334-50d9-4add-bdea-ce5563814cf3",
     "749f0c3b-b419-4e0f-9838-e566c28c960c",
     "6027369a-b693-487b-9498-6bec4fb10862",
     "6e8b871a-df99-4ef3-840f-1647f23a1ac5",
     "3b606bb9-8edd-408d-89ff-4995699241c6"
  ],
  "systems": [],
  "elementCompanyNames": [
     "XM S.A E.S.P"
  ],
  "elementTypeIds": [
     "AsociadoCND"
  ],
  "actionTypeIds": [
     "343e9f0f-8ff6-4fba-a100-8934ba1967f1",
     "f0c2fb03-5737-4e7e-ae05-0117195e557a"
  ],
  "originPanelIds": [
     "286150a3-bb6d-47b3-806b-59978eda3d31",
     "61729763-ae41-480c-8573-fd3bec3e05cc",
     "4278ab3c-2de6-40c6-b46d-b7a218126be5"
  ],
  "limitTo": 10000
}

const respServiceFilter = [
  {
     "id": "18a7d246-a65e-73f6-9067-38a500798bc4",
     "actionTypeId": "f0c2fb03-5737-4e7e-ae05-0117195e557a",
     "actionType": {
        "id": "f0c2fb03-5737-4e7e-ae05-0117195e557a",
        "type": null,
        "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
        "value": "Bajar TAP",
        "description": "Bajar TAP",
        "order": 23,
        "disabled": false
     },
     "flowId": "c1176191-6c2a-45d8-6987-08d825cfad42",
     "flowConsecutive": "M0002673",
     "scheduledStartDate": "2020-07-13T00:00:00",
     "elementId": "Aso2110",
     "elementTypeId": "AsociadoCND",
     "elementName": "ABONADO PUNTO A PUNTO  XM CARLOS LLERAS RPO",
     "elementCompanyName": "XM S.A E.S.P",
     "elementCompanyShortName": "XM",
     "instructionTime": null,
     "occurrenceTime": null,
     "confirmationTime": null,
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
     "causeOperationalId": "50dc77df-6f0e-444f-a223-fef8f3de3614",
     "causeOperational": {
        "id": "50dc77df-6f0e-444f-a223-fef8f3de3614",
        "type": null,
        "typeId": "cd310690-df46-4492-9d4d-568b9a734a9a",
        "value": "Evento",
        "description": "Evento",
        "order": 3,
        "disabled": false
     },
     "controlVQId": null,
     "controlVQ": null,
     "teleprotectionId": null,
     "teleprotection": null,
     "finalElement": null,
     "percentage": null,
     "instructionTimeChecked": false,
     "occurrenceTimeChecked": false,
     "confirmationTimeChecked": false,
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
     "verificationNote": "",
     "statusTypeId": "6e8b871a-df99-4ef3-840f-1647f23a1ac5",
     "statusType": {
        "id": "6e8b871a-df99-4ef3-840f-1647f23a1ac5",
        "type": null,
        "typeId": "9a74de2f-4ba5-4456-8b1c-c7ab4535b945",
        "value": "Creada",
        "description": "Creada",
        "order": 1,
        "disabled": false
     },
     "locked": false,
     "lockedByActionId": null,
     "system": "AsociadoCND",
     "originPanelId": "286150a3-bb6d-47b3-806b-59978eda3d31",
     "originPanel": {
        "id": "286150a3-bb6d-47b3-806b-59978eda3d31",
        "type": null,
        "typeId": "4c6e3327-cac2-4312-abe5-7dd335d0672f",
        "value": "Consignaciones",
        "description": "Consignaciones",
        "order": 1,
        "disabled": false
     },
     "causeOrigin": null,
     "additionalFieldsValue": 22
  }
]

const selectActions = ["ad14e363-c4ed-4f98-8c7b-c5bdf86b059d","c818de8b-fd05-4d86-bfd3-837528a152e7"]

const actionsPar = [
  {
     "id": "ad14e363-c4ed-4f98-8c7b-c5bdf86b059d",
     "description": "Abrir - Cerrar",
     "typeOriginId": "f1871341-78e5-40e0-b3ae-ac80c2c32916",
     "typeTargetId": "df866346-4a16-4aa9-86f9-2f83c8599ca7"
  },
  {
     "id": "c818de8b-fd05-4d86-bfd3-837528a152e7",
     "description": "Aterrizar Equipo - Levantar Tierra",
     "typeOriginId": "8ca5131a-b1c1-4365-b0cf-0b511930e0d8",
     "typeTargetId": "e40cd6ed-50a4-4163-9a51-77f67d67ef47"
  },
  {
     "id": "25721ee2-d042-422a-81e8-9b33e554c028",
     "description": "Cambio de disponibilidad - Finaliza cambio de disponibilidad",
     "typeOriginId": "2fa2bee7-1338-48c4-a170-3ce876abc9c7",
     "typeTargetId": "f695f1d9-fccd-43b2-833c-e0d802ff31d0"
  },
  {
     "id": "2a7c670e-d4a0-4012-9687-e160ed1bc99f",
     "description": "CONTROL VQ (AUTOMÁTICO) - CONTROL VQ  (MANUAL)",
     "typeOriginId": "540a34a7-b37f-4a19-a138-bc9498533abb",
     "typeTargetId": "9964402d-55e7-4e7f-8c50-36785dba87c4"
  },
  {
     "id": "2cae0f4d-0313-4abf-a3e4-2fd7e0fa2e27",
     "description": "Deshabilitar - Habilitar",
     "typeOriginId": "5680879a-0741-4810-a8f2-a7562e9cd0e7",
     "typeTargetId": "24c53388-f849-4776-af3f-cfe97fdb77b3"
  },
  {
     "id": "df21affe-3796-452b-936c-8fea44e03476",
     "description": "Despejar Campo - Preparar Campo",
     "typeOriginId": "2708dafa-440f-44be-9455-4af1ad397993",
     "typeTargetId": "fe0e1fda-ec94-4690-be63-988f70cda139"
  },
  {
     "id": "57dcd583-5d76-4945-ae7f-21b7af717cca",
     "description": "En Servicio - Fuera de Servicio",
     "typeOriginId": "d561edbd-6358-491c-baeb-a9532976189f",
     "typeTargetId": "b4bbb793-8c24-4e2d-8159-e673580e1d0c"
  },
  {
     "id": "93a470ef-35ae-47ac-9857-267c3fc6b618",
     "description": "Indisponible - Disponible",
     "typeOriginId": "c706edba-da80-4e40-ba77-977e47143e4a",
     "typeTargetId": "6adc442e-27ac-4ea0-9d50-c254a01c507f"
  },
  {
     "id": "d15c6a16-b791-48cb-ae5b-77b2713462e6",
     "description": "Inicia Consignación - Finaliza Consignación",
     "typeOriginId": "3441aece-998d-400d-aefd-88589dfa8e8d",
     "typeTargetId": "844a26f7-c079-4430-881b-927724a4552a"
  },
  {
     "id": "b17f85b7-447c-4cef-bd47-af81ae5a3941",
     "description": "Inicia Ejecución Suspendida - Finaliza Ejecución Suspendida",
     "typeOriginId": "bf6f1fd8-c320-4a29-aada-3d1453d1c980",
     "typeTargetId": "25eeaeb3-528b-40e7-ba90-bd5df59598c6"
  },
  {
     "id": "a5db04af-9d4b-4cc6-8906-6a3a3a82b7bd",
     "description": "Inicia Trabajos en campo - Finaliza Trabajos en campo",
     "typeOriginId": "d5918fdd-b954-496d-b931-4de88f052fc6",
     "typeTargetId": "42c9a9c3-ea49-4ce0-9dd2-deb98c7b46e5"
  },
  {
     "id": "e2195562-3d20-4483-b4c6-2a7d020581da",
     "description": "Inicio DNA - Finaliza DNA",
     "typeOriginId": "e5cbce05-95b8-408a-bc69-5f630a1f1907",
     "typeTargetId": "23e99f1a-739b-489c-8082-fdc30a7c1173"
  },
  {
     "id": "bf225b8b-bae9-4f47-bcf5-c518d557a222",
     "description": "Inicio Riesgo de Disparo Múltiple - Fin Riesgo de Disparo Múltiple",
     "typeOriginId": "d5f5e03d-b7dc-4bb7-9036-80fff24eec42",
     "typeTargetId": "a5cd1fcc-1115-45d5-a3b7-7a9a60ab4182"
  },
  {
     "id": "42e2fad7-914e-4bb4-9ce2-1db97d123b28",
     "description": "Inicio Riesgo de Disparo Simple - Fin Riesgo de Disparo Simple",
     "typeOriginId": "5ef0ea69-6adf-41b3-a8bc-1b64371a4c3e",
     "typeTargetId": "ae70bea6-50df-4419-9dac-408aeb09f990"
  },
  {
     "id": "88ba207c-5d04-40c1-aafc-85c356013d9f",
     "description": "Inicio traslado de carga - Finaliza traslado de carga",
     "typeOriginId": "9fc1dc5b-a14d-4b04-b683-9110a55d7c61",
     "typeTargetId": "7dbd7f05-8b39-422f-9a0f-934651c03a6d"
  },
  {
     "id": "330cb6d5-2e98-486d-b057-3cf6b5e85ac6",
     "description": "No Operativo - Finaliza No Operativo",
     "typeOriginId": "a60d8e88-feda-4bee-b7a3-a7e212ec40ad",
     "typeTargetId": "322bd6a7-ac69-46e2-8fdd-720a187af3c6"
  },
  {
     "id": "62071f3b-ab36-4b7f-9964-3b1b86eb932f",
     "description": "Sincronizar Unidades - Salir de Sincronismo",
     "typeOriginId": "72c57f05-c702-4e4e-9021-149a19999fc7",
     "typeTargetId": "36980f9f-9895-40f7-a930-7130f7c50e55"
  },
  {
     "id": "e5a72867-40ae-49ff-8f0f-df5db8777cae",
     "description": "Subir Potencia Activa - Bajar Potencia Activa",
     "typeOriginId": "c6725cf4-7fc8-4242-aecd-b0859062a05f",
     "typeTargetId": "f1043dc9-805f-4b53-845d-f4582047fd50"
  },
  {
     "id": "fcf647b5-04c1-4fbb-b427-90a2c096b4b3",
     "description": "Subir reactivos - Bajar reactivos",
     "typeOriginId": "de6b71b3-7247-46c2-8f1b-5001660a7d83",
     "typeTargetId": "6a2b34a5-7690-4dc4-8d55-5d2e06d4ed62"
  },
  {
     "id": "02eeaf26-98b8-4690-8000-01b0833654a6",
     "description": "Subir set-point de voltaje - Bajar set-point de voltaje",
     "typeOriginId": "6b9a8c45-292d-4352-9431-fc362147072e",
     "typeTargetId": "a02085f7-1567-409a-a9ed-4c1fe57977eb"
  },
  {
     "id": "d7f66620-404d-4edb-a153-34df0b6cac34",
     "description": "Subir TAP - Bajar TAP",
     "typeOriginId": "343e9f0f-8ff6-4fba-a100-8934ba1967f1",
     "typeTargetId": "f0c2fb03-5737-4e7e-ae05-0117195e557a"
  },
  {
     "id": "ddc085be-b031-4766-97ff-e99ac7273567",
     "description": "Tomar Medidas de Seguridad - Levantar Medidas de Seguridad",
     "typeOriginId": "d11e3416-c397-478a-ac83-ce8a2a9cfad0",
     "typeTargetId": "b5f86240-4f34-4aa7-ad6d-0d4db7d6976d"
  }
]