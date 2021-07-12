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

 export const subSystemsMock: Array<any> = [
	{
		"id": null,
		"name": "CNX EL PASO - EL COPEY 1 110 kV",
		"subsystemType": "Conectividad",
		"elements": [
			{
				"id": "Bah1184",
				"name": "BL1 EL COPEY A EL PASO 110 kV",
				"system": "Str",
				"typeId": "BahiaLinea",
				"subareaId": "Are0025",
				"subareaName": "GCM",
				"substations": "EL COPEY",
				"substationList": [
					{
						"id": "Sub0065",
						"name": "EL COPEY"
					}
				],
				"companyId": "Cia0045",
				"companyName": "TRANSELCA S.A. E.S.P.",
				"companyShortName": "TRANSELCA",
				"cano": "ZONA COPEY",
				"encapsulated": false,
				"penalized": true,
				"company": {
					"id": "Cia0045",
					"name": "TRANSELCA S.A. E.S.P.",
					"shorName": "TRANSELCA",
					"nit": "802007669-8"
				},
				"substation": {
					"id": "ND",
					"name": "ND",
					"subareaId": "ND",
					"subarea": {
						"id": "ND",
						"name": "ND",
						"areaId": "ND",
						"area": {
							"id": "ND",
							"name": "ND"
						}
					}
				},
				"type": {
					"id": "BahiaLinea",
					"name": "BahiaLinea",
					"element": []
				},
				"substationId": "ND",
				"consignable": "SI",
				"areaId": "Are0127",
				"areaName": "Caribe",
				"aditionalInfoList": {
					"effectiveCapacity": null,
					"group": null
				}
			},
			{
				"id": "Bah0794",
				"name": "BL1 EL PASO A EL COPEY 110 kV",
				"system": "Str",
				"typeId": "BahiaLinea",
				"subareaId": "Are0025",
				"subareaName": "GCM",
				"substations": "EL PASO",
				"substationList": [
					{
						"id": "Sub0261",
						"name": "EL PASO"
					}
				],
				"companyId": "Cia6067",
				"companyName": "CARIBEMAR DE LA COSTA S.A.S. E.S.P.",
				"companyShortName": "CARIBEMAR",
				"cano": "ZONA COPEY",
				"encapsulated": false,
				"penalized": true,
				"company": {
					"id": "Cia6067",
					"name": "CARIBEMAR DE LA COSTA S.A.S. E.S.P.",
					"shorName": "CARIBEMAR",
					"nit": "901380949-1"
				},
				"substation": {
					"id": "ND",
					"name": "ND",
					"subareaId": "ND",
					"subarea": {
						"id": "ND",
						"name": "ND",
						"areaId": "ND",
						"area": {
							"id": "ND",
							"name": "ND"
						}
					}
				},
				"type": {
					"id": "BahiaLinea",
					"name": "BahiaLinea",
					"element": []
				},
				"substationId": "ND",
				"consignable": "SI",
				"areaId": "Are0127",
				"areaName": "Caribe",
				"aditionalInfoList": {
					"effectiveCapacity": null,
					"group": null
				}
			}
		]
	},
	{
		"id": null,
		"name": "Sbs EL COPEY - EL PASO 1 110 kV",
		"subsystemType": "Subsistema",
		"elements": [
			{
				"id": "Bah1184",
				"name": "BL1 EL COPEY A EL PASO 110 kV",
				"system": "Str",
				"typeId": "BahiaLinea",
				"subareaId": "Are0025",
				"subareaName": "GCM",
				"substations": "EL COPEY",
				"substationList": [
					{
						"id": "Sub0065",
						"name": "EL COPEY"
					}
				],
				"companyId": "Cia0045",
				"companyName": "TRANSELCA S.A. E.S.P.",
				"companyShortName": "TRANSELCA",
				"cano": "ZONA COPEY",
				"encapsulated": false,
				"penalized": true,
				"company": {
					"id": "Cia0045",
					"name": "TRANSELCA S.A. E.S.P.",
					"shorName": "TRANSELCA",
					"nit": "802007669-8"
				},
				"substation": {
					"id": "ND",
					"name": "ND",
					"subareaId": "ND",
					"subarea": {
						"id": "ND",
						"name": "ND",
						"areaId": "ND",
						"area": {
							"id": "ND",
							"name": "ND"
						}
					}
				},
				"type": {
					"id": "BahiaLinea",
					"name": "BahiaLinea",
					"element": []
				},
				"substationId": "ND",
				"consignable": "SI",
				"areaId": "Are0127",
				"areaName": "Caribe",
				"aditionalInfoList": {
					"effectiveCapacity": null,
					"group": null
				}
			},
			{
				"id": "Bah0794",
				"name": "BL1 EL PASO A EL COPEY 110 kV",
				"system": "Str",
				"typeId": "BahiaLinea",
				"subareaId": "Are0025",
				"subareaName": "GCM",
				"substations": "EL PASO",
				"substationList": [
					{
						"id": "Sub0261",
						"name": "EL PASO"
					}
				],
				"companyId": "Cia6067",
				"companyName": "CARIBEMAR DE LA COSTA S.A.S. E.S.P.",
				"companyShortName": "CARIBEMAR",
				"cano": "ZONA COPEY",
				"encapsulated": false,
				"penalized": true,
				"company": {
					"id": "Cia6067",
					"name": "CARIBEMAR DE LA COSTA S.A.S. E.S.P.",
					"shorName": "CARIBEMAR",
					"nit": "901380949-1"
				},
				"substation": {
					"id": "ND",
					"name": "ND",
					"subareaId": "ND",
					"subarea": {
						"id": "ND",
						"name": "ND",
						"areaId": "ND",
						"area": {
							"id": "ND",
							"name": "ND"
						}
					}
				},
				"type": {
					"id": "BahiaLinea",
					"name": "BahiaLinea",
					"element": []
				},
				"substationId": "ND",
				"consignable": "SI",
				"areaId": "Are0127",
				"areaName": "Caribe",
				"aditionalInfoList": {
					"effectiveCapacity": null,
					"group": null
				}
			},
			{
				"id": "Lin0468",
				"name": "EL PASO - EL COPEY 1 110 kV",
				"system": "Str",
				"typeId": "Linea",
				"subareaId": "Are0025",
				"subareaName": "GCM",
				"substations": "EL COPEY - EL PASO",
				"substationList": [
					{
						"id": "Sub0065",
						"name": "EL COPEY"
					},
					{
						"id": "Sub0261",
						"name": "EL PASO"
					}
				],
				"companyId": "Cia6067",
				"companyName": "CARIBEMAR DE LA COSTA S.A.S. E.S.P.",
				"companyShortName": "CARIBEMAR",
				"cano": "ZONA COPEY",
				"encapsulated": false,
				"penalized": true,
				"company": {
					"id": "Cia6067",
					"name": "CARIBEMAR DE LA COSTA S.A.S. E.S.P.",
					"shorName": "CARIBEMAR",
					"nit": "901380949-1"
				},
				"substation": {
					"id": "ND",
					"name": "ND",
					"subareaId": "ND",
					"subarea": {
						"id": "ND",
						"name": "ND",
						"areaId": "ND",
						"area": {
							"id": "ND",
							"name": "ND"
						}
					}
				},
				"type": {
					"id": "Linea",
					"name": "Linea",
					"element": []
				},
				"substationId": "ND",
				"consignable": "SI",
				"areaId": "Are0127",
				"areaName": "Caribe",
				"aditionalInfoList": {
					"effectiveCapacity": null,
					"group": null
				}
			}
		]
	}
];

export const elementsOfCneZone: Array<any> = [
	{
		"id": "Beq0667",
		"code": null,
		"name": "BARRA EL BANCO 110 kV",
		"system": "Str",
		"typeId": "BarraEquivalente",
		"subareaId": "Are0025",
		"subareaName": "GCM",
		"substations": "EL BANCO",
		"substationList": [
			{
				"id": "Sub0262",
				"name": "EL BANCO"
			}
		],
		"companyId": "Cia6067",
		"companyName": "CARIBEMAR DE LA COSTA S.A.S. E.S.P.",
		"companyShortName": "CARIBEMAR",
		"cano": "ZONA COPEY",
		"maneuverTime": null,
		"voltageLevel": null,
		"consignable": "SI",
		"encapsulated": false,
		"penalized": true,
		"qualityScheme": null
	},
	{
		"id": "Beq0665",
		"code": null,
		"name": "BARRA EL COPEY 110 kV",
		"system": "Str",
		"typeId": "BarraEquivalente",
		"subareaId": "Are0025",
		"subareaName": "GCM",
		"substations": "EL COPEY",
		"substationList": [
			{
				"id": "Sub0065",
				"name": "EL COPEY"
			}
		],
		"companyId": "Cia0045",
		"companyName": "TRANSELCA S.A. E.S.P.",
		"companyShortName": "TRANSELCA",
		"cano": "ZONA COPEY",
		"maneuverTime": null,
		"voltageLevel": null,
		"consignable": "SI",
		"encapsulated": false,
		"penalized": true,
		"qualityScheme": null
	},
	{
		"id": "Beq0668",
		"code": null,
		"name": "BARRA EL PASO 110 kV",
		"system": "Str",
		"typeId": "BarraEquivalente",
		"subareaId": "Are0025",
		"subareaName": "GCM",
		"substations": "EL PASO",
		"substationList": [
			{
				"id": "Sub0261",
				"name": "EL PASO"
			}
		],
		"companyId": "Cia6067",
		"companyName": "CARIBEMAR DE LA COSTA S.A.S. E.S.P.",
		"companyShortName": "CARIBEMAR",
		"cano": "ZONA COPEY",
		"maneuverTime": null,
		"voltageLevel": null,
		"consignable": "SI",
		"encapsulated": false,
		"penalized": true,
		"qualityScheme": null
	},
	{
		"id": "Bah1183",
		"code": null,
		"name": "BL1 EL BANCO A EL PASO 110 kV",
		"system": "Str",
		"typeId": "BahiaLinea",
		"subareaId": "Are0025",
		"subareaName": "GCM",
		"substations": "EL BANCO",
		"substationList": [
			{
				"id": "Sub0262",
				"name": "EL BANCO"
			}
		],
		"companyId": "Cia6067",
		"companyName": "CARIBEMAR DE LA COSTA S.A.S. E.S.P.",
		"companyShortName": "CARIBEMAR",
		"cano": "ZONA COPEY",
		"maneuverTime": null,
		"voltageLevel": null,
		"consignable": "SI",
		"encapsulated": false,
		"penalized": true,
		"qualityScheme": null
	},
	{
		"id": "Bah1184",
		"code": null,
		"name": "BL1 EL COPEY A EL PASO 110 kV",
		"system": "Str",
		"typeId": "BahiaLinea",
		"subareaId": "Are0025",
		"subareaName": "GCM",
		"substations": "EL COPEY",
		"substationList": [
			{
				"id": "Sub0065",
				"name": "EL COPEY"
			}
		],
		"companyId": "Cia0045",
		"companyName": "TRANSELCA S.A. E.S.P.",
		"companyShortName": "TRANSELCA",
		"cano": "ZONA COPEY",
		"maneuverTime": null,
		"voltageLevel": null,
		"consignable": "SI",
		"encapsulated": false,
		"penalized": true,
		"qualityScheme": null
	},
	{
		"id": "Bah0793",
		"code": null,
		"name": "BL1 EL PASO A EL BANCO 110 kV",
		"system": "Str",
		"typeId": "BahiaLinea",
		"subareaId": "Are0025",
		"subareaName": "GCM",
		"substations": "EL PASO",
		"substationList": [
			{
				"id": "Sub0261",
				"name": "EL PASO"
			}
		],
		"companyId": "Cia6067",
		"companyName": "CARIBEMAR DE LA COSTA S.A.S. E.S.P.",
		"companyShortName": "CARIBEMAR",
		"cano": "ZONA COPEY",
		"maneuverTime": null,
		"voltageLevel": null,
		"consignable": "SI",
		"encapsulated": false,
		"penalized": true,
		"qualityScheme": null
	},
	{
		"id": "Bah0794",
		"code": null,
		"name": "BL1 EL PASO A EL COPEY 110 kV",
		"system": "Str",
		"typeId": "BahiaLinea",
		"subareaId": "Are0025",
		"subareaName": "GCM",
		"substations": "EL PASO",
		"substationList": [
			{
				"id": "Sub0261",
				"name": "EL PASO"
			}
		],
		"companyId": "Cia6067",
		"companyName": "CARIBEMAR DE LA COSTA S.A.S. E.S.P.",
		"companyShortName": "CARIBEMAR",
		"cano": "ZONA COPEY",
		"maneuverTime": null,
		"voltageLevel": null,
		"consignable": "SI",
		"encapsulated": false,
		"penalized": true,
		"qualityScheme": null
	},
	{
		"id": "Bah0547",
		"code": null,
		"name": "BT EL COPEY 1 100 MVA 220 kV",
		"system": "Stn",
		"typeId": "BahiaTrafo",
		"subareaId": "Are0025",
		"subareaName": "GCM",
		"substations": "EL COPEY",
		"substationList": [
			{
				"id": "Sub0065",
				"name": "EL COPEY"
			}
		],
		"companyId": "Cia0045",
		"companyName": "TRANSELCA S.A. E.S.P.",
		"companyShortName": "TRANSELCA",
		"cano": "ZONA COPEY",
		"maneuverTime": null,
		"voltageLevel": null,
		"consignable": "SI",
		"encapsulated": false,
		"penalized": true,
		"qualityScheme": null
	},
	{
		"id": "Bar0473",
		"code": null,
		"name": "EL BANCO 1 110 kV",
		"system": "Str",
		"typeId": "SegmentoBarra",
		"subareaId": "Are0025",
		"subareaName": "GCM",
		"substations": "EL BANCO",
		"substationList": [
			{
				"id": "Sub0262",
				"name": "EL BANCO"
			}
		],
		"companyId": "Cia6067",
		"companyName": "CARIBEMAR DE LA COSTA S.A.S. E.S.P.",
		"companyShortName": "CARIBEMAR",
		"cano": "ZONA COPEY",
		"maneuverTime": null,
		"voltageLevel": null,
		"consignable": "SI",
		"encapsulated": false,
		"penalized": false,
		"qualityScheme": null
	},
	{
		"id": "Trf0013",
		"code": null,
		"name": "EL COPEY 1 100 MVA 220/110/34.5 kV",
		"system": "Stn",
		"typeId": "Transformador",
		"subareaId": "Are0025",
		"subareaName": "GCM",
		"substations": "EL COPEY",
		"substationList": [
			{
				"id": "Sub0065",
				"name": "EL COPEY"
			}
		],
		"companyId": "Cia0045",
		"companyName": "TRANSELCA S.A. E.S.P.",
		"companyShortName": "TRANSELCA",
		"cano": "ZONA COPEY",
		"maneuverTime": null,
		"voltageLevel": null,
		"consignable": "SI",
		"encapsulated": false,
		"penalized": true,
		"qualityScheme": null
	},
	{
		"id": "Bar0475",
		"code": null,
		"name": "EL COPEY 1 110 kV",
		"system": "Str",
		"typeId": "SegmentoBarra",
		"subareaId": "Are0025",
		"subareaName": "GCM",
		"substations": "EL COPEY",
		"substationList": [
			{
				"id": "Sub0065",
				"name": "EL COPEY"
			}
		],
		"companyId": "Cia0045",
		"companyName": "TRANSELCA S.A. E.S.P.",
		"companyShortName": "TRANSELCA",
		"cano": "ZONA COPEY",
		"maneuverTime": null,
		"voltageLevel": null,
		"consignable": "SI",
		"encapsulated": false,
		"penalized": false,
		"qualityScheme": null
	},
	{
		"id": "Lin0469",
		"code": null,
		"name": "EL PASO - EL BANCO 1 110 kV",
		"system": "Str",
		"typeId": "Linea",
		"subareaId": "Are0025",
		"subareaName": "GCM",
		"substations": "EL PASO - EL BANCO",
		"substationList": [
			{
				"id": "Sub0261",
				"name": "EL PASO"
			},
			{
				"id": "Sub0262",
				"name": "EL BANCO"
			}
		],
		"companyId": "Cia6067",
		"companyName": "CARIBEMAR DE LA COSTA S.A.S. E.S.P.",
		"companyShortName": "CARIBEMAR",
		"cano": "ZONA COPEY",
		"maneuverTime": null,
		"voltageLevel": null,
		"consignable": "SI",
		"encapsulated": false,
		"penalized": true,
		"qualityScheme": null
	},
	{
		"id": "Lin0468",
		"code": null,
		"name": "EL PASO - EL COPEY 1 110 kV",
		"system": "Str",
		"typeId": "Linea",
		"subareaId": "Are0025",
		"subareaName": "GCM",
		"substations": "EL COPEY - EL PASO",
		"substationList": [
			{
				"id": "Sub0065",
				"name": "EL COPEY"
			},
			{
				"id": "Sub0261",
				"name": "EL PASO"
			}
		],
		"companyId": "Cia6067",
		"companyName": "CARIBEMAR DE LA COSTA S.A.S. E.S.P.",
		"companyShortName": "CARIBEMAR",
		"cano": "ZONA COPEY",
		"maneuverTime": null,
		"voltageLevel": null,
		"consignable": "SI",
		"encapsulated": false,
		"penalized": true,
		"qualityScheme": null
	},
	{
		"id": "Bar0477",
		"code": null,
		"name": "EL PASO 1 110 kV",
		"system": "Str",
		"typeId": "SegmentoBarra",
		"subareaId": "Are0025",
		"subareaName": "GCM",
		"substations": "EL PASO",
		"substationList": [
			{
				"id": "Sub0261",
				"name": "EL PASO"
			}
		],
		"companyId": "Cia6067",
		"companyName": "CARIBEMAR DE LA COSTA S.A.S. E.S.P.",
		"companyShortName": "CARIBEMAR",
		"cano": "ZONA COPEY",
		"maneuverTime": null,
		"voltageLevel": null,
		"consignable": "SI",
		"encapsulated": false,
		"penalized": false,
		"qualityScheme": null
	},
	{
		"id": "Bar1244",
		"code": null,
		"name": "EL PASO 2 110 kV",
		"system": "Str",
		"typeId": "SegmentoBarra",
		"subareaId": "Are0025",
		"subareaName": "GCM",
		"substations": "EL PASO",
		"substationList": [
			{
				"id": "Sub0261",
				"name": "EL PASO"
			}
		],
		"companyId": "Cia6067",
		"companyName": "CARIBEMAR DE LA COSTA S.A.S. E.S.P.",
		"companyShortName": "CARIBEMAR",
		"cano": "ZONA COPEY",
		"maneuverTime": null,
		"voltageLevel": null,
		"consignable": "SI",
		"encapsulated": false,
		"penalized": false,
		"qualityScheme": null
	}
]