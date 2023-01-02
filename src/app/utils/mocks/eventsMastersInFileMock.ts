export const masterEventsInFile: Array<any> = JSON.parse(`
[
    [
        "Event",
        "MC",
        "Period",
        "PENS",
        "ENS",
        "Fecha de registro"
    ],
    [
        "2022-0050",
        "CELSIA COLOMBIA S.A. E.S.P.",
        "P24",
        4.281,
        0.2033,
        "19/12/2022 09:21"
    ],
    [
        "2022-0050",
        "CELSIA COLOMBIA S.A. E.S.P.",
        "P24",
        4.281,
        0.2033,
        "19/12/2022 09:21"
    ],
    [
        "2022-0048",
        "CELSIA COLOMBIA S.A. E.S.P.",
        "",
        "",
        "",
        ""
    ],
    [
        "2022-0050yy",
        "EMPRESAS PUBLICAS DE MEDELLIN E.S.P.jyguy",
        "P24yhy",
        "2,25hy",
        "3,54yh",
        "19/12/2022 09:21hy"
    ],
    [
        "2022-0048",
        "CELSIA COLOMBIA S.A. E.S.P.",
        "jk",
        ".",
        ".",
        ""
    ]
]
`);

export const masterEventsInFileIncomplete: Array<any> = JSON.parse(`
[
    [
        "Event",
        "MC",
        "Period",
        "PENS",
        "ENS",
        "Fecha de registro"
    ],
    [
        "2022-0050",
        "CELSIA COLOMBIA S.A. E.S.P.",
        "P24",
        4.281,
        0.2033
    ],
    [
        "2022-0050yy",
        "EMPRESAS PUBLICAS DE MEDELLIN E.S.P.jyguy",
        "P24yhy",
        "2,25hy",
        "3,54yh",
        "19/12/2022 09:21hy"
    ]
]
`);

export const errorInFile: Array<any> = JSON.parse(`[
    {
        "Event": "El evento no está registrado.",
        "MC": "El campo MC es obligatorio.",
        "Period": "El periodo no es válido(Ej: P01).",
        "PENS": "El PENS no es válido.",
        "ENS": "El campo ENS es obligatorio.",
        "Fecha de registro": "La fecha no es válida(Ej: 24/12/2022 14:07)."
    },
    {
        "Event": "OK",
        "MC": "OK",
        "Period": "OK",
        "PENS": "OK",
        "ENS": "OK",
        "Fecha de registro": "OK"
    }
]`);

export const OneErrorInTheFile: Array<any> = JSON.parse(`[
    {
        "Event": "OK",
        "MC": "OK",
        "Period": "OK",
        "PENS": "OK",
        "ENS": "OK",
        "Fecha de registro": "La fecha no es válida(Ej: 24/12/2022 14:07)."
    }
]`);

export const eventsList: Array<any> = JSON.parse(`[
    {
            "id": "58d4448c-5c0d-43a1-dad7-08daa2684edd",
            "eventTypeId": "d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3",
            "consecutive": "2022-0048",
            "date": "2022-09-29T17:10:00",
            "statusTypeId": "edfb190f-c84e-4dd0-b42e-0d0d32ee6a8f",
            "causeTypeId": "bcafd0ba-0795-4df3-aec1-6d7c1c19586f",
            "description": "Evento no programado en otro sistema del activo BL2 ANCON SUR (ISA) A ESMERALDA (ISA) 230 kV   ABONADO PUNTO A PUNTO XM TRANSELCA",
            "eventType": {
                "id": "d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3",
                "type": null,
                "typeId": "37914056-0109-40ea-961e-98bfdb2bc4bc",
                "value": "Evento Maestro",
                "description": "Evento Maestro",
                "order": 6,
                "disabled": false
            },
            "statusType": {
                "id": "edfb190f-c84e-4dd0-b42e-0d0d32cd6a8f",
                "type": null,
                "typeId": "02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
                "value": "Validado",
                "description": "Evento Validado",
                "order": 4,
                "disabled": false
            },
            "causeType": {
                "id": "bcafd0ba-0795-4df3-aec1-6d7c1c19586f",
                "type": null,
                "typeId": "d547ecb0-13e1-4a78-a8b3-8e24dc322c5d",
                "value": "Evento en el STN",
                "description": "Evento en el STN",
                "order": 1,
                "disabled": false
            },
            "cndClassificationId": "a6c41ee4-666c-42a5-b687-66903ca26f13",
            "cndClassification": {
                "id": "a6c41ee4-666c-42a5-b687-66903ca26f13",
                "type": null,
                "typeId": "0ac5afc6-5496-4e71-b669-851d5b65e72c",
                "value": "STN N-1 - Eventos de red contingencia sencilla",
                "description": "STN N-1 - Eventos de red contingencia sencilla[0]",
                "order": 3,
                "disabled": false
            },
            "masterEventAditionalInfo": {
                "id": "09d91bc9-9e3d-4801-8027-08daa2684edf",
                "eventId": "58d4448c-5c0d-43a1-dad7-08daa2684edd",
                "companyShortName": "INTERCOLOMBIA",
                "endDate": "2022-09-29T17:11:00",
                "hasDNA": false,
                "hasCNO": false,
                "hasENS": true
            },
            "masterEventsEnergyNotSupplied": [
                {
                    "id": "6b248ed3-0ca8-4dac-c71c-8f9fa7a11874",
                    "eventId": "58d4448c-5c0d-43a1-dad7-08daa2684edd",
                    "ensTypeId": "2dcf4572-e1d2-4879-aed4-e5f99412438d",
                    "period": "24",
                    "ensValue": 0.2033,
                    "pensValue": 4.281,
                    "marketId": "Cia0017",
                    "marketInitials": "CELSIA COLOMBIA",
                    "marketName": "CELSIA COLOMBIA S.A. E.S.P.",
                    "ensType": {
                        "id": "2dcf4572-e1d2-4879-aed4-e5f99412438d",
                        "type": null,
                        "typeId": "af982a7c-a975-4ead-80bb-956f2ff0016f",
                        "value": "Causante",
                        "description": "Causante",
                        "order": 1,
                        "disabled": false
                    },
                    "publicationDate": "2022-12-19T09:21:00"
                },
                {
                    "id": "8591816d-682d-9318-b6f5-bae0415f2aed",
                    "eventId": "58d4448c-5c0d-43a1-dad7-08daa2684edd",
                    "ensTypeId": "43d665a4-2d78-4958-b258-3dee23e547f8",
                    "period": "24",
                    "ensValue": 0.2033,
                    "pensValue": 4.281,
                    "marketId": "Cia0017",
                    "marketInitials": "CELSIA COLOMBIA",
                    "marketName": "CELSIA COLOMBIA S.A. E.S.P.",
                    "ensType": {
                        "id": "43d665a4-2d78-4958-b258-3dee23e547f8",
                        "type": null,
                        "typeId": "af982a7c-a975-4ead-80bb-956f2ff0016f",
                        "value": "Afectado",
                        "description": "Afectado",
                        "order": 2,
                        "disabled": false
                    },
                    "publicationDate": "2022-12-19T09:21:00"
                },
                {
                    "id": "96cd431b-016b-8370-2ee4-dbe219bb846a",
                    "eventId": "58d4448c-5c0d-43a1-dad7-08daa2684edd",
                    "ensTypeId": "43d665a4-2d78-4958-b258-3dee23e547f8",
                    "period": "24",
                    "ensValue": 0.2033,
                    "pensValue": 4.281,
                    "marketId": "Cia0017",
                    "marketInitials": "CELSIA COLOMBIA",
                    "marketName": "CELSIA COLOMBIA S.A. E.S.P.",
                    "ensType": {
                        "id": "43d665a4-2d78-4958-b258-3dee23e547f8",
                        "type": null,
                        "typeId": "af982a7c-a975-4ead-80bb-956f2ff0016f",
                        "value": "Afectado",
                        "description": "Afectado",
                        "order": 2,
                        "disabled": false
                    },
                    "publicationDate": "2022-12-19T09:21:00"
                }
            ],
            "masterEventsActions": [
                {
                    "id": "4ce0d20a-cbf2-4d54-7aff-08daa266bce1",
                    "eventId": "58d4448c-5c0d-43a1-dad7-08daa2684edd",
                    "actionId": "4ce0d20a-cbf2-4d54-7aff-08daa266bce1",
                    "elementId": "Bah0331",
                    "elementName": "BL2 ANCON SUR (ISA) A ESMERALDA (ISA) 230 kV",
                    "companyShortName": "INTERCOLOMBIA",
                    "actionTypeName": "Indisponible",
                    "causeOrigin": "Evento No Programado Otro Sistema",
                    "occurrenceTime": "2022-09-29T17:10:00"
                },
                {
                    "id": "25cbaf2e-470c-41b7-7b01-08daa266bce1",
                    "eventId": "58d4448c-5c0d-43a1-dad7-08daa2684edd",
                    "actionId": "25cbaf2e-470c-41b7-7b01-08daa266bce1",
                    "elementId": "Aso2038",
                    "elementName": "ABONADO PUNTO A PUNTO XM TRANSELCA",
                    "companyShortName": "XM",
                    "actionTypeName": "No Operativo",
                    "causeOrigin": "",
                    "occurrenceTime": "2022-09-29T17:12:00"
                },
                {
                    "id": "05a0d5d3-e893-4cf5-7b02-08daa266bce1",
                    "eventId": "58d4448c-5c0d-43a1-dad7-08daa2684edd",
                    "actionId": "05a0d5d3-e893-4cf5-7b02-08daa266bce1",
                    "elementId": "Aso2038",
                    "elementName": "ABONADO PUNTO A PUNTO XM TRANSELCA",
                    "companyShortName": "XM",
                    "actionTypeName": "Finaliza No Operativo",
                    "causeOrigin": "",
                    "occurrenceTime": "2022-09-29T17:13:00"
                },
                {
                    "id": "a9917756-1bf9-436d-034e-08daa87e6844",
                    "eventId": "58d4448c-5c0d-43a1-dad7-08daa2684edd",
                    "actionId": "e6551f74-d6d7-4b96-7b00-08daa266bce1",
                    "elementId": "Bah0331",
                    "elementName": "BL2 ANCON SUR (ISA) A ESMERALDA (ISA) 230 kV",
                    "companyShortName": "INTERCOLOMBIA",
                    "actionTypeName": "Disponible",
                    "causeOrigin": null,
                    "occurrenceTime": "2022-09-29T17:11:00"
                }
            ],
            "ensValue": 0.6
        },
        
        {
            "id": "4613e1fd-4213-4d62-3167-08dac1910a92",
            "eventTypeId": "d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3",
            "consecutive": "2022-0050",
            "date": "2022-11-05T08:45:00",
            "statusTypeId": "edfb190f-c84e-4dd0-b42e-0d0d32cd6a8f",
            "causeTypeId": "8c0c3a72-bdbd-486e-9df8-8d357876221a",
            "description": "Indisponibilidad del activo EL PASO - EL COPEY 1 110 kV ",
            "eventType": {
                "id": "d6952db9-028e-4b66-ac5c-0d0c3fe5e9f3",
                "type": null,
                "typeId": "37914056-0109-40ea-961e-98bfdb2bc4bc",
                "value": "Evento Maestro",
                "description": "Evento Maestro",
                "order": 6,
                "disabled": false
            },
            "statusType": {
                "id": "edfb190f-c84e-4dd0-b42e-0d0d32cd6a8f",
                "type": null,
                "typeId": "02d4ba49-8c1d-43ed-ac47-69cfbaf42bc1",
                "value": "Validado",
                "description": "Evento Validado",
                "order": 4,
                "disabled": false
            },
            "causeType": {
                "id": "8c0c3a72-bdbd-486e-9df8-8d357876221a",
                "type": null,
                "typeId": "d547ecb0-13e1-4a78-a8b3-8e24dc322c5d",
                "value": "Evento en el STR",
                "description": "Evento en el STR",
                "order": 2,
                "disabled": false
            },
            "cndClassificationId": "fa22e224-6ea3-4669-b668-5e1204d04b2c",
            "cndClassification": {
                "id": "fa22e224-6ea3-4669-b668-5e1204d04b2c",
                "type": null,
                "typeId": "0ac5afc6-5496-4e71-b669-851d5b65e72c",
                "value": "STR N-1 - Eventos de red contingencia sencilla",
                "description": "STR N-1 - Eventos de red contingencia sencilla[1]",
                "order": 14,
                "disabled": false
            },
            "masterEventAditionalInfo": {
                "id": "897a98b3-7e50-4a41-6521-08dac1910a95",
                "eventId": "4613e1fd-4213-4d62-3167-08dac1910a92",
                "companyShortName": "CARIBEMAR",
                "endDate": "2022-11-05T08:45:00",
                "hasDNA": false,
                "hasCNO": false,
                "hasENS": true
            },
            "masterEventsEnergyNotSupplied": [],
            "masterEventsActions": [
                {
                    "id": "0c3dc20c-6a12-4c85-1081-08dac1910a98",
                    "eventId": "4613e1fd-4213-4d62-3167-08dac1910a92",
                    "actionId": "42fee295-9e1e-a49c-90b2-2cf199ec2dae",
                    "elementId": "Lin0468",
                    "elementName": "EL PASO - EL COPEY 1 110 kV",
                    "companyShortName": "CARIBEMAR",
                    "actionTypeName": "Indisponible",
                    "causeOrigin": "Causa forzado",
                    "occurrenceTime": "2022-11-05T08:45:00"
                }
            ],
            "ensValue": 0
        }
    ]`);

export const marketList: Array<any> = JSON.parse(`[
    {
        "objID1": "Cia0017",
        "compania": "CELSIA COLOMBIA S.A. E.S.P.",
        "sigla": "CELSIA COLOMBIA"
    },
    {
        "objID1": "Cia0005",
        "compania": "CENTRALES ELECTRICAS DEL NORTE DE SANTANDER S.A. E.S.P.",
        "sigla": "CENS(N.SANTANDER)"
    },
    {
        "objID1": "Cia0002",
        "compania": "CENTRAL HIDROELECTRICA DE CALDAS S.A. E.S.P.",
        "sigla": "CHEC"
    },
    {
        "objID1": "Cia0070",
        "compania": "EMPRESA DE ENERGIA DEL QUINDIO S.A. E.S.P.",
        "sigla": "EDEQ"
    },
    {
        "objID1": "Cia0066",
        "compania": "EMPRESA DE ENERGIA DE PEREIRA S.A. E.S.P.",
        "sigla": "EEP(PEREIRA)"
    },
    {
        "objID1": "Cia0021",
        "compania": "EMPRESAS PUBLICAS DE MEDELLIN E.S.P.",
        "sigla": "EEPPM"
    }
]`);

export const typeList: Array<any> = JSON.parse(`[
    {
        "id": "2dcf4572-e1d2-4879-aed4-e5f99412438d",
        "typeId": "af982a7c-a975-4ead-80bb-956f2ff0016f",
        "value": "Causante",
        "description": "Causante",
        "order": 1,
        "disabled": false
    },
    {
        "id": "43d665a4-2d78-4958-b258-3dee23e547f8",
        "typeId": "af982a7c-a975-4ead-80bb-956f2ff0016f",
        "value": "Afectado",
        "description": "Afectado",
        "order": 2,
        "disabled": false
    }
]`);
