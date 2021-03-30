export const allDependenciesByGroupMock = JSON.parse(`
[
    {
       "id":"196916b7-5008-3af0-7300-64150c29f3d7",
       "typeOriginId":"f0c2fb03-5737-4e7e-ae05-0117195e557a",
       "typeTargetId":"4a1d5808-dec2-42c1-bfd8-a2979156d9bf",
       "dependencyGroupId":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
       "typeOrigin":{
          "id":"f0c2fb03-5737-4e7e-ae05-0117195e557a",
          "type":null,
          "typeId":"9df1d971-dbb3-4d25-8eaf-50aec928ef42",
          "value":"Bajar TAP",
          "description":"Bajar TAP",
          "order":23,
          "disabled":false
       },
       "typeTarget":{
          "id":"4a1d5808-dec2-42c1-bfd8-a2979156d9bf",
          "type":null,
          "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
          "value":"Mantenimiento",
          "description":"Mantenimiento",
          "order":2,
          "disabled":false
       },
       "dependencyGroup":{
          "id":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
          "type":null,
          "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
          "value":"Acción - Causa",
          "description":"Relacionas las Causas permitidas según la acción",
          "order":1,
          "disabled":false
       }
    },
    {
       "id":"066ccc86-5245-ea92-1ba5-019fc441ea3e",
       "typeOriginId":"f0c2fb03-5737-4e7e-ae05-0117195e557a",
       "typeTargetId":"87da577c-0006-4e38-a4f4-dcbfa64aee89",
       "dependencyGroupId":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
       "typeOrigin":{
          "id":"f0c2fb03-5737-4e7e-ae05-0117195e557a",
          "type":null,
          "typeId":"9df1d971-dbb3-4d25-8eaf-50aec928ef42",
          "value":"Bajar TAP",
          "description":"Bajar TAP",
          "order":23,
          "disabled":false
       },
       "typeTarget":{
          "id":"87da577c-0006-4e38-a4f4-dcbfa64aee89",
          "type":null,
          "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
          "value":"Instrucción CND",
          "description":"Instrucción CND",
          "order":0,
          "disabled":false
       },
       "dependencyGroup":{
          "id":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
          "type":null,
          "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
          "value":"Acción - Causa",
          "description":"Relacionas las Causas permitidas según la acción",
          "order":1,
          "disabled":false
       }
    },
    {
       "id":"23b170b7-9bd3-a78a-c7c0-92abc3d9d6bd",
       "typeOriginId":"f0c2fb03-5737-4e7e-ae05-0117195e557a",
       "typeTargetId":"50dc77df-6f0e-444f-a223-fef8f3de3614",
       "dependencyGroupId":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
       "typeOrigin":{
          "id":"f0c2fb03-5737-4e7e-ae05-0117195e557a",
          "type":null,
          "typeId":"9df1d971-dbb3-4d25-8eaf-50aec928ef42",
          "value":"Bajar TAP",
          "description":"Bajar TAP",
          "order":23,
          "disabled":false
       },
       "typeTarget":{
          "id":"50dc77df-6f0e-444f-a223-fef8f3de3614",
          "type":null,
          "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
          "value":"Evento",
          "description":"Evento",
          "order":3,
          "disabled":false
       },
       "dependencyGroup":{
          "id":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
          "type":null,
          "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
          "value":"Acción - Causa",
          "description":"Relacionas las Causas permitidas según la acción",
          "order":1,
          "disabled":false
       }
    },
    {
       "id":"6712a353-88a5-af81-800e-d8c70e7c287c",
       "typeOriginId":"72c57f05-c702-4e4e-9021-149a19999fc7",
       "typeTargetId":"87da577c-0006-4e38-a4f4-dcbfa64aee89",
       "dependencyGroupId":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
       "typeOrigin":{
          "id":"72c57f05-c702-4e4e-9021-149a19999fc7",
          "type":null,
          "typeId":"e8416b20-b71b-4025-b67a-375188f48353",
          "value":"Sincronizar Unidades",
          "description":"Sincronizar Unidades [Sincronizar]",
          "order":10,
          "disabled":false
       },
       "typeTarget":{
          "id":"87da577c-0006-4e38-a4f4-dcbfa64aee89",
          "type":null,
          "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
          "value":"Instrucción CND",
          "description":"Instrucción CND",
          "order":0,
          "disabled":false
       },
       "dependencyGroup":{
          "id":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
          "type":null,
          "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
          "value":"Acción - Causa",
          "description":"Relacionas las Causas permitidas según la acción",
          "order":1,
          "disabled":false
       }
    },
    {
       "id":"c3ae3751-ae99-0387-3307-d5bafad40218",
       "typeOriginId":"df866346-4a16-4aa9-86f9-2f83c8599ca7",
       "typeTargetId":"87da577c-0006-4e38-a4f4-dcbfa64aee89",
       "dependencyGroupId":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
       "typeOrigin":{
          "id":"df866346-4a16-4aa9-86f9-2f83c8599ca7",
          "type":null,
          "typeId":"e8416b20-b71b-4025-b67a-375188f48353",
          "value":"Cerrar",
          "description":"Cerrar",
          "order":16,
          "disabled":false
       },
       "typeTarget":{
          "id":"87da577c-0006-4e38-a4f4-dcbfa64aee89",
          "type":null,
          "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
          "value":"Instrucción CND",
          "description":"Instrucción CND",
          "order":0,
          "disabled":false
       },
       "dependencyGroup":{
          "id":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
          "type":null,
          "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
          "value":"Acción - Causa",
          "description":"Relacionas las Causas permitidas según la acción",
          "order":1,
          "disabled":false
       }
    },
    {
       "id":"37a79739-3487-e43b-67c7-bad52559a099",
       "typeOriginId":"df866346-4a16-4aa9-86f9-2f83c8599ca7",
       "typeTargetId":"67b96604-ce20-f7da-fed8-fd326af9d751",
       "dependencyGroupId":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
       "typeOrigin":{
          "id":"df866346-4a16-4aa9-86f9-2f83c8599ca7",
          "type":null,
          "typeId":"e8416b20-b71b-4025-b67a-375188f48353",
          "value":"Cerrar",
          "description":"Cerrar",
          "order":16,
          "disabled":false
       },
       "typeTarget":{
          "id":"67b96604-ce20-f7da-fed8-fd326af9d751",
          "type":null,
          "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
          "value":"cond. operativa",
          "description":"cond. operativa",
          "order":4,
          "disabled":false
       },
       "dependencyGroup":{
          "id":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
          "type":null,
          "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
          "value":"Acción - Causa",
          "description":"Relacionas las Causas permitidas según la acción",
          "order":1,
          "disabled":false
       }
    },
    {
       "id":"74b53e5e-8c46-2cc7-b2ba-9eb2ea2e7828",
       "typeOriginId":"2fa2bee7-1338-48c4-a170-3ce876abc9c7",
       "typeTargetId":"56281d90-5af1-fdf7-3965-6b461da3b0da",
       "dependencyGroupId":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
       "typeOrigin":{
          "id":"2fa2bee7-1338-48c4-a170-3ce876abc9c7",
          "type":null,
          "typeId":"9303ce99-f32b-47e7-99b8-d233e17e21fb",
          "value":"Cambio de disponibilidad",
          "description":"Cambio de disponibilidad",
          "order":5,
          "disabled":false
       },
       "typeTarget":{
          "id":"56281d90-5af1-fdf7-3965-6b461da3b0da",
          "type":null,
          "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
          "value":"test",
          "description":"test",
          "order":5,
          "disabled":true
       },
       "dependencyGroup":{
          "id":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
          "type":null,
          "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
          "value":"Acción - Causa",
          "description":"Relacionas las Causas permitidas según la acción",
          "order":1,
          "disabled":false
       }
    },
    {
       "id":"acf46425-2219-bc54-ec28-19f7fb792144",
       "typeOriginId":"2fa2bee7-1338-48c4-a170-3ce876abc9c7",
       "typeTargetId":"4a1d5808-dec2-42c1-bfd8-a2979156d9bf",
       "dependencyGroupId":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
       "typeOrigin":{
          "id":"2fa2bee7-1338-48c4-a170-3ce876abc9c7",
          "type":null,
          "typeId":"9303ce99-f32b-47e7-99b8-d233e17e21fb",
          "value":"Cambio de disponibilidad",
          "description":"Cambio de disponibilidad",
          "order":5,
          "disabled":false
       },
       "typeTarget":{
          "id":"4a1d5808-dec2-42c1-bfd8-a2979156d9bf",
          "type":null,
          "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
          "value":"Mantenimiento",
          "description":"Mantenimiento",
          "order":2,
          "disabled":false
       },
       "dependencyGroup":{
          "id":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
          "type":null,
          "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
          "value":"Acción - Causa",
          "description":"Relacionas las Causas permitidas según la acción",
          "order":1,
          "disabled":false
       }
    },
    {
       "id":"ec3bd619-01f0-eb33-fa1f-484a8290af04",
       "typeOriginId":"2fa2bee7-1338-48c4-a170-3ce876abc9c7",
       "typeTargetId":"87da577c-0006-4e38-a4f4-dcbfa64aee89",
       "dependencyGroupId":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
       "typeOrigin":{
          "id":"2fa2bee7-1338-48c4-a170-3ce876abc9c7",
          "type":null,
          "typeId":"9303ce99-f32b-47e7-99b8-d233e17e21fb",
          "value":"Cambio de disponibilidad",
          "description":"Cambio de disponibilidad",
          "order":5,
          "disabled":false
       },
       "typeTarget":{
          "id":"87da577c-0006-4e38-a4f4-dcbfa64aee89",
          "type":null,
          "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
          "value":"Instrucción CND",
          "description":"Instrucción CND",
          "order":0,
          "disabled":false
       },
       "dependencyGroup":{
          "id":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
          "type":null,
          "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
          "value":"Acción - Causa",
          "description":"Relacionas las Causas permitidas según la acción",
          "order":1,
          "disabled":false
       }
    },
    {
       "id":"d264621e-edf3-dadd-ab96-c40556f96559",
       "typeOriginId":"2fa2bee7-1338-48c4-a170-3ce876abc9c7",
       "typeTargetId":"67b96604-ce20-f7da-fed8-fd326af9d751",
       "dependencyGroupId":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
       "typeOrigin":{
          "id":"2fa2bee7-1338-48c4-a170-3ce876abc9c7",
          "type":null,
          "typeId":"9303ce99-f32b-47e7-99b8-d233e17e21fb",
          "value":"Cambio de disponibilidad",
          "description":"Cambio de disponibilidad",
          "order":5,
          "disabled":false
       },
       "typeTarget":{
          "id":"67b96604-ce20-f7da-fed8-fd326af9d751",
          "type":null,
          "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
          "value":"cond. operativa",
          "description":"cond. operativa",
          "order":4,
          "disabled":false
       },
       "dependencyGroup":{
          "id":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
          "type":null,
          "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
          "value":"Acción - Causa",
          "description":"Relacionas las Causas permitidas según la acción",
          "order":1,
          "disabled":false
       }
    },
    {
       "id":"f5c8f668-35cb-70b0-8773-c240f3ad524a",
       "typeOriginId":"2fa2bee7-1338-48c4-a170-3ce876abc9c7",
       "typeTargetId":"50dc77df-6f0e-444f-a223-fef8f3de3614",
       "dependencyGroupId":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
       "typeOrigin":{
          "id":"2fa2bee7-1338-48c4-a170-3ce876abc9c7",
          "type":null,
          "typeId":"9303ce99-f32b-47e7-99b8-d233e17e21fb",
          "value":"Cambio de disponibilidad",
          "description":"Cambio de disponibilidad",
          "order":5,
          "disabled":false
       },
       "typeTarget":{
          "id":"50dc77df-6f0e-444f-a223-fef8f3de3614",
          "type":null,
          "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
          "value":"Evento",
          "description":"Evento",
          "order":3,
          "disabled":false
       },
       "dependencyGroup":{
          "id":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
          "type":null,
          "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
          "value":"Acción - Causa",
          "description":"Relacionas las Causas permitidas según la acción",
          "order":1,
          "disabled":false
       }
    },
    {
       "id":"0d58fef8-3800-76ab-8bfb-b9cecdd1ff60",
       "typeOriginId":"322bd6a7-ac69-46e2-8fdd-720a187af3c6",
       "typeTargetId":"1acbfba0-085a-4e62-fe28-3f2888f17edb",
       "dependencyGroupId":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
       "typeOrigin":{
          "id":"322bd6a7-ac69-46e2-8fdd-720a187af3c6",
          "type":null,
          "typeId":"9303ce99-f32b-47e7-99b8-d233e17e21fb",
          "value":"Finaliza No Operativo",
          "description":"Finaliza No Operativo",
          "order":12,
          "disabled":false
       },
       "typeTarget":{
          "id":"1acbfba0-085a-4e62-fe28-3f2888f17edb",
          "type":null,
          "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
          "value":"causa prueba",
          "description":"causa prueba",
          "order":10,
          "disabled":true
       },
       "dependencyGroup":{
          "id":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
          "type":null,
          "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
          "value":"Acción - Causa",
          "description":"Relacionas las Causas permitidas según la acción",
          "order":1,
          "disabled":false
       }
    },
    {
       "id":"95d1e3f0-8437-5286-eeb5-1bfb67a60a6e",
       "typeOriginId":"322bd6a7-ac69-46e2-8fdd-720a187af3c6",
       "typeTargetId":"67b96604-ce20-f7da-fed8-fd326af9d751",
       "dependencyGroupId":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
       "typeOrigin":{
          "id":"322bd6a7-ac69-46e2-8fdd-720a187af3c6",
          "type":null,
          "typeId":"9303ce99-f32b-47e7-99b8-d233e17e21fb",
          "value":"Finaliza No Operativo",
          "description":"Finaliza No Operativo",
          "order":12,
          "disabled":false
       },
       "typeTarget":{
          "id":"67b96604-ce20-f7da-fed8-fd326af9d751",
          "type":null,
          "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
          "value":"cond. operativa",
          "description":"cond. operativa",
          "order":4,
          "disabled":false
       },
       "dependencyGroup":{
          "id":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
          "type":null,
          "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
          "value":"Acción - Causa",
          "description":"Relacionas las Causas permitidas según la acción",
          "order":1,
          "disabled":false
       }
    },
    {
       "id":"f4233d47-fc79-0ebc-2dd7-c96c798a3129",
       "typeOriginId":"c706edba-da80-4e40-ba77-977e47143e4a",
       "typeTargetId":"4a1d5808-dec2-42c1-bfd8-a2979156d9bf",
       "dependencyGroupId":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
       "typeOrigin":{
          "id":"c706edba-da80-4e40-ba77-977e47143e4a",
          "type":null,
          "typeId":"9303ce99-f32b-47e7-99b8-d233e17e21fb",
          "value":"Indisponible",
          "description":"Indisponible",
          "order":14,
          "disabled":false
       },
       "typeTarget":{
          "id":"4a1d5808-dec2-42c1-bfd8-a2979156d9bf",
          "type":null,
          "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
          "value":"Mantenimiento",
          "description":"Mantenimiento",
          "order":2,
          "disabled":false
       },
       "dependencyGroup":{
          "id":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
          "type":null,
          "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
          "value":"Acción - Causa",
          "description":"Relacionas las Causas permitidas según la acción",
          "order":1,
          "disabled":false
       }
    },
    {
       "id":"f51b7081-4e13-5645-1dfb-a5c0461bda03",
       "typeOriginId":"c706edba-da80-4e40-ba77-977e47143e4a",
       "typeTargetId":"87da577c-0006-4e38-a4f4-dcbfa64aee89",
       "dependencyGroupId":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
       "typeOrigin":{
          "id":"c706edba-da80-4e40-ba77-977e47143e4a",
          "type":null,
          "typeId":"9303ce99-f32b-47e7-99b8-d233e17e21fb",
          "value":"Indisponible",
          "description":"Indisponible",
          "order":14,
          "disabled":false
       },
       "typeTarget":{
          "id":"87da577c-0006-4e38-a4f4-dcbfa64aee89",
          "type":null,
          "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
          "value":"Instrucción CND",
          "description":"Instrucción CND",
          "order":0,
          "disabled":false
       },
       "dependencyGroup":{
          "id":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
          "type":null,
          "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
          "value":"Acción - Causa",
          "description":"Relacionas las Causas permitidas según la acción",
          "order":1,
          "disabled":false
       }
    },
    {
       "id":"0c03a2ba-8da3-c297-5dbd-b6ae3c53bc97",
       "typeOriginId":"c706edba-da80-4e40-ba77-977e47143e4a",
       "typeTargetId":"67b96604-ce20-f7da-fed8-fd326af9d751",
       "dependencyGroupId":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
       "typeOrigin":{
          "id":"c706edba-da80-4e40-ba77-977e47143e4a",
          "type":null,
          "typeId":"9303ce99-f32b-47e7-99b8-d233e17e21fb",
          "value":"Indisponible",
          "description":"Indisponible",
          "order":14,
          "disabled":false
       },
       "typeTarget":{
          "id":"67b96604-ce20-f7da-fed8-fd326af9d751",
          "type":null,
          "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
          "value":"cond. operativa",
          "description":"cond. operativa",
          "order":4,
          "disabled":false
       },
       "dependencyGroup":{
          "id":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
          "type":null,
          "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
          "value":"Acción - Causa",
          "description":"Relacionas las Causas permitidas según la acción",
          "order":1,
          "disabled":false
       }
    },
    {
       "id":"3f040a6b-3b01-a741-5681-daba686ea48e",
       "typeOriginId":"c706edba-da80-4e40-ba77-977e47143e4a",
       "typeTargetId":"50dc77df-6f0e-444f-a223-fef8f3de3614",
       "dependencyGroupId":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
       "typeOrigin":{
          "id":"c706edba-da80-4e40-ba77-977e47143e4a",
          "type":null,
          "typeId":"9303ce99-f32b-47e7-99b8-d233e17e21fb",
          "value":"Indisponible",
          "description":"Indisponible",
          "order":14,
          "disabled":false
       },
       "typeTarget":{
          "id":"50dc77df-6f0e-444f-a223-fef8f3de3614",
          "type":null,
          "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
          "value":"Evento",
          "description":"Evento",
          "order":3,
          "disabled":false
       },
       "dependencyGroup":{
          "id":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
          "type":null,
          "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
          "value":"Acción - Causa",
          "description":"Relacionas las Causas permitidas según la acción",
          "order":1,
          "disabled":false
       }
    },
    {
       "id":"cc2f9110-0bce-be1d-85d5-e582bb8018d3",
       "typeOriginId":"a60d8e88-feda-4bee-b7a3-a7e212ec40ad",
       "typeTargetId":"4a1d5808-dec2-42c1-bfd8-a2979156d9bf",
       "dependencyGroupId":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
       "typeOrigin":{
          "id":"a60d8e88-feda-4bee-b7a3-a7e212ec40ad",
          "type":null,
          "typeId":"9303ce99-f32b-47e7-99b8-d233e17e21fb",
          "value":"No Operativo",
          "description":"No Operativo",
          "order":6,
          "disabled":false
       },
       "typeTarget":{
          "id":"4a1d5808-dec2-42c1-bfd8-a2979156d9bf",
          "type":null,
          "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
          "value":"Mantenimiento",
          "description":"Mantenimiento",
          "order":2,
          "disabled":false
       },
       "dependencyGroup":{
          "id":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
          "type":null,
          "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
          "value":"Acción - Causa",
          "description":"Relacionas las Causas permitidas según la acción",
          "order":1,
          "disabled":false
       }
    },
    {
       "id":"e2de3e65-0e58-93c8-0797-7ffa7abf6c1c",
       "typeOriginId":"a60d8e88-feda-4bee-b7a3-a7e212ec40ad",
       "typeTargetId":"87da577c-0006-4e38-a4f4-dcbfa64aee89",
       "dependencyGroupId":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
       "typeOrigin":{
          "id":"a60d8e88-feda-4bee-b7a3-a7e212ec40ad",
          "type":null,
          "typeId":"9303ce99-f32b-47e7-99b8-d233e17e21fb",
          "value":"No Operativo",
          "description":"No Operativo",
          "order":6,
          "disabled":false
       },
       "typeTarget":{
          "id":"87da577c-0006-4e38-a4f4-dcbfa64aee89",
          "type":null,
          "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
          "value":"Instrucción CND",
          "description":"Instrucción CND",
          "order":0,
          "disabled":false
       },
       "dependencyGroup":{
          "id":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
          "type":null,
          "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
          "value":"Acción - Causa",
          "description":"Relacionas las Causas permitidas según la acción",
          "order":1,
          "disabled":false
       }
    },
    {
       "id":"19d75055-9df4-8b94-13c9-2956b551fce7",
       "typeOriginId":"a60d8e88-feda-4bee-b7a3-a7e212ec40ad",
       "typeTargetId":"67b96604-ce20-f7da-fed8-fd326af9d751",
       "dependencyGroupId":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
       "typeOrigin":{
          "id":"a60d8e88-feda-4bee-b7a3-a7e212ec40ad",
          "type":null,
          "typeId":"9303ce99-f32b-47e7-99b8-d233e17e21fb",
          "value":"No Operativo",
          "description":"No Operativo",
          "order":6,
          "disabled":false
       },
       "typeTarget":{
          "id":"67b96604-ce20-f7da-fed8-fd326af9d751",
          "type":null,
          "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
          "value":"cond. operativa",
          "description":"cond. operativa",
          "order":4,
          "disabled":false
       },
       "dependencyGroup":{
          "id":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
          "type":null,
          "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
          "value":"Acción - Causa",
          "description":"Relacionas las Causas permitidas según la acción",
          "order":1,
          "disabled":false
       }
    },
    {
       "id":"c94ebd46-8828-71b3-0df5-4fa9d339f72a",
       "typeOriginId":"a60d8e88-feda-4bee-b7a3-a7e212ec40ad",
       "typeTargetId":"50dc77df-6f0e-444f-a223-fef8f3de3614",
       "dependencyGroupId":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
       "typeOrigin":{
          "id":"a60d8e88-feda-4bee-b7a3-a7e212ec40ad",
          "type":null,
          "typeId":"9303ce99-f32b-47e7-99b8-d233e17e21fb",
          "value":"No Operativo",
          "description":"No Operativo",
          "order":6,
          "disabled":false
       },
       "typeTarget":{
          "id":"50dc77df-6f0e-444f-a223-fef8f3de3614",
          "type":null,
          "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
          "value":"Evento",
          "description":"Evento",
          "order":3,
          "disabled":false
       },
       "dependencyGroup":{
          "id":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
          "type":null,
          "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
          "value":"Acción - Causa",
          "description":"Relacionas las Causas permitidas según la acción",
          "order":1,
          "disabled":false
       }
    },
    {
       "id":"e92f153b-b277-769b-ca78-5bf9e56bc933",
       "typeOriginId":"f1871341-78e5-40e0-b3ae-ac80c2c32916",
       "typeTargetId":"4a1d5808-dec2-42c1-bfd8-a2979156d9bf",
       "dependencyGroupId":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
       "typeOrigin":{
          "id":"f1871341-78e5-40e0-b3ae-ac80c2c32916",
          "type":null,
          "typeId":"e8416b20-b71b-4025-b67a-375188f48353",
          "value":"Abrir",
          "description":"Abrir",
          "order":1,
          "disabled":false
       },
       "typeTarget":{
          "id":"4a1d5808-dec2-42c1-bfd8-a2979156d9bf",
          "type":null,
          "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
          "value":"Mantenimiento",
          "description":"Mantenimiento",
          "order":2,
          "disabled":false
       },
       "dependencyGroup":{
          "id":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
          "type":null,
          "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
          "value":"Acción - Causa",
          "description":"Relacionas las Causas permitidas según la acción",
          "order":1,
          "disabled":false
       }
    },
    {
       "id":"9e47a9c4-870d-9b5f-7450-588613f7a8b7",
       "typeOriginId":"f1871341-78e5-40e0-b3ae-ac80c2c32916",
       "typeTargetId":"87da577c-0006-4e38-a4f4-dcbfa64aee89",
       "dependencyGroupId":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
       "typeOrigin":{
          "id":"f1871341-78e5-40e0-b3ae-ac80c2c32916",
          "type":null,
          "typeId":"e8416b20-b71b-4025-b67a-375188f48353",
          "value":"Abrir",
          "description":"Abrir",
          "order":1,
          "disabled":false
       },
       "typeTarget":{
          "id":"87da577c-0006-4e38-a4f4-dcbfa64aee89",
          "type":null,
          "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
          "value":"Instrucción CND",
          "description":"Instrucción CND",
          "order":0,
          "disabled":false
       },
       "dependencyGroup":{
          "id":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
          "type":null,
          "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
          "value":"Acción - Causa",
          "description":"Relacionas las Causas permitidas según la acción",
          "order":1,
          "disabled":false
       }
    },
    {
       "id":"fcee40c3-c948-199b-7498-fa21f2bfb728",
       "typeOriginId":"f1871341-78e5-40e0-b3ae-ac80c2c32916",
       "typeTargetId":"67b96604-ce20-f7da-fed8-fd326af9d751",
       "dependencyGroupId":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
       "typeOrigin":{
          "id":"f1871341-78e5-40e0-b3ae-ac80c2c32916",
          "type":null,
          "typeId":"e8416b20-b71b-4025-b67a-375188f48353",
          "value":"Abrir",
          "description":"Abrir",
          "order":1,
          "disabled":false
       },
       "typeTarget":{
          "id":"67b96604-ce20-f7da-fed8-fd326af9d751",
          "type":null,
          "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
          "value":"cond. operativa",
          "description":"cond. operativa",
          "order":4,
          "disabled":false
       },
       "dependencyGroup":{
          "id":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
          "type":null,
          "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
          "value":"Acción - Causa",
          "description":"Relacionas las Causas permitidas según la acción",
          "order":1,
          "disabled":false
       }
    },
    {
       "id":"a4917907-c23e-c312-5257-136600aee035",
       "typeOriginId":"f1871341-78e5-40e0-b3ae-ac80c2c32916",
       "typeTargetId":"50dc77df-6f0e-444f-a223-fef8f3de3614",
       "dependencyGroupId":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
       "typeOrigin":{
          "id":"f1871341-78e5-40e0-b3ae-ac80c2c32916",
          "type":null,
          "typeId":"e8416b20-b71b-4025-b67a-375188f48353",
          "value":"Abrir",
          "description":"Abrir",
          "order":1,
          "disabled":false
       },
       "typeTarget":{
          "id":"50dc77df-6f0e-444f-a223-fef8f3de3614",
          "type":null,
          "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
          "value":"Evento",
          "description":"Evento",
          "order":3,
          "disabled":false
       },
       "dependencyGroup":{
          "id":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
          "type":null,
          "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
          "value":"Acción - Causa",
          "description":"Relacionas las Causas permitidas según la acción",
          "order":1,
          "disabled":false
       }
    },
    {
       "id":"1306ee62-cca5-bf17-13ae-252777820e7e",
       "typeOriginId":"f695f1d9-fccd-43b2-833c-e0d802ff31d0",
       "typeTargetId":"87da577c-0006-4e38-a4f4-dcbfa64aee89",
       "dependencyGroupId":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
       "typeOrigin":{
          "id":"f695f1d9-fccd-43b2-833c-e0d802ff31d0",
          "type":null,
          "typeId":"9303ce99-f32b-47e7-99b8-d233e17e21fb",
          "value":"Finaliza cambio de disponibilidad",
          "description":"Finaliza cambio de disponibilidad",
          "order":11,
          "disabled":false
       },
       "typeTarget":{
          "id":"87da577c-0006-4e38-a4f4-dcbfa64aee89",
          "type":null,
          "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
          "value":"Instrucción CND",
          "description":"Instrucción CND",
          "order":0,
          "disabled":false
       },
       "dependencyGroup":{
          "id":"33f2c9c7-67b2-4885-af1f-a380a42d511d",
          "type":null,
          "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
          "value":"Acción - Causa",
          "description":"Relacionas las Causas permitidas según la acción",
          "order":1,
          "disabled":false
       }
    }
 ]
`)

export const causesInputMock = JSON.parse(`
[
    {
       "id":"87da577c-0006-4e38-a4f4-dcbfa64aee89",
       "type":null,
       "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
       "value":"Instrucción CND",
       "description":"Instrucción CND",
       "order":0,
       "disabled":true
    },
    {
       "id":"4a1d5808-dec2-42c1-bfd8-a2979156d9bf",
       "type":null,
       "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
       "value":"Mantenimiento",
       "description":"Mantenimiento",
       "order":2,
       "disabled":true
    },
    {
       "id":"50dc77df-6f0e-444f-a223-fef8f3de3614",
       "type":null,
       "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
       "value":"Evento",
       "description":"Evento",
       "order":3,
       "disabled":true
    },
    {
       "id":"67b96604-ce20-f7da-fed8-fd326af9d751",
       "type":null,
       "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
       "value":"cond. operativa",
       "description":"cond. operativa",
       "order":4,
       "disabled":true
    }
 ]
`)

export const dataGridMock = JSON.parse(`
[
    {
       "id":"2fa2bee7-1338-48c4-a170-3ce876abc9c7",
       "name":"Cambio de disponibilidad",
       "type":"Acciones Cambio Estado",
       "instruccioncnd":true,
       "mantenimiento":true,
       "evento":true,
       "condoperativa":true
    },
    {
       "id":"a60d8e88-feda-4bee-b7a3-a7e212ec40ad",
       "name":"No Operativo",
       "type":"Acciones Cambio Estado",
       "instruccioncnd":true,
       "mantenimiento":true,
       "evento":true,
       "condoperativa":true
    },
    {
       "id":"f695f1d9-fccd-43b2-833c-e0d802ff31d0",
       "name":"Finaliza cambio de disponibilidad",
       "type":"Acciones Cambio Estado",
       "instruccioncnd":true,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"322bd6a7-ac69-46e2-8fdd-720a187af3c6",
       "name":"Finaliza No Operativo",
       "type":"Acciones Cambio Estado",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":true
    },
    {
       "id":"c706edba-da80-4e40-ba77-977e47143e4a",
       "name":"Indisponible",
       "type":"Acciones Cambio Estado",
       "instruccioncnd":true,
       "mantenimiento":true,
       "evento":true,
       "condoperativa":true
    },
    {
       "id":"6adc442e-27ac-4ea0-9d50-c254a01c507f",
       "name":"Disponible",
       "type":"Acciones Cambio Estado",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"d561edbd-6358-491c-baeb-a9532976189f",
       "name":"En Servicio",
       "type":"Acciones Cambio Estado",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"b4bbb793-8c24-4e2d-8159-e673580e1d0c",
       "name":"Fuera de Servicio",
       "type":"Acciones Cambio Estado",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"f1871341-78e5-40e0-b3ae-ac80c2c32916",
       "name":"Abrir",
       "type":"Acciones Cambio Operativo",
       "instruccioncnd":true,
       "mantenimiento":true,
       "evento":true,
       "condoperativa":true
    },
    {
       "id":"72c57f05-c702-4e4e-9021-149a19999fc7",
       "name":"Sincronizar Unidades",
       "type":"Acciones Cambio Operativo",
       "instruccioncnd":true,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"76f5245a-adee-41f6-8b00-48025705bb5e",
       "name":"Cambio de barra",
       "type":"Acciones Cambio Operativo",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"9fc1dc5b-a14d-4b04-b683-9110a55d7c61",
       "name":"Inicio traslado de carga",
       "type":"Acciones Cambio Operativo",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"e5cbce05-95b8-408a-bc69-5f630a1f1907",
       "name":"Inicio DNA",
       "type":"Acciones Cambio Operativo",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"df866346-4a16-4aa9-86f9-2f83c8599ca7",
       "name":"Cerrar",
       "type":"Acciones Cambio Operativo",
       "instruccioncnd":true,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":true
    },
    {
       "id":"36980f9f-9895-40f7-a930-7130f7c50e55",
       "name":"Salir de Sincronismo",
       "type":"Acciones Cambio Operativo",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"7dbd7f05-8b39-422f-9a0f-934651c03a6d",
       "name":"Finaliza traslado de carga",
       "type":"Acciones Cambio Operativo",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"23e99f1a-739b-489c-8082-fdc30a7c1173",
       "name":"Finaliza DNA",
       "type":"Acciones Cambio Operativo",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"de6b71b3-7247-46c2-8f1b-5001660a7d83",
       "name":"Subir reactivos",
       "type":"Acciones Control PVQ",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"6b9a8c45-292d-4352-9431-fc362147072e",
       "name":"Subir set-point de voltaje",
       "type":"Acciones Control PVQ",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"343e9f0f-8ff6-4fba-a100-8934ba1967f1",
       "name":"Subir TAP",
       "type":"Acciones Control PVQ",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"c6725cf4-7fc8-4242-aecd-b0859062a05f",
       "name":"Subir Potencia Activa",
       "type":"Acciones Control PVQ",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"540a34a7-b37f-4a19-a138-bc9498533abb",
       "name":"CONTROL VQ (AUTOMÁTICO)",
       "type":"Acciones Control PVQ",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"6a2b34a5-7690-4dc4-8d55-5d2e06d4ed62",
       "name":"Bajar reactivos",
       "type":"Acciones Control PVQ",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"a02085f7-1567-409a-a9ed-4c1fe57977eb",
       "name":"Bajar set-point de voltaje",
       "type":"Acciones Control PVQ",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"f0c2fb03-5737-4e7e-ae05-0117195e557a",
       "name":"Bajar TAP",
       "type":"Acciones Control PVQ",
       "instruccioncnd":true,
       "mantenimiento":true,
       "evento":true,
       "condoperativa":false
    },
    {
       "id":"f1043dc9-805f-4b53-845d-f4582047fd50",
       "name":"Bajar Potencia Activa",
       "type":"Acciones Control PVQ",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"9964402d-55e7-4e7f-8c50-36785dba87c4",
       "name":"CONTROL VQ  (MANUAL)",
       "type":"Acciones Control PVQ",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"2708dafa-440f-44be-9455-4af1ad397993",
       "name":"Despejar Campo",
       "type":"Acciones Medida de Seguridad",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"8ca5131a-b1c1-4365-b0cf-0b511930e0d8",
       "name":"Aterrizar Equipo",
       "type":"Acciones Medida de Seguridad",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"d11e3416-c397-478a-ac83-ce8a2a9cfad0",
       "name":"Tomar Medidas de Seguridad",
       "type":"Acciones Medida de Seguridad",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"fe0e1fda-ec94-4690-be63-988f70cda139",
       "name":"Preparar Campo",
       "type":"Acciones Medida de Seguridad",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"e40cd6ed-50a4-4163-9a51-77f67d67ef47",
       "name":"Levantar Tierra",
       "type":"Acciones Medida de Seguridad",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"b5f86240-4f34-4aa7-ad6d-0d4db7d6976d",
       "name":"Levantar Medidas de Seguridad",
       "type":"Acciones Medida de Seguridad",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"0d30900e-b6aa-4e9a-a242-2643ac29ca5e",
       "name":"Verificación",
       "type":"Acciones Medida de Seguridad",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"5680879a-0741-4810-a8f2-a7562e9cd0e7",
       "name":"Deshabilitar",
       "type":"Acciones Protección",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"24688f34-23c2-421f-9e3d-318468c92828",
       "name":"Teleprotecciones",
       "type":"Acciones Protección",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"24c53388-f849-4776-af3f-cfe97fdb77b3",
       "name":"Habilitar",
       "type":"Acciones Protección",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"3a5b31f2-ce4c-4fe9-b422-177a723556ba",
       "name":"Aceleracion de zonas",
       "type":"Acciones Protección",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"3441aece-998d-400d-aefd-88589dfa8e8d",
       "name":"Inicia Consignación",
       "type":"Acciones Tipo Consignación",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"5ef0ea69-6adf-41b3-a8bc-1b64371a4c3e",
       "name":"Inicio Riesgo de Disparo Simple",
       "type":"Acciones Tipo Consignación",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"d5f5e03d-b7dc-4bb7-9036-80fff24eec42",
       "name":"Inicio Riesgo de Disparo Múltiple",
       "type":"Acciones Tipo Consignación",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"d5918fdd-b954-496d-b931-4de88f052fc6",
       "name":"Inicia Trabajos en campo",
       "type":"Acciones Tipo Consignación",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"844a26f7-c079-4430-881b-927724a4552a",
       "name":"Finaliza Consignación",
       "type":"Acciones Tipo Consignación",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"ae70bea6-50df-4419-9dac-408aeb09f990",
       "name":"Fin Riesgo de Disparo Simple",
       "type":"Acciones Tipo Consignación",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"a5cd1fcc-1115-45d5-a3b7-7a9a60ab4182",
       "name":"Fin Riesgo de Disparo Múltiple",
       "type":"Acciones Tipo Consignación",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"42c9a9c3-ea49-4ce0-9dd2-deb98c7b46e5",
       "name":"Finaliza Trabajos en campo",
       "type":"Acciones Tipo Consignación",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"bf6f1fd8-c320-4a29-aada-3d1453d1c980",
       "name":"Inicia Ejecución Suspendida",
       "type":"Acciones Tipo Consignación",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    },
    {
       "id":"25eeaeb3-528b-40e7-ba90-bd5df59598c6",
       "name":"Finaliza Ejecución Suspendida",
       "type":"Acciones Tipo Consignación",
       "instruccioncnd":false,
       "mantenimiento":false,
       "evento":false,
       "condoperativa":false
    }
 ]
`)

export const columnsGridMock = JSON.parse(`
[
   {
      "allowSorting":true,
      "allowResizing":true,
      "allowFiltering":true,
      "allowGrouping":true,
      "allowReordering":true,
      "showColumnMenu":true,
      "enableGroupByFormat":false,
      "allowEditing":true,
      "filter":{
         
      },
      "showInColumnChooser":true,
      "allowSearching":true,
      "sortDirection":"Descending",
      "field":"type",
      "width":90,
      "viewContainer":{
         
      },
      "uid":"grid-column4",
      "foreignKeyField":"type",
      "visible":true,
      "type":"string"
   },
   {
      "allowSorting":true,
      "allowResizing":true,
      "allowFiltering":true,
      "allowGrouping":true,
      "allowReordering":true,
      "showColumnMenu":true,
      "enableGroupByFormat":false,
      "allowEditing":true,
      "filter":{
         
      },
      "showInColumnChooser":true,
      "allowSearching":true,
      "sortDirection":"Descending",
      "field":"name",
      "width":90,
      "viewContainer":{
         
      },
      "uid":"grid-column5",
      "foreignKeyField":"name",
      "visible":true,
      "type":"string"
   },
   {
      "allowSorting":true,
      "allowResizing":true,
      "allowFiltering":true,
      "allowGrouping":true,
      "allowReordering":true,
      "showColumnMenu":true,
      "enableGroupByFormat":false,
      "allowEditing":true,
      "filter":{
         
      },
      "showInColumnChooser":true,
      "allowSearching":true,
      "sortDirection":"Descending",
      "field":"instruccioncnd",
      "headerTextAlign":"center",
      "textAlign":"center",
      "width":"90",
      "viewContainer":{
         
      },
      "uid":"grid-column6",
      "foreignKeyField":"instruccioncnd",
      "visible":true,
      "type":"boolean"
   },
   {
      "allowSorting":true,
      "allowResizing":true,
      "allowFiltering":true,
      "allowGrouping":true,
      "allowReordering":true,
      "showColumnMenu":true,
      "enableGroupByFormat":false,
      "allowEditing":true,
      "filter":{
         
      },
      "showInColumnChooser":true,
      "allowSearching":true,
      "sortDirection":"Descending",
      "field":"mantenimiento",
      "headerTextAlign":"center",
      "textAlign":"center",
      "width":"90",
      "viewContainer":{
         
      },
      "uid":"grid-column7",
      "foreignKeyField":"mantenimiento",
      "visible":true,
      "type":"boolean"
   },
   {
      "allowSorting":true,
      "allowResizing":true,
      "allowFiltering":true,
      "allowGrouping":true,
      "allowReordering":true,
      "showColumnMenu":true,
      "enableGroupByFormat":false,
      "allowEditing":true,
      "filter":{
         
      },
      "showInColumnChooser":true,
      "allowSearching":true,
      "sortDirection":"Descending",
      "field":"evento",
      "headerTextAlign":"center",
      "textAlign":"center",
      "width":"90",
      "viewContainer":{
         
      },
      "uid":"grid-column8",
      "foreignKeyField":"evento",
      "visible":true,
      "type":"boolean"
   },
   {
      "allowSorting":true,
      "allowResizing":true,
      "allowFiltering":true,
      "allowGrouping":true,
      "allowReordering":true,
      "showColumnMenu":true,
      "enableGroupByFormat":false,
      "allowEditing":true,
      "filter":{
         
      },
      "showInColumnChooser":true,
      "allowSearching":true,
      "sortDirection":"Descending",
      "field":"condoperativa",
      "headerTextAlign":"center",
      "textAlign":"center",
      "width":"90",
      "viewContainer":{
         
      },
      "uid":"grid-column9",
      "foreignKeyField":"condoperativa",
      "visible":true,
      "type":"boolean"
   }
]
`)

export const columnsMock = JSON.parse(`
[
   {
      "field":"instruccioncnd",
      "headerText":"Instrucción CND",
      "width":"90",
      "id":"87da577c-0006-4e38-a4f4-dcbfa64aee89",
      "allowFiltering":false
   },
   {
      "field":"mantenimiento",
      "headerText":"Mantenimiento",
      "width":"90",
      "id":"4a1d5808-dec2-42c1-bfd8-a2979156d9bf",
      "allowFiltering":false
   },
   {
      "field":"evento",
      "headerText":"Evento",
      "width":"90",
      "id":"50dc77df-6f0e-444f-a223-fef8f3de3614",
      "allowFiltering":false
   },
   {
      "field":"condoperativa",
      "headerText":"cond. operativa",
      "width":"90",
      "id":"67b96604-ce20-f7da-fed8-fd326af9d751",
      "allowFiltering":false
   },
   {
      "field":"test",
      "headerText":"test",
      "width":"90",
      "id":"56281d90-5af1-fdf7-3965-6b461da3b0da",
      "allowFiltering":false
   }
]
`)