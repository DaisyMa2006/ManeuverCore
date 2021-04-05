export const environment = {
  production: true,
  base_host: 'https://maneuverapiprb.azurewebsites.net/',
  type_values: {
    stateNow: 'Estado Actual',
    levelImpact: 'Nivel Impacto',
    StatusCauses: 'Causas cambio estado',
    statusEvent: 'Estado Evento',
    causeType: 'Causa Evento',
    eventType: 'Tipo de Evento',
    cause: 'Causa',
    event: 'Evento',
    cndInstructionString: 'Instrucción CND',
    maneuver: 'Mantenimiento',
    statusAction: 'Estado de Acciones de Maniobra',
    causeToHide: 'Instrucción CND',
    statusCreateAction: '6e8b871a-df99-4ef3-840f-1647f23a1ac5',
    statusApprovedAction: '3b606bb9-8edd-408d-89ff-4995699241c6',
    statusCanceladoAction: '51be3d12-b830-4edd-8bec-c221afa1117c',
    statusEnEjecucionAction: '2766276a-d6f7-473e-83ab-3116d7a96d3c',
    statusEjecutadaAction: '15c3b334-50d9-4add-bdea-ce5563814cf3',
    statusEditAction: '6027369a-b693-487b-9498-6bec4fb10862',
    statusValidatedAction: '749f0c3b-b419-4e0f-9838-e566c28c960c',
    disponible: '6adc442e-27ac-4ea0-9d50-c254a01c507f',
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
    origin: {
      description: 'Origen de mantenimiento',
      id: '5c43e040-f2da-4616-9330-97c0068b8bf5',
    },
    newAvailability: {
      description: 'Nueva Disponibilidad',
      id: 'a4eac475-bcbd-44af-9ff8-15bc5c26fa28'
    },
    
    matrixTypeActions: [{
      name: 'Acciones Cambio Estado',
      id: '9303ce99-f32b-47e7-99b8-d233e17e21fb'
    },
    {
      name: 'Acciones Cambio Operativo',
      id: 'e8416b20-b71b-4025-b67a-375188f48353'
    },
    {
      name: 'Acciones Medida de Seguridad',
      id: 'e0f66166-36fb-48c0-a264-6b1b2f0c4dfe'
    },
    {
      name: 'Acciones Tipo Consignación',
      id: '7d22d046-2880-4475-b738-5b339b8c9550'
    }
    ],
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
    },
    {
      description: 'Tomar Medidas de Seguridad',
      defaultValue: null,
    },
    {
      description: 'Subir reactivos',
      defaultValue: null,
    },
    {
      description: 'Bajar Potencia Activa',
      defaultValue: null,
    },
    {
      description: 'Abrir',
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
      description: 'Subir reactivos',
      defaultValue: null,
    },
    {
      description: 'Subir set-point de voltaje',
      defaultValue: null,
    },
    {
      description: 'Subir TAP',
      defaultValue: null,
    },
    {
      description: 'Subir Potencia Activa',
      defaultValue: null,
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
  },

  detailedCauseValues: [
    { value: 'Forzado', description: 'Forzado', id: '1' },
    { value: 'Actos de Terrorismo', description: 'Actos de Terrorismo', id: '2' },
    { value: 'Catástrofe Natural', description: 'Catástrofe Natural', id: '3' },
    { value: 'Riesgo de la Vida Humana', description: 'Riesgo de la Vida Humana', id: '4' },
    { value: 'Eventos causados por activos del STN', description: 'Eventos causados por activos del STN', id: '5' },
    { value: 'Actuación ESP', description: 'Actuación ESP', id: '6' },
    { value: 'Causa Apertura Mantenimiento', description: 'Causa Apertura Mantenimiento', id: '7' },
    { value: 'Causa Riesgo de Disparo Mantenimiento', description: 'Causa Riesgo de Disparo Mantenimiento', id: '8' },
    { value: 'Casusa Excluida', description: 'Casusa Excluida', id: '9' },
    { value: 'Evento No Programado Otro Sistema', description:'Evento No Programado Otro Sistema', id:'10' } 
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

  //aprobadaStatusConsingment: '06f1019e-ec5f-4a73-9c49-f25f9cc32cb6',
  //enEjecucionStatusConsingment: '8975ff4a-09d9-437d-8d75-d1fc7274e12b',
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
  verification_action: '0d30900e-b6aa-4e9a-a242-2643ac29ca5e',
  administrator: 'SIO_Coordinador',
  initialStatusTemplate: 'ac652d90-474a-49c2-ac66-70d158202f25',
  event: '50dc77df-6f0e-444f-a223-fef8f3de3614',
  maneuver: '4a1d5808-dec2-42c1-bfd8-a2979156d9bf',
  cndInstruction: '87da577c-0006-4e38-a4f4-dcbfa64aee89',
  FlowType: {
    programada: '52439E58-84BB-437E-A463-2D533F645345',
    operativa: '6B09A971-3403-4E85-A131-74EBFF7B6BA9',
    restablecimiento: 'D7ACE845-4D6C-4631-B759-80446A29643F'
  },
  defaultCauseConsingment: 'RelAgente',
  defaultstatusCauseConsignment: '7e3c24fc-2356-4325-8a78-88c043723ad9',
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
  actionOriginPanelIdVoltageControl: '61729763-ae41-480c-8573-fd3bec3e05cc'
};

