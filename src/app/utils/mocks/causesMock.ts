export const causesMock: Array<any> = JSON.parse(`[
   {
      "id":"87da577c-0006-4e38-a4f4-dcbfa64aee89",
      "type":null,
      "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
      "value":"Instrucción CND",
      "description":"Instrucción CND",
      "order":1,
      "disabled":false
   },
   {
      "id":"4a1d5808-dec2-42c1-bfd8-a2979156d9bf",
      "type":null,
      "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
      "value":"Mantenimiento",
      "description":"Mantenimiento",
      "order":2,
      "disabled":false
   },
   {
      "id":"50dc77df-6f0e-444f-a223-fef8f3de3614",
      "type":null,
      "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
      "value":"Evento",
      "description":"Evento",
      "order":3,
      "disabled":false
   }
]`)

export const newCauseMock: any = JSON.parse(`{
   "id":"nndc77df-6f0e-444f-a223-fef8f3de36ba",
   "type":null,
   "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
   "value":"test",
   "description":"test",
   "order":4,
   "disabled":false
}`)

export const eventMock: any = JSON.parse(`{"srcElement": { "value" : "test"}}`)
export const eventErrorMock: any = JSON.parse(`{"srcElement": { "value" : "Evento"}}`)

export const dataGrid: any = JSON.parse(`[
   {
      "id":"87da577c-0006-4e38-a4f4-dcbfa64aee89",
      "type":null,
      "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
      "value":"Instrucción CND",
      "description":"Instrucción CND",
      "order":1,
      "disabled":true,
      "consignaciones":true,
      "eventos":true,
      "controlvoltaje":true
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
   }
]`)

export const panelsMock: any = JSON.parse(`[
   {
      "id":"286150a3-bb6d-47b3-806b-59978eda3d31",
      "type":null,
      "typeId":"4c6e3327-cac2-4312-abe5-7dd335d0672f",
      "value":"Consignaciones",
      "description":"Consignaciones",
      "order":1,
      "disabled":false
   },
   {
      "id":"61729763-ae41-480c-8573-fd3bec3e05cc",
      "type":null,
      "typeId":"4c6e3327-cac2-4312-abe5-7dd335d0672f",
      "value":"Control voltaje",
      "description":"Control voltaje",
      "order":2,
      "disabled":false
   },
   {
      "id":"4278ab3c-2de6-40c6-b46d-b7a218126be5",
      "type":null,
      "typeId":"4c6e3327-cac2-4312-abe5-7dd335d0672f",
      "value":"Eventos",
      "description":"Eventos",
      "order":3,
      "disabled":false
   },
   {
      "id":"87c93011-6247-4a16-862f-4f8fd4cad547",
      "type":null,
      "typeId":"4c6e3327-cac2-4312-abe5-7dd335d0672f",
      "value":"Histórico",
      "description":"Histórico",
      "order":4,
      "disabled":false
   },
   {
      "id":"00df3b6d-6779-46f5-a781-e92149ed7568",
      "type":null,
      "typeId":"4c6e3327-cac2-4312-abe5-7dd335d0672f",
      "value":"Típicas",
      "description":"Típicas",
      "order":5,
      "disabled":false
   }
]`)

export const dependenciesMock: any = JSON.parse(`[
   {
      "id":"02987dcd-da13-c0eb-187b-6c8d3a60e8e4",
      "typeOriginId":"87da577c-0006-4e38-a4f4-dcbfa64aee89",
      "typeTargetId":"286150a3-bb6d-47b3-806b-59978eda3d31",
      "dependencyGroupId":"275e3546-cc5b-4117-a851-a1debb7f8898",
      "typeOrigin":{
         "id":"87da577c-0006-4e38-a4f4-dcbfa64aee89",
         "type":null,
         "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
         "value":"Instrucción CND",
         "description":"Instrucción CND",
         "order":1,
         "disabled":true
      },
      "typeTarget":{
         "id":"286150a3-bb6d-47b3-806b-59978eda3d31",
         "type":null,
         "typeId":"4c6e3327-cac2-4312-abe5-7dd335d0672f",
         "value":"Consignaciones",
         "description":"Consignaciones",
         "order":1,
         "disabled":false
      },
      "dependencyGroup":{
         "id":"275e3546-cc5b-4117-a851-a1debb7f8898",
         "type":null,
         "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
         "value":"Causa - Panel",
         "description":"Relaciona las causas permimtidas según el panel",
         "order":0,
         "disabled":false
      }
   },
   {
      "id":"f424f426-c47f-7b4a-7340-d149f74beaa9",
      "typeOriginId":"87da577c-0006-4e38-a4f4-dcbfa64aee89",
      "typeTargetId":"4278ab3c-2de6-40c6-b46d-b7a218126be5",
      "dependencyGroupId":"275e3546-cc5b-4117-a851-a1debb7f8898",
      "typeOrigin":{
         "id":"87da577c-0006-4e38-a4f4-dcbfa64aee89",
         "type":null,
         "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
         "value":"Instrucción CND",
         "description":"Instrucción CND",
         "order":1,
         "disabled":true
      },
      "typeTarget":{
         "id":"4278ab3c-2de6-40c6-b46d-b7a218126be5",
         "type":null,
         "typeId":"4c6e3327-cac2-4312-abe5-7dd335d0672f",
         "value":"Eventos",
         "description":"Eventos",
         "order":3,
         "disabled":false
      },
      "dependencyGroup":{
         "id":"275e3546-cc5b-4117-a851-a1debb7f8898",
         "type":null,
         "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
         "value":"Causa - Panel",
         "description":"Relaciona las causas permimtidas según el panel",
         "order":0,
         "disabled":false
      }
   },
   {
      "id":"bee3135c-521a-177a-2983-571f58bc06e8",
      "typeOriginId":"87da577c-0006-4e38-a4f4-dcbfa64aee89",
      "typeTargetId":"61729763-ae41-480c-8573-fd3bec3e05cc",
      "dependencyGroupId":"275e3546-cc5b-4117-a851-a1debb7f8898",
      "typeOrigin":{
         "id":"87da577c-0006-4e38-a4f4-dcbfa64aee89",
         "type":null,
         "typeId":"cd310690-df46-4492-9d4d-568b9a734a9a",
         "value":"Instrucción CND",
         "description":"Instrucción CND",
         "order":1,
         "disabled":true
      },
      "typeTarget":{
         "id":"61729763-ae41-480c-8573-fd3bec3e05cc",
         "type":null,
         "typeId":"4c6e3327-cac2-4312-abe5-7dd335d0672f",
         "value":"Control voltaje",
         "description":"Control voltaje",
         "order":2,
         "disabled":false
      },
      "dependencyGroup":{
         "id":"275e3546-cc5b-4117-a851-a1debb7f8898",
         "type":null,
         "typeId":"bca0004a-7703-4012-9211-5f8a50216ed3",
         "value":"Causa - Panel",
         "description":"Relaciona las causas permimtidas según el panel",
         "order":0,
         "disabled":false
      }
   }
]`)



