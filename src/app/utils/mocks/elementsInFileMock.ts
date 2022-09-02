import { CompanyModel } from "@models/company.model";
import { ElementModel } from "@models/element.model";
import { ErrorElementFileModel } from "@models/error-element-file.model";
import { SubareaModel } from "@models/SubArea.model";
import { SubstationModel } from "@models/substationModel";
import { SubsystemModel } from "@models/Subsystem.model";

export const fileData: Object = JSON.parse(
    `{ 
        "dataset": [

            [
                "name",
                "system",
                "encapsulated",
                "typeId",
                "companySName",
                "subarea",
                "TensionSE",
                "Subestacion",
                "SubSistema1",
                "SubSistema2",
                "SubSistema3"
            ],
            [
                "DERIVACIÓN BL1 ALFEREZ A TESALIA 1 230 grtf",
                "Str",
                "NO",
                "TransformadorOP",
                "TRANSELCA",
                "SubArea Valle",
                230,
                "ALFEREZ (EEB)",
                "CNX ALFEREZ - TESALIA 1 230 KV",
                "",
                ""
            ],
            [
                "DERIVACIÓN BL1 ALFEREZ A TESALIA 1 230 KV",
                "Strl",
                "NO",
                "TransformadorOP",
                "TRANSELCA",
                "SubArea Valle",
                230,
                "ALFEREZ (EEB)",
                "CNX ALFEREZ - TESALIA 1 230 KVl",
                "",
                ""
            ]
        ],
        "fileLoaded": true,
        "fileName": "ExcelFileToCreateElement.xlsx",
        "operationInProgress": false
    }`
)
export const elementsInFile: Array<any> = JSON.parse(`[

    [
        "name",
        "system",
        "encapsulated",
        "typeId",
        "companySName",
        "subarea",
        "TensionSE",
        "Subestacion",
        "SubSistema1",
        "SubSistema2",
        "SubSistema3"
    ],
    [
        "DERIVACIÓN BL1 ALFEREZ A TESALIA 1 230 grtf",
        "Str",
        "NO",
        "TransformadorOP",
        "TRANSELCA",
        "SubArea Valle",
        230,
        "ALFEREZ (EEB)",
        "CNX ALFEREZ - TESALIA 1 230 KV",
        "",
        ""
    ],
    [
        "DERIVACIÓN BL1 ALFEREZ A TESALIA 1 230 KV",
        "Strl",
        "NO",
        "TransformadorOP",
        "TRANSELCA",
        "SubArea Valle",
        230,
        "ALFEREZ (EEB)",
        "CNX ALFEREZ - TESALIA 1 230 KVl",
        "",
        ""
    ]
]`);

export const elementsInValidFile: Array<any> = JSON.parse(`[

    [
        "name",
        "system",
        "encapsulated",
        "typeId",
        "companySName",
        "subarea",
        "TensionSE",
        "Subestacion",
        "SubSistema1",
        "SubSistema2",
        "SubSistema3"
    ],
    [
        "DERIVACIÓN BT PALENQUE 1 150 MVA 230 KV Test",
        "Str",
        "NO",
        "TransformadorOP",
        "ALCANOS DE COLOMBIA S.A. E.S.P.",
        "SubArea Valle",
        230,
        "ALFEREZ II",
        "CNX ALFEREZ - SAN BERNARDINO 1 230 kV",
        "",
        ""
    ]
]`);

export const elementsInIncompleteFile: Array<any> = JSON.parse(`[

    [
        "name",
        "system",
        "encapsulated",
        "typeId",
        "companySName",
        "subarea",
        "TensionSE",
        "Subestacion",
        "SubSistema1",
        "SubSistema2",
        "SubSistema3"
    ],
    [
        "DERIVACIÓN BL1 ALFEREZ A TESALIA 1 230 grtf",
        "Str",
        "NO",
        "TransformadorOP",
        "TRANSELCA",
        "SubArea Valle"
    ],
    [
        "DERIVACIÓN BL1 ALFEREZ A TESALIA 1 230 KV",
        "Strl",
        "NO",
        "TransformadorOP",
        "TRANSELCA",
        "SubArea Valle",
        230,
        "ALFEREZ (EEB)"
    ]
]`);

export const errorInFile: Array<ErrorElementFileModel> = JSON.parse(`
    [
        {
            "name": "Ok",
            "system": "Ok",
            "encapsulated": "Ok",
            "typeId": "Ok",
            "companySName": "Ok",
            "subarea": "Ok",
            "TensionSE": "Ok",
            "Subestacion": "Ok",
            "sioSubsystemElements": null
        }
    ]`
)

export const elementsError: Array<ErrorElementFileModel> = JSON.parse(`
    [
        {
            "name": "Ok",
            "system": "Ok",
            "encapsulated": "Ok",
            "typeId": "Ok",
            "companySName": "La companía registrada no existe",
            "subarea": "Ok",
            "TensionSE": "Ok",
            "Subestacion": "Ok",
            "sioSubsystemElements": null
        }
    ]`
)

export const elementsToCreate: Array<ElementModel> = JSON.parse(`
    [
        {
            "name":"DERIVACIÓN BT PALENQUE 1 150 MVA 230 KV Test",
            "system":"Str",
            "encapsulated": false,
            "typeId":"TransformadorOP",
            "companySName":"ALCANOS DE COLOMBIA S.A. E.S.P.",
            "subareaName":"SubArea Valle",
            "subareaId": "Are0131",
            "voltageControl":230,
            "TensionSE":230,
            "substationName":"ALFEREZ II",
            "substationId":"SubAlf09",
            "SubSystem":"CNX ALFEREZ - SAN BERNARDINO 1 230 kV",
            "maneuverTime": 10,
            "consignable": false,
            "penalized": false,
            "qualityScheme": false,
            "metaQuality": null,
            "claseOrig": "TransformadorOP",
            "areaId": null,
            "areaName": null,
            "sioSubsystemElements": null
        }
    ]`
)

export const companiesList: Array<CompanyModel> = JSON.parse(`
    [
        {
          "id": "Cia0243",
          "name": "A.S.C. INGENIERIA S.A. E.S.P.",
          "shorName": "ASC",
          "nit": "814002979-7"
        },
        {
          "id": "Cia5266",
          "name": "ACCE - ASOCIACIÓN COLOMBIANA DE COMERCIALIZADORES DE ENERGÍA",
          "shorName": "ACCE",
          "nit": "8300693709"
        },
        {
          "id": "Cia0170",
          "name": "ACE SEGUROS S.A.",
          "shorName": "ACE",
          "nit": "860026518-6"
        },
        {
          "id": "Cia5948",
          "name": "ACEITES MANUELITA S.A.",
          "shorName": "MANUELITA",
          "nit": "900.015.051-6"
        },
        {
          "id": "Cia0651",
          "name": "ACERIAS PAZ DEL RIO S.A.",
          "shorName": "ACERIAS PAZ DEL RIO",
          "nit": "860029995-1"
        },
        {
          "id": "Cia2511",
          "name": "ACUEDUCTO DE BOGOTÁ",
          "shorName": "",
          "nit": "899999094-1"
        },
        {
          "id": "Cia6105",
          "name": "ACUEDUCTO METROPOLITANO DE BUCARAMANGA S A E S P",
          "shorName": "Acu Metro Bucaramang",
          "nit": "890200162-2"
        },
        {
          "id": "Cia0265",
          "name": "AENE OPERACION S.A.",
          "shorName": "AENE",
          "nit": "830042979-6"
        },
        {
          "id": "Cia0007",
          "name": "AES COLOMBIA & CIA. S.C.A. E.S.P.",
          "shorName": "AES COLOMBIA",
          "nit": "830025205-2"
        },
        {
          "id": "Cia5873",
          "name": "AGENTE EXPERTO EN SERVICIOS PÚBLICOS S.A.S E.S.P",
          "shorName": "AESP SAS ESP",
          "nit": "900325920-1"
        },
        {
          "id": "Cia4263",
          "name": "AGUAS DE CARTAGENA S.A. E.S.P.",
          "shorName": "AGUAS DE CARTAGENA",
          "nit": "800252396-4"
        },
        {
          "id": "Cia5954",
          "name": "AIR LIQUIDE COLOMBIA ZONA FRANCA SAS",
          "shorName": "ALIQUIDE",
          "nit": "9008392690"
        },
        {
          "id": "Cia6068",
          "name": "AIR- E S.A.S. E.S.P.",
          "shorName": "AIR-E",
          "nit": "901380930-2"
        },
        {
          "id": "Cia3172",
          "name": "ALCALDIA MUNICIPAL DE GUACHENE",
          "shorName": "",
          "nit": "900127183-0"
        },
        {
          "id": "Cia4058",
          "name": "ALCALDIA MUNICIPIO DE CARTAGENA DEL CHAIRA",
          "shorName": "",
          "nit": "8000957544"
        },
        {
          "id": "Cia4265",
          "name": "ALCANOS DE COLOMBIA S.A. E.S.P.",
          "shorName": "ALCANOS",
          "nit": "891101577-4"
        },
        {
          "id": "Cia4839",
          "name": "ALFAGRES S.A.",
          "shorName": "ALFAGRES",
          "nit": "860032550-7"
        },
        {
          "id": "Cia4269",
          "name": "ALSTOM COLOMBIA S.A.",
          "shorName": "ALSTOM",
          "nit": "800029447-7"
        }
    ]`
)

export const subsystemsList: Array<SubsystemModel> = JSON.parse(`
    [
        {
          "id": "27306802-6e02-4e2b-810e-ecfcd1585474",
          "name": "CNX  LA REFORMA - SAN FERNANDO 1 230 kV",
          "sioSubsystemElements": null
        },
        {
          "id": "745f0a54-c5a1-4112-a549-df9e6f4f624c",
          "name": "CNX ALFEREZ - SAN BERNARDINO 1 230 kV",
          "sioSubsystemElements": null
        },
        {
          "id": "287cecd3-b221-478e-91f6-3809b1c0c8d4",
          "name": "CNX ALFEREZ - TESALIA 1 230 KV",
          "sioSubsystemElements": null
        },
        {
          "id": "61ca13d7-f261-4b98-b2ad-b0adc880db64",
          "name": "CNX ALFEREZ - TESALIA 2 230 KV",
          "sioSubsystemElements": null
        },
        {
          "id": "8c5fe9b2-7317-4af7-8537-7f38f794c379",
          "name": "CNX ALFEREZ - YUMBO 1 230 kV",
          "sioSubsystemElements": null
        },
        {
          "id": "d7a72370-1b39-40bb-b4e7-1af6cb9012e2",
          "name": "CNX ALFEREZ 1 168 MVA 220/115/13.2 kV",
          "sioSubsystemElements": null
        },
        {
          "id": "af7b0dac-4c57-459f-ab9b-9c43fb6255cf",
          "name": "CNX ALFEREZ 2 168 MVA 220/115/13.2 kV",
          "sioSubsystemElements": null
        },
        {
          "id": "11c870a3-9789-4d3a-ab42-67902f4abc7c",
          "name": "CNX ALTAMIRA - TESALIA 1 230 kV",
          "sioSubsystemElements": null
        },
        {
          "id": "4e82917d-4b80-41c3-82fa-5961ab0f2c9f",
          "name": "CNX ALTO RICAURTE - MUISCAS 1 115 kV",
          "sioSubsystemElements": null
        },
        {
          "id": "9254d7f6-fbed-4ea7-8631-9971f3dba89a",
          "name": "CNX ALTO RICAURTE - MUISCAS 2 115 kV",
          "sioSubsystemElements": null
        },
        {
          "id": "8fd6238f-b141-4e6a-b541-b6ade9ab1144",
          "name": "CNX ANCON SUR (EPM) - GUAYABAL 1 220 kV",
          "sioSubsystemElements": null
        },
        {
          "id": "2fb8f08e-44e1-42f4-8608-ca043fa2e29f",
          "name": "CNX ANCON SUR (EPM) - MEDELLIN 1 230 KV",
          "sioSubsystemElements": null
        },
        {
          "id": "5f882609-bb11-4d92-a0a3-88b2d5121f57",
          "name": "CNX ANCON SUR (EPM) - MEDELLIN 2 230 KV",
          "sioSubsystemElements": null
        },
        {
          "id": "c339a372-8a9d-469e-bc7d-a83aa3bcf4a7",
          "name": "CNX ANCON SUR (ISA) - SAN CARLOS 1 230 kV",
          "sioSubsystemElements": null
        },
        {
          "id": "5c7a531a-8f5d-47e7-ac84-35a8c88860d9",
          "name": "CNX ANCON SUR (ISA) - SAN CARLOS 2 230 kV",
          "sioSubsystemElements": null
        },
        {
          "id": "f6fd8d96-1e16-48d7-b015-e7871fd405bb",
          "name": "CNX ANTIOQUIA - CERROMATOSO 1 500 KV",
          "sioSubsystemElements": null
        },
        {
          "id": "9f9658fa-0272-484f-bb13-3021b4069e9f",
          "name": "CNX ANTIOQUIA - CERROMATOSO 2 500 KV",
          "sioSubsystemElements": null
        }
    ]`
)

export const subAreaList: Array<SubareaModel> = JSON.parse(`
    [
        {
          "id": "Sub0001",
          "name": "AGUABLANCA",
          "subareaId": "Are0032",
          "subareaName": "Valle",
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
        {
          "id": "Sub0313",
          "name": "AGUACHICA",
          "subareaId": "Are0029",
          "subareaName": "Norte de Santander",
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
        {
          "id": "Sub0679",
          "name": "AGUACLARA",
          "subareaId": "Are0130",
          "subareaName": "Boyaca-Casanare",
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
        {
          "id": "Sub0708",
          "name": "AGUAZUL",
          "subareaId": "Are0130",
          "subareaName": "Boyaca-Casanare",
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
        {
          "id": "Sub0707",
          "name": "ALFEREZ (EEB)",
          "subareaId": "Are0032",
          "subareaName": "Valle",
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
        {
          "id": "Sub0720",
          "name": "ALFEREZ I",
          "subareaId": "Are0032",
          "subareaName": "Valle",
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
        {
          "id": "Sub0706",
          "name": "ALFEREZ II",
          "subareaId": "Are0032",
          "subareaName": "Valle",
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
        {
          "id": "Sub0002",
          "name": "ALTAMIRA",
          "subareaId": "Are0026",
          "subareaName": "Caqueta",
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
        {
          "id": "Sub0003",
          "name": "ALTO ANCHICAYA",
          "subareaId": "Are0032",
          "subareaName": "Valle",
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
        {
          "id": "Sub0743",
          "name": "ALTO RICAURTE",
          "subareaId": "Are0130",
          "subareaName": "Boyaca-Casanare",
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
        {
          "id": "Sub0251",
          "name": "AMAGA",
          "subareaId": "Are0015",
          "subareaName": "Antioquia",
          "subarea": {
            "id": "ND",
            "name": "ND",
            "areaId": "ND",
            "area": {
              "id": "ND",
              "name": "ND"
            }
          }
        }
    ]`
)

export const substationsList: Array<SubstationModel> = JSON.parse(`
    [
        {
          "id": "Sub0001",
          "name": "AGUABLANCA",
          "subareaId": "Are0032",
          "subareaName": "Valle",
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
        {
          "id": "Sub0313",
          "name": "AGUACHICA",
          "subareaId": "Are0029",
          "subareaName": "Norte de Santander",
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
        {
          "id": "Sub0679",
          "name": "AGUACLARA",
          "subareaId": "Are0130",
          "subareaName": "Boyaca-Casanare",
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
        {
          "id": "Sub0708",
          "name": "AGUAZUL",
          "subareaId": "Are0130",
          "subareaName": "Boyaca-Casanare",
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
        {
          "id": "Sub0707",
          "name": "ALFEREZ (EEB)",
          "subareaId": "Are0032",
          "subareaName": "Valle",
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
        {
          "id": "Sub0720",
          "name": "ALFEREZ I",
          "subareaId": "Are0032",
          "subareaName": "Valle",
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
        {
          "id": "Sub0706",
          "name": "ALFEREZ II",
          "subareaId": "Are0032",
          "subareaName": "Valle",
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
        {
          "id": "Sub0002",
          "name": "ALTAMIRA",
          "subareaId": "Are0026",
          "subareaName": "Caqueta",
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
        {
          "id": "Sub0003",
          "name": "ALTO ANCHICAYA",
          "subareaId": "Are0032",
          "subareaName": "Valle",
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
        {
          "id": "Sub0743",
          "name": "ALTO RICAURTE",
          "subareaId": "Are0130",
          "subareaName": "Boyaca-Casanare",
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
        {
          "id": "Sub0251",
          "name": "AMAGA",
          "subareaId": "Are0015",
          "subareaName": "Antioquia",
          "subarea": {
            "id": "ND",
            "name": "ND",
            "areaId": "ND",
            "area": {
              "id": "ND",
              "name": "ND"
            }
          }
        }
    ]`
)

export const elements: Array<any> = JSON.parse(`
    [
        {
            "name": "DERIVACIÓN BT PALENQUE 1 150 MVA 230 KV"
        }
    ]`
)