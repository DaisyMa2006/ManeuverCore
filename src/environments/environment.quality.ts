export const environment = {
    production: false,
    base_url_security_auth: 'https://xmze2gaoprdappf04.azurewebsites.net/api/',
    base_host: 'https://sio-cal-a9dcf8b8gqa4aueh.a02.azurefd.net/siomaneuverscore/',
    base_url_indicator_api: 'https://sio-cal-a9dcf8b8gqa4aueh.a02.azurefd.net/siomaneuverindicators/',
    base_host_RecelePI: 'https://sio-cal-a9dcf8b8gqa4aueh.a02.azurefd.net/siomaneuverrecele/', 
    base_hostweb: 'https://sio-cal-a9dcf8b8gqa4aueh.a02.azurefd.net/',
    url_file_donwload: 'https://sio-cal-a9dcf8b8gqa4aueh.a02.azurefd.net/stsiocal/suspension-flag/',
    sass_azure_storage: '?sv=2020-10-02&si=suspension-flag-1828319C479&sr=c&sig=kvBC2HwaUoqyVOO666HvZM6qO76XN3DdIx1mxb%2BLRMI%3D',
    menu_url: '/proyectos/operaciones',
    urlSignalRManeuver: "https://api-siocal.xm.com.co/siomaneuverscore/NotificationHub/",
    urlSignalRRecele: "https://api-siocal.xm.com.co/siomaneuverrecele/NotificationHub/",
    type_actions_id: [
        { 'enServicio': 'd561edbd-6358-491c-baeb-a9532976189f' }
    ],
    type_values: {
        listThermalState: [
            { id: '97a16f0f-b0f8-4ab2-91cc-d542492189f1', name: 'Caliente' },
            { id: '5928ad91-45a1-496d-8cf1-95b412e0abc4', name: 'Frío' },
            { id: '3d1143d6-bf02-4b61-813e-2e0dfa9c4752', name: 'Tibio' }
        ],
        stateNow: 'Estado Actual',
        originType: 'Origen de acción',
        levelImpact: 'Nivel Impacto',
        StatusCauses: 'Causas cambio fecha',
        causeChangeSuspension: 'Causa cambio suspension',
        detailedCauses: 'Causa Cambio Disponibilidad',
        causeDetailCno: 'Causa detallada CNO',
        detailedThermalState: 'Detalle para Cambio Estado',
        DateCausesAffectation: 'causas cambio fecha afectacion',
        statusEvent: 'Estado Evento',
        causeType: 'Causa Evento',
        eventType: 'Tipo de Evento',
        classificationEvent: "Clasificación CND de Eventos",
        causesEventMasters: 'Tipo de causa',
        detailManagementTime: 'Descripción gestión de tiempo',
        statusManagementTime: 'Estado gestión de tiempo',
        system: 'Sistemas',
        cause: 'Origen acción',
        thermalState: 'Estado térmico',
        configuration: 'Configuración',
        event: 'Evento',
        esp: 'Actuación ESP',
        cndInstructionString: 'Instrucción CND',
        maneuver: 'Mantenimiento',
        statusConsignmentApproved: '06f1019e-ec5f-4a73-9c49-f25f9cc32cb6',
        statusConsignmentInaction: '8975ff4a-09d9-437d-8d75-d1fc7274e12b',
        causePanel: '275e3546-cc5b-4117-a851-a1debb7f8898',
        actionCause: '33f2c9c7-67b2-4885-af1f-a380a42d511d',
        detailedCausesSystem: 'ba18a4a3-8158-488c-8367-2e6cbc60d1ab',
        elementDetailedCause: '35af3bd8-3657-45a9-b5ad-dfd9c4b8bb12',
        elementsType: 'Tipo Elemento',
        statusAction: 'Estado de Acciones de Maniobra',
        causeToHide: 'Instrucción CND',
        ensTypes: 'Tipos de ENS',
        statusCreateAction: '6e8b871a-df99-4ef3-840f-1647f23a1ac5',
        statusApprovedAction: '3b606bb9-8edd-408d-89ff-4995699241c6',
        statusCanceladoAction: '51be3d12-b830-4edd-8bec-c221afa1117c',
        statusEnEjecucionAction: '2766276a-d6f7-473e-83ab-3116d7a96d3c',
        statusEjecutadaAction: '15c3b334-50d9-4add-bdea-ce5563814cf3',
        statusEditAction: '6027369a-b693-487b-9498-6bec4fb10862',
        statusValidatedAction: '749f0c3b-b419-4e0f-9838-e566c28c960c',
        statusConsignmentExecuted: '0b54eae9-d24d-4a5b-9799-b0180cb7806a',
        disponible: '6adc442e-27ac-4ea0-9d50-c254a01c507f',
        noOperativo: 'a60d8e88-feda-4bee-b7a3-a7e212ec40ad',
        finalizaNoOperativo: '322bd6a7-ac69-46e2-8fdd-720a187af3c6',
        catastrofeNatural: {
            id: 'c159be35-3331-4a28-801d-361f4c698509',
            description: 'Catástrofe Natural'
        },
        ActoTerrorismo: {
            id: 'e28b3e06-1615-49cf-974b-dd61cf358317',
            description: 'Actos de Terrorismo'
        },
        riesgoVidaHumana: {
            id: 'dc6c6ead-6e26-4864-9e90-a3039330057c',
            description: 'Riesgo de la Vida Humana'
        },
        associateConsignment: {
            description: 'Consignación',
            id: 'bc8ba32a-dadf-4139-87a2-fb1dfcaf3f1e'
        },
        detailedCause: {
            description: 'Causa Cambio Disponibilidad',
            id: 'e555967f-140b-4ba2-a4b5-bd1486d6c12a',
            label: 'Causa'
        },
        detailedCauseCno: {
            description: 'Causa detallada CNO',
            id: 'e555967f-140b-4ba2-a4b5-bd1486d6c12a',
            label: 'Causa detallada CNO'
        },
        numeroRadicado: {
            description: 'Radicado de Documento',
            id: '1d5b8f1e-cc99-4bb4-8c51-91b07980f2e3'
        },
        esquemaSuplementario: {
            description: 'ESP',
            id: '',
            label: 'Valor Esquema Suplementario del elemento afectado'
        },
        origin: {
            description: 'Origen de mantenimiento',
            id: '5c43e040-f2da-4616-9330-97c0068b8bf5',
        },
        newAvailability: {
            description: 'Nueva Disponibilidad',
            id: 'a4eac475-bcbd-44af-9ff8-15bc5c26fa28'
        },
        cneZone: {
            description: 'Zona CNE',
            id: '1279392f-a504-4522-8301-b743035404dd'
        },
        groupActionTypical: { name: 'Acciones típicas', shortName: 'Acciones típicas', order: 0, id: undefined },
        //No modificar orden de actionsTypical
        actionsTypical: [
            {
                id: "f1871341-78e5-40e0-b3ae-ac80c2c32916",
                typeId: "e8416b20-b71b-4025-b67a-375188f48353",
                value: "Abrir",
                description: "Abrir"
            },
            {
                id: "2708dafa-440f-44be-9455-4af1ad397993",
                typeId: "e0f66166-36fb-48c0-a264-6b1b2f0c4dfe",
                value: "Despejar Campo",
                description: "Despejar Campo"
            },
            {
                id: "8ca5131a-b1c1-4365-b0cf-0b511930e0d8",
                typeId: "e0f66166-36fb-48c0-a264-6b1b2f0c4dfe",
                value: "Aterrizar",
                description: "Aterrizar"
            },
            {
                id: "c706edba-da80-4e40-ba77-977e47143e4a",
                typeId: "9303ce99-f32b-47e7-99b8-d233e17e21fb",
                value: "Indisponible",
                description: "Indisponible"
            },
            {
                id: "a60d8e88-feda-4bee-b7a3-a7e212ec40ad",
                typeId: "9303ce99-f32b-47e7-99b8-d233e17e21fb",
                value: "No Operativo",
                description: "No Operativo"
            },
            {
                id: "e40cd6ed-50a4-4163-9a51-77f67d67ef47",
                typeId: "e0f66166-36fb-48c0-a264-6b1b2f0c4dfe",
                value: "Levantar Tierra",
                description: "Levantar Tierra"
            },
            {
                id: "fe0e1fda-ec94-4690-be63-988f70cda139",
                typeId: "e0f66166-36fb-48c0-a264-6b1b2f0c4dfe",
                value: "Preparar Campo",
                description: "Preparar Campo"
            },
            {
                id: "6adc442e-27ac-4ea0-9d50-c254a01c507f",
                typeId: "9303ce99-f32b-47e7-99b8-d233e17e21fb",
                value: "Disponible",
                description: "Disponible"
            },
            {
                id: "322bd6a7-ac69-46e2-8fdd-720a187af3c6",
                typeId: "9303ce99-f32b-47e7-99b8-d233e17e21fb",
                value: "Operativo",
                description: "Operativo"
            },
            {
                id: "df866346-4a16-4aa9-86f9-2f83c8599ca7",
                typeId: "e8416b20-b71b-4025-b67a-375188f48353",
                value: "Cerrar",
                description: "Cerrar"
            },
            {
                id: "76f5245a-adee-41f6-8b00-48025705bb5e",
                typeId: "e8416b20-b71b-4025-b67a-375188f48353",
                value: "Cambio de barra",
                description: "Cambio de barra"
            },
            {
                id: "0d30900e-b6aa-4e9a-a242-2643ac29ca5e",
                typeId: "e0f66166-36fb-48c0-a264-6b1b2f0c4dfe",
                value: "Verificación",
                description: "Verificación"
            }, 
            {
                id: "2fa2bee7-1338-48c4-a170-3ce876abc9c7",
                typeId: "9303ce99-f32b-47e7-99b8-d233e17e21fb",
                value: "Cambio disponibilidad",
                description: "Cambio disponibilidad"
            },
            {
                id: "875803bf-ef39-7f65-e82a-9e5328b3d5c3",
                typeId: "e8416b20-b71b-4025-b67a-375188f48353",
                value: "Gen MAX",
                description: "Gen MAX"
            },
            {
                id : "8925bb64-54ae-13f6-0058-53cea972e8c5",
                typeId : "e8416b20-b71b-4025-b67a-375188f48353",
                value : "Gen MIN",
                description : "Gen MIN"
            },
            {
                id: "76f5245a-adee-41f6-8b00-48025705bb5e",
                typeId: "e8416b20-b71b-4025-b67a-375188f48353",
                value: "Cambio de barra",
                description: "Cambio de barra"
            }
        ],
        actionsTemporary: [
            {
                id: "f1871341-78e5-40e0-b3ae-ac80c2c32916",
                typeId: "e8416b20-b71b-4025-b67a-375188f48353",
                value: "Abrir",
                description: "Abrir"
            },
            {
                id: "2708dafa-440f-44be-9455-4af1ad397993",
                typeId: "e0f66166-36fb-48c0-a264-6b1b2f0c4dfe",
                value: "Despejar Campo",
                description: "Despejar Campo"
            },
            {
                id: "8ca5131a-b1c1-4365-b0cf-0b511930e0d8",
                typeId: "e0f66166-36fb-48c0-a264-6b1b2f0c4dfe",
                value: "Aterrizar",
                description: "Aterrizar"
            },
            {
                id: "c706edba-da80-4e40-ba77-977e47143e4a",
                typeId: "9303ce99-f32b-47e7-99b8-d233e17e21fb",
                value: "Indisponible",
                description: "Indisponible"
            },
            {
                id: "2fa2bee7-1338-48c4-a170-3ce876abc9c7",
                typeId: "9303ce99-f32b-47e7-99b8-d233e17e21fb",
                value: "Cambio disponibilidad",
                description: "Cambio disponibilidad"
            },
            {
                id: "e40cd6ed-50a4-4163-9a51-77f67d67ef47",
                typeId: "e0f66166-36fb-48c0-a264-6b1b2f0c4dfe",
                value: "Levantar Tierra",
                description: "Levantar Tierra"
            },
            {
                id: "fe0e1fda-ec94-4690-be63-988f70cda139",
                typeId: "e0f66166-36fb-48c0-a264-6b1b2f0c4dfe",
                value: "Preparar Campo",
                description: "Preparar Campo"
            },
            {
                id: "6adc442e-27ac-4ea0-9d50-c254a01c507f",
                typeId: "9303ce99-f32b-47e7-99b8-d233e17e21fb",
                value: "Disponible",
                description: "Disponible"
            },
            {
                id: "df866346-4a16-4aa9-86f9-2f83c8599ca7",
                typeId: "e8416b20-b71b-4025-b67a-375188f48353",
                value: "Cerrar",
                description: "Cerrar"
            },
            {
                id: "875803bf-ef39-7f65-e82a-9e5328b3d5c3",
                typeId: "e8416b20-b71b-4025-b67a-375188f48353",
                value: "Gen MAX",
                description: "Gen MAX"
            },
            {
                id : "8925bb64-54ae-13f6-0058-53cea972e8c5",
                typeId : "e8416b20-b71b-4025-b67a-375188f48353",
                value : "Gen MIN",
                description : "Gen MIN"
            },
            {
                id: "76f5245a-adee-41f6-8b00-48025705bb5e",
                typeId: "e8416b20-b71b-4025-b67a-375188f48353",
                value: "Cambio de barra",
                description: "Cambio de barra"
            },
            {
                id: "0463fa16-9e5d-4cc7-a693-ed0919515cbe",
                typeId: "88c69da7-7be0-40a1-ad50-489b3c113ca3",
                value: "Habilitar",
                description: "Habilitar"
            },
            {
                id: "56456739-b252-42cc-9682-f770ace7126d",
                typeId: "88c69da7-7be0-40a1-ad50-489b3c113ca3",
                value: "Deshabilitar",
                description: "Deshabilitar"
            },
            {
                id: "e5cbce05-95b8-408a-bc69-5f630a1f1907",
                typeId: "e8416b20-b71b-4025-b67a-375188f48353",
                value: "Inicio DNA",
                description: "Inicio DNA"
            },
            {
                id: "23e99f1a-739b-489c-8082-fdc30a7c1173",
                typeId: "e8416b20-b71b-4025-b67a-375188f48353",
                value: "Finaliza DNA",
                description: "Finaliza DNA"
            }
            
        ],
        actionShot: {
            id: "87e90e50-a912-4e3d-967d-001b3cf5f9fe",
            typeId: "e8416b20-b71b-4025-b67a-375188f48353",
            value: "Disparo",
            description: "Disparo"
        },
        matrixTypeActions: [{
            name: 'Acciones Cambio Estado',
            shortName: 'Estado',
            order: 4,
            id: '9303ce99-f32b-47e7-99b8-d233e17e21fb'
        },
        {
            name: 'Acciones Cambio Operativo',
            shortName: 'Operativas',
            order: 1,
            id: 'e8416b20-b71b-4025-b67a-375188f48353'
        },
        {
            name: 'Acciones Control PVQ',
            shortName: 'Op. PVQ',
            order: 2,
            id: '9df1d971-dbb3-4d25-8eaf-50aec928ef42'
        },
        {
            name: 'Acciones Medida de Seguridad',
            shortName: 'Seguridad',
            order: 5,
            id: 'e0f66166-36fb-48c0-a264-6b1b2f0c4dfe'
        },
        {
            name: 'Acciones Protección',
            shortName: 'Op. Protecciones',
            order: 3,
            id: '6f1692fe-0885-4a23-8f21-97a77230d6ff'
        },
        {
            name: 'Acciones Tipo Consignación',
            shortName: 'Consignación',
            order: 6,
            id: '7d22d046-2880-4475-b738-5b339b8c9550'
        }
        ],
        default_Value_Panel: {
            defaultValueEvent: '50dc77df-6f0e-444f-a223-fef8f3de3614',
            defaultValueManeuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
            defaultValueTypical: null
        },
        aditional_Fields_DefaultValue: [{
            description: 'Inicia Consignación',
            defaultValue: '83a4d5b0-1797-46f1-ab84-d1bedb988a70'
        },
        {
            description: 'Inicio Riesgo de Disparo Simple',
            defaultValue: '83a4d5b0-1797-46f1-ab84-d1bedb988a70'
        },
        {
            description: 'Inicio Riesgo de Disparo Múltiple',
            defaultValue: '83a4d5b0-1797-46f1-ab84-d1bedb988a70'
        },
        {
            description: 'Inicia Trabajos en campo',
            defaultValue: '83a4d5b0-1797-46f1-ab84-d1bedb988a70'
        },
        {
            description: 'Indisponible',
            defaultValue: 'c24455a0-c863-4cd8-a495-b53d3708f909',
            defaultValueEvent: '50dc77df-6f0e-444f-a223-fef8f3de3614',
            defaultValueManeuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
            defaultValueTypical: null
        },
        {
            description: 'Disponible',
            defaultValue: null,
            defaultValueEvent: '50dc77df-6f0e-444f-a223-fef8f3de3614',
            defaultValueManeuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
            defaultValueTypical: null
        },
        {
            description: 'Finaliza No Operativo',
            defaultValue: null,
            defaultValueEvent: '50dc77df-6f0e-444f-a223-fef8f3de3614',
            defaultValueManeuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
            defaultValueTypical: null
        },
        {
            description: 'Cambio de disponibilidad',
            defaultValue: 'c24455a0-c863-4cd8-a495-b53d3708f909',
            defaultValueEvent: '50dc77df-6f0e-444f-a223-fef8f3de3614',
            defaultValueManeuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
            defaultValueTypical: null
        },
        {
            description: 'Finaliza Cambio de disponibilidad',
            defaultValue: null,
            defaultValueEvent: '50dc77df-6f0e-444f-a223-fef8f3de3614',
            defaultValueManeuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
            defaultValueTypical: null
        },
        {
            description: 'Finaliza No Operativo',
            defaultValue: null,
            defaultValueEvent: '50dc77df-6f0e-444f-a223-fef8f3de3614',
            defaultValueManeuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
            defaultValueTypical: null
        },
        {
            description: 'No Operativo',
            defaultValue: null,
            defaultValueEvent: '50dc77df-6f0e-444f-a223-fef8f3de3614',
            defaultValueManeuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
            defaultValueTypical: null
        },
        {
            description: 'Nueva Disponibilidad',
            defaultValue: 0
        },
        {
            description: 'Ejecución Suspendida',
            defaultValue: null
        },
        {
            description: 'Aterrizar Equipo',
            defaultValue: null,
            defaultValueEvent: '50dc77df-6f0e-444f-a223-fef8f3de3614',
            defaultValueManeuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
            defaultValueTypical: null
        },
        {
            description: 'Preparar Campo',
            defaultValue: null,
            defaultValueEvent: '50dc77df-6f0e-444f-a223-fef8f3de3614',
            defaultValueManeuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
            defaultValueTypical: null
        },
        {
            description: 'Levantar Tierra',
            defaultValue: null,
            defaultValueEvent: '50dc77df-6f0e-444f-a223-fef8f3de3614',
            defaultValueManeuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
            defaultValueTypical: null
        },
        {
            description: 'Levantar Medidas de Seguridad',
            defaultValue: null,
            defaultValueEvent: '50dc77df-6f0e-444f-a223-fef8f3de3614',
            defaultValueManeuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
            defaultValueTypical: null
        },
        {
            description: 'Tomar Medidas de Seguridad',
            defaultValue: null,
            defaultValueEvent: '50dc77df-6f0e-444f-a223-fef8f3de3614',
            defaultValueManeuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
            defaultValueTypical: null
        },
        {
            description: 'Subir reactivos',
            defaultValue: null,
            defaultValueEvent: '50dc77df-6f0e-444f-a223-fef8f3de3614',
            defaultValueManeuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
            defaultValueTypical: null
        },
        {
            description: 'Bajar reactivos',
            defaultValue: null,
            defaultValueEvent: '50dc77df-6f0e-444f-a223-fef8f3de3614',
            defaultValueManeuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
            defaultValueTypical: null
        },
        {
            description: 'Bajar Potencia Activa',
            defaultValue: null,
            defaultValueEvent: '50dc77df-6f0e-444f-a223-fef8f3de3614',
            defaultValueManeuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
            defaultValueTypical: null
        },
        {
            description: 'Abrir',
            defaultValue: null,
            defaultValueEvent: '50dc77df-6f0e-444f-a223-fef8f3de3614',
            defaultValueManeuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
            defaultValueTypical: null
        },
        {
            description: 'Cerrar',
            defaultValue: null,
            defaultValueEvent: '50dc77df-6f0e-444f-a223-fef8f3de3614',
            defaultValueManeuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
            defaultValueTypical: null
        },
        {
            description: 'Finaliza cambio de disponibilidad',
            defaultValue: null,
            defaultValueEvent: '50dc77df-6f0e-444f-a223-fef8f3de3614',
            defaultValueManeuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
            defaultValueTypical: null
        },
        {
            description: 'Deshabilitar',
            defaultValue: null,
        },
        {
            description: 'Despejar Campo',
            defaultValue: null,
            defaultValueEvent: '50dc77df-6f0e-444f-a223-fef8f3de3614',
            defaultValueManeuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
            defaultValueTypical: null
        },
        {
            description: 'Aterrizar Equipo',
            defaultValue: null,
        },
        {
            description: 'Tomar Medidas de Seguridad',
            defaultValue: null,
        },
        {
            description: 'Subir set-point de voltaje',
            defaultValue: null,
            defaultValueEvent: '50dc77df-6f0e-444f-a223-fef8f3de3614',
            defaultValueManeuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
            defaultValueTypical: null
        },
        {
            description: 'Bajar set-point de voltaje',
            defaultValue: null,
            defaultValueEvent: '50dc77df-6f0e-444f-a223-fef8f3de3614',
            defaultValueManeuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
            defaultValueTypical: null
        },
        {
            description: 'Bajar set-point de voltaje',
            defaultValue: null,
            defaultValueEvent: '50dc77df-6f0e-444f-a223-fef8f3de3614',
            defaultValueManeuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
            defaultValueTypical: null
        },
        {
            description: 'Subir TAP',
            defaultValue: null,
            defaultValueEvent: '50dc77df-6f0e-444f-a223-fef8f3de3614',
            defaultValueManeuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
            defaultValueTypical: null
        },
        {
            description: 'Bajar TAP',
            defaultValue: null,
            defaultValueEvent: '50dc77df-6f0e-444f-a223-fef8f3de3614',
            defaultValueManeuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
            defaultValueTypical: null
        },
        {
            description: 'Subir Potencia Activa',
            defaultValue: null,
            defaultValueEvent: '50dc77df-6f0e-444f-a223-fef8f3de3614',
            defaultValueManeuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
            defaultValueTypical: null
        },
        {
            description: 'Sincronizar Unidades',
            defaultValue: null,
        },
        {
            description: 'Cambio de barra',
            defaultValue: null,
        },
        {
            description: 'CONTROL VQ',
            defaultValue: null,
        },
        {
            description: 'Teleprotecciones',
            defaultValue: null,
        },
        {
            description: 'Inicio DNA',
            defaultValue: null,
        },
        ],
        ////////////////////////////////////////////////////////////////////////
        causaCambioOperativo: 'Causa Cambio Operativo Maniobra',
        consignacionAsociada: 'Consignación Asociada',
        consignacion: 'Consignación',
        equipoCausante: {
            description: 'Equipo Causante',
            label: 'Elemento Indisponible',
            id: 'a60d8e88-feda-4bee-b7a3-a7e212ec40ad'
        },
        cambioDisponibilidad: {
            id: '2fa2bee7-1338-48c4-a170-3ce876abc9c7',
            description: 'Cambio de disponibilidad',
            name: 'NewAvailability'
        },
        indisponible: {
            id: 'c706edba-da80-4e40-ba77-977e47143e4a',
            description: 'Indisponible',
            name: 'Indisponible'
        },
        statusAuthorizationSome: "672093d9-b0dc-44aa-80b8-7559694ede86",
        statusAuthorizationNeither: "215b6ae6-e38e-4c1b-966d-67cb3b966600",
        statusAuthorizationAll: "b3cbd49b-90f8-430b-bb47-854e95ea3102",
        relativoAgente: {
            id: 'd8494177-e770-4dc7-8ef3-9042a26a8ead',
            value: 'Relativo al agente'
        }
    },

    fieldsTypeNumber: [
        { name: "Disponibilidad" },
        { name: "ValorMW" },
        { name: "ValorMVAR" },
        { name: "ValorkV" },
        { name: "Valor" },
        { name: "DNA[MWh]" }
    ],

    eventCategories: [
        { id: "453ef0b1-27a0-4fd1-931c-b13f97f89de0", description: "Causa Evento-Cableado secundario AC o DC" },
        { id: "0d022c12-5126-4738-9813-fb7e5fa5c0a6", description: "Causa Evento-Cuerpos, objetos extraños y atentados" },
        { id: "ece5491b-2a6e-45cc-b59a-725049efb5e3", description: "Causa Evento-Equipos, accesorios e instalaciones de potencia" },
        { id: "b2753e45-3871-4a9d-bd99-7c4f8f57b020", description: "Causa Evento-Fenomenos naturales" },
        { id: "1fa575cb-4994-4b2a-bbe8-4581d20c250c", description: "Causa Evento-Humanos" },
        { id: "1b9f75bd-9533-4892-8d53-7bf56525419b", description: "Causa Evento-Medio ambiente" },
        { id: "611b26d7-4a15-4fe5-aa89-0f7f4b468329", description: "Causa Evento-Origen no forzado" },
        { id: "96b577f1-25ea-40cd-8516-c6d3a34f7cb8", description: "Causa Evento-Otros" },
        { id: "bfcdf803-be2e-4761-b1bf-cbf4569af39d", description: "Causa Evento-Sistema electrico de potencia" },
        { id: "876e5122-46fd-4bb5-ac79-c8586150f28e", description: "Causa Evento-Sistemas secundarios, proteccion, teleproteccion y control" }
    ],

    eventClasificationCND: [
        { id: 'e60b93c1-dd16-41bc-884f-183561e0d7f7' },
        { id: '17513abb-c58e-4004-a8f3-eb46b966b6bd' },
        { id: 'bfd8329a-115f-4a3f-9c31-9380f6cea1ad' },
        { id: 'bc8cc560-8961-4554-9219-c0b881f98303' },
        { id: 'cba2db6b-e8e5-48b8-b8de-5017533609aa' },
        { id: 'd0141075-89da-4c4e-a8d1-3db948ad20df' },
        { id: 'e8ae4b30-bf67-424e-9e06-231e212ec40c' }
    ],

    actionsWithFieldsValue: {
        subirPotenciaActiva: 'c6725cf4-7fc8-4242-aecd-b0859062a05f0',
        bajarPotenciaActiva: 'f1043dc9-805f-4b53-845d-f4582047fd50',
        subirReactivos: 'de6b71b3-7247-46c2-8f1b-5001660a7d83',
        bajarReactivos: '6a2b34a5-7690-4dc4-8d55-5d2e06d4ed62',
        subirSetPointVoltaje: '6b9a8c45-292d-4352-9431-fc362147072e',
        bajarSetPointVoltaje: 'a02085f7-1567-409a-a9ed-4c1fe57977eb',
        subirTap: '343e9f0f-8ff6-4fba-a100-8934ba1967f1',
        bajarTap: 'f0c2fb03-5737-4e7e-ae05-0117195e557a'
    },

    statusClassFlow: [
        { status: "Creada", className: "maneuver-create" },
        { status: "Aprobada", className: "maneuver-approved" },
        { status: "Solicitada", className: "maneuver-solicitada" },
        { status: "En Ejecución", className: "maneuver-inaction" },
        { status: "Cancelada", className: "maneuver-canceled" },
        { status: "Finalizada", className: "maneuver-finished" },
        { status: "Validada", className: "maneuver-validated" }
    ],

    associateConsignmentForAction: [
        {
            value: 'Inicia Trabajos en campo',
            id: 'd5918fdd-b954-496d-b931-4de88f052fc6'
        },
        {
            value: 'Inicio Riesgo de Disparo Simple',
            id: '5ef0ea69-6adf-41b3-a8bc-1b64371a4c3e'
        },
        {
            value: 'Ejecución Suspendida',
            id: 'bf6f1fd8-c320-4a29-aada-3d1453d1c980'
        },
        {
            value: 'Inicio Riesgo de Disparo Múltiple',
            id: 'd5f5e03d-b7dc-4bb7-9036-80fff24eec42'
        },
        {
            value: 'Inicia Consignación',
            id: '3441aece-998d-400d-aefd-88589dfa8e8d'
        }
    ],

    nuevaDisponibilidad: {
        description: 'Nueva Disponibilidad',
        value: 0
    },

    aprobadaStatusConsingment: 'Aprobada',
    enEjecucionStatusConsingment: 'EnEjecucion',

    statusScheduledFlow: {
        creada: 'Creada',
        cancelada: 'Cancelada',
        solicitada: 'Solicitada'
    },

    actionsWithoutCNDInstruction: [
        {
            value: 'indisponible',
            id: 'c706edba-da80-4e40-ba77-977e47143e4a',
        },
        {
            value: 'cambioDisponibilidad',
            id: '2fa2bee7-1338-48c4-a170-3ce876abc9c7',
        },
        {
            value: 'noOperativo',
            id: 'a60d8e88-feda-4bee-b7a3-a7e212ec40ad',
        }],

    ce: '9303ce99-f32b-47e7-99b8-d233e17e21fb',
    co: 'e8416b20-b71b-4025-b67a-375188f48353',
    ms: 'e0f66166-36fb-48c0-a264-6b1b2f0c4dfe',
    c: '7d22d046-2880-4475-b738-5b339b8c9550',
    pvq: '9df1d971-dbb3-4d25-8eaf-50aec928ef42',
    cop: '6f1692fe-0885-4a23-8f21-97a77230d6ff',
    verification_action: '0d30900e-b6aa-4e9a-a242-2643ac29ca5e',
    initialStatusTemplate: 'ac652d90-474a-49c2-ac66-70d158202f25',
    event: '50dc77df-6f0e-444f-a223-fef8f3de3614',
    maneuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
    cndInstruction: '87da577c-0006-4e38-a4f4-dcbfa64aee89',

    FlowType: {
        programada: '52439E58-84BB-437E-A463-2D533F645345',
        operativa: '6B09A971-3403-4E85-A131-74EBFF7B6BA9',
        restablecimiento: 'D7ACE845-4D6C-4631-B759-80446A29643F'
    },

    defaultCauseConsingment: 'F7CCB7BF-A9BB-400E-A5D0-3E9661CAA8F3',
    defaultCauseAffectation: 'EA4F8B43-32FA-4268-8D95-C5B4EA5C3B6E',
    defaultCauseAffectationId: 'ea4f8b43-32fa-4268-8d95-c5b4ea5c3b6e',
    defaultstatusCauseConsignment: 'f7ccb7bf-a9bb-400e-a5d0-3e9661caa8f3',
    statusConsignmentWithRealStartDate: 'EnEjecucion',
    statusConsignmentWithRealEndDate: 'Ejecutada',
    db: 'maneuverDb',
    collections_maneuvers: "Matrices Maniobras",
    cambioDisponibilidad: '2fa2bee7-1338-48c4-a170-3ce876abc9c7',
    finalizaCambioDisponibilidad: 'f695f1d9-fccd-43b2-833c-e0d802ff31d0',
    indisponible: 'c706edba-da80-4e40-ba77-977e47143e4a',
    eventCause: '50dc77df-6f0e-444f-a223-fef8f3de3614',
    cancelledStatus: 'a7a2b3ab-4921-47c2-8b31-2adab78d960e',
    approved: '8ffeeb36-49d5-4345-8240-bfa85c70fc78',
    inaction: '82dd8017-f5cf-44da-af5a-bf5ea3a1decf',
    requested: 'fcb0587e-e04a-4ee5-b7c4-de9caa2dbd35',
    finished: '224b989e-3eec-4c2b-9178-548ec15b60dd',
    validated: '6f1adb05-b5f0-4b4b-91f6-b2ecfd0e58b3',
    created: 'ac652d90-474a-49c2-ac66-70d158202f25',
    dateFiledType: "be49864b-b0b1-465b-9278-3b670ff4ad35",
    listFieldType: "6059f523-79d6-408c-9801-59ede4c5c009",
    numberFieldType: "c52bd327-8526-47f3-8178-8e5b2818cbe6",
    textFieldType: "f5366d9f-514c-459e-9cbd-e44ede3aa9f4",
    rolEditFlow: 'coordinador',
    xmId: 'CND',
    instructionTime: '3C3B72C7-0688-4FCD-8C5B-71C9D6141F22',
    ocurrrenceTime: 'E43CA36E-FC82-4F19-9104-8CB2FED4642F',
    confirmationTime: 'AB9FD002-4050-4AE9-BB8B-FDED963CB367',
    creado: '47c1e6db-6432-4f07-a415-933094b8fb25',
    canceladaId: '963d6fa7-9cc8-48dd-9032-d1c4e641e5ee',
    noOperativo: 'a60d8e88-feda-4bee-b7a3-a7e212ec40ad',
    operativo: '322bd6a7-ac69-46e2-8fdd-720a187af3c6',

    typesEventManeuvers: [
        { id: '47c1e6db-6432-4f07-a415-933094b8fb25', value: 'Creado', description: 'Creado' },
        { id: 'eca63cb3-0f3d-43b8-a388-8851766ceef6', value: 'En ejecución', description: 'En ejecución' },
        { id: 'b955f523-d83d-476c-a165-a3c31e838f4a', value: 'Finalizado', description: 'Finalizado' },
    ],

    typesEvent: [
        { id: '4d66f919-f674-40c8-acc7-3073330f8179', value: 'Maniobra operativa', description: 'Maniobra operativa' },
        { id: 'cbd7008e-f86f-47fb-94ce-aa086b3b7f1e', value: 'Evento red de transporte', description: 'Evento red de transporte' },
        { id: '856f1c06-97ab-4379-82a0-3548aefc0516', value: 'Reporte DNA', description: 'Reporte DNA' },
        { id: 'd6aaa7ed-948f-4c77-b7ad-142bdbab2e02', value: 'Reporte frecuencias', description: 'Reporte frecuencias' },
        { id: 'e1899840-00b9-43e0-b2b1-4940ceb48a40', value: 'Reporte tensión', description: 'Reporte tensión' }
    ],

    statusEvent: [
        { id: '4d66f919-f674-40c8-acc7-3073330f8179', value: 'Maniobra operativa', description: 'Maniobra operativa' },
        { id: 'cbd7008e-f86f-47fb-94ce-aa086b3b7f1e', value: 'Evento red de transporte', description: 'Evento red de transporte' },
        { id: '856f1c06-97ab-4379-82a0-3548aefc0516', value: 'Reporte DNA', description: 'Reporte DNA' },
        { id: 'd6aaa7ed-948f-4c77-b7ad-142bdbab2e02', value: 'Reporte frecuencias', description: 'Reporte frecuencias' },
        { id: 'e1899840-00b9-43e0-b2b1-4940ceb48a40', value: 'Reporte tensión', description: 'Reporte tensión' }
    ],

    typesNewEvent: [
        { id: 'cbd7008e-f86f-47fb-94ce-aa086b3b7f1e', value: 'Evento red de transporte', description: 'Evento red de transporte' },
        { id: '4d66f919-f674-40c8-acc7-3073330f8179', value: 'Maniobra operativa', description: 'Maniobra operativa' },
    ],

    yesNotList: [
        { id: "si", value: "Si", description: true },
        { id: "no", value: "No", description: false }
    ],

    statusAction: {
        creada: "6e8b871a-df99-4ef3-840f-1647f23a1ac5",
        aprobada: "3b606bb9-8edd-408d-89ff-4995699241c6",
        ejecutada: "15c3b334-50d9-4add-bdea-ce5563814cf3"
    },

    /*tiempo en minutos que debe ser restado de la fecha de inicio programada de una secuencia de maniobra para mostrar alerta de inicio o 
    retraso y ademas se crean los parametros de tiempos para el calculo de los estados de las maniobras en el panel dashboard.*/
    timeManeuverSecuence: 5,
    veryCloseToRunning: 10,
    nextToRun: 30,
    delayed: 3,

    //valor para generar scroll a partir de la 10 acción ingresada o ejecutada
    valueIndexScroll: 9,

    actionOriginPanelIdEvents: '4278ab3c-2de6-40c6-b46d-b7a218126be5',
    actionOriginPanelIdConsignments: '286150a3-bb6d-47b3-806b-59978eda3d31',
    actionOriginPanelIdVoltageControl: '61729763-ae41-480c-8573-fd3bec3e05cc',
    actionOriginPanelIdHistorical: '87c93011-6247-4a16-862f-4f8fd4cad547',
    actionOriginPanelIdTypicals: '00df3b6d-6779-46f5-a781-e92149ed7568',
    actionOriginPanelIdGeneration: 'e23cc7d8-89e7-48d4-6da1-08d91f0e6f83',

    permissions: {
        "CARGAR_IMPACTO_OPERATIVO": "CARGAR IMPACTO OPERATIVO",
        "VER_MODULO_CONTROL_DE_EJECUCIONES": "VER MODULO CONTROL DE EJECUCIONES",
        "CARGAR_ARCHIVO_RECELE": "CARGAR ARCHIVO RECELE",
        "AGRUPAR_CONSIGNACIONES": "AGRUPAR CONSIGNACIONES",
        "REGISTRAR_FECHAS_REALES": "REGISTRAR FECHAS REALES",
        "REGISTRAR_FECHAS_REALES_AGENTE": "REGISTRAR FECHAS REALES AGENTE",
        "ASIGNAR_GRUPO": "ASIGNAR GRUPO",
        "MODIFICAR_ESTADO_CONSIGNACION": "MODIFICAR ESTADO CONSIGNACION",
        "CREAR_MANIOBRA": "CREAR MANIOBRA",
        "CREAR_MANIOBRA_APROBADA": "CREAR MANIOBRA APROBADA",
        "INGRESAR_SECUENCIA_MANIOBRA": "INGRESAR SECUENCIA MANIOBRA",
        "MODIFICAR_FECHA_CONSULTA": "MODIFICAR FECHA CONSULTA",
        "MODIFICAR_ESTADOS_CONSULTA": "MODIFICAR ESTADOS CONSULTA",
        "MODIFICAR_CODIGO_CONSULTA": "MODIFICAR CODIGO CONSULTA",
        "BUSCAR_POR_FECHA": "BUSCAR POR FECHA",
        "BUSCAR_CONSIGNACION_BD": "BUSCAR CONSIGNACION BD",
        "EXPORTAR_EXCEL": "EXPORTAR EXCEL",
        "OCULTAR_AFECTACIONES": "OCULTAR AFECTACIONES",
        "VER_RECELE": "VER RECELE",
        "VER_GRID": "VER GRID",
        "DETALLE_CONSIGNACIONES": "DETALLE CONSIGNACIONES",
        "EDITAR_MANIOBRA": "EDITAR MANIOBRA",
        "EDITAR_DRAGANDDROP": "EDITAR DRAGANDDROP",
        "EDITAR_AUTORIZACION_GRID": "EDITAR AUTORIZACION GRID",
        "EDITAR_TIEMPOS_EN_ACCION": "EDITAR TIEMPOS EN ACCION",
        "EDICION_AUTOMATICA_MANIOBRA": "EDICION AUTOMATICA MANIOBRA",
        "MANEUVER_MODIFICAR_FECHA_INICIAL": "MANEUVER MODIFICAR FECHA INICIAL",
        "MANEUVER_MODIFICAR_FECHA_FINAL": "MANEUVER MODIFICAR FECHA FINAL",
        "MANEUVER_INGRESAR_DESCRIPCION": "MANEUVER INGRESAR DESCRIPCION",
        "MANEUVER_MODIFICAR_ESTADO": "MANEUVER MODIFICAR ESTADO",
        "MANEUVER_GUARDAR": "MANEUVER GUARDAR",
        "MANEUVER_CANCELAR": "MANEUVER CANCELAR",
        "MANEUVER_EDITAR": "MANEUVER EDITAR",
        "MANEUVER_ELIMINAR": "MANEUVER ELIMINAR",
        "MANEUVER_VOLVER": "MANEUVER VOLVER",
        "MANEUVER_EDITAR_NOTA_VERIFICACION": "MANEUVER EDITAR NOTA VERIFICACION",
        "MANEUVER_VER_CONSIGNACIONES_ASOCIADAS": "MANEUVER VER CONSIGNACIONES ASOCIADAS",
        "MANEUVER_VER_ACCIONES": "MANEUVER VER ACCIONES",
        "MANEUVER_PREAUTORIZAR": "MANEUVER PREAUTORIZAR",
        "MANEUVER_HABILITAR_TIEMPOS": "MANEUVER HABILITAR TIEMPOS",
        "MANEUVER_OCULTAR_MOSTRAR_ACCIONES": "MANEUVER OCULTAR MOSTRAR ACCIONES",
        "MANEUVER_VER_OPCIONES": "MANEUVER VER OPCIONES",
        "MANEUVER_MANIPULAR_ELEMENTOS_ASOCIADOS": "MANEUVER MANIPULAR ELEMENTOS ASOCIADOS",
        "MANEUVER_EDITAR_FLUJOS_DE_MANIOBRA": "MANEUVER EDITAR FLUJOS DE MANIOBRA",
        "MANEUVER_AGREGAR_ACCIONES": "MANEUVER AGREGAR ACCIONES",
        "MANEUVER_EDITAR_TIEMPO_INICIO_ACCION": "MANEUVER EDITAR TIEMPO INICIO ACCION",
        "MANEUVER_EDITAR_EQUIPO": "MANEUVER EDITAR EQUIPO",
        "MANEUVER_EDITAR_ACCION": "MANEUVER EDITAR ACCION",
        "MANEUVER_EDITAR_DETALLE_ACCION": "MANEUVER EDITAR DETALLE ACCION",
        "MANEUVER_OCULTAR_ACCION": "MANEUVER OCULTAR ACCION",
        "MANEUVER_CLONAR_ACCION": "MANEUVER CLONAR ACCION",
        "MANEUVER_ASOCIAR_TIEMPOS": "MANEUVER ASOCIAR TIEMPOS",
        "MANEUVER_EDITAR_TIEMPOS": "MANEUVER EDITAR TIEMPOS",
        "MANEUVER_ELIMINAR_ACCION": "MANEUVER ELIMINAR ACCION",
        "MANEUVER_BLOQUEAR_ACCION": "MANEUVER BLOQUEAR ACCION",
        "MANEUVER_PREAUTORIZAR_ACCION": "MANEUVER PREAUTORIZAR ACCION",
        "MANEUVER_TIEMPO_INSTRUCCION": "MANEUVER TIEMPO INSTRUCCION",
        "MANEUVER_TIEMPO_OCURRENCIA": "MANEUVER TIEMPO OCURRENCIA",
        "MANEUVER_TIEMPO_CONFIRMACION": "MANEUVER TIEMPO CONFIRMACION",
        "MANEUVER_CONFIRMAR_INSTRUCCION": "MANEUVER CONFIRMAR INSTRUCCION",
        "MANEUVER_CONFIRMAR_OCURRENCIA": "MANEUVER CONFIRMAR OCURRENCIA",
        "MANEUVER_CONFIRMAR_CONFIRMACION": "MANEUVER CONFIRMAR CONFIRMACION",
        "MANEUVER_MODIFICAR_FECHA_INICIAL_AGENTE": "MANEUVER MODIFICAR FECHA INICIAL AGENTE",
        "MANEUVER_MODIFICAR_FECHA_FINAL_AGENTE": "MANEUVER MODIFICAR FECHA FINAL AGENTE",
        "MANEUVER_INGRESAR_DESCRIPCION_AGENTE": "MANEUVER INGRESAR DESCRIPCION AGENTE",
        "MANEUVER_MODIFICAR_ESTADO_AGENTE": "MANEUVER MODIFICAR ESTADO AGENTE",
        "MANEUVER_GUARDAR_AGENTE": "MANEUVER GUARDAR AGENTE",
        "MANEUVER_CANCELAR_AGENTE": "MANEUVER CANCELAR AGENTE",
        "MANEUVER_ELIMINAR_AGENTE": "MANEUVER ELIMINAR AGENTE",
        "MANEUVER_AGREGAR_ACCIONES_AGENTE": "MANEUVER AGREGAR ACCIONES AGENTE",
        "MANEUVER_EDITAR_TIEMPO_INICIO_ACCION_AGENTE": "MANEUVER EDITAR TIEMPO INICIO ACCION AGENTE",
        "MANEUVER_EDITAR_EQUIPO_AGENTE": "MANEUVER EDITAR EQUIPO AGENTE",
        "MANEUVER_EDITAR_ACCION_AGENTE": "MANEUVER EDITAR ACCION AGENTE",
        "MANEUVER_EDITAR_DETALLE_ACCION_AGENTE": "MANEUVER EDITAR DETALLE ACCION AGENTE",
        "MANEUVER_CLONAR_ACCION_AGENTE": "MANEUVER CLONAR ACCION AGENTE",
        "MANEUVER_ASOCIAR_TIEMPOS_AGENTE": "MANEUVER ASOCIAR TIEMPOS AGENTE",
        "MANEUVER_ELIMINAR_ACCION_AGENTE": "MANEUVER ELIMINAR ACCION AGENTE",
        "MANEUVER_BLOQUEAR_ACCION_AGENTE": "MANEUVER BLOQUEAR ACCION AGENTE",
        "MANEUVER_TIEMPO_OCURRENCIA_AGENTE": "MANEUVER TIEMPO OCURRENCIA AGENTE",
        "MANEUVER_TIEMPO_CONFIRMACION_AGENTE": "MANEUVER TIEMPO CONFIRMACION AGENTE",
        "MANEUVER_CONFIRMAR_INSTRUCCION_AGENTE": "MANEUVER CONFIRMAR INSTRUCCION AGENTE",
        "MANEUVER_EDITAR_TIEMPOS_AGENTE": "MANEUVER EDITAR TIEMPOS AGENTE",
        "MANEUVER_EDITAR_NOTA_VERIFICACION_AGENTE": "MANEUVER EDITAR NOTA VERIFICACION AGENTE",
        "VER_MODULO_EVENTOS": "VER MODULO EVENTOS",
        "EVENT_MODIFICAR_FECHA_CONSULTA": "EVENT MODIFICAR FECHA CONSULTA",
        "EVENT_VER_GRID": "EVENT VER GRID",
        "EVENT_CREAR_EVENTO": "EVENT CREAR EVENTO",
        "EVENT_EDITAR_EVENTO": "EVENT EDITAR EVENTO",
        "EVENT_BORRAR_EVENTO": "EVENT BORRAR EVENTO",
        "EVENT_CREAR_SECUENCIA_EVENTO": "EVENT CREAR SECUENCIA EVENTO",
        "EVENT_EDITAR_EVENTO_AGENTE": "EVENT EDITAR EVENTO AGENTE",
        "EVENT_BORRAR_EVENTO_AGENTE": "EVENT BORRAR EVENTO AGENTE",
        "EVENT_CREAR_SECUENCIA_EVENTO_AGENTE": "EVENT CREAR SECUENCIA EVENTO AGENTE",
        "VER_MODULO_CONTROL_VOLTAJE": "VER MODULO CONTROL VOLTAJE",
        "CV_VER_EQUIPOS_DISPONIBLES": "CV VER EQUIPOS DISPONIBLES",
        "CV_VER_ACCIONES_RECOMENDADAS": "CV VER ACCIONES RECOMENDADAS",
        "CV_FILTRAR_EQUIPOS_DISPONIBLES": "CV FILTRAR EQUIPOS DISPONIBLES",
        "CV_FILTRAR_GRID": "CV FILTRAR GRID",
        "CV_SELECCIONAR_ELEMENTOS_GRID": "CV SELECCIONAR ELEMENTOS GRID",
        "CV_AGREGAR_ELEMENTOS_GRID": "CV AGREGAR ELEMENTOS GRID",
        "CV_ELIMINAR_ELEMENTOS_GRID": "CV ELIMINAR ELEMENTOS GRID",
        "CV_CREAR_ACCION_DOBLECLICK_GRID": "CV CREAR ACCION DOBLECLICK GRID",
        "CV_CREAR_ACCION_ACCIONES_COMUNES": "CV CREAR ACCION ACCIONES COMUNES",
        "CV_EDITAR_ELEMENTO_ACCION": "CV EDITAR ELEMENTO ACCION",
        "CV_VER_PANEL_CONFIGURACION": "CV VER PANEL CONFIGURACION",
        "CV_DUPLICAR_ACCION": "CV DUPLICAR ACCION",
        "CV_ELIMINAR_ACCION": "CV ELIMINAR ACCION",
        "CV_EDITAR_TIEMPOS_ACCION": "CV EDITAR TIEMPOS ACCION",
        "CV_TIEMPO_INSTRUCCION": "CV TIEMPO INSTRUCCION",
        "CV_TIEMPO_OCURRENCIA": "CV TIEMPO OCURRENCIA",
        "CV_TIEMPO_CONFIRMACION": "CV TIEMPO CONFIRMACION",
        "CV_CONFIRMAR_INSTRUCCION": "CV CONFIRMAR INSTRUCCION",
        "CV_CONFIRMAR_OCURRENCIA": "CV CONFIRMAR OCURRENCIA",
        "CV_CONFIRMAR_CONFIRMACION": "CV CONFIRMAR CONFIRMACION",
        "CV_TIEMPO_OCURRENCIA_AGENTE": "CV TIEMPO OCURRENCIA AGENTE",
        "CV_TIEMPO_CONFIRMACION_AGENTE": "CV TIEMPO CONFIRMACION AGENTE",
        "CV_CONFIRMAR_INSTRUCCION_AGENTE": "CV CONFIRMAR INSTRUCCION AGENTE",
        "CV_REGISTRAR_CAMPO_VALOR": "CV REGISTRAR CAMPO VALOR",
        "CREAR_MANIOBRA_TIPICA": "CREAR MANIOBRA TIPICA",
        "EDITAR_MANIOBRA_TIPICA": "EDITAR MANIOBRA TIPICA",
        "ELIMINAR_MANIOBRA_TIPICA": "ELIMINAR MANIOBRA TIPICA",
        "EVM_CREAR_EVENTO_MAESTRO": "EVM CREAR EVENTO MAESTRO",
        "USUARIO_CND": "USUARIO CND",
        "MANEUVER_VALIDAR_ACCION": "MANEUVER VALIDAR ACCION",
        "CRUD_MODAL_SUSPENSIONES": "CRUD MODAL SUSPENSIONES",
        "EDITAR_BANDERA_DNA": "EDITAR BANDERA DNA",
        "EDITAR_BANDERA_DNA_NO_CND": "EDITAR BANDERA DNA NO CND",
        "AGREGAR_APERTURAS_CONTINUAS": "AGREGAR APERTURAS CONTINUAS",
        "EDITAR_MODAL_SUSPENSION": "EDITAR MODAL SUSPENSION",
        "AGREGAR_ARCHIVO_SUSPENSION_AGENTE": "AGREGAR ARCHIVO SUSPENSION AGENTE",
        "AGREGAR_ARCHIVO_SUSPENSION": "AGREGAR ARCHIVO SUSPENSION",
        "VER_MODAL_SUSPENSION": "VER MODAL SUSPENSION",
        "VER_MODAL_SUSPENSION_AGENTE_XM": "VER MODAL SUSPENSION AGENTE XM",
        "EDITAR_BANDERA_NPC": "EDITAR BANDERA NPC",
        "INICIAR_CONSIGNACIONES_AUTOMATICA": "INICIAR CONSIGNACIONES AUTOMATICA",
        HABILITAR_BOTONES_TABLA_EVENTOS_MANIOBRAS: 'HABILITAR BOTONES TABLA EVENTOS MANIOBRAS',
        PANEL_CONTROL_EJECUCIONES_CREAR_MANIOBRAS: 'PANEL CONTROL EJECUCIONES CREAR MANIOBRAS',
        PESTANA_SECUENCIA_PANEL_EVENTOS: 'PESTANA SECUENCIA PANEL EVENTOS',
        BOTONES_EVENTOS_NO_PROGRAMADO_TEMPORALES: 'BOTONES EVENTOS NO PROGRAMADO TEMPORALES',
        HABILITAR_BOTONES_TEMPORALES_EVENTOS: 'HABILITAR BOTONES TEMPORALES EVENTOS',
        MODAL_PANEL_EVENTOS_MANIOBRAS_EDICION: 'MODAL PANEL EVENTOS MANIOBRAS EDICION',
        CREAR_ACCIONES_MANIOBRAS_TIPICAS_PANEL_ADMIN: 'CREAR ACCIONES MANIOBRAS TIPICAS PANEL ADMIN',
        HABILITAR_PANEL_SECUENCIA_CNO: 'HABILITAR PANEL SECUENCIA CNO',
        EVENT_CREAR_EVENTO_MAESTRO: "EVENT CREAR EVENTO MAESTRO",
        EVENT_EDITAR_EVENTO_MAESTRO: "EVENT EDITAR EVENTO MAESTRO",
        EVENT_BORRAR_EVENTO_MAESTRO: "EVENT BORRAR EVENTO MAESTRO",
        EVENT_VALIDAR_EVENTO_MAESTRO: "EVENT VALIDAR EVENTO MAESTRO",
        EVENT_GENERAR_EVENTO_MAESTRO: "EVENT GENERAR EVENTO MAESTRO",
        EVENT_GENERAR_EVENTO_MAESTRO_SAEB: "EVENT GENERAR EVENTO MAESTRO SAEB",
        EVENT_VIGENCIA_EVENTO_MAESTRO: "EVENT VIGENCIA EVENTO MAESTRO",
        EVENT_CARGAR_ENS_EVENTO_MAESTRO: "EVENT CARGAR ENS EVENTO MAESTRO",
        AGREGAR_SEGUIMIENTO_CNO: "AGREGAR SEGUIMIENTO CNO",
        EDITAR_SEGUIMIENTO_CNO: "EDITAR SEGUIMIENTO CNO",
        ELIMINAR_SEGUIMIENTO_CNO: "ELIMINAR SEGUIMIENTO CNO",
        VISUALIZAR_SEGUIMIENTO_CNO: "VISUALIZAR SEGUIMIENTO CNO",
        GESTIONAR_TIEMPO_SEGUIMIENTO_CNO: "GESTIONAR TIEMPO SEGUIMIENTO CNO",
        VISUALIZAR_GESTIONAR_TIEMPO_SEGUIMIENTO_CNO: "VISUALIZAR GESTIONAR TIEMPO SEGUIMIENTO CNO"
    },
    colors: {
        confirmationColor: '#440099',
        instructionColor: '#999999',
    },
    panelActions: {
        'historical': 'Histórico',
        'consignments': 'Consignaciones',
        'events': 'Eventos',
        'voltage': 'Control voltaje'
    },

    receleCategoryCuts: 'CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)',
    receleCategoryGeneration: 'PLANTA /  MW / UNIDADES',
    receleCategoryTension: 'TENSIONES',
    receleCategoryTopology: 'RECONFIGURACIONES',
    receleCategoryTransferDna: 'TRASLADO DE CARGA - DEMANDA NO ANTENDIDA  (MW)',
    receleCategoryDna: 'DEMANDAS NO ATENDIDAS (MW)',

    statusEventInAction: 'eca63cb3-0f3d-43b8-a388-8851766ceef6',
    statusEventInCreated: '47c1e6db-6432-4f07-a415-933094b8fb25',

    consignmentState: {
        executed: 'Ejecutada',
        cancelled: 'Cancelada',
        reprogrammed: 'Reprogramada',
        inExecution: 'EnEjecucion',
        inExecutionSuspended: 'Ejecucion_Suspendida',
        cancelledId: '963d6fa7-9cc8-48dd-9032-d1c4e641e5ee',
        reprogrammedId: '3082e1c5-b7c1-4e8c-8552-5997a1d4f4e9',
        executedId: '0b54eae9-d24d-4a5b-9799-b0180cb7806a'
    },
    riesgoVidaHumana: 'b8c13d48-7057-4a2a-b211-b976f6e281a6',
    systemSTR: "Str",
    systemSTN: "Stn",
    subSystemField: 'Subsistema',
    thermalState: 'Estado térmico',
    recomendationMaintenceValue: "MANTENIMIENTOS",

    excludedClassificationForMaster: 'fbdf91e5-723a-497f-9d88-73c90401b83d',
    statusForEventMaster: { created: '47c1e6db-6432-4f07-a415-933094b8fb25', validated: 'edfb190f-c84e-4dd0-b42e-0d0d32cd6a8f' },
    causeTypeElementMaster: {
        eventInStn: "bcafd0ba-0795-4df3-aec1-6d7c1c19586f",
        eventInStr: "8c0c3a72-bdbd-486e-9df8-8d357876221a",
        eventInSdl: "f5de6a6f-19c8-4a37-856c-299848acb490",
        others: "98c506df-6703-4a49-9e56-5519ba868c68"
    },
    classificationsForSTNEvent: [
        "cba2db6b-e8e5-48b8-b8de-5017533609aa", "088d265a-b6db-4a0b-aec3-4c9305bfc3b4",
        "b233e378-9a53-49cd-beb4-bedec8b26548", "e8ae4b30-bf67-424e-9e06-231e212ec40c",
        "d0141075-89da-4c4e-a8d1-3db948ad20df", "ce972fc6-c075-4c34-aef1-afaee46908a2",
        "bfd8329a-115f-4a3f-9c31-9380f6cea1ad", "17513abb-c58e-4004-a8f3-eb46b966b6bd",
        "e60b93c1-dd16-41bc-884f-183561e0d7f7", "a6c41ee4-666c-42a5-b687-66903ca26f13"
    ],
    classificationsForSTREvent: [
        "b233e378-9a53-49cd-beb4-bedec8b26548", "cafa3cc9-d128-467b-a95f-323c9966d452",
        "1a23203f-8b7e-48da-b06a-b8d4ae9299de", "bc8cc560-8961-4554-9219-c0b881f98303",
        "ca25eaf8-bed6-455e-90a9-e4ff96bd379d", "fa22e224-6ea3-4669-b668-5e1204d04b2c",
        "cba2db6b-e8e5-48b8-b8de-5017533609aa", "d0141075-89da-4c4e-a8d1-3db948ad20df"
    ],
    classificationsForSDLAndOthers: [
        "b233e378-9a53-49cd-beb4-bedec8b26548", "cafa3cc9-d128-467b-a95f-323c9966d452",
        "e8ae4b30-bf67-424e-9e06-231e212ec40c", "d0141075-89da-4c4e-a8d1-3db948ad20df",
        "1bbf0923-c7bf-4c92-a460-efac9db05d9f"
    ],
    classificationsForActiveCheckCNO: [
        "17513abb-c58e-4004-a8f3-eb46b966b6bd", "e60b93c1-dd16-41bc-884f-183561e0d7f7",
        "bfd8329a-115f-4a3f-9c31-9380f6cea1ad", "088d265a-b6db-4a0b-aec3-4c9305bfc3b4",
        "cba2db6b-e8e5-48b8-b8de-5017533609aa", "e8ae4b30-bf67-424e-9e06-231e212ec40c",
        "d0141075-89da-4c4e-a8d1-3db948ad20df", "bc8cc560-8961-4554-9219-c0b881f98303",
        "cafa3cc9-d128-467b-a95f-323c9966d452", "1bbf0923-c7bf-4c92-a460-efac9db05d9f"
    ],

    flagsAuthorization: {
        preAuthorizationAll: 'Todas',
        preAuthorizationAllInfo: 'Todas Informadas',
        preAuthorizationSome: 'Algunas',
        preAuthorizationSomeInfo: 'Algunas Informadas',
        preAuthorizationNeither: 'Ninguna'
    },

    filtersAffectationsView: ["(RD)", "(SpVision)", "(TDC)"],

    statusCreated: "51B40E3F-7411-44A2-9A78-FB8272818DF5",
    statusApprobed: "01c287fe-b162-4b56-927d-da8d2e90f48f",
    statusFinished: "e02e7166-4326-47ea-ba3a-94cfc5066501",
    statusInForce: "05bf5348-904c-4945-a42d-20049fd557a7",

    methodsForLoadElementFile: [
        "validateName", "validateSystem", "validateEncapsulated", "validateTypeId",
        "validateCompany", "validateSubArea", "validateTensionSE",
        "validateSubstation", "validateSubSystem", "validateSubSystem", "validateSubSystem"
    ],

    errorsInElementFileByField: [
        {
            method: "validateName",
            errors: ["OK", "El nombre del elemento registrado ya existe", "El campo name es obligatorio", "El nombre del elemento debe ser menor a 100 caracteres"]
        },
        {
            method: "validateSystem",
            errors: ["OK", "El sistema registrado no existe", "El campo system es obligatorio"]
        },
        {
            method: "validateEncapsulated",
            errors: ["OK", "Solo es posible SI o NO", "El campo encapsulated es obligatorio"]
        },
        {
            method: "validateTypeId",
            errors: ["OK", "Solo es posible los tipos Derivación, BahiaOp, LineaOP y TransformadorOP", "El campo TypeId es obligatorio"]
        },
        {
            method: "validateCompany",
            errors: ["OK", "La compañía registrada no existe", "El campo companySName es obligatorio"]
        },
        {
            method: "validateSubArea",
            errors: ["OK", "La subarea registrada no existe", "El campo subarea es obligatorio"]
        },
        {
            method: "validateTensionSE",
            errors: ["OK", "La tensión debe ser numérica", "El campo TensionSE es obligatorio"]
        },
        {
            method: "validateSubstation",
            errors: ["OK", "La Subestación registrada no existe", "El campo substation es obligatorio"]
        },
        {
            method: "validateSubSystem",
            errors: ["OK", "El subsistema registrado no existe"]
        }
    ],

    systemsList: ["Demanda", "Otros Equipos", "Sdl", "Stn", "Str", "Generación"],
    qualitySchemeList: ["Stn", "Str", "Nulo"],
    typeIdList: ["Derivación", "BahiaOp", "LineaOP", "TransformadorOP"],
    typeAffectations: ["(AP)", "(RD)", "(CamBarra)", "(D)", "(DD)", "(DA)", "(DP)", "(OpeDeg)"],

    disabledPriorAuthorizeElementsTypes: {
        recurso: "Recurso",
        unidadEolica: "UnidadEolica",
        unidadSolar: "UnidadSolar",
        unidadTermica: "UnidadTermica",
        unidadHidraulica: "UnidadHidraulica",
        planta: "Planta"
    },

    methodsForLoadFile: [
        "validateEvent", "validateMc", "validatePeriod", "validatePens", "validateEns", "validateDate"
    ],

    errorsInFileByField: [
        {
            method: "general",
            errors: ["El archivo no cumple con la estructura especificada en la fila ", ", columna "]
        },
        {
            method: "validateEvent",
            errors: ["OK", "El evento no está registrado.", "El campo # Evento es obligatorio.", "El evento debe estar en estado validado para cargar el ENS."]
        },
        {
            method: "validateMc",
            errors: ["OK", "El mercado no está registrado.", "El campo MC es obligatorio."]
        },
        {
            method: "validatePeriod",
            errors: ["OK", "El periodo no es válido(Ej: P01). Verifique que el periodo esté entre 1 y 24.", "El campo period es obligatorio."]
        },
        {
            method: "validatePens",
            errors: ["OK", "El PENS no es válido. Use la coma como separador decimal.", "El campo PENS es obligatorio."]
        },
        {
            method: "validateEns",
            errors: ["OK", "El ENS no es válido. Use la coma como separador decimal.", "El campo ENS es obligatorio."]
        },
        {
            method: "validateDate",
            errors: ["OK", "La fecha no es válida(Ej: 24/12/2022 14:07).", "El campo fecha_registro es obligatorio."]
        }
    ],

    StatusTypeIdValidated: "EDFB190F-C84E-4DD0-B42E-0D0D32CD6A8F",
    detailCausesCno: {
        maintenance: [
            '0E45CCBB-D229-4881-B37A-462A968B4805', '498C7598-6404-4A8F-9C10-64FD358D350F', '5597F147-A341-4013-BF7C-75074423C0C7',
            'C3CF0DFC-5009-450D-9390-84B4560B8717', '55B60455-C5E5-46E1-9AB3-903A8456460D', 'F6549C91-B02B-46F3-A86E-0E86D49455A9',
            'A6C803BD-11BA-4B43-B1E0-D536A4172C2D', 'D1D4B962-DA47-4BE6-8919-356DB31E256C', '7A7462E0-463B-4DD3-9981-55BC6505DD61',
            '84A6E50E-5E85-439B-BE70-6B9DB00E1C2D'
        ],
        event: [
            '60FAFBB6-885F-4449-BE64-01ECC7E0C4F1', 'CED53791-6072-4E6D-953A-0DF4A497F4C6', '99539478-1C13-45BB-AE08-11EDA9929F6F',
            '715FAFD2-9174-4736-8D3A-172CD4AD3827', '8D667BB2-192B-46C3-A1B7-21843FBBE442', '02315100-D120-46A9-BA2D-28FEE7252AB1',
            'C2BDF67A-5D77-4A74-8EA9-34DECC3B5F03', 'B1F82C8F-BE8E-4E18-B66E-38648C7CB23D', 'BF7B5F71-C12C-423B-8444-388DA85996C5',
            '80DC9AC7-ECBC-45E1-8957-3970E7F7D252', 'F557EAE0-164C-4BAF-9845-39F3BE1DE478', '9DC98DF2-C40D-4FF6-A0D9-3A10755F1917',
            'C3679624-FF71-433F-9E68-40CD70E704AB', '8E1EC8AC-EE93-4138-A88E-425238369489', '0A794665-9A38-4BE2-9DFB-49A49107CFD8',
            '0ABFF0F6-187C-4DA5-A2D3-4AF2A9167CC9', '7AC44D84-20AD-4D64-8F1A-5B4FD31D3B8C', 'EC2DFD78-7784-47F5-93AB-5BE43D703E37',
            '9455244C-36C6-4A79-B33A-6CB9455D4FB0', 'FEC39BB1-2FAC-4DC5-A4A9-70FB2407BBC5', '3BE4CA64-CC42-4A15-84D6-7238A3D1A508',
            'ED30FE17-66B2-47FB-BBF8-72F54FE0F183', '46475527-62B4-4E44-AB19-7B236617292B', 'EA614217-050F-4168-B37A-7D58DD215B71',
            '18B30381-40D8-4F9E-B702-8A96FC5AEDB4', 'A0AB30FB-1142-4E62-B81D-8E880651F0C9', '93C857E4-1068-4AD8-B0C8-8EFCEA15A5A1',
            '375F1FCC-1787-46F4-81FB-9D5340444946', '291DEDB9-4BE4-4001-9A90-A2EB2F457777', 'BBC75E99-ABEE-4B7E-815C-A7FB37A2ADFE',
            '7543D410-C30D-4947-B30B-A8896A32E098', 'E4F0E5BA-C6B4-4951-BB17-ADF59FC92DA7', 'DC392D50-9637-400E-AD04-B20D2E757B21',
            '91510F9B-62C6-45BF-A3E6-B4CA36F536EA', 'DEFE70E1-11CD-473B-A8D9-B77BB34AF88D', '64EA9F07-223A-4134-9502-B88AF6616624',
            'E98564F8-3B59-473F-8D79-B932F40DE51F', '9ECD2BF7-330B-403E-8D51-B94B78EBBF6F', '42FB41E4-3F02-4C56-8F5A-C7794C5B47F4',
            '457FBA0F-51F2-4022-A598-CAB973E517CC', 'BA4B14F5-FD78-474F-9AF8-CB3241D283B4', '8858449D-4DA3-4AE0-ABFE-D2DFC1688212',
            '5FF164A0-B59B-40F5-8688-D4D89C18F18B', '4A1B1BFF-6BC1-4FBB-A854-D7379CA04A0C', '1E4082CF-46B5-4108-AB44-D7925B6F081E',
            'B20487A4-DD28-4F6B-86F4-D9F35838A202', '56181414-D99C-4D76-B905-DBF32C31597A', '8F45B90D-D6C1-4B4A-9621-EA6DC614D153',
            'ACBCDD9A-9CDC-4F80-BECD-EA93D3AE8622', '551C0937-13F5-4C59-91D5-EDE9CD2B39FE', '8B30DB9F-BFBA-45D2-B5A4-F79AA8BEB3D1',
            'DFF73BDB-5D31-4E1A-A403-FEB183D0B422', '74D15259-7AB4-48C9-B1A5-FFD337E136A5'
        ]
    },
  ElementSDLFormat: 'Sdl'
};