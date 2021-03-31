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