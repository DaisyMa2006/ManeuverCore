export const elementsTypicalFlowMock: Array<any> = JSON.parse(`[
    {
        "id": "Beq0801",
        "code": null,
        "name": "AAZUL_11",
        "system": "dem",
        "typeId": "BarraEquivalente",
        "subareaId": "",
        "subareaName": "NA",
        "substations": "ND",
        "companyId": "Ung0133",
        "companyName": "EMPRESA DE ENERGIA DE CASANARE S.A. E.S.P. - DISTRIBUIDOR",
        "companyShortName": "ENERCA - D"
      },
      {
        "id": "Aso2110",
        "code": null,
        "name": "ABONADO PUNTO A PUNTO  XM CARLOS LLERAS RPO",
        "system": "NA",
        "typeId": "AsociadoCND",
        "subareaId": "",
        "subareaName": "NA",
        "substations": "SEDE ISA",
        "companyId": "Cia0296",
        "companyName": "XM S.A E.S.P",
        "companyShortName": "XM"
      }
]`);

export const elementsTypicalFlowBatteryMock: Array<any> = JSON.parse(`[
  {
      "id": "Beq0801",
      "code": null,
      "name": "AAZUL_11",
      "system": "dem",
      "typeId": "Bateria",
      "subareaId": "",
      "subareaName": "NA",
      "substations": "ND",
      "companyId": "Ung0133",
      "companyName": "EMPRESA DE ENERGIA DE CASANARE S.A. E.S.P. - DISTRIBUIDOR",
      "companyShortName": "ENERCA - D"
    }  
]`);

export const saveTypicalFlowMock = {
  "index": "4",
  "elementId": "Aso2046",
  "elementSubstations": "SEDE ISA",
  "elementTypeId": "AsociadoCND",
  "elementCompanyShortName": "XM",
  "elementName": "ABONADO PUNTO A PUNTO XM  EBSA SOGAMOSO",
  "typicalFlowId": null,
  "typicalFlowTypeId": "9178a9cd-ac38-499a-9f6b-4c2bfe89bbb7",
  "typicalFlowTypeName": "ByPass",
  "associated": false,
  "containsInactiveElementInActions": false
}

export const getByTypeMock: Array<any> = [
  {
    "id": "954bcf71-e3c8-4a95-8b80-0a8cb7f374d4",
    "type": null,
    "typeId": "db949ae5-5ac0-4fe0-9d1e-e9c3dd97d9a4",
    "value": "Abrir",
    "description": "Abrir",
    "order": 1,
    "disabled": false
  },
  {
    "id": "5c45c394-c57d-4e2d-854c-f1ecacc36e55",
    "type": null,
    "typeId": "db949ae5-5ac0-4fe0-9d1e-e9c3dd97d9a4",
    "value": "Cerrar",
    "description": "Cerrar",
    "order": 2,
    "disabled": false
  },
  {
    "id": "d3a7ca84-56df-4976-8e2c-65b4e5401cfc",
    "type": null,
    "typeId": "db949ae5-5ac0-4fe0-9d1e-e9c3dd97d9a4",
    "value": "Mantenimiento",
    "description": "Mantenimiento",
    "order": 3,
    "disabled": false
  },
  {
    "id": "73a1de72-ea80-4752-85f7-4d5a6ea57b8b",
    "type": null,
    "typeId": "db949ae5-5ac0-4fe0-9d1e-e9c3dd97d9a4",
    "value": "Restablecimiento",
    "description": "Restablecimiento",
    "order": 4,
    "disabled": false
  },
  {
    "id": "9178a9cd-ac38-499a-9f6b-4c2bfe89bbb7",
    "type": null,
    "typeId": "db949ae5-5ac0-4fe0-9d1e-e9c3dd97d9a4",
    "value": "ByPass",
    "description": "ByPass",
    "order": 5,
    "disabled": false
  },
  {
    "id": "1c076cb5-6788-46f6-95c6-354d879c407c",
    "type": null,
    "typeId": "db949ae5-5ac0-4fe0-9d1e-e9c3dd97d9a4",
    "value": "Cambio de Barra",
    "description": "Cambio de Barra",
    "order": 6,
    "disabled": false
  },
  {
    "id": "eb2cc486-da58-4743-9c27-84b6eb100a75",
    "type": null,
    "typeId": "db949ae5-5ac0-4fe0-9d1e-e9c3dd97d9a4",
    "value": "Transferencia",
    "description": "Transferencia",
    "order": 7,
    "disabled": false
  },
  {
    "id": "b820a364-47ea-4d21-aa29-5b57c82660a9",
    "type": null,
    "typeId": "db949ae5-5ac0-4fe0-9d1e-e9c3dd97d9a4",
    "value": "Maniobra Especial",
    "description": "Maniobra Especial",
    "order": 8,
    "disabled": false
  },
  {
    "id": "e105e1c3-fc8d-43da-9f33-8ceeb717a735",
    "type": null,
    "typeId": "db949ae5-5ac0-4fe0-9d1e-e9c3dd97d9a4",
    "value": "Abrir - mantenimiento",
    "description": "Abrir - mantenimiento",
    "order": 9,
    "disabled": false
  },
  {
    "id": "27757f8c-0f84-4c0f-b5dd-6e4ba7e6a177",
    "type": null,
    "typeId": "db949ae5-5ac0-4fe0-9d1e-e9c3dd97d9a4",
    "value": "Cerrar - mantenimiento",
    "description": "Cerrar - mantenimiento",
    "order": 10,
    "disabled": false
  },
  {
    "id": "127db09e-074f-4d8e-8069-ace6a5a3448e",
    "type": null,
    "typeId": "db949ae5-5ac0-4fe0-9d1e-e9c3dd97d9a4",
    "value": "Por by pass o transferencia",
    "description": "Por by pass o transferencia",
    "order": 11,
    "disabled": false
  },
  {
    "id": "68ae7c75-5b06-4ef8-b971-d889ed123fde",
    "type": null,
    "typeId": "db949ae5-5ac0-4fe0-9d1e-e9c3dd97d9a4",
    "value": "Cambio de Barra – A barra 1",
    "description": "Cambio de Barra – A barra 1",
    "order": 12,
    "disabled": false
  },
  {
    "id": "fc4e440b-caa9-4e1a-be4d-9d58522fa21e",
    "type": null,
    "typeId": "db949ae5-5ac0-4fe0-9d1e-e9c3dd97d9a4",
    "value": "Cambio de Barra – A barra 2",
    "description": "Cambio de Barra – A barra 2",
    "order": 13,
    "disabled": false
  },
  {
    "id": "e125c585-6ecc-4f53-b0ec-5bbd8f33864c",
    "type": null,
    "typeId": "db949ae5-5ac0-4fe0-9d1e-e9c3dd97d9a4",
    "value": "Distribuir Barras",
    "description": "Distribuir Barras",
    "order": 14,
    "disabled": false
  }
]

export const typicalFlowTypesMock: Array<any> = [
  {
    "id": "a759baa0-80b3-4cce-81e2-08d84e84c4cc",
    "flowTypeId": "5c45c394-c57d-4e2d-854c-f1ecacc36e55",
    "elementId": "Aso2077",
    "elementName": "ABONADO PUNTO A PUNTO XM  TERMOPAIPA",
    "elementSubstations": "SEDE ISA",
    "elementTypeId": "AsociadoCND",
    "flowType": {
      "id": "5c45c394-c57d-4e2d-854c-f1ecacc36e55",
      "type": null,
      "typeId": "db949ae5-5ac0-4fe0-9d1e-e9c3dd97d9a4",
      "value": "Cerrar",
      "description": "Cerrar",
      "order": 2,
      "disabled": false
    },
    "actions": []
  },
  {
    "id": "46072a5e-c1b4-4ece-0577-08d865637714",
    "flowTypeId": "d3a7ca84-56df-4976-8e2c-65b4e5401cfc",
    "elementId": "Aso2077",
    "elementName": "ABONADO PUNTO A PUNTO XM  TERMOPAIPA",
    "elementSubstations": "SEDE ISA",
    "elementTypeId": "AsociadoCND",
    "flowType": {
      "id": "d3a7ca84-56df-4976-8e2c-65b4e5401cfc",
      "type": null,
      "typeId": "db949ae5-5ac0-4fe0-9d1e-e9c3dd97d9a4",
      "value": "Mantenimiento",
      "description": "Mantenimiento",
      "order": 3,
      "disabled": false
    },
    "actions": []
  },
  {
    "id": "52f7c4d8-207d-492d-9ebe-08d870757a19",
    "flowTypeId": "9178a9cd-ac38-499a-9f6b-4c2bfe89bbb7",
    "elementId": "Aso2077",
    "elementName": "ABONADO PUNTO A PUNTO XM  TERMOPAIPA",
    "elementSubstations": "SEDE ISA",
    "elementTypeId": "AsociadoCND",
    "flowType": {
      "id": "9178a9cd-ac38-499a-9f6b-4c2bfe89bbb7",
      "type": null,
      "typeId": "db949ae5-5ac0-4fe0-9d1e-e9c3dd97d9a4",
      "value": "ByPass",
      "description": "ByPass",
      "order": 5,
      "disabled": false
    },
    "actions": []
  },
  {
    "id": "dfea461b-fc8a-44ac-6fdf-08d87cf46236",
    "flowTypeId": "954bcf71-e3c8-4a95-8b80-0a8cb7f374d4",
    "elementId": "Aso2077",
    "elementName": "ABONADO PUNTO A PUNTO XM  TERMOPAIPA",
    "elementSubstations": "SEDE ISA",
    "elementTypeId": "AsociadoCND",
    "flowType": {
      "id": "954bcf71-e3c8-4a95-8b80-0a8cb7f374d4",
      "type": null,
      "typeId": "db949ae5-5ac0-4fe0-9d1e-e9c3dd97d9a4",
      "value": "Abrir",
      "description": "Abrir",
      "order": 1,
      "disabled": false
    },
    "actions": []
  }
]

export const dataTypicalFlowMock: Array<any> = [
  {
     "id": "a759baa0-80b3-4cce-81e2-08d84e84c4cc",
     "flowTypeId": "5c45c394-c57d-4e2d-854c-f1ecacc36e55",
     "elementId": "Aso2077",
     "elementName": "ABONADO PUNTO A PUNTO XM  TERMOPAIPA",
     "elementSubstations": "SEDE ISA",
     "elementTypeId": "AsociadoCND",
     "flowType": {
        "id": "5c45c394-c57d-4e2d-854c-f1ecacc36e55",
        "type": null,
        "typeId": "db949ae5-5ac0-4fe0-9d1e-e9c3dd97d9a4",
        "value": "Cerrar",
        "description": "Cerrar",
        "order": 2,
        "disabled": false
     },
     "actions": []
  },
  {
     "id": "46072a5e-c1b4-4ece-0577-08d865637714",
     "flowTypeId": "d3a7ca84-56df-4976-8e2c-65b4e5401cfc",
     "elementId": "Aso2077",
     "elementName": "ABONADO PUNTO A PUNTO XM  TERMOPAIPA",
     "elementSubstations": "SEDE ISA",
     "elementTypeId": "AsociadoCND",
     "flowType": {
        "id": "d3a7ca84-56df-4976-8e2c-65b4e5401cfc",
        "type": null,
        "typeId": "db949ae5-5ac0-4fe0-9d1e-e9c3dd97d9a4",
        "value": "Mantenimiento",
        "description": "Mantenimiento",
        "order": 3,
        "disabled": false
     },
     "actions": []
  },
  {
     "id": "52f7c4d8-207d-492d-9ebe-08d870757a19",
     "flowTypeId": "9178a9cd-ac38-499a-9f6b-4c2bfe89bbb7",
     "elementId": "Aso2077",
     "elementName": "ABONADO PUNTO A PUNTO XM  TERMOPAIPA",
     "elementSubstations": "SEDE ISA",
     "elementTypeId": "AsociadoCND",
     "flowType": {
        "id": "9178a9cd-ac38-499a-9f6b-4c2bfe89bbb7",
        "type": null,
        "typeId": "db949ae5-5ac0-4fe0-9d1e-e9c3dd97d9a4",
        "value": "ByPass",
        "description": "ByPass",
        "order": 5,
        "disabled": false
     },
     "actions": []
  },
  {
     "id": "dfea461b-fc8a-44ac-6fdf-08d87cf46236",
     "flowTypeId": "954bcf71-e3c8-4a95-8b80-0a8cb7f374d4",
     "elementId": "Aso2077",
     "elementName": "ABONADO PUNTO A PUNTO XM  TERMOPAIPA",
     "elementSubstations": "SEDE ISA",
     "elementTypeId": "AsociadoCND",
     "flowType": {
        "id": "954bcf71-e3c8-4a95-8b80-0a8cb7f374d4",
        "type": null,
        "typeId": "db949ae5-5ac0-4fe0-9d1e-e9c3dd97d9a4",
        "value": "Abrir",
        "description": "Abrir",
        "order": 1,
        "disabled": false
     },
     "actions": []
  }
]