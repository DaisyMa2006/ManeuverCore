export const aditionalFieldsMock: Array<Array<any>> = JSON.parse(`[ 
   
        [ [], [], [], [ [ [ [ { "id": "87da577c-0006-4e38-a4f4-dcbfa64aee89", "type": null, "typeId": "cd310690-df46-4492-9d4d-568b9a734a9a", "value": "Instrucción CND", "description": "Instrucción CND", "order": 1, "disabled": false }, { "id": "4a1d5808-dec2-42c1-bfd8-a2979156d9bf", "type": null, "typeId": "cd310690-df46-4492-9d4d-568b9a734a9a", "value": "Mantenimiento", "description": "Mantenimiento", "order": 2, "disabled": false }, { "id": "50dc77df-6f0e-444f-a223-fef8f3de3614", "type": null, "typeId": "cd310690-df46-4492-9d4d-568b9a734a9a", "value": "Evento", "description": "Evento", "order": 3, "disabled": false } ], "Mantenimiento" ], "Causa" ] ] ]
]`);

export const getThermalGeneratingUnitsMock: any = {
  "thermalUnit": {
      "basicAttributes": {
          "elementId": 32184,
          "elementMRID": 3252,
          "codeMdc": "Unt03252",
          "elementName": "TERMODORADA 1",
          "elementUserIdentifier": "TERMODORADA 1",
          "scadaCode": "DORADA-13.8-Gen1-Thermal",
          "elementTypeMRID": "Unidad térmica",
          "elementState": 53,
          "elementStateName": "Operación",
          "elementStateCode": "3",
          "operatorCompanyName": "EMPRESAS PUBLICAS DE MEDELLIN E.S.P.",
          "operatorCompanyCode": "Cia0021",
          "isCompleted": "No",
          "transmissionSystemType": null,
          "transmissionSystemTypeName": null,
          "transmissionSystemTypeCode": null,
          "isUsage": "No",
          "isConnection": "No",
          "isShared": "No",
          "fpoDate": "1997-08-11T00:00:00",
          "userName": "CESAR AUGUSTO PALACIO RESTREPO",
          "validTo": null,
          "validFrom": null,
          "versionComments": "Prueba integración MDC-MID",
          "isAutomatedName": false,
          "connectionType": null,
          "connectionTypeName": null,
          "connectionTypeCode": null,
          "area": "Are0128",
          "subArea": "Are0022",
          "municipality": "17380",
          "department": "17"
      },
      "cimElementAttributes": {
          "operationMode": 42,
          "operationModeCode": "1",
          "operationModeName": "Despachada Centralmente"
      },
      "xmPlant": {
          "plantMRID": 3144,
          "isMinor": false,
          "operationMode": 42,
          "operationModeCode": "1",
          "operationModeName": "Despachada Centralmente",
          "scadaCode": "DORADA-13.8-Gen1Plt-Thermal",
          "elementMrid": 5358,
          "elementId": 5358,
          "elementName": "TERMODORADA 1",
          "validFrom": "2023-02-03T00:00:00",
          "typeOfProductionProcess": 347,
          "typeOfProductionProcessCode": "00_1",
          "typeOfProductionProcessName": "Generador",
          "cycleType": 333,
          "cycleTypeCode": "2",
          "cycleTypeName": "CICLO SIMPLE"
      },
      "xmThermalGeneratingUnitFuels": [
          {
              "thermalGeneratingUnitFuelMRID": 2852,
              "fossilFuelTypeCode": "7",
              "fossilFuelTypeName": "ACPM",
              "sioFossilFuelTypeCode": "Cmb0007",
              "hotStartTime": "t <= 4",
              "coldStartTime": "t > 5",
              "warmStartTime": "4 < t <= 5"
          },
          {
              "thermalGeneratingUnitFuelMRID": 2851,
              "fossilFuelTypeCode": "12",
              "fossilFuelTypeName": "JET-A1",
              "sioFossilFuelTypeCode": "Cmb0012",
              "hotStartTime": "t <= 1",
              "coldStartTime": "t > 1",
              "warmStartTime": null
          },
          {
              "thermalGeneratingUnitFuelMRID": 2850,
              "fossilFuelTypeCode": "2",
              "fossilFuelTypeName": "Gas",
              "sioFossilFuelTypeCode": "Cmb0002",
              "hotStartTime": "t <= 1",
              "coldStartTime": "t > 5",
              "warmStartTime": "1 < t <= 5"
          }
      ]
  },
  "configurationUnit": {
     "thermalConfigurations":[
         {
             "thermalConfigurationMRID": 3762,
             "thermalPlantFuelMRID": 1727,
             "sioFossilFuelTypeCode": "Cmb0011",
             "configurationNumber": 2,
             "configurationDetail": "2 Turbinas FT 8",
             "maximumAvailability": 45.0,
             "technicalMinimum": 10.0,
             "thermalConfigCombinedCycleGasVaporCouplingRatioCurveMRID": null,
             "startTransition": false
         },
         {
             "thermalConfigurationMRID": 3761,
             "thermalPlantFuelMRID": 1728,
             "sioFossilFuelTypeCode": "Cmb0007",
             "configurationNumber": 3,
             "configurationDetail": "2 Turbinas FT 8",
             "maximumAvailability": 47.0,
             "technicalMinimum": 10.0,
             "thermalConfigCombinedCycleGasVaporCouplingRatioCurveMRID": null,
             "startTransition": false
         },
         {
             "thermalConfigurationMRID": 3760,
             "thermalPlantFuelMRID": 1729,
             "sioFossilFuelTypeCode": "Cmb0012",
             "configurationNumber": 1,
             "configurationDetail": "2 Turbinas FT 8",
             "maximumAvailability": 51.0,
             "technicalMinimum": 10.0,
             "thermalConfigCombinedCycleGasVaporCouplingRatioCurveMRID": null,
             "startTransition": false
         }
     ]
  }
}


