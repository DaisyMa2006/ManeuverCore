export const environment = {
  production: false,
  base_host: 'https://mvm-xm-sio-maneuver-api-dev.azurewebsites.net/',
  base_host_RecelePI: 'https://mvm-xm-sio-electricrecommendations-api-dev.azurewebsites.net/', // develop
  type_values: {
    stateNow: 'Estado Actual',
    entryType: 'Tipo Ingreso',
    originType: 'Origen de acción',
    Personalization: 'Clasificacion',
    color: 'Color Consignacion',
    levelImpact: 'Nivel Impacto',
    origenMantenimiento: 'Origen Mantenimiento',
    descripcionTrabajos: 'Descripcion trabajos',
    observaciones: 'Observaciones',
    proyectos: 'Proyecto',
    typePenalty: 'Tipo Penalizacion',
    afectaciones: 'Afectacion',
    StatusCauses: 'Causas cambio estado',
    detailedCauses: 'Causa Cambio Disponibilidad',
    DateCauses: 'Causas cambio fecha',
    DateCausesAffectation: 'causas cambio fecha afectacion',
    statusEvent: 'Estado Evento',
    causeType: 'Causa Evento',
    eventType: 'Tipo de Evento',
    classificationEvent: "Clasificación CND de Eventos",
    system: 'Sistemas',
    cause: 'Causa',
    event: 'Evento',
    esp: 'Actuación ESP',
    cndInstructionString: 'Instrucción CND',
    detailedCauseTypeId:'a6963e57-4994-4c38-82c4-8c84ff53538e',
    maneuver: 'Mantenimiento',
    causePanel:'275e3546-cc5b-4117-a851-a1debb7f8898',
    actionCause:'33f2c9c7-67b2-4885-af1f-a380a42d511d',
    detailedCausesSystem:'ba18a4a3-8158-488c-8367-2e6cbc60d1ab',
    elementDetailedCause: '35af3bd8-3657-45a9-b5ad-dfd9c4b8bb12',
    elementsType:'Tipo Elemento',
    statusAction: 'Estado de Acciones de Maniobra', 
    statusConsignment: 'Estado Actual',
    causeToHide: 'Instrucción CND',
    statusCreateAction: '6e8b871a-df99-4ef3-840f-1647f23a1ac5',
    statusApprovedAction: '3b606bb9-8edd-408d-89ff-4995699241c6',
    statusCanceladoAction: '51be3d12-b830-4edd-8bec-c221afa1117c',
    statusEnEjecucionAction: '2766276a-d6f7-473e-83ab-3116d7a96d3c',
    statusEjecutadaAction: '15c3b334-50d9-4add-bdea-ce5563814cf3',
    statusEditAction: '6027369a-b693-487b-9498-6bec4fb10862',
    statusValidatedAction: '749f0c3b-b419-4e0f-9838-e566c28c960c',
    disponible: '6adc442e-27ac-4ea0-9d50-c254a01c507f',
    idCauses:'cd310690-df46-4492-9d4d-568b9a734a9a',
    catastrofeNatural:{
      id:'c159be35-3331-4a28-801d-361f4c698509',
      description:'Catástrofe Natural'
    },
    riesgoVidaHumana:{
      id:'dc6c6ead-6e26-4864-9e90-a3039330057c',
      description:'Riesgo de la Vida Humana'
    },
    associateConsignment: {
      description: 'Consignación',
      id: 'bc8ba32a-dadf-4139-87a2-fb1dfcaf3f1e'
    },
    detailedCause: {
      description: 'Causa Cambio Disponibilidad',
      id: 'e555967f-140b-4ba2-a4b5-bd1486d6c12a',
      label: 'Causa detallada'
    },
    numeroRadicado: {
      description: 'Radicado de Documento',
      id: '1d5b8f1e-cc99-4bb4-8c51-91b07980f2e3'
    },
    esquemaSuplementario: {
      description: 'ESP',
      id: '',
      label:'Valor Esquema Suplementario del elemento afectado'
    },
    origin: {
      description: 'Origen de mantenimiento',
      id: '5c43e040-f2da-4616-9330-97c0068b8bf5',
    },
    newAvailability: {
      description: 'Nueva Disponibilidad',
      id: 'a4eac475-bcbd-44af-9ff8-15bc5c26fa28'
    },
    transitionMatrices: 'Matrices Maniobras',
    groupActionTypical: {name: 'Acciones típicas', shortName: 'Acciones típicas', order: 0, id: undefined},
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
      }
    ],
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

    typeState: { name: 'Estado de Flujo Maniobra', id: '045e53e5-8f0e-47ec-94f0-dfc12363a27f' },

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
      defaultValue: null,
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
      defaultValue: null,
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
      description: 'Tomar Medidas de Seguridad',
      defaultValue: null,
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
    additionalFieldsValue: 'AdditionalFieldsValue',
    indisponible: {
      id: 'c706edba-da80-4e40-ba77-977e47143e4a',
      description: 'Indisponible',
      name: 'Indisponible'
    },
    spa: 'c6725cf4-7fc8-4242-aecd-b0859062a05f',
    bpa: 'f1043dc9-805f-4b53-845d-f4582047fd50',
    sr: 'de6b71b3-7247-46c2-8f1b-5001660a7d83',
    br: '6a2b34a5-7690-4dc4-8d55-5d2e06d4ed62',
    sspv: '6b9a8c45-292d-4352-9431-fc362147072e',
    bspv: 'a02085f7-1567-409a-a9ed-4c1fe57977eb',
    st: '343e9f0f-8ff6-4fba-a100-8934ba1967f1',
    bt: 'f0c2fb03-5737-4e7e-ae05-0117195e557a',
  },

  fieldsTypeNumber: [
    { name: "Disponibilidad" },
    { name: "ValorMW" },
    { name: "ValorMVAR" },
    { name: "ValorkV" },
    { name: "ValorTAP" }
  ],

  validateStatus: {
    "id": "749f0c3b-b419-4e0f-9838-e566c28c960c",
    "type": null,
    "typeId": "9a74de2f-4ba5-4456-8b1c-c7ab4535b945",
    "value": "Validada",
    "description": "Validada",
    "order": 6,
    "disabled": false
  },

  eventCategories:[
    {id:"453ef0b1-27a0-4fd1-931c-b13f97f89de0", description:"Causa Evento-Cableado secundario AC o DC"},
    {id:"0d022c12-5126-4738-9813-fb7e5fa5c0a6", description:"Causa Evento-Cuerpos, objetos extraños y atentados"},
    {id:"ece5491b-2a6e-45cc-b59a-725049efb5e3", description:"Causa Evento-Equipos, accesorios e instalaciones de potencia"},
    {id:"b2753e45-3871-4a9d-bd99-7c4f8f57b020", description:"Causa Evento-Fenomenos naturales"},
    {id:"1fa575cb-4994-4b2a-bbe8-4581d20c250c", description:"Causa Evento-Humanos"},
    {id:"1b9f75bd-9533-4892-8d53-7bf56525419b", description:"Causa Evento-Medio ambiente"},
    {id:"611b26d7-4a15-4fe5-aa89-0f7f4b468329", description:"Causa Evento-Origen no forzado"},
    {id:"96b577f1-25ea-40cd-8516-c6d3a34f7cb8", description:"Causa Evento-Otros"},
    {id:"bfcdf803-be2e-4761-b1bf-cbf4569af39d", description:"Causa Evento-Sistema electrico de potencia"},
    {id:"876e5122-46fd-4bb5-ac79-c8586150f28e", description:"Causa Evento-Sistemas secundarios, proteccion, teleproteccion y control"}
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
    {status:"Creada", className:"maneuver-create"},
    {status:"Aprobada", className:"maneuver-approved"},
    {status:"Solicitada", className:"maneuver-solicitada"},
    {status:"En Ejecución", className:"maneuver-inaction"},
    {status:"Cancelada", className:"maneuver-canceled"},
    {status:"Finalizada", className:"maneuver-finished"},
    {status: "Validada", className: "maneuver-validated"}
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
  additionalFieldsCambioDisponibilidad: ['298b664b-4b3f-44d4-a01a-2050558543f5', '3a35b294-670a-4074-b8a5-a93ee6949963', '06b56008-570f-4197-8d85-e157768e3798'],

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

  emergencyId: '7e31008f-b0fb-492d-aa1e-e9d74b9e76ed',
  expansionId: '80a2cceb-3056-4790-8b94-a2cd482c1695',
  joinedId: '2ea57431-2aa6-4e9a-ab82-9638e57571af',
  ce: '9303ce99-f32b-47e7-99b8-d233e17e21fb',
  co: 'e8416b20-b71b-4025-b67a-375188f48353',
  ms: 'e0f66166-36fb-48c0-a264-6b1b2f0c4dfe',
  c: '7d22d046-2880-4475-b738-5b339b8c9550',
  pvq: '9df1d971-dbb3-4d25-8eaf-50aec928ef42',
  cop: '6f1692fe-0885-4a23-8f21-97a77230d6ff',
  verification_action: '0d30900e-b6aa-4e9a-a242-2643ac29ca5e',
  administrator: 'SIO_Coordinador',
  administratorXM: 'SIO_Administrador_XM',
  operator: 'SIO_Agente_Consulta',
  initialStatusTemplate: 'ac652d90-474a-49c2-ac66-70d158202f25',
  actualstatus: 'ac652d90-474a-49c2-ac66-70d158202f25',
  event: '50dc77df-6f0e-444f-a223-fef8f3de3614',
  riesgoDeVidaHumana: '',
  maneuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
  cndInstruction: '87da577c-0006-4e38-a4f4-dcbfa64aee89',
  historicalPanel: '87c93011-6247-4a16-862f-4f8fd4cad547',

  FlowType: {
    programada: '52439E58-84BB-437E-A463-2D533F645345',
    operativa: '6B09A971-3403-4E85-A131-74EBFF7B6BA9',
    restablecimiento: 'D7ACE845-4D6C-4631-B759-80446A29643F'
  },

  defaultCauseConsingment: 'RelAgente',
  defaultCauseAction: 'f7ccb7bf-a9bb-400e-a5d0-3e9661caa8f3',
  defaultstatusCauseConsignment: '7e3c24fc-2356-4325-8a78-88c043723ad9',
  statusConsignmentWithRealStartDate: 'EnEjecucion',
  statusConsignmentWithRealEndDate: 'Ejecutada',
  db: 'maneuverDb',
  collections_maneuvers: "Matrices Maniobras",
  collectaionName: "matrix",
  VarStatusTipeIdEnEjecucion: "82DD8017-F5CF-44DA-AF5A-BF5EA3A1DECF",
  cambioDisponibilidad: '2fa2bee7-1338-48c4-a170-3ce876abc9c7',
  finalizaCambioDisponibilidad: 'f695f1d9-fccd-43b2-833c-e0d802ff31d0',
  indisponible: 'c706edba-da80-4e40-ba77-977e47143e4a',
  eventCause: '50dc77df-6f0e-444f-a223-fef8f3de3614',

  cancelledStatus: 'a7a2b3ab-4921-47c2-8b31-2adab78d960e',
  approved: '8ffeeb36-49d5-4345-8240-bfa85c70fc78',
  inaction: '82dd8017-f5cf-44da-af5a-bf5ea3a1decf',
  solicitated: 'fcb0587e-e04a-4ee5-b7c4-de9caa2dbd35',
  finished: '224b989e-3eec-4c2b-9178-548ec15b60dd',
  validated: '6f1adb05-b5f0-4b4b-91f6-b2ecfd0e58b3',
  created: 'ac652d90-474a-49c2-ac66-70d158202f25',
  creadaStatus: 'AC652D90-474A-49C2-AC66-70D158202F25',
  dateFiledType: "be49864b-b0b1-465b-9278-3b670ff4ad35",
  listFieldType: "6059f523-79d6-408c-9801-59ede4c5c009",
  numberFieldType: "c52bd327-8526-47f3-8178-8e5b2818cbe6",
  textFieldType: "f5366d9f-514c-459e-9cbd-e44ede3aa9f4",

  flowTypeValues: ['Aprobada', 'EnEjecucion'],
  rolEditFlow: 'coordinador',
  xmId: 'CND',
  instructionTime: '3C3B72C7-0688-4FCD-8C5B-71C9D6141F22',
  ocurrrenceTime: 'E43CA36E-FC82-4F19-9104-8CB2FED4642F',
  confirmationTime: 'AB9FD002-4050-4AE9-BB8B-FDED963CB367',

  forzado: '8482fad5-2e54-4078-8741-7d8759dc1413',
  condicionOperativa: '47cb7f9c-c229-4894-b140-67828534b6fe',
  maniobraOperativa: '4d66f919-f674-40c8-acc7-3073330f8179',
  maniobraForzada: 'c7507829-5f3b-496f-b235-c08deb2ead2e',
  creado: '47c1e6db-6432-4f07-a415-933094b8fb25',
  canceladaId: '963d6fa7-9cc8-48dd-9032-d1c4e641e5ee',
  canceladaStatusFlow: 'a7a2b3ab-4921-47c2-8b31-2adab78d960e',
  accionesParesId: 'd4ffe932-523c-449f-ae2d-48d83b76bb75',
  noOperativo: 'a60d8e88-feda-4bee-b7a3-a7e212ec40ad',

  typesEvent: [
    {id:'4d66f919-f674-40c8-acc7-3073330f8179', value:'Maniobra operativa', description:'Maniobra operativa'},
    {id:'cbd7008e-f86f-47fb-94ce-aa086b3b7f1e', value:'Evento red de transporte', description:'Evento red de transporte'},
    {id:'856f1c06-97ab-4379-82a0-3548aefc0516', value:'Reporte DNA', description:'Reporte DNA'},
    {id:'d6aaa7ed-948f-4c77-b7ad-142bdbab2e02', value:'Reporte frecuencias', description:'Reporte frecuencias'},
    {id:'e1899840-00b9-43e0-b2b1-4940ceb48a40', value:'Reporte tensión', description:'Reporte tensión'}
  ],

  yesNotList: [
    {id:"si", value:"Si", description: true},
    {id:"no", value:"No", description: false}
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
  executed: 10,
  //valor para generar scroll a partir de la 10 acción ingresada o ejecutada
  valueIndexScroll: 9,

  actionOriginPanelIdEvents: '4278ab3c-2de6-40c6-b46d-b7a218126be5',
  actionOriginPanelIdConsignments: '286150a3-bb6d-47b3-806b-59978eda3d31',
  actionOriginPanelIdVoltageControl: '61729763-ae41-480c-8573-fd3bec3e05cc',
  actionOriginPanelIdHistorical: '87c93011-6247-4a16-862f-4f8fd4cad547',
  actionOriginPanelIdTypicals: '00df3b6d-6779-46f5-a781-e92149ed7568',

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
  },
  colors:{
    confirmationColor: '#440099',
    instructionColor: '#999999',
  },
  recele:{
    tensiones: 'TENSIONES',
    planta: 'PLANTA /  MW / UNIDADES',
    AGC: 'AGC MW Máx',
    trasladoDNA: 'TRASLADO DE CARGA - DEMANDA NO ANTENDIDA  (MW)',
    dna: 'DEMANDAS NO ATENDIDAS (MW)',
    cortes: 'CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)',
    reconfiguracion: 'RECONFIGURACIONES',
    desconexion: 'DESCONEXION PREVENTIVA DE DEMANDA (MW)',
    operativas: 'RECOMENDACIONES OPERATIVAS ADICIONALES',
  },
  panelActions: {
    "historical": 'Histórico',
    "consignments": 'Consignaciones',
    "events": 'Eventos',
    "voltage": 'Control voltaje'
  },

  receleCategoryCuts: 'CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)',
  receleCategoryGeneration: 'PLANTA /  MW / UNIDADES',
  receleCategoryTension: 'TENSIONES',
  receleCategoryTopology: 'RECONFIGURACIONES',

  statusEventInAction: 'eca63cb3-0f3d-43b8-a388-8851766ceef6',
  statusEventInCreated: '47c1e6db-6432-4f07-a415-933094b8fb25',

  actionsWithInputValueInVoltage:["de6b71b3-7247-46c2-8f1b-5001660a7d83","6a2b34a5-7690-4dc4-8d55-5d2e06d4ed62", "6b9a8c45-292d-4352-9431-fc362147072e","a02085f7-1567-409a-a9ed-4c1fe57977eb","343e9f0f-8ff6-4fba-a100-8934ba1967f1","f0c2fb03-5737-4e7e-ae05-0117195e557a" ],
  consignmentState: {
    executed: "Ejecutada", 
    cancelled: "Cancelada", 
    reprogrammed: "Reprogramada",
    inExecution: "EnEjecucion",
    inExecutionSuspended: "Ejecucion_Suspendida"
  },
};
