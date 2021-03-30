export class elementsMockClass {
    loadElements(){
        let filterdata = [];
        elementsMock.forEach((element, i) => {
            if(element.company){
                filterdata[i] = element;
            }
        });
        return filterdata;
    }
    loadElementsIndexDbMock(){
        return elementsIndexDbMock;
    }
    loadElementActionTypeMock(){
       return elementActionTypeMock;
    }
    loadElementsRestrictions(){
       return elementsRestrictionsMock;
    }
}

export const elementsMock: Array<any> = [
    {
       "company": "INTERCOLOMBIA",
       "companyId": "INTERCOLOMBIA",
       "description": "BARRA CHIVOR 230 KV",
       "elementId": "Beq0376",
       "elementType": "BarraEquivalente",
       "id": "Beq0376",
       "value": "BARRA CHIVOR 230 KV",
       "companyName": "INTERCOLOMBIA"
    },
    {
       "company": "ENERCA - D",
       "description": "AAZUL_11",
       "elementId": "Beq0801",
       "elementType": "BarraEquivalente",
       "id": "Beq0801",
       "value": "AAZUL_11"
    },
    {
       "company": "XM",
       "description": "ABONADO PUNTO A PUNTO CND URRA",
       "elementId": "Aso0334",
       "elementType": "AsociadoCND",
       "id": "Aso0334",
       "value": "ABONADO PUNTO A PUNTO CND URRA"
    },
    {
       "company": "XM",
       "description": "ABONADO PUNTO A PUNTO XM BETANIA",
       "elementId": "Aso2076",
       "elementType": "AsociadoCND",
       "id": "Aso2076",
       "value": "ABONADO PUNTO A PUNTO XM BETANIA"
    }
 ]

export const elementsIndexDbMock: Array<any> = [
    {
       "code": null,
       "companyId": "Ung0133",
       "companyName": "EMPRESA DE ENERGIA DE CASANARE S.A. E.S.P. - DISTRIBUIDOR",
       "companyShortName": "ENERCA - D",
       "id": "Beq0801",
       "name": "AAZUL_11",
       "subareaId": "",
       "subareaName": "NA",
       "substations": "ND",
       "system": "dem",
       "typeId": "BarraEquivalente"
    },
    {
       "code": null,
       "companyId": "Cia0296",
       "companyName": "XM S.A E.S.P",
       "companyShortName": "XM",
       "id": "Aso2110",
       "name": "ABONADO PUNTO A PUNTO  XM CARLOS LLERAS RPO",
       "subareaId": "",
       "subareaName": "NA",
       "substations": "SEDE ISA",
       "system": "NA",
       "typeId": "AsociadoCND"
    },
    {
       "code": null,
       "companyId": "Cia0296",
       "companyName": "XM S.A E.S.P",
       "companyShortName": "XM",
       "id": "Aso0334",
       "name": "ABONADO PUNTO A PUNTO CND URRA",
       "subareaId": "Are0015",
       "subareaName": "Antioquia",
       "substations": "SEDE ISA",
       "system": "NA",
       "typeId": "AsociadoCND"
    },
    {
       "code": null,
       "companyId": "Cia0296",
       "companyName": "XM S.A E.S.P",
       "companyShortName": "XM",
       "id": "Aso2046",
       "name": "ABONADO PUNTO A PUNTO XM  EBSA SOGAMOSO",
       "subareaId": "Are0015",
       "subareaName": "Antioquia",
       "substations": "SEDE ISA",
       "system": "NA",
       "typeId": "AsociadoCND"
    },
    {
       "code": null,
       "companyId": "Cia0296",
       "companyName": "XM S.A E.S.P",
       "companyShortName": "XM",
       "id": "Aso2043",
       "name": "ABONADO PUNTO A PUNTO XM  EMSA EL BARZAL",
       "subareaId": "Are0015",
       "subareaName": "Antioquia",
       "substations": "SEDE ISA",
       "system": "NA",
       "typeId": "AsociadoCND"
    },
    {
       "code": null,
       "companyId": "Cia0296",
       "companyName": "XM S.A E.S.P",
       "companyShortName": "XM",
       "id": "Aso2078",
       "name": "ABONADO PUNTO A PUNTO XM  TERMOFLORES",
       "subareaId": "Are0015",
       "subareaName": "Antioquia",
       "substations": "SEDE ISA",
       "system": "NA",
       "typeId": "AsociadoCND"
    },
    {
       "code": null,
       "companyId": "Cia0296",
       "companyName": "XM S.A E.S.P",
       "companyShortName": "XM",
       "id": "Aso2077",
       "name": "ABONADO PUNTO A PUNTO XM  TERMOPAIPA",
       "subareaId": "Are0015",
       "subareaName": "Antioquia",
       "substations": "SEDE ISA",
       "system": "NA",
       "typeId": "AsociadoCND"
    },
    {
       "code": null,
       "companyId": "Cia0296",
       "companyName": "XM S.A E.S.P",
       "companyShortName": "XM",
       "id": "Aso2076",
       "name": "ABONADO PUNTO A PUNTO XM BETANIA",
       "subareaId": "Are0015",
       "subareaName": "Antioquia",
       "substations": "SEDE ISA",
       "system": "NA",
       "typeId": "AsociadoCND"
    },
    {
       "code": null,
       "companyId": "Cia0296",
       "companyName": "XM S.A E.S.P",
       "companyShortName": "XM",
       "id": "Aso2079",
       "name": "ABONADO PUNTO A PUNTO XM CALDERAS",
       "subareaId": "Are0015",
       "subareaName": "Antioquia",
       "substations": "SEDE ISA",
       "system": "NA",
       "typeId": "AsociadoCND"
    },
    {
       "code": null,
       "companyId": "Cia0296",
       "companyName": "XM S.A E.S.P",
       "companyShortName": "XM",
       "id": "Aso2081",
       "name": "ABONADO PUNTO A PUNTO XM CEDENAR",
       "subareaId": "Are0015",
       "subareaName": "Antioquia",
       "substations": "SEDE ISA",
       "system": "NA",
       "typeId": "AsociadoCND"
    }
 ];

 export const elementActionTypeMock: Array<any> = [
   {
      "id": "cff433bf-b157-418f-e61a-08d82743d85b",
      "elementType": "AsociadoCND",
      "actionTypeId": "f0c2fb03-5737-4e7e-ae05-0117195e557a",
      "actionType": {
        "id": "f0c2fb03-5737-4e7e-ae05-0117195e557a",
        "type": null,
        "typeId": "9df1d971-dbb3-4d25-8eaf-50aec928ef42",
        "value": "Bajar TAP",
        "description": "Bajar TAP",
        "order": 23,
        "disabled": false
      },
      "voltageControl": true
    },
    {
      "id": "2d279ae2-13f8-4d75-9ba9-61d18a35996a",
      "elementType": "Transformador",
      "actionTypeId": "f0c2fb03-5737-4e7e-ae05-0117195e557a",
      "actionType": {
        "id": "f0c2fb03-5737-4e7e-ae05-0117195e557a",
        "type": null,
        "typeId": "9df1d971-dbb3-4d25-8eaf-50aec928ef42",
        "value": "Bajar TAP",
        "description": "Bajar TAP",
        "order": 23,
        "disabled": false
      },
      "voltageControl": true
    },
    {
      "id": "e9d5e9eb-569b-4fbf-9d44-6f06b417d6fc",
      "elementType": "BahiaSeccionamiento",
      "actionTypeId": "8ca5131a-b1c1-4365-b0cf-0b511930e0d8",
      "actionType": {
        "id": "8ca5131a-b1c1-4365-b0cf-0b511930e0d8",
        "type": null,
        "typeId": "e0f66166-36fb-48c0-a264-6b1b2f0c4dfe",
        "value": "Aterrizar Equipo",
        "description": "Aterrizar Equipo",
        "order": 4,
        "disabled": false
      },
      "voltageControl": false
    },
    {
      "id": "88965211-df1a-4a77-9b94-7432f1996c17",
      "elementType": "BahiaAcople",
      "actionTypeId": "8ca5131a-b1c1-4365-b0cf-0b511930e0d8",
      "actionType": {
        "id": "8ca5131a-b1c1-4365-b0cf-0b511930e0d8",
        "type": null,
        "typeId": "e0f66166-36fb-48c0-a264-6b1b2f0c4dfe",
        "value": "Aterrizar Equipo",
        "description": "Aterrizar Equipo",
        "order": 4,
        "disabled": false
      },
      "voltageControl": false
    },
    {
      "id": "b395856d-9bfa-402d-b84f-3af84f1b796b",
      "elementType": "BahiaCompensacion",
      "actionTypeId": "8ca5131a-b1c1-4365-b0cf-0b511930e0d8",
      "actionType": {
        "id": "8ca5131a-b1c1-4365-b0cf-0b511930e0d8",
        "type": null,
        "typeId": "e0f66166-36fb-48c0-a264-6b1b2f0c4dfe",
        "value": "Aterrizar Equipo",
        "description": "Aterrizar Equipo",
        "order": 4,
        "disabled": false
      },
      "voltageControl": false
    },
    {
      "id": "9172f3b6-b99e-4171-a1d1-6957d6823903",
      "elementType": "Unidad de Generación",
      "actionTypeId": "72c57f05-c702-4e4e-9021-149a19999fc7",
      "actionType": {
        "id": "72c57f05-c702-4e4e-9021-149a19999fc7",
        "type": null,
        "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
        "value": "Sincronizar Unidades",
        "description": "Sincronizar Unidades [Sincronizar]",
        "order": 10,
        "disabled": false
      },
      "voltageControl": true
    }
 ];

 export const elementsRestrictionsMock: Array<any> = [
   {
      "actionType": {
         "description": "Bajar TAP",
         "disabled": false,
         "id": "f0c2fb03-5737-4e7e-ae05-0117195e557a",
         "order": 23,
         "type": null,
         "typeId": "9df1d971-dbb3-4d25-8eaf-50aec928ef42",
         "value": "Bajar TAP"
      },
      "actionTypeId": "f0c2fb03-5737-4e7e-ae05-0117195e557a",
      "elementType": "AsociadoCND",
      "id": "cff433bf-b157-418f-e61a-08d82743d85b",
      "voltageControl": false
   },
   {
      "actionType": {
         "description": "Bajar TAP",
         "disabled": false,
         "id": "f0c2fb03-5737-4e7e-ae05-0117195e557a",
         "order": 23,
         "type": null,
         "typeId": "9df1d971-dbb3-4d25-8eaf-50aec928ef42",
         "value": "Bajar TAP"
      },
      "actionTypeId": "f0c2fb03-5737-4e7e-ae05-0117195e557a",
      "elementType": "Transformador",
      "id": "2d279ae2-13f8-4d75-9ba9-61d18a35996a",
      "voltageControl": true
   },
   {
      "actionType": {
         "description": "Aterrizar Equipo",
         "disabled": false,
         "id": "8ca5131a-b1c1-4365-b0cf-0b511930e0d8",
         "order": 4,
         "type": null,
         "typeId": "e0f66166-36fb-48c0-a264-6b1b2f0c4dfe",
         "value": "Aterrizar Equipo"
      },
      "actionTypeId": "8ca5131a-b1c1-4365-b0cf-0b511930e0d8",
      "elementType": "BahiaSeccionamiento",
      "id": "e9d5e9eb-569b-4fbf-9d44-6f06b417d6fc",
      "voltageControl": false
   },
   {
      "actionType": {
         "description": "Aterrizar Equipo",
         "disabled": false,
         "id": "8ca5131a-b1c1-4365-b0cf-0b511930e0d8",
         "order": 4,
         "type": null,
         "typeId": "e0f66166-36fb-48c0-a264-6b1b2f0c4dfe",
         "value": "Aterrizar Equipo"
      },
      "actionTypeId": "8ca5131a-b1c1-4365-b0cf-0b511930e0d8",
      "elementType": "BahiaAcople",
      "id": "88965211-df1a-4a77-9b94-7432f1996c17",
      "voltageControl": false
   }
 ];