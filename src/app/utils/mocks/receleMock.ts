export class ReceleMocks {
  loadReceleMock() {
    return receleMock;
  }

  loadReceleDataDayMock() {
    return receleDataDayMock;
  }
  loadReceleNullMock() {
    return receleMockNull;
  }
  loadListConsigmentsMock() {
    return listConsigments;
  }
  loadObjectREceleEmitMock() {
    return objectREceleEmit;
  }
  loadDataContentEmitMock() {
    return objectDataContentEmit;
  }
  loadDataOperationalEmitMock() {
    return objectDataOperationalEmit;
  }
  loadObjectDataUpdateMock() {
    return objectDataUpdate;
  }
}

const receleMockNull: Array<any> = []

const receleMock: Array<any> = [
  {
    "id": "28c70698-1405-4e09-8615-2060c081e35d",
    "date": "2021-02-12T00:00:00",
    "consecutiveByDate": 1,
    "asociation": "MANTENIMIENTOS",
    "detailsByCategory": [
      {
        "categoryName": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
        "details": [
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "Alto Anchi - Pance 1 220 / Yumbo - San Marcos 1 220",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('ALTOAN:230:PANCE1:P:MvMoment')+-('SNMARC:230:YUMBO1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187694",
              "C0186847",
              "C0187268",
              "C0187269"
            ],
            "consignments": [
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 515
              },
              {
                "period": 2,
                "value": 515
              },
              {
                "period": 3,
                "value": 515
              },
              {
                "period": 4,
                "value": 515
              },
              {
                "period": 5,
                "value": 515
              },
              {
                "period": 6,
                "value": 515
              },
              {
                "period": 7,
                "value": 515
              },
              {
                "period": 8,
                "value": 515
              },
              {
                "period": 9,
                "value": 515
              },
              {
                "period": 10,
                "value": 515
              },
              {
                "period": 11,
                "value": 515
              },
              {
                "period": 12,
                "value": 515
              },
              {
                "period": 13,
                "value": 515
              },
              {
                "period": 14,
                "value": 515
              },
              {
                "period": 15,
                "value": 515
              },
              {
                "period": 16,
                "value": 515
              },
              {
                "period": 17,
                "value": 515
              },
              {
                "period": 18,
                "value": 515
              },
              {
                "period": 19,
                "value": 515
              },
              {
                "period": 20,
                "value": 515
              },
              {
                "period": 21,
                "value": 515
              },
              {
                "period": 22,
                "value": 515
              },
              {
                "period": 23,
                "value": 515
              },
              {
                "period": 24,
                "value": 515
              }
            ]
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "Comp Serie 1 - Yumbo 2 230 + Comp Serie 2 - Yumbo 3 230 / San Marcos 500/230 (2)",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('ESMERA:230:YUMBO2:P:MvMoment')+('ESMERA:230:YUMBO3:P:MvMoment')+('SNMARC:500:ATraf02:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187269",
              "C0187268",
              "C0187694",
              "C0186847"
            ],
            "consignments": [
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 550
              },
              {
                "period": 2,
                "value": 550
              },
              {
                "period": 3,
                "value": 550
              },
              {
                "period": 4,
                "value": 550
              },
              {
                "period": 5,
                "value": 550
              },
              {
                "period": 6,
                "value": 550
              },
              {
                "period": 7,
                "value": 550
              },
              {
                "period": 8,
                "value": 570
              },
              {
                "period": 9,
                "value": 570
              },
              {
                "period": 10,
                "value": 570
              },
              {
                "period": 11,
                "value": 550
              },
              {
                "period": 12,
                "value": 550
              },
              {
                "period": 13,
                "value": 550
              },
              {
                "period": 14,
                "value": 550
              },
              {
                "period": 15,
                "value": 550
              },
              {
                "period": 16,
                "value": 550
              },
              {
                "period": 17,
                "value": 550
              },
              {
                "period": 18,
                "value": 550
              },
              {
                "period": 19,
                "value": 550
              },
              {
                "period": 20,
                "value": 550
              },
              {
                "period": 21,
                "value": 550
              },
              {
                "period": 22,
                "value": 550
              },
              {
                "period": 23,
                "value": 550
              },
              {
                "period": 24,
                "value": 550
              }
            ]
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "Guachal - San Marcos 2 115 / Guachal - Yumbo 2 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('GUACHA:115:SNMARC2:P:MvMoment')+('GUACHA:115:TYUMBO2:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187268",
              "C0187694",
              "C0187269",
              "C0186847"
            ],
            "consignments": [
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 175
              },
              {
                "period": 2,
                "value": 175
              },
              {
                "period": 3,
                "value": 175
              },
              {
                "period": 4,
                "value": 175
              },
              {
                "period": 5,
                "value": 175
              },
              {
                "period": 6,
                "value": 175
              },
              {
                "period": 7,
                "value": 175
              },
              {
                "period": 8,
                "value": 175
              },
              {
                "period": 9,
                "value": 175
              },
              {
                "period": 10,
                "value": 175
              },
              {
                "period": 11,
                "value": 175
              },
              {
                "period": 12,
                "value": 175
              },
              {
                "period": 13,
                "value": 175
              },
              {
                "period": 14,
                "value": 175
              },
              {
                "period": 15,
                "value": 175
              },
              {
                "period": 16,
                "value": 175
              },
              {
                "period": 17,
                "value": 175
              },
              {
                "period": 18,
                "value": 175
              },
              {
                "period": 19,
                "value": 175
              },
              {
                "period": 20,
                "value": 175
              },
              {
                "period": 21,
                "value": 175
              },
              {
                "period": 22,
                "value": 175
              },
              {
                "period": 23,
                "value": 175
              },
              {
                "period": 24,
                "value": 175
              }
            ]
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "Guachal - Yumbo 1 115 / San Marcos - Yumbo 1 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('GUACHA:115:TYUMBO1:P:MvMoment')+('SNMARC:115:TYUMBO1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0186847",
              "C0187269",
              "C0187268",
              "C0187694"
            ],
            "consignments": [
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 145
              },
              {
                "period": 2,
                "value": 145
              },
              {
                "period": 3,
                "value": 145
              },
              {
                "period": 4,
                "value": 145
              },
              {
                "period": 5,
                "value": 145
              },
              {
                "period": 6,
                "value": 145
              },
              {
                "period": 7,
                "value": 145
              },
              {
                "period": 8,
                "value": 145
              },
              {
                "period": 9,
                "value": 145
              },
              {
                "period": 10,
                "value": 145
              },
              {
                "period": 11,
                "value": 145
              },
              {
                "period": 12,
                "value": 145
              },
              {
                "period": 13,
                "value": 145
              },
              {
                "period": 14,
                "value": 145
              },
              {
                "period": 15,
                "value": 145
              },
              {
                "period": 16,
                "value": 145
              },
              {
                "period": 17,
                "value": 145
              },
              {
                "period": 18,
                "value": 145
              },
              {
                "period": 19,
                "value": 145
              },
              {
                "period": 20,
                "value": 145
              },
              {
                "period": 21,
                "value": 145
              },
              {
                "period": 22,
                "value": 145
              },
              {
                "period": 23,
                "value": 145
              },
              {
                "period": 24,
                "value": 145
              }
            ]
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "Guachal - Yumbo 1 115 / San Marcos - Yumbo 2 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('GUACHA:115:TYUMBO1:P:MvMoment')+('SNMARC:115:TYUMBO2:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187694",
              "C0187269",
              "C0186847",
              "C0187268"
            ],
            "consignments": [
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 150
              },
              {
                "period": 2,
                "value": 150
              },
              {
                "period": 3,
                "value": 150
              },
              {
                "period": 4,
                "value": 150
              },
              {
                "period": 5,
                "value": 150
              },
              {
                "period": 6,
                "value": 150
              },
              {
                "period": 7,
                "value": 150
              },
              {
                "period": 8,
                "value": 150
              },
              {
                "period": 9,
                "value": 150
              },
              {
                "period": 10,
                "value": 150
              },
              {
                "period": 11,
                "value": 150
              },
              {
                "period": 12,
                "value": 150
              },
              {
                "period": 13,
                "value": 150
              },
              {
                "period": 14,
                "value": 150
              },
              {
                "period": 15,
                "value": 150
              },
              {
                "period": 16,
                "value": 150
              },
              {
                "period": 17,
                "value": 150
              },
              {
                "period": 18,
                "value": 150
              },
              {
                "period": 19,
                "value": 150
              },
              {
                "period": 20,
                "value": 150
              },
              {
                "period": 21,
                "value": 150
              },
              {
                "period": 22,
                "value": 150
              },
              {
                "period": 23,
                "value": 150
              },
              {
                "period": 24,
                "value": 150
              }
            ]
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "Guachal - Yumbo 2 115 / San Marcos - Yumbo 2 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('GUACHA:115:TYUMBO2:P:MvMoment')+('SNMARC:115:TYUMBO2:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0186847",
              "C0187694",
              "C0187268",
              "C0187269"
            ],
            "consignments": [
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 145
              },
              {
                "period": 2,
                "value": 145
              },
              {
                "period": 3,
                "value": 145
              },
              {
                "period": 4,
                "value": 145
              },
              {
                "period": 5,
                "value": 145
              },
              {
                "period": 6,
                "value": 145
              },
              {
                "period": 7,
                "value": 145
              },
              {
                "period": 8,
                "value": 145
              },
              {
                "period": 9,
                "value": 145
              },
              {
                "period": 10,
                "value": 145
              },
              {
                "period": 11,
                "value": 145
              },
              {
                "period": 12,
                "value": 145
              },
              {
                "period": 13,
                "value": 145
              },
              {
                "period": 14,
                "value": 145
              },
              {
                "period": 15,
                "value": 145
              },
              {
                "period": 16,
                "value": 145
              },
              {
                "period": 17,
                "value": 145
              },
              {
                "period": 18,
                "value": 145
              },
              {
                "period": 19,
                "value": 145
              },
              {
                "period": 20,
                "value": 145
              },
              {
                "period": 21,
                "value": 145
              },
              {
                "period": 22,
                "value": 145
              },
              {
                "period": 23,
                "value": 145
              },
              {
                "period": 24,
                "value": 145
              }
            ]
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "Juanchito - San Marcos 1 220 / Yumbo - San Marcos 1 220",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('JUANCH:230:SNMARC1:P:MvMoment')+-('SNMARC:230:YUMBO1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0186847",
              "C0187268",
              "C0187269",
              "C0187694"
            ],
            "consignments": [
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 260
              },
              {
                "period": 2,
                "value": 260
              },
              {
                "period": 3,
                "value": 260
              },
              {
                "period": 4,
                "value": 260
              },
              {
                "period": 5,
                "value": 260
              },
              {
                "period": 6,
                "value": 260
              },
              {
                "period": 7,
                "value": 260
              },
              {
                "period": 8,
                "value": 260
              },
              {
                "period": 9,
                "value": 260
              },
              {
                "period": 10,
                "value": 260
              },
              {
                "period": 11,
                "value": 260
              },
              {
                "period": 12,
                "value": 260
              },
              {
                "period": 13,
                "value": 260
              },
              {
                "period": 14,
                "value": 260
              },
              {
                "period": 15,
                "value": 260
              },
              {
                "period": 16,
                "value": 260
              },
              {
                "period": 17,
                "value": 260
              },
              {
                "period": 18,
                "value": 260
              },
              {
                "period": 19,
                "value": 260
              },
              {
                "period": 20,
                "value": 260
              },
              {
                "period": 21,
                "value": 260
              },
              {
                "period": 22,
                "value": 260
              },
              {
                "period": 23,
                "value": 260
              },
              {
                "period": 24,
                "value": 260
              }
            ]
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "Pance - Yumbo 1 220 / San Marcos 230/500",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('PANCE:230:YUMBO1:P:MvMoment')+-('SNMARC:500:ATraf02:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187268",
              "C0186847",
              "C0187694",
              "C0187269"
            ],
            "consignments": [
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 615
              },
              {
                "period": 2,
                "value": 615
              },
              {
                "period": 3,
                "value": 615
              },
              {
                "period": 4,
                "value": 615
              },
              {
                "period": 5,
                "value": 615
              },
              {
                "period": 6,
                "value": 615
              },
              {
                "period": 7,
                "value": 615
              },
              {
                "period": 8,
                "value": 615
              },
              {
                "period": 9,
                "value": 615
              },
              {
                "period": 10,
                "value": 615
              },
              {
                "period": 11,
                "value": 615
              },
              {
                "period": 12,
                "value": 615
              },
              {
                "period": 13,
                "value": 615
              },
              {
                "period": 14,
                "value": 615
              },
              {
                "period": 15,
                "value": 615
              },
              {
                "period": 16,
                "value": 615
              },
              {
                "period": 17,
                "value": 615
              },
              {
                "period": 18,
                "value": 615
              },
              {
                "period": 19,
                "value": 615
              },
              {
                "period": 20,
                "value": 615
              },
              {
                "period": 21,
                "value": 615
              },
              {
                "period": 22,
                "value": 615
              },
              {
                "period": 23,
                "value": 615
              },
              {
                "period": 24,
                "value": 615
              }
            ]
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "Pance - Yumbo 1 220 / Yumbo 1 230/115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('PANCE:230:YUMBO1:P:MvMoment')+('YUMBO:230:ATraf01:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0186847",
              "C0187269",
              "C0187268",
              "C0187694"
            ],
            "consignments": [
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 245
              },
              {
                "period": 2,
                "value": 245
              },
              {
                "period": 3,
                "value": 245
              },
              {
                "period": 4,
                "value": 245
              },
              {
                "period": 5,
                "value": 245
              },
              {
                "period": 6,
                "value": 245
              },
              {
                "period": 7,
                "value": 245
              },
              {
                "period": 8,
                "value": 245
              },
              {
                "period": 9,
                "value": 245
              },
              {
                "period": 10,
                "value": 245
              },
              {
                "period": 11,
                "value": 245
              },
              {
                "period": 12,
                "value": 245
              },
              {
                "period": 13,
                "value": 245
              },
              {
                "period": 14,
                "value": 245
              },
              {
                "period": 15,
                "value": 245
              },
              {
                "period": 16,
                "value": 245
              },
              {
                "period": 17,
                "value": 245
              },
              {
                "period": 18,
                "value": 245
              },
              {
                "period": 19,
                "value": 245
              },
              {
                "period": 20,
                "value": 245
              },
              {
                "period": 21,
                "value": 245
              },
              {
                "period": 22,
                "value": 245
              },
              {
                "period": 23,
                "value": -89
              },
              {
                "period": 24,
                "value": 245
              }
            ]
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "Pance - Yumbo 1 220 / Yumbo 3 115/230",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('PANCE:230:YUMBO1:P:MvMoment')+-('YUMBO:230:ATraf03:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0186847",
              "C0187269",
              "C0187694",
              "C0187268"
            ],
            "consignments": [
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 245
              },
              {
                "period": 2,
                "value": 245
              },
              {
                "period": 3,
                "value": 245
              },
              {
                "period": 4,
                "value": 245
              },
              {
                "period": 5,
                "value": 245
              },
              {
                "period": 6,
                "value": 245
              },
              {
                "period": 7,
                "value": 245
              },
              {
                "period": 8,
                "value": 245
              },
              {
                "period": 9,
                "value": 245
              },
              {
                "period": 10,
                "value": 245
              },
              {
                "period": 11,
                "value": 245
              },
              {
                "period": 12,
                "value": 245
              },
              {
                "period": 13,
                "value": 245
              },
              {
                "period": 14,
                "value": 245
              },
              {
                "period": 15,
                "value": 245
              },
              {
                "period": 16,
                "value": 245
              },
              {
                "period": 17,
                "value": 245
              },
              {
                "period": 18,
                "value": 245
              },
              {
                "period": 19,
                "value": 245
              },
              {
                "period": 20,
                "value": 245
              },
              {
                "period": 21,
                "value": 245
              },
              {
                "period": 22,
                "value": 245
              },
              {
                "period": 23,
                "value": -211
              },
              {
                "period": 24,
                "value": 245
              }
            ]
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "San Marcos - Yumbo 1 115 / San Marcos - Yumbo 2 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('SNMARC:115:TYUMBO1:P:MvMoment')+('SNMARC:115:TYUMBO2:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187268",
              "C0187694",
              "C0186847",
              "C0187269"
            ],
            "consignments": [
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 120
              },
              {
                "period": 2,
                "value": 120
              },
              {
                "period": 3,
                "value": 120
              },
              {
                "period": 4,
                "value": 120
              },
              {
                "period": 5,
                "value": 120
              },
              {
                "period": 6,
                "value": 120
              },
              {
                "period": 7,
                "value": 120
              },
              {
                "period": 8,
                "value": 120
              },
              {
                "period": 9,
                "value": 120
              },
              {
                "period": 10,
                "value": 120
              },
              {
                "period": 11,
                "value": 120
              },
              {
                "period": 12,
                "value": 120
              },
              {
                "period": 13,
                "value": 120
              },
              {
                "period": 14,
                "value": 120
              },
              {
                "period": 15,
                "value": 120
              },
              {
                "period": 16,
                "value": 120
              },
              {
                "period": 17,
                "value": 120
              },
              {
                "period": 18,
                "value": 120
              },
              {
                "period": 19,
                "value": 120
              },
              {
                "period": 20,
                "value": 120
              },
              {
                "period": 21,
                "value": 120
              },
              {
                "period": 22,
                "value": 120
              },
              {
                "period": 23,
                "value": 120
              },
              {
                "period": 24,
                "value": 120
              }
            ]
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "San Marcos 500/230 / La Virginia 500/230",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('SNMARC:500:ATraf02:P:MvMoment')+('VIRGIN:500:ATraf02:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187269",
              "C0187694",
              "C0187268",
              "C0186847"
            ],
            "consignments": [
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 490
              },
              {
                "period": 2,
                "value": 490
              },
              {
                "period": 3,
                "value": 490
              },
              {
                "period": 4,
                "value": 490
              },
              {
                "period": 5,
                "value": 490
              },
              {
                "period": 6,
                "value": 490
              },
              {
                "period": 7,
                "value": 490
              },
              {
                "period": 8,
                "value": 490
              },
              {
                "period": 9,
                "value": 490
              },
              {
                "period": 10,
                "value": 490
              },
              {
                "period": 11,
                "value": 490
              },
              {
                "period": 12,
                "value": 490
              },
              {
                "period": 13,
                "value": 490
              },
              {
                "period": 14,
                "value": 490
              },
              {
                "period": 15,
                "value": 490
              },
              {
                "period": 16,
                "value": 490
              },
              {
                "period": 17,
                "value": 490
              },
              {
                "period": 18,
                "value": 490
              },
              {
                "period": 19,
                "value": 490
              },
              {
                "period": 20,
                "value": 490
              },
              {
                "period": 21,
                "value": 490
              },
              {
                "period": 22,
                "value": 490
              },
              {
                "period": 23,
                "value": 490
              },
              {
                "period": 24,
                "value": 490
              }
            ]
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "Virginia - San Marcos 1 500 T1 / Yumbo 1 230/115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('SNMARC:500:VIRGIN1:P:MvMoment')+('YUMBO:230:ATraf01:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187694",
              "C0186847",
              "C0187268",
              "C0187269"
            ],
            "consignments": [
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 455
              },
              {
                "period": 2,
                "value": 455
              },
              {
                "period": 3,
                "value": 455
              },
              {
                "period": 4,
                "value": 455
              },
              {
                "period": 5,
                "value": 455
              },
              {
                "period": 6,
                "value": 455
              },
              {
                "period": 7,
                "value": 455
              },
              {
                "period": 8,
                "value": 455
              },
              {
                "period": 9,
                "value": 455
              },
              {
                "period": 10,
                "value": 455
              },
              {
                "period": 11,
                "value": 455
              },
              {
                "period": 12,
                "value": 455
              },
              {
                "period": 13,
                "value": 455
              },
              {
                "period": 14,
                "value": 455
              },
              {
                "period": 15,
                "value": 455
              },
              {
                "period": 16,
                "value": 455
              },
              {
                "period": 17,
                "value": 455
              },
              {
                "period": 18,
                "value": 455
              },
              {
                "period": 19,
                "value": 455
              },
              {
                "period": 20,
                "value": 455
              },
              {
                "period": 21,
                "value": 455
              },
              {
                "period": 22,
                "value": 455
              },
              {
                "period": 23,
                "value": 455
              },
              {
                "period": 24,
                "value": 455
              }
            ]
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "Yumbo - Alferez 220 Kv / Aguablanca - Alferez II 1 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('ALFERE:230:YUMBO1:P:MvMoment')+-('ALFER2:115:AGUABL1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187268",
              "C0187269",
              "C0186847",
              "C0187694"
            ],
            "consignments": [
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 280
              },
              {
                "period": 2,
                "value": 280
              },
              {
                "period": 3,
                "value": 280
              },
              {
                "period": 4,
                "value": 280
              },
              {
                "period": 5,
                "value": 280
              },
              {
                "period": 6,
                "value": 280
              },
              {
                "period": 7,
                "value": 280
              },
              {
                "period": 8,
                "value": 280
              },
              {
                "period": 9,
                "value": 280
              },
              {
                "period": 10,
                "value": 280
              },
              {
                "period": 11,
                "value": 280
              },
              {
                "period": 12,
                "value": 280
              },
              {
                "period": 13,
                "value": 280
              },
              {
                "period": 14,
                "value": 280
              },
              {
                "period": 15,
                "value": 280
              },
              {
                "period": 16,
                "value": 280
              },
              {
                "period": 17,
                "value": 280
              },
              {
                "period": 18,
                "value": 280
              },
              {
                "period": 19,
                "value": 280
              },
              {
                "period": 20,
                "value": 280
              },
              {
                "period": 21,
                "value": 280
              },
              {
                "period": 22,
                "value": 280
              },
              {
                "period": 23,
                "value": 280
              },
              {
                "period": 24,
                "value": 280
              }
            ]
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "Yumbo - Chipichape 2 115 / Yumbo - La Campiña 1 115 kv",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('CHIPIC:115:TYUMBO1:P:MvMoment')+-('LACAMP:115:TYUMBO1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0186847",
              "C0187269",
              "C0187268",
              "C0187694"
            ],
            "consignments": [
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 125
              },
              {
                "period": 2,
                "value": 125
              },
              {
                "period": 3,
                "value": 125
              },
              {
                "period": 4,
                "value": 125
              },
              {
                "period": 5,
                "value": 125
              },
              {
                "period": 6,
                "value": 125
              },
              {
                "period": 7,
                "value": 125
              },
              {
                "period": 8,
                "value": 115
              },
              {
                "period": 9,
                "value": 115
              },
              {
                "period": 10,
                "value": 115
              },
              {
                "period": 11,
                "value": 115
              },
              {
                "period": 12,
                "value": 115
              },
              {
                "period": 13,
                "value": 115
              },
              {
                "period": 14,
                "value": 115
              },
              {
                "period": 15,
                "value": 115
              },
              {
                "period": 16,
                "value": 115
              },
              {
                "period": 17,
                "value": 115
              },
              {
                "period": 18,
                "value": 125
              },
              {
                "period": 19,
                "value": 125
              },
              {
                "period": 20,
                "value": 125
              },
              {
                "period": 21,
                "value": 125
              },
              {
                "period": 22,
                "value": 125
              },
              {
                "period": 23,
                "value": 125
              },
              {
                "period": 24,
                "value": 125
              }
            ]
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "Yumbo - Pance 1 220 / Yumbo 1 230/115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('PANCE:230:YUMBO1:P:MvMoment')+('YUMBO:230:ATraf01:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187269",
              "C0186847",
              "C0187268",
              "C0187694"
            ],
            "consignments": [
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 190
              },
              {
                "period": 2,
                "value": 190
              },
              {
                "period": 3,
                "value": 190
              },
              {
                "period": 4,
                "value": 190
              },
              {
                "period": 5,
                "value": 190
              },
              {
                "period": 6,
                "value": 190
              },
              {
                "period": 7,
                "value": 190
              },
              {
                "period": 8,
                "value": 190
              },
              {
                "period": 9,
                "value": 190
              },
              {
                "period": 10,
                "value": 190
              },
              {
                "period": 11,
                "value": 190
              },
              {
                "period": 12,
                "value": 190
              },
              {
                "period": 13,
                "value": 190
              },
              {
                "period": 14,
                "value": 190
              },
              {
                "period": 15,
                "value": 190
              },
              {
                "period": 16,
                "value": 190
              },
              {
                "period": 17,
                "value": 190
              },
              {
                "period": 18,
                "value": 190
              },
              {
                "period": 19,
                "value": 190
              },
              {
                "period": 20,
                "value": 190
              },
              {
                "period": 21,
                "value": 190
              },
              {
                "period": 22,
                "value": 190
              },
              {
                "period": 23,
                "value": 190
              },
              {
                "period": 24,
                "value": 190
              }
            ]
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "Yumbo - Pance 1 220 / Yumbo 3 230/115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('PANCE:230:YUMBO1:P:MvMoment')+('YUMBO:230:ATraf03:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0186847",
              "C0187269",
              "C0187694",
              "C0187268"
            ],
            "consignments": [
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 190
              },
              {
                "period": 2,
                "value": 190
              },
              {
                "period": 3,
                "value": 190
              },
              {
                "period": 4,
                "value": 190
              },
              {
                "period": 5,
                "value": 190
              },
              {
                "period": 6,
                "value": 190
              },
              {
                "period": 7,
                "value": 190
              },
              {
                "period": 8,
                "value": 190
              },
              {
                "period": 9,
                "value": 190
              },
              {
                "period": 10,
                "value": 190
              },
              {
                "period": 11,
                "value": 190
              },
              {
                "period": 12,
                "value": 190
              },
              {
                "period": 13,
                "value": 190
              },
              {
                "period": 14,
                "value": 190
              },
              {
                "period": 15,
                "value": 190
              },
              {
                "period": 16,
                "value": 190
              },
              {
                "period": 17,
                "value": 190
              },
              {
                "period": 18,
                "value": 190
              },
              {
                "period": 19,
                "value": 190
              },
              {
                "period": 20,
                "value": 190
              },
              {
                "period": 21,
                "value": 190
              },
              {
                "period": 22,
                "value": 190
              },
              {
                "period": 23,
                "value": 190
              },
              {
                "period": 24,
                "value": 190
              }
            ]
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "Yumbo - San Luis 1 115 / Yumbo - San Luis 2 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('SNLUIS:115:TYUMBO1:P:MvMoment')+-('SNLUIS:115:TYUMBO2:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187269",
              "C0187694",
              "C0187268",
              "C0186847"
            ],
            "consignments": [
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 200
              },
              {
                "period": 2,
                "value": 200
              },
              {
                "period": 3,
                "value": 200
              },
              {
                "period": 4,
                "value": 200
              },
              {
                "period": 5,
                "value": 200
              },
              {
                "period": 6,
                "value": 200
              },
              {
                "period": 7,
                "value": 200
              },
              {
                "period": 8,
                "value": 200
              },
              {
                "period": 9,
                "value": 200
              },
              {
                "period": 10,
                "value": 200
              },
              {
                "period": 11,
                "value": 200
              },
              {
                "period": 12,
                "value": 200
              },
              {
                "period": 13,
                "value": 200
              },
              {
                "period": 14,
                "value": 200
              },
              {
                "period": 15,
                "value": 200
              },
              {
                "period": 16,
                "value": 200
              },
              {
                "period": 17,
                "value": 200
              },
              {
                "period": 18,
                "value": 200
              },
              {
                "period": 19,
                "value": 200
              },
              {
                "period": 20,
                "value": 200
              },
              {
                "period": 21,
                "value": 200
              },
              {
                "period": 22,
                "value": 200
              },
              {
                "period": 23,
                "value": 200
              },
              {
                "period": 24,
                "value": 200
              }
            ]
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "Yumbo - San Marcos 1 115 / Yumbo 2 230/115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('SNMARC:115:TYUMBO1:P:MvMoment')+('YUMBO:230:ATraf02:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0186847",
              "C0187694",
              "C0187269",
              "C0187268"
            ],
            "consignments": [
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 270
              },
              {
                "period": 2,
                "value": 270
              },
              {
                "period": 3,
                "value": 270
              },
              {
                "period": 4,
                "value": 270
              },
              {
                "period": 5,
                "value": 270
              },
              {
                "period": 6,
                "value": 270
              },
              {
                "period": 7,
                "value": 270
              },
              {
                "period": 8,
                "value": 270
              },
              {
                "period": 9,
                "value": 270
              },
              {
                "period": 10,
                "value": 270
              },
              {
                "period": 11,
                "value": 270
              },
              {
                "period": 12,
                "value": 270
              },
              {
                "period": 13,
                "value": 270
              },
              {
                "period": 14,
                "value": 270
              },
              {
                "period": 15,
                "value": 270
              },
              {
                "period": 16,
                "value": 270
              },
              {
                "period": 17,
                "value": 270
              },
              {
                "period": 18,
                "value": 270
              },
              {
                "period": 19,
                "value": 270
              },
              {
                "period": 20,
                "value": 270
              },
              {
                "period": 21,
                "value": 270
              },
              {
                "period": 22,
                "value": 270
              },
              {
                "period": 23,
                "value": 270
              },
              {
                "period": 24,
                "value": 270
              }
            ]
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "Yumbo - San Marcos 1 220 / Yumbo 4 230/115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('SNMARC:230:YUMBO1:P:MvMoment')+('YUMBO:230:ATraf04:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0186847",
              "C0187268",
              "C0187694",
              "C0187269"
            ],
            "consignments": [
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 295
              },
              {
                "period": 2,
                "value": 295
              },
              {
                "period": 3,
                "value": 295
              },
              {
                "period": 4,
                "value": 295
              },
              {
                "period": 5,
                "value": 295
              },
              {
                "period": 6,
                "value": 295
              },
              {
                "period": 7,
                "value": 295
              },
              {
                "period": 8,
                "value": 295
              },
              {
                "period": 9,
                "value": 295
              },
              {
                "period": 10,
                "value": 295
              },
              {
                "period": 11,
                "value": 295
              },
              {
                "period": 12,
                "value": 295
              },
              {
                "period": 13,
                "value": 295
              },
              {
                "period": 14,
                "value": 295
              },
              {
                "period": 15,
                "value": 295
              },
              {
                "period": 16,
                "value": 295
              },
              {
                "period": 17,
                "value": 295
              },
              {
                "period": 18,
                "value": 295
              },
              {
                "period": 19,
                "value": 295
              },
              {
                "period": 20,
                "value": 295
              },
              {
                "period": 21,
                "value": 295
              },
              {
                "period": 22,
                "value": 295
              },
              {
                "period": 23,
                "value": 295
              },
              {
                "period": 24,
                "value": 295
              }
            ]
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "Yumbo 1 230/115 + Yumbo 3 230/115 + Yumbo - Pance 1 220 / Yumbo 4 230/115 (2)",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('YUMBO:230:ATraf01:P:MvMoment')+('YUMBO:230:ATraf03:P:MvMoment')+-('PANCE:230:YUMBO1:P:MvMoment')+('YUMBO:230:ATraf04:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187269",
              "C0187268",
              "C0186847",
              "C0187694"
            ],
            "consignments": [
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 300
              },
              {
                "period": 2,
                "value": 300
              },
              {
                "period": 3,
                "value": 300
              },
              {
                "period": 4,
                "value": 300
              },
              {
                "period": 5,
                "value": 300
              },
              {
                "period": 6,
                "value": 300
              },
              {
                "period": 7,
                "value": 300
              },
              {
                "period": 8,
                "value": 300
              },
              {
                "period": 9,
                "value": 300
              },
              {
                "period": 10,
                "value": 300
              },
              {
                "period": 11,
                "value": 300
              },
              {
                "period": 12,
                "value": 300
              },
              {
                "period": 13,
                "value": 300
              },
              {
                "period": 14,
                "value": 300
              },
              {
                "period": 15,
                "value": 300
              },
              {
                "period": 16,
                "value": 300
              },
              {
                "period": 17,
                "value": 300
              },
              {
                "period": 18,
                "value": 300
              },
              {
                "period": 19,
                "value": 300
              },
              {
                "period": 20,
                "value": 300
              },
              {
                "period": 21,
                "value": 300
              },
              {
                "period": 22,
                "value": 300
              },
              {
                "period": 23,
                "value": 300
              },
              {
                "period": 24,
                "value": 300
              }
            ]
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "Yumbo 2 230/115 + Yumbo 4 230/115 + Yumbo - Alferez 220 Kv / Yumbo 1 230/115 (1)(3)",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('YUMBO:230:ATraf02:P:MvMoment')+('YUMBO:230:ATraf04:P:MvMoment')+-('ALFERE:230:YUMBO1:P:MvMoment')+('YUMBO:230:ATraf01:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187269",
              "C0187694",
              "C0187268",
              "C0186847"
            ],
            "consignments": [
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 335
              },
              {
                "period": 2,
                "value": 335
              },
              {
                "period": 3,
                "value": 335
              },
              {
                "period": 4,
                "value": 335
              },
              {
                "period": 5,
                "value": 335
              },
              {
                "period": 6,
                "value": 335
              },
              {
                "period": 7,
                "value": 335
              },
              {
                "period": 8,
                "value": 335
              },
              {
                "period": 9,
                "value": 335
              },
              {
                "period": 10,
                "value": 335
              },
              {
                "period": 11,
                "value": 335
              },
              {
                "period": 12,
                "value": 335
              },
              {
                "period": 13,
                "value": 335
              },
              {
                "period": 14,
                "value": 335
              },
              {
                "period": 15,
                "value": 335
              },
              {
                "period": 16,
                "value": 335
              },
              {
                "period": 17,
                "value": 335
              },
              {
                "period": 18,
                "value": 335
              },
              {
                "period": 19,
                "value": 335
              },
              {
                "period": 20,
                "value": 335
              },
              {
                "period": 21,
                "value": 335
              },
              {
                "period": 22,
                "value": 335
              },
              {
                "period": 23,
                "value": 335
              },
              {
                "period": 24,
                "value": 335
              }
            ]
          }
        ]
      },
      {
        "categoryName": "PLANTA /  MW / UNIDADES",
        "details": [
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "Unidades en (BETANIA + QUIMBO)",
            "parameterString": "G,un",
            "category": "PLANTA /  MW / UNIDADES",
            "piFormula": "((IF 'BETANI:230:TrfGen01:CB:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'BETANI:230:TrfGen02:CB:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'BETANI:230:TrfGen03:CB:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'TESALI:13.8:Gen01:CB:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'TESALI:13.8:Gen02:CB:Status' = \"Close\" THEN 1 ELSE 0))",
            "consignmentConsecutives": [
              "C0187268",
              "C0186847",
              "C0187694",
              "C0187269"
            ],
            "consignments": [
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 1
              },
              {
                "period": 2,
                "value": 1
              },
              {
                "period": 3,
                "value": 1
              },
              {
                "period": 4,
                "value": 1
              },
              {
                "period": 5,
                "value": 1
              },
              {
                "period": 6,
                "value": 1
              },
              {
                "period": 7,
                "value": 1
              },
              {
                "period": 8,
                "value": 1
              },
              {
                "period": 9,
                "value": 1
              },
              {
                "period": 10,
                "value": 1
              },
              {
                "period": 11,
                "value": 1
              },
              {
                "period": 12,
                "value": 1
              },
              {
                "period": 13,
                "value": 1
              },
              {
                "period": 14,
                "value": 1
              },
              {
                "period": 15,
                "value": 1
              },
              {
                "period": 16,
                "value": 1
              },
              {
                "period": 17,
                "value": 1
              },
              {
                "period": 18,
                "value": 1
              },
              {
                "period": 19,
                "value": 1
              },
              {
                "period": 20,
                "value": 1
              },
              {
                "period": 21,
                "value": 1
              },
              {
                "period": 22,
                "value": 1
              },
              {
                "period": 23,
                "value": 1
              },
              {
                "period": 24,
                "value": 1
              }
            ]
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "Unidades equivalentes en (ALBAN + SALVAJINA + Calima 1-4 + TERMOCALI + TERMOVALLE + BETANIA + QUIMBO)",
            "parameterString": "G,un",
            "category": "PLANTA /  MW / UNIDADES",
            "piFormula": "((IF 'ALTOAN:230:TrfGen01:CB:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'ALTOAN:230:TrfGen02:CB:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'ALTOAN:230:TrfGen03:CB:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'BAJOAN:115:TrfGen01:CB:Status' = \"Close\" THEN 0.4 ELSE 0)+(IF 'BAJOAN:115:TrfGen02:CB:Status' = \"Close\" THEN 0.4 ELSE 0)+(IF 'BAJOAN:115:TrfGen03:CB:Status' = \"Close\" THEN 0.4 ELSE 0)+(IF 'BAJOAN:115:TrfGen04:CB:Status' = \"Close\" THEN 0.4 ELSE 0)+(IF 'SALVAJ:230:TrfGen01:CB:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'SALVAJ:230:TrfGen02:CB:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'SALVAJ:230:TrfGen03:CB:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'CALIMA:115:TrfGen01:CB:Status' = \"Close\" THEN 0.5 ELSE 0)+(IF 'CALIMA:115:TrfGen02:CB:Status' = \"Close\" THEN 0.5 ELSE 0)+(IF 'CALIMA:115:TrfGen03:CB:Status' = \"Close\" THEN 0.5 ELSE 0)+(IF 'CALIMA:115:TrfGen04:CB:Status' = \"Close\" THEN 0.5 ELSE 0)+(IF 'EMCALI:13.8:Gen02:CB:Status' = \"Close\" THEN 3 ELSE 0)+(IF 'TVALLE:115:TrfGen01:CB:Status' = \"Close\" THEN 1.5 ELSE 0)+(IF 'TVALLE:115:TrfGen02:CB:Status' = \"Close\" THEN 1.5 ELSE 0)+(IF 'BETANI:230:TrfGen01:CB:Status' = \"Close\" THEN 2 ELSE 0)+(IF 'BETANI:230:TrfGen02:CB:Status' = \"Close\" THEN 2 ELSE 0)+(IF 'BETANI:230:TrfGen03:CB:Status' = \"Close\" THEN 2 ELSE 0)+(IF 'TESALI:13.8:Gen01:CB:Status' = \"Close\" THEN 2 ELSE 0)+(IF 'TESALI:13.8:Gen02:CB:Status' = \"Close\" THEN 2 ELSE 0))",
            "consignmentConsecutives": [
              "C0187269",
              "C0186847",
              "C0187268",
              "C0187694"
            ],
            "consignments": [
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 3
              },
              {
                "period": 2,
                "value": 3
              },
              {
                "period": 3,
                "value": 3
              },
              {
                "period": 4,
                "value": 3
              },
              {
                "period": 5,
                "value": 3
              },
              {
                "period": 24,
                "value": 3
              }
            ]
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "Unidades equivalentes en (ALBAN + SALVAJINA + Calima 1-4 + TERMOCALI + TERMOVALLE)",
            "parameterString": "G,un",
            "category": "PLANTA /  MW / UNIDADES",
            "piFormula": "((IF 'ALTOAN:230:TrfGen01:CB:Status' = \"Close\" THEN 1.5 ELSE 0)+(IF 'ALTOAN:230:TrfGen02:CB:Status' = \"Close\" THEN 1.5 ELSE 0)+(IF 'ALTOAN:230:TrfGen03:CB:Status' = \"Close\" THEN 0 ELSE 0)+(IF 'BAJOAN:115:TrfGen01:CB:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'BAJOAN:115:TrfGen02:CB:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'BAJOAN:115:TrfGen03:CB:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'BAJOAN:115:TrfGen04:CB:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'SALVAJ:230:TrfGen01:CB:Status' = \"Close\" THEN 1.5 ELSE 0)+(IF 'SALVAJ:230:TrfGen02:CB:Status' = \"Close\" THEN 1.5 ELSE 0)+(IF 'SALVAJ:230:TrfGen03:CB:Status' = \"Close\" THEN 1.5 ELSE 0)+(IF 'CALIMA:115:TrfGen01:CB:Status' = \"Close\" THEN 0.5 ELSE 0)+(IF 'CALIMA:115:TrfGen02:CB:Status' = \"Close\" THEN 0.5 ELSE 0)+(IF 'CALIMA:115:TrfGen03:CB:Status' = \"Close\" THEN 0.5 ELSE 0)+(IF 'CALIMA:115:TrfGen04:CB:Status' = \"Close\" THEN 0.5 ELSE 0)+(IF 'EMCALI:13.8:Gen02:CB:Status' = \"Close\" THEN 3 ELSE 0)+(IF 'TVALLE:115:TrfGen01:CB:Status' = \"Close\" THEN 0.5 ELSE 0)+(IF 'TVALLE:115:TrfGen02:CB:Status' = \"Close\" THEN 0.5 ELSE 0))",
            "consignmentConsecutives": [
              "C0187268",
              "C0187269",
              "C0186847",
              "C0187694"
            ],
            "consignments": [
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 6,
                "value": 1
              },
              {
                "period": 7,
                "value": 1
              },
              {
                "period": 8,
                "value": 1
              },
              {
                "period": 9,
                "value": 1
              },
              {
                "period": 10,
                "value": 1
              },
              {
                "period": 11,
                "value": 1
              },
              {
                "period": 12,
                "value": 1
              },
              {
                "period": 13,
                "value": 1
              },
              {
                "period": 14,
                "value": 1
              },
              {
                "period": 15,
                "value": 1
              },
              {
                "period": 16,
                "value": 1
              },
              {
                "period": 17,
                "value": 1
              },
              {
                "period": 18,
                "value": 1
              },
              {
                "period": 19,
                "value": 1
              },
              {
                "period": 20,
                "value": 1
              },
              {
                "period": 21,
                "value": 1
              },
              {
                "period": 22,
                "value": 1
              },
              {
                "period": 23,
                "value": 1
              }
            ]
          }
        ]
      },
      {
        "categoryName": "RECOMENDACIONES OPERATIVAS ADICIONALES",
        "details": [
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "(1) En caso de requerirse generación de seguridad para cubir este corte, se recomienda cerrar el by pass de la compensacion serie de los circuitos Esmeralda - Yumbo 2 y 3 230 kV",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0187694",
              "C0186847",
              "C0187269",
              "C0187268"
            ],
            "consignments": [
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "(2) Refleja el rd de la barra 3 Seccion 1 de Yumbo 220 kV",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0187268",
              "C0187694",
              "C0187269",
              "C0186847"
            ],
            "consignments": [
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "(3) Refleja el rd de la barra 1 Seccion 2 de Yumbo 220 kV",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0186847",
              "C0187268",
              "C0187269",
              "C0187694"
            ],
            "consignments": [
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "En caso de una falla en barras en un escenario de operación de baja demanda, alta generación en el área Suroccidental y alta importación desde Ecuador, se puede presentar problemas de estabilidad angular en las unidades de generación en las plantas de la subárea Valle. Esto puede conducir a  techos de generación en estas plantas. Estas recomendaciones son reevaluadas por el despacho y en la operación de tiempo real.",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0186847",
              "C0187269",
              "C0187268",
              "C0187694"
            ],
            "consignments": [
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "En los periodos 1 al 24 puede operar el esquema de separación de areas Colombia Ecuador 230 kV en cualquier valor de intercambio y sentido.",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0187269",
              "C0187694",
              "C0186847",
              "C0187268"
            ],
            "consignments": [
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "En los periodos 1 al 24 se debe operar con los elementos de Yumbo 220 kV separados en dos barras asi:\r\n\r\nEn Barra 3 Seccion 1 de Yumbo 220 kV :\r\nLinea Yumbo - Pance 220 kV\r\nLinea Yumbo - Esmeralda 2 220 kV\r\nLinea Yumbo - Esmeralda 3 220 kV\r\nTrafos 1 y 3 de Yumbo 220/110 kV\r\n\r\nEn Barra1 Seccion 2 de Yumbo 220 kV:\r\nLinea Yumbo - Alto anchicaya 220 kV\r\nLinea Yumbo - San Marcos 220 kV\r\nLinea Yumbo - Alferez 220 kV\r\nTrafos 2 y 4 de Yumbo 220/110 kV",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0186847",
              "C0187694",
              "C0187269",
              "C0187268"
            ],
            "consignments": [
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "La barra 3 de Yumbo 220 kV queda seccionada en dos partes. En la sección 2 de la barra 3, solo se encuentra conectada la salida de la subestación móvil que energiza el transformador 2 230/115 kV, por tanto a esta sección de barra no es posible conectar ninguna otra bahía. \r\nEn la sección 1 de barra 3  se encuentra conectada la salida de la subestación móvil que actualmente permite la salida hacia el circuito Esmeralda 3, por tanto a esta sección de barra no es posible conectar ninguna otra bahía.",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0187694",
              "C0186847",
              "C0187268",
              "C0187269"
            ],
            "consignments": [
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "Se reajustan los tiempos de la zona reversa de las bahías de todas las líneas y de los transformadores de Yumbo 220 kV a 350 ms.",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0186847",
              "C0187269",
              "C0187694",
              "C0187268"
            ],
            "consignments": [
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          }
        ]
      },
      {
        "categoryName": "TENSIONES",
        "details": [
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "Tensión Mínima Requerida en Jamondino 230 Barra1",
            "parameterString": "T,Min",
            "category": "TENSIONES",
            "piFormula": "('JAMOND:230:Barra1:U:MvMoment')",
            "consignmentConsecutives": [
              "C0187694",
              "C0187269",
              "C0186847",
              "C0187268"
            ],
            "consignments": [
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 234
              },
              {
                "period": 2,
                "value": 234
              },
              {
                "period": 3,
                "value": 234
              },
              {
                "period": 4,
                "value": 234
              },
              {
                "period": 5,
                "value": 234
              },
              {
                "period": 6,
                "value": 234
              },
              {
                "period": 7,
                "value": 234
              },
              {
                "period": 8,
                "value": 234
              },
              {
                "period": 9,
                "value": 234
              },
              {
                "period": 10,
                "value": 234
              },
              {
                "period": 11,
                "value": 234
              },
              {
                "period": 12,
                "value": 234
              },
              {
                "period": 13,
                "value": 234
              },
              {
                "period": 14,
                "value": 234
              },
              {
                "period": 15,
                "value": 234
              },
              {
                "period": 16,
                "value": 234
              },
              {
                "period": 17,
                "value": 234
              },
              {
                "period": 18,
                "value": 234
              },
              {
                "period": 19,
                "value": 234
              },
              {
                "period": 20,
                "value": 234
              },
              {
                "period": 21,
                "value": 234
              },
              {
                "period": 22,
                "value": 234
              },
              {
                "period": 23,
                "value": 234
              },
              {
                "period": 24,
                "value": 234
              }
            ]
          },
          {
            "recommendationId": "28c70698-1405-4e09-8615-2060c081e35d",
            "description": "Tensión Mínima Requerida en San Bernardino 220",
            "parameterString": "T,Min",
            "category": "TENSIONES",
            "piFormula": "('SNBERN:230:Barra1:U:MvMoment')",
            "consignmentConsecutives": [
              "C0187694",
              "C0187268",
              "C0186847",
              "C0187269"
            ],
            "consignments": [
              {
                "consecutive": "C0187694",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "17 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187268",
                "elementName": "BT YUMBO 2 90 MVA 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186847",
                "elementName": "BL3 YUMBO A ESMERALDA 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187269",
                "elementName": "MODULO YUMBO DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 231
              },
              {
                "period": 2,
                "value": 231
              },
              {
                "period": 3,
                "value": 231
              },
              {
                "period": 4,
                "value": 231
              },
              {
                "period": 5,
                "value": 231
              },
              {
                "period": 6,
                "value": 233
              },
              {
                "period": 7,
                "value": 233
              },
              {
                "period": 8,
                "value": 233
              },
              {
                "period": 9,
                "value": 233
              },
              {
                "period": 10,
                "value": 233
              },
              {
                "period": 11,
                "value": 233
              },
              {
                "period": 12,
                "value": 233
              },
              {
                "period": 13,
                "value": 233
              },
              {
                "period": 14,
                "value": 233
              },
              {
                "period": 15,
                "value": 233
              },
              {
                "period": 16,
                "value": 233
              },
              {
                "period": 17,
                "value": 233
              },
              {
                "period": 18,
                "value": 233
              },
              {
                "period": 19,
                "value": 233
              },
              {
                "period": 20,
                "value": 233
              },
              {
                "period": 21,
                "value": 233
              },
              {
                "period": 22,
                "value": 233
              },
              {
                "period": 23,
                "value": 231
              },
              {
                "period": 24,
                "value": 231
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "d22af51e-a48e-4051-a3f8-d0adeae48567",
    "date": "2021-02-12T00:00:00",
    "consecutiveByDate": 2,
    "asociation": "MANTENIMIENTOS",
    "detailsByCategory": [
      {
        "categoryName": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
        "details": [
          {
            "recommendationId": "d22af51e-a48e-4051-a3f8-d0adeae48567",
            "description": "Alferez II - Melendez 1 115 / San Marcos - Yumbo 1 115 (2)",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('ALFER2:115:MELEND1:P:MvMoment')+('SNMARC:115:TYUMBO1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185159"
            ],
            "consignments": [
              {
                "consecutive": "C0185159",
                "elementName": "SAN MARCOS (VALLE) - TERMOYUMBO 2 115 kV",
                "periods": "8 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 175
              },
              {
                "period": 9,
                "value": 175
              },
              {
                "period": 10,
                "value": 175
              },
              {
                "period": 11,
                "value": 175
              },
              {
                "period": 12,
                "value": 175
              },
              {
                "period": 13,
                "value": 175
              },
              {
                "period": 14,
                "value": 175
              },
              {
                "period": 15,
                "value": 175
              },
              {
                "period": 16,
                "value": 175
              },
              {
                "period": 17,
                "value": 175
              }
            ]
          },
          {
            "recommendationId": "d22af51e-a48e-4051-a3f8-d0adeae48567",
            "description": "Alto Anchi - Pance 1 220 / San Marcos - Yumbo 1 115 (2)",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('ALTOAN:230:PANCE1:P:MvMoment')+('SNMARC:115:TYUMBO1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185159"
            ],
            "consignments": [
              {
                "consecutive": "C0185159",
                "elementName": "SAN MARCOS (VALLE) - TERMOYUMBO 2 115 kV",
                "periods": "8 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 235
              },
              {
                "period": 9,
                "value": 235
              },
              {
                "period": 10,
                "value": 235
              },
              {
                "period": 11,
                "value": 235
              },
              {
                "period": 12,
                "value": 235
              },
              {
                "period": 13,
                "value": 235
              },
              {
                "period": 14,
                "value": 235
              },
              {
                "period": 15,
                "value": 235
              },
              {
                "period": 16,
                "value": 235
              },
              {
                "period": 17,
                "value": 235
              }
            ]
          },
          {
            "recommendationId": "d22af51e-a48e-4051-a3f8-d0adeae48567",
            "description": "Chipichape - Bajo Anchi 1 115 / San Marcos - Yumbo 1 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('BAJOAN:115:CHIPIC1:P:MvMoment')+('SNMARC:115:TYUMBO1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185159"
            ],
            "consignments": [
              {
                "consecutive": "C0185159",
                "elementName": "SAN MARCOS (VALLE) - TERMOYUMBO 2 115 kV",
                "periods": "8 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 95
              },
              {
                "period": 9,
                "value": 95
              },
              {
                "period": 10,
                "value": 95
              },
              {
                "period": 11,
                "value": 95
              },
              {
                "period": 12,
                "value": 95
              },
              {
                "period": 13,
                "value": 95
              },
              {
                "period": 14,
                "value": 95
              },
              {
                "period": 15,
                "value": 95
              },
              {
                "period": 16,
                "value": 95
              },
              {
                "period": 17,
                "value": 95
              }
            ]
          },
          {
            "recommendationId": "d22af51e-a48e-4051-a3f8-d0adeae48567",
            "description": "Pance - San Antonio 1 115 / San Marcos - Yumbo 1 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('PANCE:115:SNANTO1:P:MvMoment')+('SNMARC:115:TYUMBO1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185159"
            ],
            "consignments": [
              {
                "consecutive": "C0185159",
                "elementName": "SAN MARCOS (VALLE) - TERMOYUMBO 2 115 kV",
                "periods": "8 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 140
              },
              {
                "period": 9,
                "value": 140
              },
              {
                "period": 10,
                "value": 140
              },
              {
                "period": 11,
                "value": 140
              },
              {
                "period": 12,
                "value": 140
              },
              {
                "period": 13,
                "value": 140
              },
              {
                "period": 14,
                "value": 140
              },
              {
                "period": 15,
                "value": 140
              },
              {
                "period": 16,
                "value": 140
              },
              {
                "period": 17,
                "value": 140
              }
            ]
          },
          {
            "recommendationId": "d22af51e-a48e-4051-a3f8-d0adeae48567",
            "description": "San Marcos - Juanchito 1 220 / San Marcos - Yumbo 1 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('JUANCH:230:SNMARC1:P:MvMoment')+('SNMARC:115:TYUMBO1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185159"
            ],
            "consignments": [
              {
                "consecutive": "C0185159",
                "elementName": "SAN MARCOS (VALLE) - TERMOYUMBO 2 115 kV",
                "periods": "8 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 270
              },
              {
                "period": 9,
                "value": 270
              },
              {
                "period": 10,
                "value": 270
              },
              {
                "period": 11,
                "value": 270
              },
              {
                "period": 12,
                "value": 270
              },
              {
                "period": 13,
                "value": 270
              },
              {
                "period": 14,
                "value": 270
              },
              {
                "period": 15,
                "value": 270
              },
              {
                "period": 16,
                "value": 270
              },
              {
                "period": 17,
                "value": 270
              }
            ]
          },
          {
            "recommendationId": "d22af51e-a48e-4051-a3f8-d0adeae48567",
            "description": "San Marcos - Yumbo 1 115 (3)",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('SNMARC:115:TYUMBO1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185159"
            ],
            "consignments": [
              {
                "consecutive": "C0185159",
                "elementName": "SAN MARCOS (VALLE) - TERMOYUMBO 2 115 kV",
                "periods": "8 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 110
              },
              {
                "period": 9,
                "value": 110
              },
              {
                "period": 10,
                "value": 110
              },
              {
                "period": 11,
                "value": 110
              },
              {
                "period": 12,
                "value": 110
              },
              {
                "period": 13,
                "value": 110
              },
              {
                "period": 14,
                "value": 110
              },
              {
                "period": 15,
                "value": 110
              },
              {
                "period": 16,
                "value": 110
              },
              {
                "period": 17,
                "value": 110
              }
            ]
          },
          {
            "recommendationId": "d22af51e-a48e-4051-a3f8-d0adeae48567",
            "description": "San Marcos - Yumbo 1 115 / Chipichape - Bajo Anchi 1 115 (1)",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('SNMARC:115:TYUMBO1:P:MvMoment')+-('BAJOAN:115:CHIPIC1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185159"
            ],
            "consignments": [
              {
                "consecutive": "C0185159",
                "elementName": "SAN MARCOS (VALLE) - TERMOYUMBO 2 115 kV",
                "periods": "8 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 80
              },
              {
                "period": 9,
                "value": 80
              },
              {
                "period": 10,
                "value": 80
              },
              {
                "period": 11,
                "value": 80
              },
              {
                "period": 12,
                "value": 80
              },
              {
                "period": 13,
                "value": 80
              },
              {
                "period": 14,
                "value": 80
              },
              {
                "period": 15,
                "value": 80
              },
              {
                "period": 16,
                "value": 80
              },
              {
                "period": 17,
                "value": 80
              }
            ]
          },
          {
            "recommendationId": "d22af51e-a48e-4051-a3f8-d0adeae48567",
            "description": "San Marcos - Yumbo 1 220 / San Marcos - Yumbo 1 115 (2)",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('SNMARC:230:YUMBO1:P:MvMoment')+('SNMARC:115:TYUMBO1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185159"
            ],
            "consignments": [
              {
                "consecutive": "C0185159",
                "elementName": "SAN MARCOS (VALLE) - TERMOYUMBO 2 115 kV",
                "periods": "8 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 320
              },
              {
                "period": 9,
                "value": 320
              },
              {
                "period": 10,
                "value": 320
              },
              {
                "period": 11,
                "value": 290
              },
              {
                "period": 12,
                "value": 290
              },
              {
                "period": 13,
                "value": 290
              },
              {
                "period": 14,
                "value": 290
              },
              {
                "period": 15,
                "value": 290
              },
              {
                "period": 16,
                "value": 290
              },
              {
                "period": 17,
                "value": 290
              }
            ]
          },
          {
            "recommendationId": "d22af51e-a48e-4051-a3f8-d0adeae48567",
            "description": "Yumbo - Alferez 220 Kv / San Marcos - Yumbo 1 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('ALFERE:230:YUMBO1:P:MvMoment')+('SNMARC:115:TYUMBO1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185159"
            ],
            "consignments": [
              {
                "consecutive": "C0185159",
                "elementName": "SAN MARCOS (VALLE) - TERMOYUMBO 2 115 kV",
                "periods": "8 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 295
              },
              {
                "period": 9,
                "value": 295
              },
              {
                "period": 10,
                "value": 295
              },
              {
                "period": 11,
                "value": 295
              },
              {
                "period": 12,
                "value": 295
              },
              {
                "period": 13,
                "value": 295
              },
              {
                "period": 14,
                "value": 295
              },
              {
                "period": 15,
                "value": 295
              },
              {
                "period": 16,
                "value": 295
              },
              {
                "period": 17,
                "value": 295
              }
            ]
          },
          {
            "recommendationId": "d22af51e-a48e-4051-a3f8-d0adeae48567",
            "description": "Yumbo - Chipichape 2 115 / Yumbo - La Campiña 1 115 kv",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('CHIPIC:115:TYUMBO1:P:MvMoment')+-('LACAMP:115:TYUMBO1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185159"
            ],
            "consignments": [
              {
                "consecutive": "C0185159",
                "elementName": "SAN MARCOS (VALLE) - TERMOYUMBO 2 115 kV",
                "periods": "8 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 115
              },
              {
                "period": 9,
                "value": 115
              },
              {
                "period": 10,
                "value": 115
              },
              {
                "period": 11,
                "value": 115
              },
              {
                "period": 12,
                "value": 115
              },
              {
                "period": 13,
                "value": 115
              },
              {
                "period": 14,
                "value": 115
              },
              {
                "period": 15,
                "value": 115
              },
              {
                "period": 16,
                "value": 115
              },
              {
                "period": 17,
                "value": 115
              }
            ]
          },
          {
            "recommendationId": "d22af51e-a48e-4051-a3f8-d0adeae48567",
            "description": "Yumbo - Pance 1 220 / San Marcos - Yumbo 1 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('PANCE:230:YUMBO1:P:MvMoment')+('SNMARC:115:TYUMBO1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185159"
            ],
            "consignments": [
              {
                "consecutive": "C0185159",
                "elementName": "SAN MARCOS (VALLE) - TERMOYUMBO 2 115 kV",
                "periods": "8 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 260
              },
              {
                "period": 9,
                "value": 260
              },
              {
                "period": 10,
                "value": 260
              },
              {
                "period": 11,
                "value": 260
              },
              {
                "period": 12,
                "value": 260
              },
              {
                "period": 13,
                "value": 260
              },
              {
                "period": 14,
                "value": 260
              },
              {
                "period": 15,
                "value": 260
              },
              {
                "period": 16,
                "value": 260
              },
              {
                "period": 17,
                "value": 260
              }
            ]
          },
          {
            "recommendationId": "d22af51e-a48e-4051-a3f8-d0adeae48567",
            "description": "Yumbo - Pance 1 220 / Yumbo 1 230/115 (3)",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('PANCE:230:YUMBO1:P:MvMoment')+('YUMBO:230:ATraf01:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185159"
            ],
            "consignments": [
              {
                "consecutive": "C0185159",
                "elementName": "SAN MARCOS (VALLE) - TERMOYUMBO 2 115 kV",
                "periods": "8 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 175
              },
              {
                "period": 9,
                "value": 175
              },
              {
                "period": 10,
                "value": 175
              },
              {
                "period": 11,
                "value": 175
              },
              {
                "period": 12,
                "value": 175
              },
              {
                "period": 13,
                "value": 175
              },
              {
                "period": 14,
                "value": 175
              },
              {
                "period": 15,
                "value": 175
              },
              {
                "period": 16,
                "value": 175
              },
              {
                "period": 17,
                "value": 175
              }
            ]
          },
          {
            "recommendationId": "d22af51e-a48e-4051-a3f8-d0adeae48567",
            "description": "Yumbo - San Luis 1 115 / Yumbo - San Luis 2 115 (3)",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('SNLUIS:115:TYUMBO1:P:MvMoment')+-('SNLUIS:115:TYUMBO2:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185159"
            ],
            "consignments": [
              {
                "consecutive": "C0185159",
                "elementName": "SAN MARCOS (VALLE) - TERMOYUMBO 2 115 kV",
                "periods": "8 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 180
              },
              {
                "period": 9,
                "value": 180
              },
              {
                "period": 10,
                "value": 180
              },
              {
                "period": 11,
                "value": 180
              },
              {
                "period": 12,
                "value": 180
              },
              {
                "period": 13,
                "value": 180
              },
              {
                "period": 14,
                "value": 180
              },
              {
                "period": 15,
                "value": 180
              },
              {
                "period": 16,
                "value": 180
              },
              {
                "period": 17,
                "value": 180
              }
            ]
          },
          {
            "recommendationId": "d22af51e-a48e-4051-a3f8-d0adeae48567",
            "description": "Yumbo - San Marcos 1 220 / Yumbo 4 230/115 (3)",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('SNMARC:230:YUMBO1:P:MvMoment')+('YUMBO:230:ATraf04:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185159"
            ],
            "consignments": [
              {
                "consecutive": "C0185159",
                "elementName": "SAN MARCOS (VALLE) - TERMOYUMBO 2 115 kV",
                "periods": "8 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 130
              },
              {
                "period": 9,
                "value": 130
              },
              {
                "period": 10,
                "value": 130
              },
              {
                "period": 11,
                "value": 130
              },
              {
                "period": 12,
                "value": 130
              },
              {
                "period": 13,
                "value": 130
              },
              {
                "period": 14,
                "value": 130
              },
              {
                "period": 15,
                "value": 130
              },
              {
                "period": 16,
                "value": 130
              },
              {
                "period": 17,
                "value": 130
              }
            ]
          }
        ]
      },
      {
        "categoryName": "PLANTA /  MW / UNIDADES",
        "details": [
          {
            "recommendationId": "d22af51e-a48e-4051-a3f8-d0adeae48567",
            "description": "Unidades en (BAJOAN)",
            "parameterString": "G,un",
            "category": "PLANTA /  MW / UNIDADES",
            "piFormula": "((IF 'BAJOAN:115:TrfGen01:CB:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'BAJOAN:115:TrfGen02:CB:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'BAJOAN:115:TrfGen03:CB:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'BAJOAN:115:TrfGen04:CB:Status' = \"Close\" THEN 1 ELSE 0))",
            "consignmentConsecutives": [
              "C0185159"
            ],
            "consignments": [
              {
                "consecutive": "C0185159",
                "elementName": "SAN MARCOS (VALLE) - TERMOYUMBO 2 115 kV",
                "periods": "8 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 1
              },
              {
                "period": 9,
                "value": 1
              },
              {
                "period": 10,
                "value": 1
              },
              {
                "period": 11,
                "value": 2
              },
              {
                "period": 12,
                "value": 2
              },
              {
                "period": 13,
                "value": 2
              },
              {
                "period": 14,
                "value": 2
              },
              {
                "period": 15,
                "value": 2
              },
              {
                "period": 16,
                "value": 2
              },
              {
                "period": 17,
                "value": 2
              }
            ]
          }
        ]
      },
      {
        "categoryName": "RECOMENDACIONES OPERATIVAS ADICIONALES",
        "details": [
          {
            "recommendationId": "d22af51e-a48e-4051-a3f8-d0adeae48567",
            "description": "(1) En caso de no poder cubrir este corte por no tenerse la generacion del bajo o estar fuera de mérito se puede considerar la opcion de cerrar el Interruptor I200 de Chipichape 115 kV. \r\n(2) Estos cortes aplican si se encuentra acoplado la subestacion Chipichape 115kV por el interruptor I200.\r\n(3) Estos cortes aplican si se encuentra acoplado la subestacion Yumbo 115kV.",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0185159"
            ],
            "consignments": [
              {
                "consecutive": "C0185159",
                "elementName": "SAN MARCOS (VALLE) - TERMOYUMBO 2 115 kV",
                "periods": "8 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": []
          },
          {
            "recommendationId": "d22af51e-a48e-4051-a3f8-d0adeae48567",
            "description": "Se recomienda acoplar las barras de Yumbo 115 kV en los periodos del P11 al P17. En caso de extender esta recomendación se debe hacer verificando que no se supere el nivel de corto de 31.5 kA de Yumbo 115 kV.",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0185159"
            ],
            "consignments": [
              {
                "consecutive": "C0185159",
                "elementName": "SAN MARCOS (VALLE) - TERMOYUMBO 2 115 kV",
                "periods": "8 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": []
          }
        ]
      },
      {
        "categoryName": "TENSIONES",
        "details": [
          {
            "recommendationId": "d22af51e-a48e-4051-a3f8-d0adeae48567",
            "description": "Tensión Mínima Requerida en Pance B1 115",
            "parameterString": "T,Min",
            "category": "TENSIONES",
            "piFormula": "('PANCE:115:Barra1:U:MvMoment')",
            "consignmentConsecutives": [
              "C0185159"
            ],
            "consignments": [
              {
                "consecutive": "C0185159",
                "elementName": "SAN MARCOS (VALLE) - TERMOYUMBO 2 115 kV",
                "periods": "8 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 116
              },
              {
                "period": 9,
                "value": 116
              },
              {
                "period": 10,
                "value": 116
              },
              {
                "period": 11,
                "value": 116
              },
              {
                "period": 12,
                "value": 116
              },
              {
                "period": 13,
                "value": 116
              },
              {
                "period": 14,
                "value": 116
              },
              {
                "period": 15,
                "value": 116
              },
              {
                "period": 16,
                "value": 116
              },
              {
                "period": 17,
                "value": 116
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "477d266c-0254-44bd-854f-e13ff4855e56",
    "date": "2021-02-12T00:00:00",
    "consecutiveByDate": 3,
    "asociation": "MANTENIMIENTOS",
    "detailsByCategory": [
      {
        "categoryName": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
        "details": [
          {
            "recommendationId": "477d266c-0254-44bd-854f-e13ff4855e56",
            "description": "Buga - San Marcos 1 115 / Tulua - Zarzal 2 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('BUGA:115:SNMARC1:P:MvMoment')+('TULUA:115:ZARZAL2:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187496",
              "C0187615"
            ],
            "consignments": [
              {
                "consecutive": "C0187496",
                "elementName": "BL1 ZARZAL A CARTAGO 115 kV",
                "periods": "3 al 18",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0187615",
                "elementName": "BL1 ZARZAL A TULUA 115 kV",
                "periods": "1 al 18",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 3,
                "value": 100
              },
              {
                "period": 4,
                "value": 100
              },
              {
                "period": 5,
                "value": 100
              },
              {
                "period": 6,
                "value": 100
              },
              {
                "period": 7,
                "value": 100
              },
              {
                "period": 8,
                "value": 100
              },
              {
                "period": 9,
                "value": 100
              },
              {
                "period": 10,
                "value": 100
              },
              {
                "period": 11,
                "value": 100
              },
              {
                "period": 12,
                "value": 100
              },
              {
                "period": 13,
                "value": 100
              },
              {
                "period": 14,
                "value": 100
              },
              {
                "period": 15,
                "value": 100
              },
              {
                "period": 16,
                "value": 100
              },
              {
                "period": 17,
                "value": 100
              },
              {
                "period": 18,
                "value": 100
              }
            ]
          },
          {
            "recommendationId": "477d266c-0254-44bd-854f-e13ff4855e56",
            "description": "Comp Serie 1 - Yumbo 2 230 / San Marcos 500/230",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('ESMERA:230:YUMBO2:P:MvMoment')+('SNMARC:500:ATraf02:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187615",
              "C0187496"
            ],
            "consignments": [
              {
                "consecutive": "C0187615",
                "elementName": "BL1 ZARZAL A TULUA 115 kV",
                "periods": "1 al 18",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0187496",
                "elementName": "BL1 ZARZAL A CARTAGO 115 kV",
                "periods": "3 al 18",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 500
              },
              {
                "period": 2,
                "value": 500
              },
              {
                "period": 3,
                "value": 500
              },
              {
                "period": 4,
                "value": 500
              },
              {
                "period": 5,
                "value": 500
              },
              {
                "period": 6,
                "value": 500
              },
              {
                "period": 7,
                "value": 500
              },
              {
                "period": 8,
                "value": 500
              },
              {
                "period": 9,
                "value": 500
              },
              {
                "period": 10,
                "value": 500
              },
              {
                "period": 11,
                "value": 500
              },
              {
                "period": 12,
                "value": 500
              },
              {
                "period": 13,
                "value": 500
              },
              {
                "period": 14,
                "value": 500
              },
              {
                "period": 15,
                "value": 500
              },
              {
                "period": 16,
                "value": 500
              },
              {
                "period": 17,
                "value": 500
              },
              {
                "period": 18,
                "value": 500
              }
            ]
          },
          {
            "recommendationId": "477d266c-0254-44bd-854f-e13ff4855e56",
            "description": "Juanchito - San Marcos 1 220 / Juanchito 2 220/115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('JUANCH:230:SNMARC1:P:MvMoment')+('JUANCH:230:ATraf02:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187496",
              "C0187615"
            ],
            "consignments": [
              {
                "consecutive": "C0187496",
                "elementName": "BL1 ZARZAL A CARTAGO 115 kV",
                "periods": "3 al 18",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0187615",
                "elementName": "BL1 ZARZAL A TULUA 115 kV",
                "periods": "1 al 18",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 3,
                "value": 245
              },
              {
                "period": 4,
                "value": 245
              },
              {
                "period": 5,
                "value": 245
              },
              {
                "period": 6,
                "value": 245
              },
              {
                "period": 7,
                "value": 245
              },
              {
                "period": 8,
                "value": 245
              },
              {
                "period": 9,
                "value": 245
              },
              {
                "period": 10,
                "value": 245
              },
              {
                "period": 11,
                "value": 245
              },
              {
                "period": 12,
                "value": 245
              },
              {
                "period": 13,
                "value": 245
              },
              {
                "period": 14,
                "value": 245
              },
              {
                "period": 15,
                "value": 245
              },
              {
                "period": 16,
                "value": 245
              },
              {
                "period": 17,
                "value": 245
              },
              {
                "period": 18,
                "value": 245
              }
            ]
          },
          {
            "recommendationId": "477d266c-0254-44bd-854f-e13ff4855e56",
            "description": "San Marcos - Buga 1 115 / San Marcos - Buga 2 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('BUGA:115:SNMARC1:P:MvMoment')+-('BUGA:115:SNMARC2:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187615",
              "C0187496"
            ],
            "consignments": [
              {
                "consecutive": "C0187615",
                "elementName": "BL1 ZARZAL A TULUA 115 kV",
                "periods": "1 al 18",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0187496",
                "elementName": "BL1 ZARZAL A CARTAGO 115 kV",
                "periods": "3 al 18",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 110
              },
              {
                "period": 2,
                "value": 110
              },
              {
                "period": 3,
                "value": 110
              },
              {
                "period": 4,
                "value": 110
              },
              {
                "period": 5,
                "value": 110
              },
              {
                "period": 6,
                "value": 110
              },
              {
                "period": 7,
                "value": 110
              },
              {
                "period": 8,
                "value": 110
              },
              {
                "period": 9,
                "value": 110
              },
              {
                "period": 10,
                "value": 110
              },
              {
                "period": 11,
                "value": 110
              },
              {
                "period": 12,
                "value": 110
              },
              {
                "period": 13,
                "value": 110
              },
              {
                "period": 14,
                "value": 110
              },
              {
                "period": 15,
                "value": 110
              },
              {
                "period": 16,
                "value": 110
              },
              {
                "period": 17,
                "value": 110
              },
              {
                "period": 18,
                "value": 110
              }
            ]
          },
          {
            "recommendationId": "477d266c-0254-44bd-854f-e13ff4855e56",
            "description": "San Marcos - Virginia 1 500 T1 / Tulua - Zarzal 2 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('SNMARC:500:VIRGIN1:P:MvMoment')+('TULUA:115:ZARZAL2:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187615",
              "C0187496"
            ],
            "consignments": [
              {
                "consecutive": "C0187615",
                "elementName": "BL1 ZARZAL A TULUA 115 kV",
                "periods": "1 al 18",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0187496",
                "elementName": "BL1 ZARZAL A CARTAGO 115 kV",
                "periods": "3 al 18",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 3,
                "value": 430
              },
              {
                "period": 4,
                "value": 430
              },
              {
                "period": 5,
                "value": 430
              },
              {
                "period": 6,
                "value": 430
              },
              {
                "period": 7,
                "value": 430
              },
              {
                "period": 8,
                "value": 430
              },
              {
                "period": 9,
                "value": 430
              },
              {
                "period": 10,
                "value": 430
              },
              {
                "period": 11,
                "value": 430
              },
              {
                "period": 12,
                "value": 430
              },
              {
                "period": 13,
                "value": 430
              },
              {
                "period": 14,
                "value": 430
              },
              {
                "period": 15,
                "value": 430
              },
              {
                "period": 16,
                "value": 430
              },
              {
                "period": 17,
                "value": 430
              },
              {
                "period": 18,
                "value": 430
              }
            ]
          }
        ]
      },
      {
        "categoryName": "TENSIONES",
        "details": [
          {
            "recommendationId": "477d266c-0254-44bd-854f-e13ff4855e56",
            "description": "Tensión Mínima Requerida en Cartago 115",
            "parameterString": "T,Min",
            "category": "TENSIONES",
            "piFormula": "('CARTGO:115:Barra2:U:MvMoment')",
            "consignmentConsecutives": [
              "C0187615",
              "C0187496"
            ],
            "consignments": [
              {
                "consecutive": "C0187615",
                "elementName": "BL1 ZARZAL A TULUA 115 kV",
                "periods": "1 al 18",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0187496",
                "elementName": "BL1 ZARZAL A CARTAGO 115 kV",
                "periods": "3 al 18",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 117
              },
              {
                "period": 2,
                "value": 117
              },
              {
                "period": 3,
                "value": 117
              },
              {
                "period": 4,
                "value": 117
              },
              {
                "period": 5,
                "value": 117
              },
              {
                "period": 6,
                "value": 117
              },
              {
                "period": 7,
                "value": 117
              },
              {
                "period": 8,
                "value": 117
              },
              {
                "period": 9,
                "value": 117
              },
              {
                "period": 10,
                "value": 117
              },
              {
                "period": 11,
                "value": 117
              },
              {
                "period": 12,
                "value": 117
              },
              {
                "period": 13,
                "value": 117
              },
              {
                "period": 14,
                "value": 117
              },
              {
                "period": 15,
                "value": 117
              },
              {
                "period": 16,
                "value": 117
              },
              {
                "period": 17,
                "value": 117
              },
              {
                "period": 18,
                "value": 117
              }
            ]
          },
          {
            "recommendationId": "477d266c-0254-44bd-854f-e13ff4855e56",
            "description": "Tensión Mínima Requerida en San Marcos 115 Barra 1",
            "parameterString": "T,Min",
            "category": "TENSIONES",
            "piFormula": "('SNMARC:115:Barra1:U:MvMoment')",
            "consignmentConsecutives": [
              "C0187615",
              "C0187496"
            ],
            "consignments": [
              {
                "consecutive": "C0187615",
                "elementName": "BL1 ZARZAL A TULUA 115 kV",
                "periods": "1 al 18",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0187496",
                "elementName": "BL1 ZARZAL A CARTAGO 115 kV",
                "periods": "3 al 18",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 117
              },
              {
                "period": 2,
                "value": 117
              },
              {
                "period": 3,
                "value": 117
              },
              {
                "period": 4,
                "value": 117
              },
              {
                "period": 5,
                "value": 117
              },
              {
                "period": 6,
                "value": 117
              },
              {
                "period": 7,
                "value": 117
              },
              {
                "period": 8,
                "value": 117
              },
              {
                "period": 9,
                "value": 117
              },
              {
                "period": 10,
                "value": 117
              },
              {
                "period": 11,
                "value": 117
              },
              {
                "period": 12,
                "value": 117
              },
              {
                "period": 13,
                "value": 117
              },
              {
                "period": 14,
                "value": 117
              },
              {
                "period": 15,
                "value": 117
              },
              {
                "period": 16,
                "value": 117
              },
              {
                "period": 17,
                "value": 117
              },
              {
                "period": 18,
                "value": 117
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "e5b4737c-7324-4190-99b1-60b1ec3b7b5a",
    "date": "2021-02-12T00:00:00",
    "consecutiveByDate": 4,
    "asociation": "MANTENIMIENTOS",
    "detailsByCategory": [
      {
        "categoryName": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
        "details": [
          {
            "recommendationId": "e5b4737c-7324-4190-99b1-60b1ec3b7b5a",
            "description": "Guaca - Flandes 2 115 / Mirolindo - Diamante 1 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('FLANDE:115:GUACA1:P:MvMoment')+-(-'MIROLI:115:DCMNTO1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187806"
            ],
            "consignments": [
              {
                "consecutive": "C0187806",
                "elementName": "BL1 FLANDES A LA GUACA 115 kV",
                "periods": "9 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 9,
                "value": 175
              },
              {
                "period": 10,
                "value": 175
              },
              {
                "period": 11,
                "value": 175
              },
              {
                "period": 12,
                "value": 175
              },
              {
                "period": 13,
                "value": 175
              },
              {
                "period": 14,
                "value": 175
              },
              {
                "period": 15,
                "value": 175
              },
              {
                "period": 16,
                "value": 175
              },
              {
                "period": 17,
                "value": 175
              }
            ]
          },
          {
            "recommendationId": "e5b4737c-7324-4190-99b1-60b1ec3b7b5a",
            "description": "Guaca - Mesa 1 220 / Guaca - Mesa 2 220 (1)",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('GUACA:230:MESA1:P:MvMoment')+('GUACA:230:MESA2:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187806"
            ],
            "consignments": [
              {
                "consecutive": "C0187806",
                "elementName": "BL1 FLANDES A LA GUACA 115 kV",
                "periods": "9 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 9,
                "value": 470
              },
              {
                "period": 10,
                "value": 470
              },
              {
                "period": 11,
                "value": 470
              },
              {
                "period": 12,
                "value": 470
              },
              {
                "period": 13,
                "value": 470
              },
              {
                "period": 14,
                "value": 470
              },
              {
                "period": 15,
                "value": 470
              },
              {
                "period": 16,
                "value": 470
              },
              {
                "period": 17,
                "value": 470
              }
            ]
          },
          {
            "recommendationId": "e5b4737c-7324-4190-99b1-60b1ec3b7b5a",
            "description": "Prado - Flandes 2 115 / Prado - Flandes 1 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('FLANDE:115:PRADO2:P:MvMoment')+-('FLANDE:115:PRADO1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187806"
            ],
            "consignments": [
              {
                "consecutive": "C0187806",
                "elementName": "BL1 FLANDES A LA GUACA 115 kV",
                "periods": "9 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 9,
                "value": 115
              },
              {
                "period": 10,
                "value": 115
              },
              {
                "period": 11,
                "value": 115
              },
              {
                "period": 12,
                "value": 115
              },
              {
                "period": 13,
                "value": 115
              },
              {
                "period": 14,
                "value": 115
              },
              {
                "period": 15,
                "value": 115
              },
              {
                "period": 16,
                "value": 115
              },
              {
                "period": 17,
                "value": 115
              }
            ]
          },
          {
            "recommendationId": "e5b4737c-7324-4190-99b1-60b1ec3b7b5a",
            "description": "Primavera - Bacata 1 500 T1 / Regivit - Cajamarca 1 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('BACATA:500:PRIMAV1:P:MvMoment')+-(-'REGIVI:115:CAJAMAt1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187806"
            ],
            "consignments": [
              {
                "consecutive": "C0187806",
                "elementName": "BL1 FLANDES A LA GUACA 115 kV",
                "periods": "9 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 9,
                "value": 810
              },
              {
                "period": 10,
                "value": 810
              },
              {
                "period": 11,
                "value": 810
              },
              {
                "period": 12,
                "value": 810
              },
              {
                "period": 13,
                "value": 810
              },
              {
                "period": 14,
                "value": 810
              },
              {
                "period": 15,
                "value": 810
              },
              {
                "period": 16,
                "value": 810
              },
              {
                "period": 17,
                "value": 810
              }
            ]
          }
        ]
      },
      {
        "categoryName": "RECOMENDACIONES OPERATIVAS ADICIONALES",
        "details": [
          {
            "recommendationId": "e5b4737c-7324-4190-99b1-60b1ec3b7b5a",
            "description": "(1) La capacidad de emergencia podrá ser 1320 A para el horario diurno (6 a.m. - 7 p.m.), siempre y cuando la carga previa sea inferior de 660 A En el caso de cumplirse esta condición el valor del corte sube a 515 MW.\r\n(1) La capacidad de emergencia podrá ser 1390 A durante media hora en horario nocturno (7 p.m. - 6 a.m.) y siempre y cuando la carga previa sea inferior de 660 A En el caso de cumplirse esta condición el valor del corte sube a 540 MW.",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0187806"
            ],
            "consignments": [
              {
                "consecutive": "C0187806",
                "elementName": "BL1 FLANDES A LA GUACA 115 kV",
                "periods": "9 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": []
          }
        ]
      },
      {
        "categoryName": "TENSIONES",
        "details": [
          {
            "recommendationId": "e5b4737c-7324-4190-99b1-60b1ec3b7b5a",
            "description": "Tensión Mínima Requerida en Guaca 115",
            "parameterString": "T,Min",
            "category": "TENSIONES",
            "piFormula": "('GUACA:115:Barra1:U:MvMoment')",
            "consignmentConsecutives": [
              "C0187806"
            ],
            "consignments": [
              {
                "consecutive": "C0187806",
                "elementName": "BL1 FLANDES A LA GUACA 115 kV",
                "periods": "9 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 9,
                "value": 119
              },
              {
                "period": 10,
                "value": 119
              },
              {
                "period": 11,
                "value": 119
              },
              {
                "period": 12,
                "value": 119
              },
              {
                "period": 13,
                "value": 119
              },
              {
                "period": 14,
                "value": 119
              },
              {
                "period": 15,
                "value": 119
              },
              {
                "period": 16,
                "value": 119
              },
              {
                "period": 17,
                "value": 119
              }
            ]
          },
          {
            "recommendationId": "e5b4737c-7324-4190-99b1-60b1ec3b7b5a",
            "description": "Tensión Mínima Requerida en Tuluni 115 kV",
            "parameterString": "T,Min",
            "category": "TENSIONES",
            "piFormula": "('TULUNI:115:Barra1:U:MvMoment')",
            "consignmentConsecutives": [
              "C0187806"
            ],
            "consignments": [
              {
                "consecutive": "C0187806",
                "elementName": "BL1 FLANDES A LA GUACA 115 kV",
                "periods": "9 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 9,
                "value": 118
              },
              {
                "period": 10,
                "value": 118
              },
              {
                "period": 11,
                "value": 118
              },
              {
                "period": 12,
                "value": 118
              },
              {
                "period": 13,
                "value": 118
              },
              {
                "period": 14,
                "value": 118
              },
              {
                "period": 15,
                "value": 118
              },
              {
                "period": 16,
                "value": 118
              },
              {
                "period": 17,
                "value": 118
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "853d27ec-73d3-417a-a46e-dba5cc622c0a",
    "date": "2021-02-12T00:00:00",
    "consecutiveByDate": 5,
    "asociation": "MANTENIMIENTOS",
    "detailsByCategory": [
      {
        "categoryName": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
        "details": [
          {
            "recommendationId": "853d27ec-73d3-417a-a46e-dba5cc622c0a",
            "description": "Jamundi - Santander 1 115 + Pance - Santander 2 115 / Paez 230/115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('JAMUND:115:SANTAN1:P:MvMoment')+('PANCE:115:SANTAN2:P:MvMoment')+('PAEZ:230:ATraf01:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185899",
              "C0185898",
              "C0185900"
            ],
            "consignments": [
              {
                "consecutive": "C0185899",
                "elementName": "JAMUNDI - SANTANDER 1 115 KV",
                "periods": "8 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0185898",
                "elementName": "PANCE - SANTANDER 2 115 kV",
                "periods": "8 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0185900",
                "elementName": "JAMUNDI - PANCE 1 115 KV",
                "periods": "8 al 24",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 120
              },
              {
                "period": 9,
                "value": 120
              },
              {
                "period": 10,
                "value": 120
              },
              {
                "period": 11,
                "value": 120
              },
              {
                "period": 12,
                "value": 120
              },
              {
                "period": 13,
                "value": 120
              },
              {
                "period": 14,
                "value": 120
              },
              {
                "period": 15,
                "value": 120
              },
              {
                "period": 16,
                "value": 120
              },
              {
                "period": 17,
                "value": 120
              },
              {
                "period": 18,
                "value": 120
              }
            ]
          },
          {
            "recommendationId": "853d27ec-73d3-417a-a46e-dba5cc622c0a",
            "description": "Pance - Santander 2 115 + Pance - Jamundi 1 115 / Paez 230/115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('PANCE:115:SANTAN2:P:MvMoment')+-('JAMUND:115:PANCE1:P:MvMoment')+('PAEZ:230:ATraf01:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185900",
              "C0185899",
              "C0185898"
            ],
            "consignments": [
              {
                "consecutive": "C0185900",
                "elementName": "JAMUNDI - PANCE 1 115 KV",
                "periods": "8 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0185899",
                "elementName": "JAMUNDI - SANTANDER 1 115 KV",
                "periods": "8 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0185898",
                "elementName": "PANCE - SANTANDER 2 115 kV",
                "periods": "8 al 24",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 115
              },
              {
                "period": 9,
                "value": 115
              },
              {
                "period": 10,
                "value": 115
              },
              {
                "period": 11,
                "value": 115
              },
              {
                "period": 12,
                "value": 115
              },
              {
                "period": 13,
                "value": 115
              },
              {
                "period": 14,
                "value": 115
              },
              {
                "period": 15,
                "value": 115
              },
              {
                "period": 16,
                "value": 115
              },
              {
                "period": 17,
                "value": 115
              },
              {
                "period": 18,
                "value": 115
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "1ec91c4e-0e31-4a69-94f9-f23c44458e97",
    "date": "2021-02-12T00:00:00",
    "consecutiveByDate": 6,
    "asociation": "MANTENIMIENTOS",
    "detailsByCategory": [
      {
        "categoryName": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
        "details": [
          {
            "recommendationId": "1ec91c4e-0e31-4a69-94f9-f23c44458e97",
            "description": "Alferez - Yumbo 220 Kv / Alferez II - Aguablanca 1 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('ALFERE:230:YUMBO1:P:MvMoment')+('ALFER2:115:AGUABL1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185291"
            ],
            "consignments": [
              {
                "consecutive": "C0185291",
                "elementName": "SAN BERNARDINO - PAEZ 1 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 220
              },
              {
                "period": 9,
                "value": 220
              },
              {
                "period": 10,
                "value": 220
              },
              {
                "period": 11,
                "value": 220
              },
              {
                "period": 12,
                "value": 220
              },
              {
                "period": 13,
                "value": 220
              },
              {
                "period": 14,
                "value": 220
              },
              {
                "period": 15,
                "value": 220
              },
              {
                "period": 16,
                "value": 220
              },
              {
                "period": 17,
                "value": 220
              }
            ]
          },
          {
            "recommendationId": "1ec91c4e-0e31-4a69-94f9-f23c44458e97",
            "description": "Alferez- San Bernardino 1 230 / Paez 230/115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('ALFERE:230:SNBERN1:P:MvMoment')+('PAEZ:230:ATraf01:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185291"
            ],
            "consignments": [
              {
                "consecutive": "C0185291",
                "elementName": "SAN BERNARDINO - PAEZ 1 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 265
              },
              {
                "period": 9,
                "value": 265
              },
              {
                "period": 10,
                "value": 265
              },
              {
                "period": 11,
                "value": 265
              },
              {
                "period": 12,
                "value": 265
              },
              {
                "period": 13,
                "value": 265
              },
              {
                "period": 14,
                "value": 265
              },
              {
                "period": 15,
                "value": 265
              },
              {
                "period": 16,
                "value": 265
              },
              {
                "period": 17,
                "value": 265
              }
            ]
          },
          {
            "recommendationId": "1ec91c4e-0e31-4a69-94f9-f23c44458e97",
            "description": "Alferez- San Bernardino 1 230 / Santander - San Bernardino 2 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('ALFERE:230:SNBERN1:P:MvMoment')+-('SNBERN:115:SANTAN2:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185291"
            ],
            "consignments": [
              {
                "consecutive": "C0185291",
                "elementName": "SAN BERNARDINO - PAEZ 1 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 250
              },
              {
                "period": 9,
                "value": 250
              },
              {
                "period": 10,
                "value": 250
              },
              {
                "period": 11,
                "value": 250
              },
              {
                "period": 12,
                "value": 250
              },
              {
                "period": 13,
                "value": 250
              },
              {
                "period": 14,
                "value": 250
              },
              {
                "period": 15,
                "value": 250
              },
              {
                "period": 16,
                "value": 250
              },
              {
                "period": 17,
                "value": 250
              }
            ]
          },
          {
            "recommendationId": "1ec91c4e-0e31-4a69-94f9-f23c44458e97",
            "description": "Jamondino - Pasto 1 115 / Jamondino - Catambuco 1 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('JAMOND:115:PASTO1:P:MvMoment')+-('CATAMB:115:JAMOND1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185291"
            ],
            "consignments": [
              {
                "consecutive": "C0185291",
                "elementName": "SAN BERNARDINO - PAEZ 1 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 55
              },
              {
                "period": 9,
                "value": 55
              },
              {
                "period": 10,
                "value": 55
              },
              {
                "period": 11,
                "value": 55
              },
              {
                "period": 12,
                "value": 55
              },
              {
                "period": 13,
                "value": 55
              },
              {
                "period": 14,
                "value": 55
              },
              {
                "period": 15,
                "value": 55
              },
              {
                "period": 16,
                "value": 55
              },
              {
                "period": 17,
                "value": 55
              }
            ]
          },
          {
            "recommendationId": "1ec91c4e-0e31-4a69-94f9-f23c44458e97",
            "description": "Pance - Jamundi 1 115 / Paez 230/115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('JAMUND:115:PANCE1:P:MvMoment')+('PAEZ:230:ATraf01:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185291"
            ],
            "consignments": [
              {
                "consecutive": "C0185291",
                "elementName": "SAN BERNARDINO - PAEZ 1 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 130
              },
              {
                "period": 9,
                "value": 130
              },
              {
                "period": 10,
                "value": 130
              },
              {
                "period": 11,
                "value": 130
              },
              {
                "period": 12,
                "value": 130
              },
              {
                "period": 13,
                "value": 130
              },
              {
                "period": 14,
                "value": 130
              },
              {
                "period": 15,
                "value": 130
              },
              {
                "period": 16,
                "value": 130
              },
              {
                "period": 17,
                "value": 130
              }
            ]
          },
          {
            "recommendationId": "1ec91c4e-0e31-4a69-94f9-f23c44458e97",
            "description": "Pance - Santander 2 115 / Paez 230/115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('PANCE:115:SANTAN2:P:MvMoment')+('PAEZ:230:ATraf01:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185291"
            ],
            "consignments": [
              {
                "consecutive": "C0185291",
                "elementName": "SAN BERNARDINO - PAEZ 1 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 130
              },
              {
                "period": 9,
                "value": 130
              },
              {
                "period": 10,
                "value": 130
              },
              {
                "period": 11,
                "value": 130
              },
              {
                "period": 12,
                "value": 130
              },
              {
                "period": 13,
                "value": 130
              },
              {
                "period": 14,
                "value": 130
              },
              {
                "period": 15,
                "value": 130
              },
              {
                "period": 16,
                "value": 130
              },
              {
                "period": 17,
                "value": 130
              }
            ]
          },
          {
            "recommendationId": "1ec91c4e-0e31-4a69-94f9-f23c44458e97",
            "description": "San Bernardino - Alfere 1 230 / Paez 230/115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('ALFERE:230:SNBERN1:P:MvMoment')+('PAEZ:230:ATraf01:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185291"
            ],
            "consignments": [
              {
                "consecutive": "C0185291",
                "elementName": "SAN BERNARDINO - PAEZ 1 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 265
              },
              {
                "period": 9,
                "value": 265
              },
              {
                "period": 10,
                "value": 265
              },
              {
                "period": 11,
                "value": 265
              },
              {
                "period": 12,
                "value": 265
              },
              {
                "period": 13,
                "value": 265
              },
              {
                "period": 14,
                "value": 265
              },
              {
                "period": 15,
                "value": 265
              },
              {
                "period": 16,
                "value": 265
              },
              {
                "period": 17,
                "value": 265
              }
            ]
          },
          {
            "recommendationId": "1ec91c4e-0e31-4a69-94f9-f23c44458e97",
            "description": "San Bernardino - Alfere 1 230 / San Bernardino - Santander 2 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('ALFERE:230:SNBERN1:P:MvMoment')+('SNBERN:115:SANTAN2:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185291"
            ],
            "consignments": [
              {
                "consecutive": "C0185291",
                "elementName": "SAN BERNARDINO - PAEZ 1 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 265
              },
              {
                "period": 9,
                "value": 265
              },
              {
                "period": 10,
                "value": 265
              },
              {
                "period": 11,
                "value": 265
              },
              {
                "period": 12,
                "value": 265
              },
              {
                "period": 13,
                "value": 265
              },
              {
                "period": 14,
                "value": 265
              },
              {
                "period": 15,
                "value": 265
              },
              {
                "period": 16,
                "value": 265
              },
              {
                "period": 17,
                "value": 265
              }
            ]
          },
          {
            "recommendationId": "1ec91c4e-0e31-4a69-94f9-f23c44458e97",
            "description": "San Bernardino - Alfere 1 230 / San Bernardino 230/115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('ALFERE:230:SNBERN1:P:MvMoment')+('SNBERN:230:ATraf01:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185291"
            ],
            "consignments": [
              {
                "consecutive": "C0185291",
                "elementName": "SAN BERNARDINO - PAEZ 1 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 210
              },
              {
                "period": 9,
                "value": 210
              },
              {
                "period": 10,
                "value": 210
              },
              {
                "period": 11,
                "value": 210
              },
              {
                "period": 12,
                "value": 210
              },
              {
                "period": 13,
                "value": 210
              },
              {
                "period": 14,
                "value": 210
              },
              {
                "period": 15,
                "value": 210
              },
              {
                "period": 16,
                "value": 210
              },
              {
                "period": 17,
                "value": 210
              }
            ]
          },
          {
            "recommendationId": "1ec91c4e-0e31-4a69-94f9-f23c44458e97",
            "description": "Tesalia - Jamondino 1 230 T1 / El Zaque - San Martin 1 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('JAMOND:230:TESALI1:P:MvMoment')+('ELZAQU:115:SNMART1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185291"
            ],
            "consignments": [
              {
                "consecutive": "C0185291",
                "elementName": "SAN BERNARDINO - PAEZ 1 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 260
              },
              {
                "period": 9,
                "value": 260
              },
              {
                "period": 10,
                "value": 260
              },
              {
                "period": 11,
                "value": 260
              },
              {
                "period": 12,
                "value": 260
              },
              {
                "period": 13,
                "value": 260
              },
              {
                "period": 14,
                "value": 260
              },
              {
                "period": 15,
                "value": 260
              },
              {
                "period": 16,
                "value": 260
              },
              {
                "period": 17,
                "value": 260
              }
            ]
          }
        ]
      },
      {
        "categoryName": "PLANTA /  MW / UNIDADES",
        "details": [
          {
            "recommendationId": "1ec91c4e-0e31-4a69-94f9-f23c44458e97",
            "description": "Unidades en (BETANIA + QUIMBO)",
            "parameterString": "G,un",
            "category": "PLANTA /  MW / UNIDADES",
            "piFormula": "((IF 'BETANI:230:TrfGen01:CB:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'BETANI:230:TrfGen02:CB:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'BETANI:230:TrfGen03:CB:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'TESALI:13.8:Gen01:CB:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'TESALI:13.8:Gen02:CB:Status' = \"Close\" THEN 1 ELSE 0))",
            "consignmentConsecutives": [
              "C0185291"
            ],
            "consignments": [
              {
                "consecutive": "C0185291",
                "elementName": "SAN BERNARDINO - PAEZ 1 230 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 1
              },
              {
                "period": 9,
                "value": 1
              },
              {
                "period": 10,
                "value": 1
              },
              {
                "period": 11,
                "value": 1
              },
              {
                "period": 12,
                "value": 1
              },
              {
                "period": 13,
                "value": 1
              },
              {
                "period": 14,
                "value": 1
              },
              {
                "period": 15,
                "value": 1
              },
              {
                "period": 16,
                "value": 1
              },
              {
                "period": 17,
                "value": 1
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "543dc29c-165e-45f7-8006-75cf4763959d",
    "date": "2021-02-12T00:00:00",
    "consecutiveByDate": 7,
    "asociation": "MANTENIMIENTOS",
    "detailsByCategory": [
      {
        "categoryName": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
        "details": [
          {
            "recommendationId": "543dc29c-165e-45f7-8006-75cf4763959d",
            "description": "Bacata - Nva Esperanza 1 500 / Bacata - Salitre 1 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('BACATA:500:NESPZA1:P:MvMoment')+('BACATA:115:SALITR1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0173551",
              "C0165962",
              "C0165956"
            ],
            "consignments": [
              {
                "consecutive": "C0173551",
                "elementName": "BALSILLAS - FONTIBON 1 115 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0165962",
                "elementName": "CHICALA - COLEGIO 1 115 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0165956",
                "elementName": "BALSILLAS - COLEGIO 1 115 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 560
              },
              {
                "period": 2,
                "value": 560
              },
              {
                "period": 3,
                "value": 560
              },
              {
                "period": 4,
                "value": 560
              },
              {
                "period": 5,
                "value": 560
              },
              {
                "period": 6,
                "value": 560
              },
              {
                "period": 7,
                "value": 560
              },
              {
                "period": 8,
                "value": 560
              },
              {
                "period": 9,
                "value": 560
              },
              {
                "period": 10,
                "value": 560
              },
              {
                "period": 11,
                "value": 560
              },
              {
                "period": 12,
                "value": 560
              },
              {
                "period": 13,
                "value": 560
              },
              {
                "period": 14,
                "value": 560
              },
              {
                "period": 15,
                "value": 560
              },
              {
                "period": 16,
                "value": 560
              },
              {
                "period": 17,
                "value": 560
              },
              {
                "period": 18,
                "value": 560
              },
              {
                "period": 19,
                "value": 560
              },
              {
                "period": 20,
                "value": 560
              },
              {
                "period": 21,
                "value": 560
              },
              {
                "period": 22,
                "value": 560
              },
              {
                "period": 23,
                "value": 560
              },
              {
                "period": 24,
                "value": 560
              }
            ]
          },
          {
            "recommendationId": "543dc29c-165e-45f7-8006-75cf4763959d",
            "description": "Bacata - Nva Esperanza 1 500 / Bacata - Suba 1 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('BACATA:500:NESPZA1:P:MvMoment')+('BACATA:115:SUBA1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0165956",
              "C0165962",
              "C0173551"
            ],
            "consignments": [
              {
                "consecutive": "C0165956",
                "elementName": "BALSILLAS - COLEGIO 1 115 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0165962",
                "elementName": "CHICALA - COLEGIO 1 115 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0173551",
                "elementName": "BALSILLAS - FONTIBON 1 115 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 565
              },
              {
                "period": 2,
                "value": 565
              },
              {
                "period": 3,
                "value": 565
              },
              {
                "period": 4,
                "value": 565
              },
              {
                "period": 5,
                "value": 565
              },
              {
                "period": 6,
                "value": 565
              },
              {
                "period": 7,
                "value": 565
              },
              {
                "period": 8,
                "value": 565
              },
              {
                "period": 9,
                "value": 565
              },
              {
                "period": 10,
                "value": 565
              },
              {
                "period": 11,
                "value": 565
              },
              {
                "period": 12,
                "value": 565
              },
              {
                "period": 13,
                "value": 565
              },
              {
                "period": 14,
                "value": 565
              },
              {
                "period": 15,
                "value": 565
              },
              {
                "period": 16,
                "value": 565
              },
              {
                "period": 17,
                "value": 565
              },
              {
                "period": 18,
                "value": 565
              },
              {
                "period": 19,
                "value": 565
              },
              {
                "period": 20,
                "value": 565
              },
              {
                "period": 21,
                "value": 565
              },
              {
                "period": 22,
                "value": 565
              },
              {
                "period": 23,
                "value": 565
              },
              {
                "period": 24,
                "value": 565
              }
            ]
          },
          {
            "recommendationId": "543dc29c-165e-45f7-8006-75cf4763959d",
            "description": "Colegio - Usme 1 115 / Colegio - Laguneta 1 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('COLEGI:115:USME1:P:MvMoment')+('COLEGI:115:LAGUNE1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0173551",
              "C0165956",
              "C0165962"
            ],
            "consignments": [
              {
                "consecutive": "C0173551",
                "elementName": "BALSILLAS - FONTIBON 1 115 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0165956",
                "elementName": "BALSILLAS - COLEGIO 1 115 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0165962",
                "elementName": "CHICALA - COLEGIO 1 115 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 220
              },
              {
                "period": 2,
                "value": 220
              },
              {
                "period": 3,
                "value": 220
              },
              {
                "period": 4,
                "value": 220
              },
              {
                "period": 5,
                "value": 220
              },
              {
                "period": 6,
                "value": 220
              },
              {
                "period": 7,
                "value": 220
              },
              {
                "period": 8,
                "value": 220
              },
              {
                "period": 9,
                "value": 220
              },
              {
                "period": 10,
                "value": 220
              },
              {
                "period": 11,
                "value": 220
              },
              {
                "period": 12,
                "value": 220
              },
              {
                "period": 13,
                "value": 220
              },
              {
                "period": 14,
                "value": 220
              },
              {
                "period": 15,
                "value": 220
              },
              {
                "period": 16,
                "value": 220
              },
              {
                "period": 17,
                "value": 220
              },
              {
                "period": 18,
                "value": 220
              },
              {
                "period": 19,
                "value": 220
              },
              {
                "period": 20,
                "value": 220
              },
              {
                "period": 21,
                "value": 220
              },
              {
                "period": 22,
                "value": 220
              },
              {
                "period": 23,
                "value": 220
              },
              {
                "period": 24,
                "value": 220
              }
            ]
          },
          {
            "recommendationId": "543dc29c-165e-45f7-8006-75cf4763959d",
            "description": "Guaca - Mesa 1 220 / Guaca - Mesa 2 220 (1)",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('GUACA:230:MESA1:P:MvMoment')+('GUACA:230:MESA2:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0165962",
              "C0165956",
              "C0173551"
            ],
            "consignments": [
              {
                "consecutive": "C0165962",
                "elementName": "CHICALA - COLEGIO 1 115 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0165956",
                "elementName": "BALSILLAS - COLEGIO 1 115 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0173551",
                "elementName": "BALSILLAS - FONTIBON 1 115 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 470
              },
              {
                "period": 2,
                "value": 470
              },
              {
                "period": 3,
                "value": 470
              },
              {
                "period": 4,
                "value": 470
              },
              {
                "period": 5,
                "value": 470
              },
              {
                "period": 6,
                "value": 470
              },
              {
                "period": 7,
                "value": 470
              },
              {
                "period": 8,
                "value": 470
              },
              {
                "period": 9,
                "value": 470
              },
              {
                "period": 10,
                "value": 470
              },
              {
                "period": 11,
                "value": 470
              },
              {
                "period": 12,
                "value": 470
              },
              {
                "period": 13,
                "value": 470
              },
              {
                "period": 14,
                "value": 470
              },
              {
                "period": 15,
                "value": 470
              },
              {
                "period": 16,
                "value": 470
              },
              {
                "period": 17,
                "value": 470
              },
              {
                "period": 18,
                "value": 470
              },
              {
                "period": 19,
                "value": 470
              },
              {
                "period": 20,
                "value": 470
              },
              {
                "period": 21,
                "value": 470
              },
              {
                "period": 22,
                "value": 470
              },
              {
                "period": 23,
                "value": 470
              },
              {
                "period": 24,
                "value": 470
              }
            ]
          },
          {
            "recommendationId": "543dc29c-165e-45f7-8006-75cf4763959d",
            "description": "Muña - Muña 3 1 115 / Laguneta - Nva Esperanza 1 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('MUNA3:115:MUNA1:P:MvMoment')+('LAGUNE:115:NESPZA1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0165956",
              "C0173551",
              "C0165962"
            ],
            "consignments": [
              {
                "consecutive": "C0165956",
                "elementName": "BALSILLAS - COLEGIO 1 115 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0173551",
                "elementName": "BALSILLAS - FONTIBON 1 115 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0165962",
                "elementName": "CHICALA - COLEGIO 1 115 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 205
              },
              {
                "period": 2,
                "value": 205
              },
              {
                "period": 3,
                "value": 205
              },
              {
                "period": 4,
                "value": 205
              },
              {
                "period": 5,
                "value": 205
              },
              {
                "period": 6,
                "value": 205
              },
              {
                "period": 7,
                "value": 205
              },
              {
                "period": 8,
                "value": 205
              },
              {
                "period": 9,
                "value": 205
              },
              {
                "period": 10,
                "value": 205
              },
              {
                "period": 11,
                "value": 205
              },
              {
                "period": 12,
                "value": 205
              },
              {
                "period": 13,
                "value": 205
              },
              {
                "period": 14,
                "value": 205
              },
              {
                "period": 15,
                "value": 205
              },
              {
                "period": 16,
                "value": 205
              },
              {
                "period": 17,
                "value": 205
              },
              {
                "period": 18,
                "value": 205
              },
              {
                "period": 19,
                "value": 205
              },
              {
                "period": 20,
                "value": 205
              },
              {
                "period": 21,
                "value": 205
              },
              {
                "period": 22,
                "value": 205
              },
              {
                "period": 23,
                "value": 205
              },
              {
                "period": 24,
                "value": 205
              }
            ]
          },
          {
            "recommendationId": "543dc29c-165e-45f7-8006-75cf4763959d",
            "description": "Nva Esperanza 1 500/120/11.4 / Colegio - Laguneta 1 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('NESPZA:500:Trafo01:P:MvMoment')+('COLEGI:115:LAGUNE1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0165962",
              "C0165956",
              "C0173551"
            ],
            "consignments": [
              {
                "consecutive": "C0165962",
                "elementName": "CHICALA - COLEGIO 1 115 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0165956",
                "elementName": "BALSILLAS - COLEGIO 1 115 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0173551",
                "elementName": "BALSILLAS - FONTIBON 1 115 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 370
              },
              {
                "period": 2,
                "value": 370
              },
              {
                "period": 3,
                "value": 370
              },
              {
                "period": 4,
                "value": 370
              },
              {
                "period": 5,
                "value": 370
              },
              {
                "period": 6,
                "value": 370
              },
              {
                "period": 7,
                "value": 370
              },
              {
                "period": 8,
                "value": 370
              },
              {
                "period": 9,
                "value": 370
              },
              {
                "period": 10,
                "value": 370
              },
              {
                "period": 11,
                "value": 370
              },
              {
                "period": 12,
                "value": 370
              },
              {
                "period": 13,
                "value": 370
              },
              {
                "period": 14,
                "value": 370
              },
              {
                "period": 15,
                "value": 370
              },
              {
                "period": 16,
                "value": 370
              },
              {
                "period": 17,
                "value": 370
              },
              {
                "period": 18,
                "value": 370
              },
              {
                "period": 19,
                "value": 370
              },
              {
                "period": 20,
                "value": 370
              },
              {
                "period": 21,
                "value": 370
              },
              {
                "period": 22,
                "value": 370
              },
              {
                "period": 23,
                "value": 370
              },
              {
                "period": 24,
                "value": 370
              }
            ]
          },
          {
            "recommendationId": "543dc29c-165e-45f7-8006-75cf4763959d",
            "description": "uña -  3 - Salto 1 115 / Laguneta - Nva Esperanza 1 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('MUNA3:115:SALTO21:P:MvMoment')+('LAGUNE:115:NESPZA1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0165956",
              "C0165962",
              "C0173551"
            ],
            "consignments": [
              {
                "consecutive": "C0165956",
                "elementName": "BALSILLAS - COLEGIO 1 115 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0165962",
                "elementName": "CHICALA - COLEGIO 1 115 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0173551",
                "elementName": "BALSILLAS - FONTIBON 1 115 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 200
              },
              {
                "period": 2,
                "value": 200
              },
              {
                "period": 3,
                "value": 200
              },
              {
                "period": 4,
                "value": 200
              },
              {
                "period": 5,
                "value": 200
              },
              {
                "period": 6,
                "value": 200
              },
              {
                "period": 7,
                "value": 200
              },
              {
                "period": 8,
                "value": 200
              },
              {
                "period": 9,
                "value": 200
              },
              {
                "period": 10,
                "value": 200
              },
              {
                "period": 11,
                "value": 200
              },
              {
                "period": 12,
                "value": 200
              },
              {
                "period": 13,
                "value": 200
              },
              {
                "period": 14,
                "value": 200
              },
              {
                "period": 15,
                "value": 200
              },
              {
                "period": 16,
                "value": 200
              },
              {
                "period": 17,
                "value": 200
              },
              {
                "period": 18,
                "value": 200
              },
              {
                "period": 19,
                "value": 200
              },
              {
                "period": 20,
                "value": 200
              },
              {
                "period": 21,
                "value": 200
              },
              {
                "period": 22,
                "value": 200
              },
              {
                "period": 23,
                "value": 200
              },
              {
                "period": 24,
                "value": 200
              }
            ]
          },
          {
            "recommendationId": "543dc29c-165e-45f7-8006-75cf4763959d",
            "description": "Veraguas - TVeraguas 1 57 / San Jose (Bogota) - San Facon 1 57",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-(-'VERAGU:57.5:GORGON1:P:MvMoment')+-('SFACON:57.5:SNJOSE1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0173551",
              "C0165962",
              "C0165956"
            ],
            "consignments": [
              {
                "consecutive": "C0173551",
                "elementName": "BALSILLAS - FONTIBON 1 115 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0165962",
                "elementName": "CHICALA - COLEGIO 1 115 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0165956",
                "elementName": "BALSILLAS - COLEGIO 1 115 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 75
              },
              {
                "period": 2,
                "value": 75
              },
              {
                "period": 3,
                "value": 75
              },
              {
                "period": 4,
                "value": 75
              },
              {
                "period": 5,
                "value": 75
              },
              {
                "period": 6,
                "value": 75
              },
              {
                "period": 7,
                "value": 75
              },
              {
                "period": 8,
                "value": 75
              },
              {
                "period": 9,
                "value": 75
              },
              {
                "period": 10,
                "value": 75
              },
              {
                "period": 11,
                "value": 78
              },
              {
                "period": 12,
                "value": 79
              },
              {
                "period": 13,
                "value": 79
              },
              {
                "period": 14,
                "value": 77
              },
              {
                "period": 15,
                "value": 75
              },
              {
                "period": 16,
                "value": 76
              },
              {
                "period": 17,
                "value": 75
              },
              {
                "period": 18,
                "value": 75
              },
              {
                "period": 19,
                "value": 75
              },
              {
                "period": 20,
                "value": 75
              },
              {
                "period": 21,
                "value": 75
              },
              {
                "period": 22,
                "value": 75
              },
              {
                "period": 23,
                "value": 75
              },
              {
                "period": 24,
                "value": 75
              }
            ]
          }
        ]
      },
      {
        "categoryName": "RECOMENDACIONES OPERATIVAS ADICIONALES",
        "details": [
          {
            "recommendationId": "543dc29c-165e-45f7-8006-75cf4763959d",
            "description": "(1) Este corte aplica en el caso en que no se cumpla con la condicion de que la corriente por los circuitos previa a la contingencia sea inferior de 660 A. Si la condicion se cumple la capacidad de emergencia es de 1320 A para el horario diurno (6 a.m. - 7 p.m.) y el valor del corte sube a 515 MW.\r\n(1) Este corte aplica en el caso en que no se cumpla con la condicion de que la corriente por los circuitos previa a la contingencia sea inferior de 660 A. Si la condicion se cumple la capacidad de emergencia es de 1390 A para el horario nocturno  (7 p.m. - 6 a.m.)  y el valor del corte sube a 540 MW.",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0173551",
              "C0165962",
              "C0165956"
            ],
            "consignments": [
              {
                "consecutive": "C0173551",
                "elementName": "BALSILLAS - FONTIBON 1 115 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0165962",
                "elementName": "CHICALA - COLEGIO 1 115 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0165956",
                "elementName": "BALSILLAS - COLEGIO 1 115 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              }
            ],
            "values": []
          }
        ]
      }
    ]
  },
  {
    "id": "0ea3ea3b-9576-4ab1-9acb-0e4e238a2911",
    "date": "2021-02-12T00:00:00",
    "consecutiveByDate": 8,
    "asociation": "MANTENIMIENTOS",
    "detailsByCategory": [
      {
        "categoryName": "RECOMENDACIONES OPERATIVAS ADICIONALES",
        "details": [
          {
            "recommendationId": "0ea3ea3b-9576-4ab1-9acb-0e4e238a2911",
            "description": "Se realizan ajustes a la apertura de la bahía Malena en subestación Jaguas 230 kV: 380 ms (ajuste zona reversa en 300 ms + 80 ms de interruptor).",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0185529"
            ],
            "consignments": [
              {
                "consecutive": "C0185529",
                "elementName": "MODULO JAGUAS DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          },
          {
            "recommendationId": "0ea3ea3b-9576-4ab1-9acb-0e4e238a2911",
            "description": "Se realizan ajustes a las aperturas de las bahías Jaguas 1 y 2 en subestación Guatapé 230 kV: 280 ms (ajuste zona 2 en 200 ms + 80 ms de interruptor).",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0185529"
            ],
            "consignments": [
              {
                "consecutive": "C0185529",
                "elementName": "MODULO JAGUAS DIFERENCIAL BARRAS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          }
        ]
      }
    ]
  },
  {
    "id": "8fb01740-2f0a-4f7b-b4dc-03ed82ddb83f",
    "date": "2021-02-12T00:00:00",
    "consecutiveByDate": 9,
    "asociation": "MANTENIMIENTOS",
    "detailsByCategory": [
      {
        "categoryName": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
        "details": [
          {
            "recommendationId": "8fb01740-2f0a-4f7b-b4dc-03ed82ddb83f",
            "description": "Castilla - Central 1 110 + Castilla - Central 2 110 + Bello - Central 1 110 + Bello - Central 2 110 / P Blancas - Miraflores 1 110 (1)",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('CASTIL:115:CENTRA1:P:MvMoment')+('CASTIL:115:CENTRA2:P:MvMoment')+('BELLO:115:CENTRA1:P:MvMoment')+('BELLO:115:CENTRA2:P:MvMoment')+-('MIRAFL:115:PBLANC1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187638"
            ],
            "consignments": [
              {
                "consecutive": "C0187638",
                "elementName": "BARRA CENTRAL 110 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 152
              },
              {
                "period": 9,
                "value": 140
              },
              {
                "period": 10,
                "value": 136
              },
              {
                "period": 11,
                "value": 138
              },
              {
                "period": 12,
                "value": 145
              },
              {
                "period": 13,
                "value": 145
              },
              {
                "period": 14,
                "value": 146
              },
              {
                "period": 15,
                "value": 147
              },
              {
                "period": 16,
                "value": 146
              },
              {
                "period": 17,
                "value": 145
              }
            ]
          },
          {
            "recommendationId": "8fb01740-2f0a-4f7b-b4dc-03ed82ddb83f",
            "description": "Girardota - Zamora 1 110 / Girardota - P Blancas 1 110",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('GIRART:115:ZAMORA1:P:MvMoment')+('GIRART:115:PBLANC1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187319"
            ],
            "consignments": [
              {
                "consecutive": "C0187319",
                "elementName": "BARBOSA (ANTIOQUIA) AUTF1 180 MVA 220/110/44 KV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 125
              },
              {
                "period": 2,
                "value": 125
              },
              {
                "period": 3,
                "value": 125
              },
              {
                "period": 4,
                "value": 125
              },
              {
                "period": 5,
                "value": 125
              },
              {
                "period": 6,
                "value": 125
              },
              {
                "period": 7,
                "value": 125
              },
              {
                "period": 8,
                "value": 125
              },
              {
                "period": 9,
                "value": 125
              },
              {
                "period": 10,
                "value": 125
              },
              {
                "period": 11,
                "value": 125
              },
              {
                "period": 12,
                "value": 125
              },
              {
                "period": 13,
                "value": 125
              },
              {
                "period": 14,
                "value": 125
              },
              {
                "period": 15,
                "value": 125
              },
              {
                "period": 16,
                "value": 125
              },
              {
                "period": 17,
                "value": 125
              },
              {
                "period": 18,
                "value": 125
              },
              {
                "period": 19,
                "value": 125
              },
              {
                "period": 20,
                "value": 125
              },
              {
                "period": 21,
                "value": 125
              },
              {
                "period": 22,
                "value": 125
              },
              {
                "period": 23,
                "value": 125
              },
              {
                "period": 24,
                "value": 125
              }
            ]
          },
          {
            "recommendationId": "8fb01740-2f0a-4f7b-b4dc-03ed82ddb83f",
            "description": "Guatape - Barbosa 1 220 / Miraflores - P Blancas 1 110",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('BARBOS:230:GUATAP1:P:MvMoment')+('MIRAFL:115:PBLANC1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187508",
              "C0187319"
            ],
            "consignments": [
              {
                "consecutive": "C0187508",
                "elementName": "BL1 MIRAFLORES A VILLA HERMOSA 110 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0187319",
                "elementName": "BARBOSA (ANTIOQUIA) AUTF1 180 MVA 220/110/44 KV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 385
              },
              {
                "period": 2,
                "value": 385
              },
              {
                "period": 3,
                "value": 385
              },
              {
                "period": 4,
                "value": 385
              },
              {
                "period": 5,
                "value": 385
              },
              {
                "period": 6,
                "value": 385
              },
              {
                "period": 7,
                "value": 385
              },
              {
                "period": 8,
                "value": 385
              },
              {
                "period": 9,
                "value": 385
              },
              {
                "period": 10,
                "value": 385
              },
              {
                "period": 11,
                "value": 385
              },
              {
                "period": 12,
                "value": 385
              },
              {
                "period": 13,
                "value": 385
              },
              {
                "period": 14,
                "value": 385
              },
              {
                "period": 15,
                "value": 385
              },
              {
                "period": 16,
                "value": 385
              },
              {
                "period": 17,
                "value": 385
              },
              {
                "period": 18,
                "value": 385
              },
              {
                "period": 19,
                "value": 385
              },
              {
                "period": 20,
                "value": 385
              },
              {
                "period": 21,
                "value": 385
              },
              {
                "period": 22,
                "value": 385
              },
              {
                "period": 23,
                "value": 385
              },
              {
                "period": 24,
                "value": 385
              }
            ]
          },
          {
            "recommendationId": "8fb01740-2f0a-4f7b-b4dc-03ed82ddb83f",
            "description": "La Tasajera - Bello 1 220 / Miraflores - P Blancas 1 110",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('BELLO:230:LATASA1:P:MvMoment')+('MIRAFL:115:PBLANC1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187508",
              "C0187319"
            ],
            "consignments": [
              {
                "consecutive": "C0187508",
                "elementName": "BL1 MIRAFLORES A VILLA HERMOSA 110 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0187319",
                "elementName": "BARBOSA (ANTIOQUIA) AUTF1 180 MVA 220/110/44 KV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 195
              },
              {
                "period": 2,
                "value": 195
              },
              {
                "period": 3,
                "value": 195
              },
              {
                "period": 4,
                "value": 195
              },
              {
                "period": 5,
                "value": 195
              },
              {
                "period": 6,
                "value": 195
              },
              {
                "period": 7,
                "value": 195
              },
              {
                "period": 8,
                "value": 195
              },
              {
                "period": 9,
                "value": 195
              },
              {
                "period": 10,
                "value": 195
              },
              {
                "period": 11,
                "value": 195
              },
              {
                "period": 12,
                "value": 195
              },
              {
                "period": 13,
                "value": 195
              },
              {
                "period": 14,
                "value": 195
              },
              {
                "period": 15,
                "value": 195
              },
              {
                "period": 16,
                "value": 195
              },
              {
                "period": 17,
                "value": 195
              },
              {
                "period": 18,
                "value": 195
              },
              {
                "period": 19,
                "value": 195
              },
              {
                "period": 20,
                "value": 195
              },
              {
                "period": 21,
                "value": 195
              },
              {
                "period": 22,
                "value": 195
              },
              {
                "period": 23,
                "value": 195
              },
              {
                "period": 24,
                "value": 195
              }
            ]
          },
          {
            "recommendationId": "8fb01740-2f0a-4f7b-b4dc-03ed82ddb83f",
            "description": "Miraflores - San Diego 1 110 / Miraflores - San Diego 2 110",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('MIRAFL:115:SNDIEG1:P:MvMoment')+('MIRAFL:115:SNDIEG2:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187508"
            ],
            "consignments": [
              {
                "consecutive": "C0187508",
                "elementName": "BL1 MIRAFLORES A VILLA HERMOSA 110 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 170
              },
              {
                "period": 2,
                "value": 170
              },
              {
                "period": 3,
                "value": 170
              },
              {
                "period": 4,
                "value": 170
              },
              {
                "period": 5,
                "value": 170
              },
              {
                "period": 6,
                "value": 170
              },
              {
                "period": 7,
                "value": 170
              },
              {
                "period": 8,
                "value": 170
              },
              {
                "period": 9,
                "value": 170
              },
              {
                "period": 10,
                "value": 170
              },
              {
                "period": 11,
                "value": 170
              },
              {
                "period": 12,
                "value": 170
              },
              {
                "period": 13,
                "value": 170
              },
              {
                "period": 14,
                "value": 170
              },
              {
                "period": 15,
                "value": 170
              },
              {
                "period": 16,
                "value": 170
              },
              {
                "period": 17,
                "value": 170
              },
              {
                "period": 18,
                "value": 170
              },
              {
                "period": 19,
                "value": 170
              },
              {
                "period": 20,
                "value": 170
              },
              {
                "period": 21,
                "value": 170
              },
              {
                "period": 22,
                "value": 170
              },
              {
                "period": 23,
                "value": 170
              },
              {
                "period": 24,
                "value": 170
              }
            ]
          }
        ]
      },
      {
        "categoryName": "RECOMENDACIONES OPERATIVAS ADICIONALES",
        "details": [
          {
            "recommendationId": "8fb01740-2f0a-4f7b-b4dc-03ed82ddb83f",
            "description": "(1) Este corte representa el RD de la Barra 1 Central 110 kV",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0187638"
            ],
            "consignments": [
              {
                "consecutive": "C0187638",
                "elementName": "BARRA CENTRAL 110 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              }
            ],
            "values": []
          }
        ]
      }
    ]
  },
  {
    "id": "7e86a158-7847-4bcb-9f11-f4ef385f98a6",
    "date": "2021-02-12T00:00:00",
    "consecutiveByDate": 10,
    "asociation": "MANTENIMIENTOS",
    "detailsByCategory": [
      {
        "categoryName": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
        "details": [
          {
            "recommendationId": "7e86a158-7847-4bcb-9f11-f4ef385f98a6",
            "description": "Cordova - Miraflores 1 110 / Envigado - Guayabal 1 110",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('CORDOV:115:MIRAFL1:P:MvMoment')+('ENVIGA:115:GUAYAB1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187512",
              "C0187515"
            ],
            "consignments": [
              {
                "consecutive": "C0187512",
                "elementName": "BL1 ENVIGADO A ITAGUI 110 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0187515",
                "elementName": "BL1 ENVIGADO A ANCON SUR (EPM) 110 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 110
              },
              {
                "period": 2,
                "value": 110
              },
              {
                "period": 3,
                "value": 110
              },
              {
                "period": 4,
                "value": 110
              },
              {
                "period": 5,
                "value": 110
              },
              {
                "period": 6,
                "value": 110
              },
              {
                "period": 7,
                "value": 110
              },
              {
                "period": 8,
                "value": 110
              },
              {
                "period": 9,
                "value": 110
              },
              {
                "period": 10,
                "value": 110
              },
              {
                "period": 11,
                "value": 110
              },
              {
                "period": 12,
                "value": 110
              },
              {
                "period": 13,
                "value": 110
              },
              {
                "period": 14,
                "value": 110
              },
              {
                "period": 15,
                "value": 110
              },
              {
                "period": 16,
                "value": 110
              },
              {
                "period": 17,
                "value": 110
              },
              {
                "period": 18,
                "value": 110
              },
              {
                "period": 19,
                "value": 110
              },
              {
                "period": 20,
                "value": 110
              },
              {
                "period": 21,
                "value": 110
              },
              {
                "period": 22,
                "value": 110
              },
              {
                "period": 23,
                "value": 110
              },
              {
                "period": 24,
                "value": 110
              }
            ]
          },
          {
            "recommendationId": "7e86a158-7847-4bcb-9f11-f4ef385f98a6",
            "description": "Envigado - Occidente 1 220 / Envigado - Guayabal 1 110",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('ENVIGA:230:OCCIDE1:P:MvMoment')+('ENVIGA:115:GUAYAB1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187515",
              "C0187512"
            ],
            "consignments": [
              {
                "consecutive": "C0187515",
                "elementName": "BL1 ENVIGADO A ANCON SUR (EPM) 110 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0187512",
                "elementName": "BL1 ENVIGADO A ITAGUI 110 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 110
              },
              {
                "period": 2,
                "value": 110
              },
              {
                "period": 3,
                "value": 110
              },
              {
                "period": 4,
                "value": 110
              },
              {
                "period": 5,
                "value": 110
              },
              {
                "period": 6,
                "value": 110
              },
              {
                "period": 7,
                "value": 110
              },
              {
                "period": 8,
                "value": 110
              },
              {
                "period": 9,
                "value": 110
              },
              {
                "period": 10,
                "value": 110
              },
              {
                "period": 11,
                "value": 110
              },
              {
                "period": 12,
                "value": 110
              },
              {
                "period": 13,
                "value": 110
              },
              {
                "period": 14,
                "value": 110
              },
              {
                "period": 15,
                "value": 110
              },
              {
                "period": 16,
                "value": 110
              },
              {
                "period": 17,
                "value": 110
              },
              {
                "period": 18,
                "value": 110
              },
              {
                "period": 19,
                "value": 110
              },
              {
                "period": 20,
                "value": 110
              },
              {
                "period": 21,
                "value": 110
              },
              {
                "period": 22,
                "value": 110
              },
              {
                "period": 23,
                "value": 110
              },
              {
                "period": 24,
                "value": 110
              }
            ]
          },
          {
            "recommendationId": "7e86a158-7847-4bcb-9f11-f4ef385f98a6",
            "description": "Guatape - Miraflores 1 220 / Envigado - Guayabal 1 110",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('GUATAP:230:MIRAFL1:P:MvMoment')+('ENVIGA:115:GUAYAB1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187512",
              "C0187515"
            ],
            "consignments": [
              {
                "consecutive": "C0187512",
                "elementName": "BL1 ENVIGADO A ITAGUI 110 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0187515",
                "elementName": "BL1 ENVIGADO A ANCON SUR (EPM) 110 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 210
              },
              {
                "period": 2,
                "value": 210
              },
              {
                "period": 3,
                "value": 210
              },
              {
                "period": 4,
                "value": 210
              },
              {
                "period": 5,
                "value": 210
              },
              {
                "period": 6,
                "value": 210
              },
              {
                "period": 7,
                "value": 210
              },
              {
                "period": 8,
                "value": 210
              },
              {
                "period": 9,
                "value": 210
              },
              {
                "period": 10,
                "value": 210
              },
              {
                "period": 11,
                "value": 210
              },
              {
                "period": 12,
                "value": 210
              },
              {
                "period": 13,
                "value": 210
              },
              {
                "period": 14,
                "value": 210
              },
              {
                "period": 15,
                "value": 210
              },
              {
                "period": 16,
                "value": 210
              },
              {
                "period": 17,
                "value": 210
              },
              {
                "period": 18,
                "value": 210
              },
              {
                "period": 19,
                "value": 210
              },
              {
                "period": 20,
                "value": 210
              },
              {
                "period": 21,
                "value": 210
              },
              {
                "period": 22,
                "value": 210
              },
              {
                "period": 23,
                "value": 210
              },
              {
                "period": 24,
                "value": 210
              }
            ]
          },
          {
            "recommendationId": "7e86a158-7847-4bcb-9f11-f4ef385f98a6",
            "description": "Guayabal - Ancon 220 / Guayabal - Ancon Sur 1 110",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('ANCONE:230:GUAYAB1:P:MvMoment')+-('ANCONE:115:GUAYAB1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187512",
              "C0187515"
            ],
            "consignments": [
              {
                "consecutive": "C0187512",
                "elementName": "BL1 ENVIGADO A ITAGUI 110 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0187515",
                "elementName": "BL1 ENVIGADO A ANCON SUR (EPM) 110 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 180
              },
              {
                "period": 2,
                "value": 180
              },
              {
                "period": 3,
                "value": 180
              },
              {
                "period": 4,
                "value": 180
              },
              {
                "period": 5,
                "value": 180
              },
              {
                "period": 6,
                "value": 180
              },
              {
                "period": 7,
                "value": 180
              },
              {
                "period": 8,
                "value": 180
              },
              {
                "period": 9,
                "value": 180
              },
              {
                "period": 10,
                "value": 180
              },
              {
                "period": 11,
                "value": 180
              },
              {
                "period": 12,
                "value": 180
              },
              {
                "period": 13,
                "value": 180
              },
              {
                "period": 14,
                "value": 180
              },
              {
                "period": 15,
                "value": 180
              },
              {
                "period": 16,
                "value": 180
              },
              {
                "period": 17,
                "value": 180
              },
              {
                "period": 18,
                "value": 180
              },
              {
                "period": 19,
                "value": 180
              },
              {
                "period": 20,
                "value": 180
              },
              {
                "period": 21,
                "value": 180
              },
              {
                "period": 22,
                "value": 180
              },
              {
                "period": 23,
                "value": 180
              },
              {
                "period": 24,
                "value": 180
              }
            ]
          },
          {
            "recommendationId": "7e86a158-7847-4bcb-9f11-f4ef385f98a6",
            "description": "Guayabal - Central 1 110 / Central - Guayabal 2 110",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('CENTRA:115:GUAYAB1:P:MvMoment')+('CENTRA:115:GUAYAB2:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187515",
              "C0187512"
            ],
            "consignments": [
              {
                "consecutive": "C0187515",
                "elementName": "BL1 ENVIGADO A ANCON SUR (EPM) 110 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0187512",
                "elementName": "BL1 ENVIGADO A ITAGUI 110 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 80
              },
              {
                "period": 2,
                "value": 80
              },
              {
                "period": 3,
                "value": 80
              },
              {
                "period": 4,
                "value": 80
              },
              {
                "period": 5,
                "value": 80
              },
              {
                "period": 6,
                "value": 80
              },
              {
                "period": 7,
                "value": 80
              },
              {
                "period": 8,
                "value": 80
              },
              {
                "period": 9,
                "value": 80
              },
              {
                "period": 10,
                "value": 80
              },
              {
                "period": 11,
                "value": 80
              },
              {
                "period": 12,
                "value": 80
              },
              {
                "period": 13,
                "value": 80
              },
              {
                "period": 14,
                "value": 80
              },
              {
                "period": 15,
                "value": 80
              },
              {
                "period": 16,
                "value": 80
              },
              {
                "period": 17,
                "value": 80
              },
              {
                "period": 18,
                "value": 80
              },
              {
                "period": 19,
                "value": 80
              },
              {
                "period": 20,
                "value": 80
              },
              {
                "period": 21,
                "value": 80
              },
              {
                "period": 22,
                "value": 80
              },
              {
                "period": 23,
                "value": 80
              },
              {
                "period": 24,
                "value": 80
              }
            ]
          },
          {
            "recommendationId": "7e86a158-7847-4bcb-9f11-f4ef385f98a6",
            "description": "La Tasajera - Bello 1 220 / Envigado - Guayabal 1 110",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('BELLO:230:LATASA1:P:MvMoment')+('ENVIGA:115:GUAYAB1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187515",
              "C0187512"
            ],
            "consignments": [
              {
                "consecutive": "C0187515",
                "elementName": "BL1 ENVIGADO A ANCON SUR (EPM) 110 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0187512",
                "elementName": "BL1 ENVIGADO A ITAGUI 110 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 200
              },
              {
                "period": 2,
                "value": 200
              },
              {
                "period": 3,
                "value": 200
              },
              {
                "period": 4,
                "value": 200
              },
              {
                "period": 5,
                "value": 200
              },
              {
                "period": 6,
                "value": 200
              },
              {
                "period": 7,
                "value": 200
              },
              {
                "period": 8,
                "value": 200
              },
              {
                "period": 9,
                "value": 200
              },
              {
                "period": 10,
                "value": 200
              },
              {
                "period": 11,
                "value": 200
              },
              {
                "period": 12,
                "value": 200
              },
              {
                "period": 13,
                "value": 200
              },
              {
                "period": 14,
                "value": 200
              },
              {
                "period": 15,
                "value": 200
              },
              {
                "period": 16,
                "value": 200
              },
              {
                "period": 17,
                "value": 200
              },
              {
                "period": 18,
                "value": 200
              },
              {
                "period": 19,
                "value": 200
              },
              {
                "period": 20,
                "value": 200
              },
              {
                "period": 21,
                "value": 200
              },
              {
                "period": 22,
                "value": 200
              },
              {
                "period": 23,
                "value": 200
              },
              {
                "period": 24,
                "value": 200
              }
            ]
          },
          {
            "recommendationId": "7e86a158-7847-4bcb-9f11-f4ef385f98a6",
            "description": "Occidente - Medellin 1 220 / Envigado - Guayabal 1 110",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('MEDELL:230:OCCIDE1:P:MvMoment')+('ENVIGA:115:GUAYAB1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187512",
              "C0187515"
            ],
            "consignments": [
              {
                "consecutive": "C0187512",
                "elementName": "BL1 ENVIGADO A ITAGUI 110 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0187515",
                "elementName": "BL1 ENVIGADO A ANCON SUR (EPM) 110 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 190
              },
              {
                "period": 2,
                "value": 190
              },
              {
                "period": 3,
                "value": 190
              },
              {
                "period": 4,
                "value": 190
              },
              {
                "period": 5,
                "value": 190
              },
              {
                "period": 6,
                "value": 190
              },
              {
                "period": 7,
                "value": 190
              },
              {
                "period": 8,
                "value": 190
              },
              {
                "period": 9,
                "value": 190
              },
              {
                "period": 10,
                "value": 190
              },
              {
                "period": 11,
                "value": 190
              },
              {
                "period": 12,
                "value": 190
              },
              {
                "period": 13,
                "value": 190
              },
              {
                "period": 14,
                "value": 190
              },
              {
                "period": 15,
                "value": 190
              },
              {
                "period": 16,
                "value": 190
              },
              {
                "period": 17,
                "value": 190
              },
              {
                "period": 18,
                "value": 190
              },
              {
                "period": 19,
                "value": 190
              },
              {
                "period": 20,
                "value": 190
              },
              {
                "period": 21,
                "value": 190
              },
              {
                "period": 22,
                "value": 190
              },
              {
                "period": 23,
                "value": 190
              },
              {
                "period": 24,
                "value": 190
              }
            ]
          }
        ]
      },
      {
        "categoryName": "PLANTA /  MW / UNIDADES",
        "details": [
          {
            "recommendationId": "7e86a158-7847-4bcb-9f11-f4ef385f98a6",
            "description": "Unidades equivalentes en (LA TASAJERA + PORCE II + GUATRÓN + Carlos Lleras G1 + Carlos Lleras G2) (1)",
            "parameterString": "G,un",
            "category": "PLANTA /  MW / UNIDADES",
            "piFormula": "((IF 'LATASA:230:TrfGen01:Iso Line:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'LATASA:230:TrfGen02:Iso Line:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'LATASA:230:TrfGen03:Iso Line:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'PORCE:230:TrfGen01:CB:Status' = \"Close\" THEN 2 ELSE 0)+(IF 'PORCE:230:TrfGen02:CB:Status' = \"Close\" THEN 2 ELSE 0)+(IF 'PORCE:230:TrfGen03:CB:Status' = \"Close\" THEN 2 ELSE 0)+(IF 'ELSALT:115:TrfGen01:CB:Status'= \"Close\" THEN 0.5 ELSE 0)+(IF 'ELSALT:115:TrfGen02:CB:Status' = \"Close\" THEN 0.5 ELSE 0)+(IF 'ELSALT:115:TrfGen03:CB:Status' = \"Close\" THEN 0.5 ELSE 0)+(IF 'ELSALT:115:TrfGen04:CB:Status' = \"Close\" THEN 0.5 ELSE 0)+(IF 'ELSALT:115:TrfGen05:CB:Status' = \"Close\" THEN 0.5 ELSE 0)+(IF 'ELSALT:115:TrfGen06:CB:Status' = \"Close\" THEN 0.5 ELSE 0)+(IF 'GUADA4:13.8:Gen01:CB:Status' = \"Close\" THEN 0.5 ELSE 0)+(IF 'GUADA4:13.8:Gen02:CB:Status' = \"Close\" THEN 0.5 ELSE 0)+(IF 'GUADA4:13.8:Gen03:CB:Status' = \"Close\" THEN 0.5 ELSE 0)+(IF 'TRONER:6.9:Gen01:CB:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'TRONER:6.9:Gen02:CB:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'CARLLE:115:TrfGen01:CB:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'CARLLE:115:TrfGen02:CB:Status' = \"Close\" THEN 1 ELSE 0))",
            "consignmentConsecutives": [
              "C0187512",
              "C0187515"
            ],
            "consignments": [
              {
                "consecutive": "C0187512",
                "elementName": "BL1 ENVIGADO A ITAGUI 110 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0187515",
                "elementName": "BL1 ENVIGADO A ANCON SUR (EPM) 110 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 1
              },
              {
                "period": 2,
                "value": 1
              },
              {
                "period": 3,
                "value": 1
              },
              {
                "period": 4,
                "value": 1
              },
              {
                "period": 5,
                "value": 1
              },
              {
                "period": 6,
                "value": 1
              },
              {
                "period": 7,
                "value": 1
              },
              {
                "period": 8,
                "value": 1
              },
              {
                "period": 9,
                "value": 1
              },
              {
                "period": 10,
                "value": 2
              },
              {
                "period": 11,
                "value": 2
              },
              {
                "period": 12,
                "value": 1.5
              },
              {
                "period": 13,
                "value": 1.5
              },
              {
                "period": 14,
                "value": 1.5
              },
              {
                "period": 15,
                "value": 1.5
              },
              {
                "period": 16,
                "value": 2
              },
              {
                "period": 17,
                "value": 2
              },
              {
                "period": 18,
                "value": 2
              },
              {
                "period": 19,
                "value": 2
              },
              {
                "period": 20,
                "value": 2
              },
              {
                "period": 21,
                "value": 1.5
              },
              {
                "period": 22,
                "value": 1
              },
              {
                "period": 23,
                "value": 1
              },
              {
                "period": 24,
                "value": 1
              }
            ]
          }
        ]
      },
      {
        "categoryName": "RECOMENDACIONES OPERATIVAS ADICIONALES",
        "details": [
          {
            "recommendationId": "7e86a158-7847-4bcb-9f11-f4ef385f98a6",
            "description": "(1) Unidades para la seguridad del norte de Antioquia.",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0187515",
              "C0187512"
            ],
            "consignments": [
              {
                "consecutive": "C0187515",
                "elementName": "BL1 ENVIGADO A ANCON SUR (EPM) 110 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0187512",
                "elementName": "BL1 ENVIGADO A ITAGUI 110 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              }
            ],
            "values": []
          },
          {
            "recommendationId": "7e86a158-7847-4bcb-9f11-f4ef385f98a6",
            "description": "Se recomienda mantener tensiones similares en Ancon EPM 110 kV, Envigado 110 kV, Guayabal 110 kV.",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0187512",
              "C0187515"
            ],
            "consignments": [
              {
                "consecutive": "C0187512",
                "elementName": "BL1 ENVIGADO A ITAGUI 110 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0187515",
                "elementName": "BL1 ENVIGADO A ANCON SUR (EPM) 110 kV",
                "periods": "1 al 24",
                "causalIdentification": "NI"
              }
            ],
            "values": []
          }
        ]
      }
    ]
  },
  {
    "id": "928bfac7-4772-43aa-9194-d549d1d31ffc",
    "date": "2021-02-12T00:00:00",
    "consecutiveByDate": 11,
    "asociation": "MANTENIMIENTOS",
    "detailsByCategory": []
  },
  {
    "id": "bb3172ef-6b1e-41e7-bcf6-7870fc33b22a",
    "date": "2021-02-12T00:00:00",
    "consecutiveByDate": 12,
    "asociation": "MANTENIMIENTOS",
    "detailsByCategory": [
      {
        "categoryName": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
        "details": [
          {
            "recommendationId": "bb3172ef-6b1e-41e7-bcf6-7870fc33b22a",
            "description": "Cerro - Primavera 1 500 T2 / Fundacion - Copey 1 220",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('CERRO:500:PRIMAV1:P:MvMoment')+-('COPEY:230:FUNDAC1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187629",
              "C0186568",
              "C0187630"
            ],
            "consignments": [
              {
                "consecutive": "C0187629",
                "elementName": "BARRA PORCE III 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186568",
                "elementName": "BL1 PORCE III A SAN CARLOS 500 kV",
                "periods": "9 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187630",
                "elementName": "MODULO PORCE III DIFERENCIAL DE BARRA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 9,
                "value": 500
              },
              {
                "period": 10,
                "value": 500
              },
              {
                "period": 11,
                "value": 500
              },
              {
                "period": 12,
                "value": 500
              },
              {
                "period": 13,
                "value": 500
              },
              {
                "period": 14,
                "value": 500
              },
              {
                "period": 15,
                "value": 500
              },
              {
                "period": 16,
                "value": 500
              },
              {
                "period": 17,
                "value": 500
              }
            ]
          },
          {
            "recommendationId": "bb3172ef-6b1e-41e7-bcf6-7870fc33b22a",
            "description": "Primavera - Cerro 1 500 T2 / Copey - Fundacion 1 220",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('CERRO:500:PRIMAV1:P:MvMoment')+('COPEY:230:FUNDAC1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187629",
              "C0186568",
              "C0187630"
            ],
            "consignments": [
              {
                "consecutive": "C0187629",
                "elementName": "BARRA PORCE III 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186568",
                "elementName": "BL1 PORCE III A SAN CARLOS 500 kV",
                "periods": "9 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187630",
                "elementName": "MODULO PORCE III DIFERENCIAL DE BARRA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 9,
                "value": 465
              },
              {
                "period": 10,
                "value": 465
              },
              {
                "period": 11,
                "value": 465
              },
              {
                "period": 12,
                "value": 465
              },
              {
                "period": 13,
                "value": 465
              },
              {
                "period": 14,
                "value": 465
              },
              {
                "period": 15,
                "value": 465
              },
              {
                "period": 16,
                "value": 465
              },
              {
                "period": 17,
                "value": 465
              }
            ]
          },
          {
            "recommendationId": "bb3172ef-6b1e-41e7-bcf6-7870fc33b22a",
            "description": "San Carlos - Primavera 1 500 T2 / La Sierra - Primavera 1 220",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('PRIMAV:500:SNCARL1:P:MvMoment')+('SIERRA:230:PRIMAV1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0186568",
              "C0187629",
              "C0187630"
            ],
            "consignments": [
              {
                "consecutive": "C0186568",
                "elementName": "BL1 PORCE III A SAN CARLOS 500 kV",
                "periods": "9 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187629",
                "elementName": "BARRA PORCE III 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187630",
                "elementName": "MODULO PORCE III DIFERENCIAL DE BARRA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 9,
                "value": 960
              },
              {
                "period": 10,
                "value": 960
              },
              {
                "period": 11,
                "value": 960
              },
              {
                "period": 12,
                "value": 960
              },
              {
                "period": 13,
                "value": 960
              },
              {
                "period": 14,
                "value": 960
              },
              {
                "period": 15,
                "value": 960
              },
              {
                "period": 16,
                "value": 960
              },
              {
                "period": 17,
                "value": 960
              }
            ]
          },
          {
            "recommendationId": "bb3172ef-6b1e-41e7-bcf6-7870fc33b22a",
            "description": "San Carlos - Primavera 1 500 T2 / Primavera 230/500",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('PRIMAV:500:SNCARL1:P:MvMoment')+-('PRIMAV:500:ATraf01:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0186568",
              "C0187629",
              "C0187630"
            ],
            "consignments": [
              {
                "consecutive": "C0186568",
                "elementName": "BL1 PORCE III A SAN CARLOS 500 kV",
                "periods": "9 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187629",
                "elementName": "BARRA PORCE III 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187630",
                "elementName": "MODULO PORCE III DIFERENCIAL DE BARRA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 9,
                "value": 835
              },
              {
                "period": 10,
                "value": 835
              },
              {
                "period": 11,
                "value": 835
              },
              {
                "period": 12,
                "value": 835
              },
              {
                "period": 13,
                "value": 835
              },
              {
                "period": 14,
                "value": 835
              },
              {
                "period": 15,
                "value": 835
              },
              {
                "period": 16,
                "value": 835
              },
              {
                "period": 17,
                "value": 835
              }
            ]
          },
          {
            "recommendationId": "bb3172ef-6b1e-41e7-bcf6-7870fc33b22a",
            "description": "San Carlos - Primavera 1 500 T2 / San Carlos - La Sierra 1 220",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('PRIMAV:500:SNCARL1:P:MvMoment')+-('SIERRA:230:SNCARL1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187630",
              "C0187629",
              "C0186568"
            ],
            "consignments": [
              {
                "consecutive": "C0187630",
                "elementName": "MODULO PORCE III DIFERENCIAL DE BARRA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187629",
                "elementName": "BARRA PORCE III 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186568",
                "elementName": "BL1 PORCE III A SAN CARLOS 500 kV",
                "periods": "9 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 9,
                "value": 940
              },
              {
                "period": 10,
                "value": 940
              },
              {
                "period": 11,
                "value": 940
              },
              {
                "period": 12,
                "value": 940
              },
              {
                "period": 13,
                "value": 940
              },
              {
                "period": 14,
                "value": 940
              },
              {
                "period": 15,
                "value": 940
              },
              {
                "period": 16,
                "value": 940
              },
              {
                "period": 17,
                "value": 940
              }
            ]
          }
        ]
      },
      {
        "categoryName": "PLANTA /  MW / UNIDADES",
        "details": [
          {
            "recommendationId": "bb3172ef-6b1e-41e7-bcf6-7870fc33b22a",
            "description": "MW Máx (PORCE III 1 + PORCE III 2 + PORCE III 3 + PORCE III 4) (1)",
            "parameterString": "G,Max",
            "category": "PLANTA /  MW / UNIDADES",
            "piFormula": "(('PORCE3:13.8:Gen1:P:MvMoment')+('PORCE3:13.8:Gen2:P:MvMoment')+('PORCE3:13.8:Gen3:P:MvMoment')+('PORCE3:13.8:Gen4:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187629",
              "C0187630",
              "C0186568"
            ],
            "consignments": [
              {
                "consecutive": "C0187629",
                "elementName": "BARRA PORCE III 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187630",
                "elementName": "MODULO PORCE III DIFERENCIAL DE BARRA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186568",
                "elementName": "BL1 PORCE III A SAN CARLOS 500 kV",
                "periods": "9 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 9,
                "value": 450
              },
              {
                "period": 10,
                "value": 450
              },
              {
                "period": 11,
                "value": 450
              },
              {
                "period": 12,
                "value": 450
              },
              {
                "period": 13,
                "value": 450
              },
              {
                "period": 14,
                "value": 450
              },
              {
                "period": 15,
                "value": 450
              },
              {
                "period": 16,
                "value": 450
              },
              {
                "period": 17,
                "value": 450
              },
              {
                "period": 18,
                "value": 450
              }
            ]
          },
          {
            "recommendationId": "bb3172ef-6b1e-41e7-bcf6-7870fc33b22a",
            "description": "Unidades en (GUAJIRA)",
            "parameterString": "G,un",
            "category": "PLANTA /  MW / UNIDADES",
            "piFormula": "((IF 'GUAJIR:230:TrfGen01:Iso Bb 1:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'GUAJIR:230:TrfGen02:Iso Bb 1:Status'= \"Close\" THEN 1 ELSE 0))",
            "consignmentConsecutives": [
              "C0187630",
              "C0187629",
              "C0186568"
            ],
            "consignments": [
              {
                "consecutive": "C0187630",
                "elementName": "MODULO PORCE III DIFERENCIAL DE BARRA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187629",
                "elementName": "BARRA PORCE III 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186568",
                "elementName": "BL1 PORCE III A SAN CARLOS 500 kV",
                "periods": "9 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 9,
                "value": 1
              },
              {
                "period": 10,
                "value": 1
              },
              {
                "period": 11,
                "value": 1
              },
              {
                "period": 12,
                "value": 1
              },
              {
                "period": 13,
                "value": 1
              },
              {
                "period": 14,
                "value": 1
              },
              {
                "period": 15,
                "value": 1
              },
              {
                "period": 16,
                "value": 1
              },
              {
                "period": 17,
                "value": 1
              },
              {
                "period": 18,
                "value": 1
              }
            ]
          },
          {
            "recommendationId": "bb3172ef-6b1e-41e7-bcf6-7870fc33b22a",
            "description": "Unidades equivalentes en (CARTAGENA + PROELÉCTRICA + TERMOCANDELARIA)",
            "parameterString": "G,un",
            "category": "PLANTA /  MW / UNIDADES",
            "piFormula": "((IF 'CARTAG:13.8:Gen01:CB:Status' = \"Close\" THEN 0.3 ELSE 0)+(IF 'CARTAG:13.8:Gen02:CB:Status' = \"Close\" THEN 0.3 ELSE 0)+(IF 'CARTAG:13.8:Gen03:CB:Status' = \"Close\" THEN 0.3 ELSE 0)+(IF 'PROELE:66:TrfGen01:Iso Bb 1:Status' = \"Close\" THEN 0.3 ELSE 0)+(IF 'PROELE:66:TrfGen02:Iso Bb 1:Status' = \"Close\" THEN 0.3 ELSE 0)+(IF 'TCANDE:230:TfG1Bar1:CB 1:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'TCANDE:230:TfG2Bar2:CB 2:Status' = \"Close\" THEN 1 ELSE 0))",
            "consignmentConsecutives": [
              "C0187629",
              "C0187630",
              "C0186568"
            ],
            "consignments": [
              {
                "consecutive": "C0187629",
                "elementName": "BARRA PORCE III 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187630",
                "elementName": "MODULO PORCE III DIFERENCIAL DE BARRA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186568",
                "elementName": "BL1 PORCE III A SAN CARLOS 500 kV",
                "periods": "9 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 9,
                "value": 0.6000000238418579
              },
              {
                "period": 10,
                "value": 0.6000000238418579
              },
              {
                "period": 11,
                "value": 0.6000000238418579
              },
              {
                "period": 12,
                "value": 0.6000000238418579
              },
              {
                "period": 13,
                "value": 0.6000000238418579
              },
              {
                "period": 14,
                "value": 0.6000000238418579
              },
              {
                "period": 15,
                "value": 0.6000000238418579
              },
              {
                "period": 16,
                "value": 0.6000000238418579
              },
              {
                "period": 17,
                "value": 0.6000000238418579
              },
              {
                "period": 18,
                "value": 0.6000000238418579
              }
            ]
          },
          {
            "recommendationId": "bb3172ef-6b1e-41e7-bcf6-7870fc33b22a",
            "description": "Unidades equivalentes en (SOGAMOSO + MERILÉCTRICA + Tasajero1 + Tasajero II)",
            "parameterString": "G,un",
            "category": "PLANTA /  MW / UNIDADES",
            "piFormula": "((IF 'SOGAMO:16.5:Gen01:CB:Status' = \"Close\" THEN 1.5 ELSE 0)+(IF 'SOGAMO:16.5:Gen02:CB:Status' = \"Close\" THEN 1.5 ELSE 0)+(IF 'SOGAMO:16.5:Gen03:CB:Status' = \"Close\" THEN 1.5 ELSE 0)+(IF 'MERILE:13.8:Gen01:CB:Status' = \"Close\" THEN 0.5 ELSE 0)+(IF 'TASAJE:230:TrfGen01:Iso Line:Status' = \"Close\" THEN 1.5 ELSE 0)+(IF 'TASAJE:230:TrfGen02:Iso Line:Status' = \"Close\" THEN 2 ELSE 0))",
            "consignmentConsecutives": [
              "C0187629",
              "C0187630",
              "C0186568"
            ],
            "consignments": [
              {
                "consecutive": "C0187629",
                "elementName": "BARRA PORCE III 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187630",
                "elementName": "MODULO PORCE III DIFERENCIAL DE BARRA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186568",
                "elementName": "BL1 PORCE III A SAN CARLOS 500 kV",
                "periods": "9 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 9,
                "value": 1
              },
              {
                "period": 10,
                "value": 1
              },
              {
                "period": 11,
                "value": 1
              },
              {
                "period": 12,
                "value": 1
              },
              {
                "period": 13,
                "value": 1
              },
              {
                "period": 14,
                "value": 1
              },
              {
                "period": 15,
                "value": 1
              },
              {
                "period": 16,
                "value": 1
              },
              {
                "period": 17,
                "value": 1
              },
              {
                "period": 18,
                "value": 1
              }
            ]
          }
        ]
      },
      {
        "categoryName": "RECOMENDACIONES OPERATIVAS ADICIONALES",
        "details": [
          {
            "recommendationId": "bb3172ef-6b1e-41e7-bcf6-7870fc33b22a",
            "description": "(1) Techo para evitar la actuación del EDAC.",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0187629",
              "C0186568",
              "C0187630"
            ],
            "consignments": [
              {
                "consecutive": "C0187629",
                "elementName": "BARRA PORCE III 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186568",
                "elementName": "BL1 PORCE III A SAN CARLOS 500 kV",
                "periods": "9 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187630",
                "elementName": "MODULO PORCE III DIFERENCIAL DE BARRA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          },
          {
            "recommendationId": "bb3172ef-6b1e-41e7-bcf6-7870fc33b22a",
            "description": "(2) Límite de importación del área CARIBE en el modelo de áreas de DRP. Se debe tener en cuenta que bajo esta condición, Porce III aporta toda su generación al Area CARIBE.",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0187630",
              "C0186568",
              "C0187629"
            ],
            "consignments": [
              {
                "consecutive": "C0187630",
                "elementName": "MODULO PORCE III DIFERENCIAL DE BARRA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186568",
                "elementName": "BL1 PORCE III A SAN CARLOS 500 kV",
                "periods": "9 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187629",
                "elementName": "BARRA PORCE III 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          }
        ]
      },
      {
        "categoryName": "TENSIONES",
        "details": [
          {
            "recommendationId": "bb3172ef-6b1e-41e7-bcf6-7870fc33b22a",
            "description": "Tensión Mínima Requerida en Bolivar 220 Barra 1",
            "parameterString": "T,Min",
            "category": "TENSIONES",
            "piFormula": "('BOLIVA:230:Barra1:U:MvMoment')",
            "consignmentConsecutives": [
              "C0186568",
              "C0187629",
              "C0187630"
            ],
            "consignments": [
              {
                "consecutive": "C0186568",
                "elementName": "BL1 PORCE III A SAN CARLOS 500 kV",
                "periods": "9 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187629",
                "elementName": "BARRA PORCE III 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187630",
                "elementName": "MODULO PORCE III DIFERENCIAL DE BARRA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 9,
                "value": 228
              },
              {
                "period": 10,
                "value": 228
              },
              {
                "period": 11,
                "value": 228
              },
              {
                "period": 12,
                "value": 228
              },
              {
                "period": 13,
                "value": 228
              },
              {
                "period": 14,
                "value": 228
              },
              {
                "period": 15,
                "value": 228
              },
              {
                "period": 16,
                "value": 228
              },
              {
                "period": 17,
                "value": 228
              }
            ]
          },
          {
            "recommendationId": "bb3172ef-6b1e-41e7-bcf6-7870fc33b22a",
            "description": "Tensión Mínima Requerida en Copey 220 Barra 1",
            "parameterString": "T,Min",
            "category": "TENSIONES",
            "piFormula": "('COPEY:230:ATraf02:U:MvMoment')",
            "consignmentConsecutives": [
              "C0186568",
              "C0187630",
              "C0187629"
            ],
            "consignments": [
              {
                "consecutive": "C0186568",
                "elementName": "BL1 PORCE III A SAN CARLOS 500 kV",
                "periods": "9 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187630",
                "elementName": "MODULO PORCE III DIFERENCIAL DE BARRA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187629",
                "elementName": "BARRA PORCE III 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 9,
                "value": 233
              },
              {
                "period": 10,
                "value": 233
              },
              {
                "period": 11,
                "value": 234
              },
              {
                "period": 12,
                "value": 234
              },
              {
                "period": 13,
                "value": 234
              },
              {
                "period": 14,
                "value": 234
              },
              {
                "period": 15,
                "value": 234
              },
              {
                "period": 16,
                "value": 234
              },
              {
                "period": 17,
                "value": 234
              }
            ]
          },
          {
            "recommendationId": "bb3172ef-6b1e-41e7-bcf6-7870fc33b22a",
            "description": "Tensión Mínima Requerida en Guajira 220 Barra 1",
            "parameterString": "T,Min",
            "category": "TENSIONES",
            "piFormula": "('GUAJIR:230:Barra1:U:MvMoment')",
            "consignmentConsecutives": [
              "C0186568",
              "C0187630",
              "C0187629"
            ],
            "consignments": [
              {
                "consecutive": "C0186568",
                "elementName": "BL1 PORCE III A SAN CARLOS 500 kV",
                "periods": "9 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187630",
                "elementName": "MODULO PORCE III DIFERENCIAL DE BARRA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187629",
                "elementName": "BARRA PORCE III 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 9,
                "value": 234
              },
              {
                "period": 10,
                "value": 234
              },
              {
                "period": 11,
                "value": 234
              },
              {
                "period": 12,
                "value": 234
              },
              {
                "period": 13,
                "value": 234
              },
              {
                "period": 14,
                "value": 234
              },
              {
                "period": 15,
                "value": 234
              },
              {
                "period": 16,
                "value": 234
              },
              {
                "period": 17,
                "value": 234
              }
            ]
          },
          {
            "recommendationId": "bb3172ef-6b1e-41e7-bcf6-7870fc33b22a",
            "description": "Tensión Mínima Requerida en Sabana 230 Barra 1",
            "parameterString": "T,Min",
            "category": "TENSIONES",
            "piFormula": "('SABANA:230:Barra1:U:MvMoment')",
            "consignmentConsecutives": [
              "C0187630",
              "C0187629",
              "C0186568"
            ],
            "consignments": [
              {
                "consecutive": "C0187630",
                "elementName": "MODULO PORCE III DIFERENCIAL DE BARRA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187629",
                "elementName": "BARRA PORCE III 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0186568",
                "elementName": "BL1 PORCE III A SAN CARLOS 500 kV",
                "periods": "9 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 9,
                "value": 232
              },
              {
                "period": 10,
                "value": 232
              },
              {
                "period": 11,
                "value": 232
              },
              {
                "period": 12,
                "value": 232
              },
              {
                "period": 13,
                "value": 232
              },
              {
                "period": 14,
                "value": 232
              },
              {
                "period": 15,
                "value": 232
              },
              {
                "period": 16,
                "value": 232
              },
              {
                "period": 17,
                "value": 232
              }
            ]
          },
          {
            "recommendationId": "bb3172ef-6b1e-41e7-bcf6-7870fc33b22a",
            "description": "Tensión Mínima Requerida en Sogamoso B1 500 KV",
            "parameterString": "T,Min",
            "category": "TENSIONES",
            "piFormula": "('SOGAMO:500:Barra1:U:MvMoment')",
            "consignmentConsecutives": [
              "C0186568",
              "C0187630",
              "C0187629"
            ],
            "consignments": [
              {
                "consecutive": "C0186568",
                "elementName": "BL1 PORCE III A SAN CARLOS 500 kV",
                "periods": "9 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187630",
                "elementName": "MODULO PORCE III DIFERENCIAL DE BARRA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187629",
                "elementName": "BARRA PORCE III 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 9,
                "value": 500
              },
              {
                "period": 10,
                "value": 500
              },
              {
                "period": 11,
                "value": 502
              },
              {
                "period": 12,
                "value": 502
              },
              {
                "period": 13,
                "value": 502
              },
              {
                "period": 14,
                "value": 502
              },
              {
                "period": 15,
                "value": 502
              },
              {
                "period": 16,
                "value": 502
              },
              {
                "period": 17,
                "value": 502
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "4147f214-2aef-4392-8f05-aa484ad687b5",
    "date": "2021-02-12T00:00:00",
    "consecutiveByDate": 13,
    "asociation": "MANTENIMIENTOS",
    "detailsByCategory": [
      {
        "categoryName": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
        "details": [
          {
            "recommendationId": "4147f214-2aef-4392-8f05-aa484ad687b5",
            "description": "Comuneros - Barranca 1 220 / Primavera 230/500",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('BARRAN:230:COMUNE1:P:MvMoment')+-('PRIMAV:500:ATraf01:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185057",
              "C0185103",
              "C0185059",
              "C0187352"
            ],
            "consignments": [
              {
                "consecutive": "C0185057",
                "elementName": "BL1 PRIMAVERA A MALENA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185103",
                "elementName": "Mod.Com - PRIMAVERA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185059",
                "elementName": "PRIMAVERA CAMPO M050 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187352",
                "elementName": "BL1 GUATIGUARA A PRIMAVERA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 620
              },
              {
                "period": 2,
                "value": 620
              },
              {
                "period": 3,
                "value": 620
              },
              {
                "period": 4,
                "value": 620
              },
              {
                "period": 5,
                "value": 620
              },
              {
                "period": 6,
                "value": 620
              },
              {
                "period": 7,
                "value": 620
              },
              {
                "period": 8,
                "value": 620
              },
              {
                "period": 9,
                "value": 620
              },
              {
                "period": 10,
                "value": 620
              },
              {
                "period": 11,
                "value": 620
              },
              {
                "period": 12,
                "value": 620
              },
              {
                "period": 13,
                "value": 620
              },
              {
                "period": 14,
                "value": 620
              },
              {
                "period": 15,
                "value": 620
              },
              {
                "period": 16,
                "value": 620
              },
              {
                "period": 17,
                "value": 620
              },
              {
                "period": 18,
                "value": 620
              },
              {
                "period": 19,
                "value": 620
              },
              {
                "period": 20,
                "value": 620
              },
              {
                "period": 21,
                "value": 620
              },
              {
                "period": 22,
                "value": 620
              },
              {
                "period": 23,
                "value": 620
              },
              {
                "period": 24,
                "value": 620
              }
            ]
          },
          {
            "recommendationId": "4147f214-2aef-4392-8f05-aa484ad687b5",
            "description": "Guatape - San Carlos 2 220 / Guatape - San Carlos 1 220",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('GUATAP:230:SNCARL2:P:MvMoment')+('GUATAP:230:SNCARL1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187352",
              "C0185057",
              "C0185103",
              "C0185059"
            ],
            "consignments": [
              {
                "consecutive": "C0187352",
                "elementName": "BL1 GUATIGUARA A PRIMAVERA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185057",
                "elementName": "BL1 PRIMAVERA A MALENA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185103",
                "elementName": "Mod.Com - PRIMAVERA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185059",
                "elementName": "PRIMAVERA CAMPO M050 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 705
              },
              {
                "period": 2,
                "value": 705
              },
              {
                "period": 3,
                "value": 705
              },
              {
                "period": 4,
                "value": 705
              },
              {
                "period": 5,
                "value": 705
              },
              {
                "period": 6,
                "value": 705
              },
              {
                "period": 7,
                "value": 705
              },
              {
                "period": 8,
                "value": 705
              },
              {
                "period": 9,
                "value": 705
              },
              {
                "period": 10,
                "value": 705
              },
              {
                "period": 11,
                "value": 705
              },
              {
                "period": 12,
                "value": 705
              },
              {
                "period": 13,
                "value": 705
              },
              {
                "period": 14,
                "value": 705
              },
              {
                "period": 15,
                "value": 705
              },
              {
                "period": 16,
                "value": 705
              },
              {
                "period": 17,
                "value": 705
              },
              {
                "period": 18,
                "value": 705
              },
              {
                "period": 19,
                "value": 705
              },
              {
                "period": 20,
                "value": 705
              },
              {
                "period": 21,
                "value": 705
              },
              {
                "period": 22,
                "value": 705
              },
              {
                "period": 23,
                "value": 705
              },
              {
                "period": 24,
                "value": 705
              }
            ]
          },
          {
            "recommendationId": "4147f214-2aef-4392-8f05-aa484ad687b5",
            "description": "La Sierra - Primavera 1 220",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('SIERRA:230:PRIMAV1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185103",
              "C0187352",
              "C0185059",
              "C0185057"
            ],
            "consignments": [
              {
                "consecutive": "C0185103",
                "elementName": "Mod.Com - PRIMAVERA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187352",
                "elementName": "BL1 GUATIGUARA A PRIMAVERA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185059",
                "elementName": "PRIMAVERA CAMPO M050 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185057",
                "elementName": "BL1 PRIMAVERA A MALENA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 320
              },
              {
                "period": 2,
                "value": 320
              },
              {
                "period": 3,
                "value": 320
              },
              {
                "period": 4,
                "value": 320
              },
              {
                "period": 5,
                "value": 320
              },
              {
                "period": 6,
                "value": 320
              },
              {
                "period": 7,
                "value": 320
              },
              {
                "period": 8,
                "value": 320
              },
              {
                "period": 9,
                "value": 320
              },
              {
                "period": 10,
                "value": 320
              },
              {
                "period": 11,
                "value": 320
              },
              {
                "period": 12,
                "value": 320
              },
              {
                "period": 13,
                "value": 320
              },
              {
                "period": 14,
                "value": 320
              },
              {
                "period": 15,
                "value": 320
              },
              {
                "period": 16,
                "value": 320
              },
              {
                "period": 17,
                "value": 320
              },
              {
                "period": 18,
                "value": 320
              },
              {
                "period": 19,
                "value": 320
              },
              {
                "period": 20,
                "value": 320
              },
              {
                "period": 21,
                "value": 320
              },
              {
                "period": 22,
                "value": 320
              },
              {
                "period": 23,
                "value": 320
              },
              {
                "period": 24,
                "value": 320
              }
            ]
          },
          {
            "recommendationId": "4147f214-2aef-4392-8f05-aa484ad687b5",
            "description": "Primavera - Sogamoso T1 500 / Comuneros - Barranca 1 220",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('PRIMAV:500:SOGAMO1:P:MvMoment')+-('BARRAN:230:COMUNE1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185057",
              "C0185103",
              "C0187352",
              "C0185059"
            ],
            "consignments": [
              {
                "consecutive": "C0185057",
                "elementName": "BL1 PRIMAVERA A MALENA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185103",
                "elementName": "Mod.Com - PRIMAVERA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187352",
                "elementName": "BL1 GUATIGUARA A PRIMAVERA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185059",
                "elementName": "PRIMAVERA CAMPO M050 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 790
              },
              {
                "period": 2,
                "value": 790
              },
              {
                "period": 3,
                "value": 790
              },
              {
                "period": 4,
                "value": 790
              },
              {
                "period": 5,
                "value": 790
              },
              {
                "period": 6,
                "value": 790
              },
              {
                "period": 7,
                "value": 790
              },
              {
                "period": 8,
                "value": 790
              },
              {
                "period": 9,
                "value": 790
              },
              {
                "period": 10,
                "value": 790
              },
              {
                "period": 11,
                "value": 790
              },
              {
                "period": 12,
                "value": 790
              },
              {
                "period": 13,
                "value": 790
              },
              {
                "period": 14,
                "value": 790
              },
              {
                "period": 15,
                "value": 790
              },
              {
                "period": 16,
                "value": 790
              },
              {
                "period": 17,
                "value": 790
              },
              {
                "period": 18,
                "value": 790
              },
              {
                "period": 19,
                "value": 790
              },
              {
                "period": 20,
                "value": 790
              },
              {
                "period": 21,
                "value": 790
              },
              {
                "period": 22,
                "value": 790
              },
              {
                "period": 23,
                "value": 790
              },
              {
                "period": 24,
                "value": 790
              }
            ]
          },
          {
            "recommendationId": "4147f214-2aef-4392-8f05-aa484ad687b5",
            "description": "Primavera 230/500",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('PRIMAV:500:ATraf01:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185059",
              "C0187352",
              "C0185103",
              "C0185057"
            ],
            "consignments": [
              {
                "consecutive": "C0185059",
                "elementName": "PRIMAVERA CAMPO M050 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187352",
                "elementName": "BL1 GUATIGUARA A PRIMAVERA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185103",
                "elementName": "Mod.Com - PRIMAVERA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185057",
                "elementName": "BL1 PRIMAVERA A MALENA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 430
              },
              {
                "period": 2,
                "value": 430
              },
              {
                "period": 3,
                "value": 430
              },
              {
                "period": 4,
                "value": 430
              },
              {
                "period": 5,
                "value": 430
              },
              {
                "period": 6,
                "value": 430
              },
              {
                "period": 7,
                "value": 430
              },
              {
                "period": 8,
                "value": 430
              },
              {
                "period": 9,
                "value": 430
              },
              {
                "period": 10,
                "value": 430
              },
              {
                "period": 11,
                "value": 430
              },
              {
                "period": 12,
                "value": 430
              },
              {
                "period": 13,
                "value": 430
              },
              {
                "period": 14,
                "value": 430
              },
              {
                "period": 15,
                "value": 430
              },
              {
                "period": 16,
                "value": 430
              },
              {
                "period": 17,
                "value": 430
              },
              {
                "period": 18,
                "value": 430
              },
              {
                "period": 19,
                "value": 430
              },
              {
                "period": 20,
                "value": 430
              },
              {
                "period": 21,
                "value": 430
              },
              {
                "period": 22,
                "value": 430
              },
              {
                "period": 23,
                "value": 430
              },
              {
                "period": 24,
                "value": 430
              }
            ]
          },
          {
            "recommendationId": "4147f214-2aef-4392-8f05-aa484ad687b5",
            "description": "San Carlos - Primavera 1 500 T1 / La Sierra - Primavera 1 220",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('PRIMAV:500:SNCARL1:P:MvMoment')+('SIERRA:230:PRIMAV1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185057",
              "C0187352",
              "C0185059",
              "C0185103"
            ],
            "consignments": [
              {
                "consecutive": "C0185057",
                "elementName": "BL1 PRIMAVERA A MALENA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187352",
                "elementName": "BL1 GUATIGUARA A PRIMAVERA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185059",
                "elementName": "PRIMAVERA CAMPO M050 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185103",
                "elementName": "Mod.Com - PRIMAVERA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 960
              },
              {
                "period": 2,
                "value": 960
              },
              {
                "period": 3,
                "value": 960
              },
              {
                "period": 4,
                "value": 960
              },
              {
                "period": 5,
                "value": 960
              },
              {
                "period": 6,
                "value": 960
              },
              {
                "period": 7,
                "value": 960
              },
              {
                "period": 8,
                "value": 960
              },
              {
                "period": 9,
                "value": 960
              },
              {
                "period": 10,
                "value": 960
              },
              {
                "period": 11,
                "value": 960
              },
              {
                "period": 12,
                "value": 960
              },
              {
                "period": 13,
                "value": 960
              },
              {
                "period": 14,
                "value": 960
              },
              {
                "period": 15,
                "value": 960
              },
              {
                "period": 16,
                "value": 960
              },
              {
                "period": 17,
                "value": 960
              },
              {
                "period": 18,
                "value": 960
              },
              {
                "period": 19,
                "value": 960
              },
              {
                "period": 20,
                "value": 960
              },
              {
                "period": 21,
                "value": 960
              },
              {
                "period": 22,
                "value": 960
              },
              {
                "period": 23,
                "value": 960
              },
              {
                "period": 24,
                "value": 960
              }
            ]
          },
          {
            "recommendationId": "4147f214-2aef-4392-8f05-aa484ad687b5",
            "description": "San Carlos - Primavera 1 500 T1 / Primavera 230/500",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('PRIMAV:500:SNCARL1:P:MvMoment')+-('PRIMAV:500:ATraf01:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185103",
              "C0185059",
              "C0185057",
              "C0187352"
            ],
            "consignments": [
              {
                "consecutive": "C0185103",
                "elementName": "Mod.Com - PRIMAVERA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185059",
                "elementName": "PRIMAVERA CAMPO M050 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185057",
                "elementName": "BL1 PRIMAVERA A MALENA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187352",
                "elementName": "BL1 GUATIGUARA A PRIMAVERA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 835
              },
              {
                "period": 2,
                "value": 835
              },
              {
                "period": 3,
                "value": 835
              },
              {
                "period": 4,
                "value": 835
              },
              {
                "period": 5,
                "value": 835
              },
              {
                "period": 6,
                "value": 835
              },
              {
                "period": 7,
                "value": 835
              },
              {
                "period": 8,
                "value": 835
              },
              {
                "period": 9,
                "value": 835
              },
              {
                "period": 10,
                "value": 835
              },
              {
                "period": 11,
                "value": 835
              },
              {
                "period": 12,
                "value": 835
              },
              {
                "period": 13,
                "value": 835
              },
              {
                "period": 14,
                "value": 835
              },
              {
                "period": 15,
                "value": 835
              },
              {
                "period": 16,
                "value": 835
              },
              {
                "period": 17,
                "value": 835
              },
              {
                "period": 18,
                "value": 835
              },
              {
                "period": 19,
                "value": 835
              },
              {
                "period": 20,
                "value": 835
              },
              {
                "period": 21,
                "value": 835
              },
              {
                "period": 22,
                "value": 835
              },
              {
                "period": 23,
                "value": 835
              },
              {
                "period": 24,
                "value": 835
              }
            ]
          },
          {
            "recommendationId": "4147f214-2aef-4392-8f05-aa484ad687b5",
            "description": "San Carlos - Primavera 1 500 T1 / San Carlos - La Sierra 1 220",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('PRIMAV:500:SNCARL1:P:MvMoment')+-('SIERRA:230:SNCARL1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185057",
              "C0187352",
              "C0185059",
              "C0185103"
            ],
            "consignments": [
              {
                "consecutive": "C0185057",
                "elementName": "BL1 PRIMAVERA A MALENA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187352",
                "elementName": "BL1 GUATIGUARA A PRIMAVERA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185059",
                "elementName": "PRIMAVERA CAMPO M050 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185103",
                "elementName": "Mod.Com - PRIMAVERA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 940
              },
              {
                "period": 2,
                "value": 940
              },
              {
                "period": 3,
                "value": 940
              },
              {
                "period": 4,
                "value": 940
              },
              {
                "period": 5,
                "value": 940
              },
              {
                "period": 6,
                "value": 940
              },
              {
                "period": 7,
                "value": 940
              },
              {
                "period": 8,
                "value": 940
              },
              {
                "period": 9,
                "value": 940
              },
              {
                "period": 10,
                "value": 940
              },
              {
                "period": 11,
                "value": 940
              },
              {
                "period": 12,
                "value": 940
              },
              {
                "period": 13,
                "value": 940
              },
              {
                "period": 14,
                "value": 940
              },
              {
                "period": 15,
                "value": 940
              },
              {
                "period": 16,
                "value": 940
              },
              {
                "period": 17,
                "value": 940
              },
              {
                "period": 18,
                "value": 940
              },
              {
                "period": 19,
                "value": 940
              },
              {
                "period": 20,
                "value": 940
              },
              {
                "period": 21,
                "value": 940
              },
              {
                "period": 22,
                "value": 940
              },
              {
                "period": 23,
                "value": 940
              },
              {
                "period": 24,
                "value": 940
              }
            ]
          },
          {
            "recommendationId": "4147f214-2aef-4392-8f05-aa484ad687b5",
            "description": "San Carlos 2 230/500  / San Carlos 4 230/500",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('SNCARL:500:ATraf02:P:MvMoment')+-('SNCARL:500:ATraf04:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0185059",
              "C0185103",
              "C0185057",
              "C0187352"
            ],
            "consignments": [
              {
                "consecutive": "C0185059",
                "elementName": "PRIMAVERA CAMPO M050 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185103",
                "elementName": "Mod.Com - PRIMAVERA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185057",
                "elementName": "BL1 PRIMAVERA A MALENA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187352",
                "elementName": "BL1 GUATIGUARA A PRIMAVERA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 830
              },
              {
                "period": 2,
                "value": 830
              },
              {
                "period": 3,
                "value": 830
              },
              {
                "period": 4,
                "value": 830
              },
              {
                "period": 5,
                "value": 830
              },
              {
                "period": 6,
                "value": 830
              },
              {
                "period": 7,
                "value": 830
              },
              {
                "period": 8,
                "value": 830
              },
              {
                "period": 9,
                "value": 830
              },
              {
                "period": 10,
                "value": 830
              },
              {
                "period": 11,
                "value": 830
              },
              {
                "period": 12,
                "value": 830
              },
              {
                "period": 13,
                "value": 830
              },
              {
                "period": 14,
                "value": 830
              },
              {
                "period": 15,
                "value": 830
              },
              {
                "period": 16,
                "value": 830
              },
              {
                "period": 17,
                "value": 830
              },
              {
                "period": 18,
                "value": 830
              },
              {
                "period": 19,
                "value": 830
              },
              {
                "period": 20,
                "value": 830
              },
              {
                "period": 21,
                "value": 830
              },
              {
                "period": 22,
                "value": 830
              },
              {
                "period": 23,
                "value": 830
              },
              {
                "period": 24,
                "value": 830
              }
            ]
          },
          {
            "recommendationId": "4147f214-2aef-4392-8f05-aa484ad687b5",
            "description": "Sogamoso - Ocaña 500 KV / Sogamoso - Bmanga 1 220",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-(-'SOGAMO:500:OCANA1:P:MvMoment')+-('BMANGA:230:SOGAMO1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187352",
              "C0185103",
              "C0185057",
              "C0185059"
            ],
            "consignments": [
              {
                "consecutive": "C0187352",
                "elementName": "BL1 GUATIGUARA A PRIMAVERA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185103",
                "elementName": "Mod.Com - PRIMAVERA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185057",
                "elementName": "BL1 PRIMAVERA A MALENA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185059",
                "elementName": "PRIMAVERA CAMPO M050 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 840
              },
              {
                "period": 2,
                "value": 840
              },
              {
                "period": 3,
                "value": 840
              },
              {
                "period": 4,
                "value": 840
              },
              {
                "period": 5,
                "value": 840
              },
              {
                "period": 6,
                "value": 840
              },
              {
                "period": 7,
                "value": 840
              },
              {
                "period": 8,
                "value": 840
              },
              {
                "period": 9,
                "value": 840
              },
              {
                "period": 10,
                "value": 840
              },
              {
                "period": 11,
                "value": 840
              },
              {
                "period": 12,
                "value": 840
              },
              {
                "period": 13,
                "value": 840
              },
              {
                "period": 14,
                "value": 840
              },
              {
                "period": 15,
                "value": 840
              },
              {
                "period": 16,
                "value": 840
              },
              {
                "period": 17,
                "value": 840
              },
              {
                "period": 18,
                "value": 840
              },
              {
                "period": 19,
                "value": 840
              },
              {
                "period": 20,
                "value": 840
              },
              {
                "period": 21,
                "value": 840
              },
              {
                "period": 22,
                "value": 840
              },
              {
                "period": 23,
                "value": 840
              },
              {
                "period": 24,
                "value": 840
              }
            ]
          }
        ]
      },
      {
        "categoryName": "PLANTA /  MW / UNIDADES",
        "details": [
          {
            "recommendationId": "4147f214-2aef-4392-8f05-aa484ad687b5",
            "description": "Unidades en (Tasajero1 + Tasajero II + MERILÉCTRICA + SOGAMOSO)",
            "parameterString": "G,un",
            "category": "PLANTA /  MW / UNIDADES",
            "piFormula": "((IF 'TASAJE:230:TrfGen01:Iso Line:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'TASAJE:230:TrfGen02:Iso Line:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'MERILE:13.8:Gen01:CB:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'SOGAMO:16.5:Gen01:CB:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'SOGAMO:16.5:Gen02:CB:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'SOGAMO:16.5:Gen03:CB:Status' = \"Close\" THEN 1 ELSE 0))",
            "consignmentConsecutives": [
              "C0185059",
              "C0185103",
              "C0187352",
              "C0185057"
            ],
            "consignments": [
              {
                "consecutive": "C0185059",
                "elementName": "PRIMAVERA CAMPO M050 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185103",
                "elementName": "Mod.Com - PRIMAVERA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187352",
                "elementName": "BL1 GUATIGUARA A PRIMAVERA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185057",
                "elementName": "BL1 PRIMAVERA A MALENA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 1
              },
              {
                "period": 2,
                "value": 1
              },
              {
                "period": 3,
                "value": 1
              },
              {
                "period": 4,
                "value": 1
              },
              {
                "period": 5,
                "value": 1
              },
              {
                "period": 6,
                "value": 1
              },
              {
                "period": 7,
                "value": 1
              },
              {
                "period": 8,
                "value": 1
              },
              {
                "period": 9,
                "value": 1
              },
              {
                "period": 10,
                "value": 1
              },
              {
                "period": 11,
                "value": 1
              },
              {
                "period": 12,
                "value": 1
              },
              {
                "period": 13,
                "value": 1
              },
              {
                "period": 14,
                "value": 1
              },
              {
                "period": 15,
                "value": 1
              },
              {
                "period": 16,
                "value": 1
              },
              {
                "period": 17,
                "value": 1
              },
              {
                "period": 18,
                "value": 1
              },
              {
                "period": 19,
                "value": 1
              },
              {
                "period": 20,
                "value": 1
              },
              {
                "period": 21,
                "value": 1
              },
              {
                "period": 22,
                "value": 1
              },
              {
                "period": 23,
                "value": 1
              },
              {
                "period": 24,
                "value": 1
              }
            ]
          }
        ]
      },
      {
        "categoryName": "RECOMENDACIONES OPERATIVAS ADICIONALES",
        "details": [
          {
            "recommendationId": "4147f214-2aef-4392-8f05-aa484ad687b5",
            "description": "Previo a los movientos de TAPS del Transformador PRIMAVERA 1 450 MVA 500/220/34.5 KV, se debe verificar tensiones en Primavera 500 y 230 kV con el fin de no generar una sobre tensión sobre alguna de estas barras.",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0185103"
            ],
            "consignments": [
              {
                "consecutive": "C0185103",
                "elementName": "Mod.Com - PRIMAVERA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          }
        ]
      },
      {
        "categoryName": "TENSIONES",
        "details": [
          {
            "recommendationId": "4147f214-2aef-4392-8f05-aa484ad687b5",
            "description": "Tensión Mínima Requerida en Belen 115 Cap 1",
            "parameterString": "T,Min",
            "category": "TENSIONES",
            "piFormula": "('BELEN:115:Capaci01:U:MvMoment')",
            "consignmentConsecutives": [
              "C0187352",
              "C0185103",
              "C0185059",
              "C0185057"
            ],
            "consignments": [
              {
                "consecutive": "C0187352",
                "elementName": "BL1 GUATIGUARA A PRIMAVERA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185103",
                "elementName": "Mod.Com - PRIMAVERA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185059",
                "elementName": "PRIMAVERA CAMPO M050 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185057",
                "elementName": "BL1 PRIMAVERA A MALENA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 115
              },
              {
                "period": 2,
                "value": 115
              },
              {
                "period": 3,
                "value": 115
              },
              {
                "period": 4,
                "value": 115
              },
              {
                "period": 5,
                "value": 115
              },
              {
                "period": 6,
                "value": 115
              },
              {
                "period": 7,
                "value": 115
              },
              {
                "period": 8,
                "value": 116
              },
              {
                "period": 9,
                "value": 116
              },
              {
                "period": 10,
                "value": 116
              },
              {
                "period": 11,
                "value": 116
              },
              {
                "period": 12,
                "value": 116
              },
              {
                "period": 13,
                "value": 116
              },
              {
                "period": 14,
                "value": 116
              },
              {
                "period": 15,
                "value": 116
              },
              {
                "period": 16,
                "value": 116
              },
              {
                "period": 17,
                "value": 116
              },
              {
                "period": 18,
                "value": 116
              },
              {
                "period": 19,
                "value": 116
              },
              {
                "period": 20,
                "value": 116
              },
              {
                "period": 21,
                "value": 116
              },
              {
                "period": 22,
                "value": 116
              },
              {
                "period": 23,
                "value": 115
              },
              {
                "period": 24,
                "value": 115
              }
            ]
          },
          {
            "recommendationId": "4147f214-2aef-4392-8f05-aa484ad687b5",
            "description": "Tensión Mínima Requerida en Ocaña 230 Barra 1",
            "parameterString": "T,Min",
            "category": "TENSIONES",
            "piFormula": "('OCANA:230:Barra1:U:MvMoment')",
            "consignmentConsecutives": [
              "C0185057",
              "C0187352",
              "C0185059",
              "C0185103"
            ],
            "consignments": [
              {
                "consecutive": "C0185057",
                "elementName": "BL1 PRIMAVERA A MALENA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0187352",
                "elementName": "BL1 GUATIGUARA A PRIMAVERA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185059",
                "elementName": "PRIMAVERA CAMPO M050 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185103",
                "elementName": "Mod.Com - PRIMAVERA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 232
              },
              {
                "period": 2,
                "value": 232
              },
              {
                "period": 3,
                "value": 232
              },
              {
                "period": 4,
                "value": 232
              },
              {
                "period": 5,
                "value": 232
              },
              {
                "period": 6,
                "value": 232
              },
              {
                "period": 7,
                "value": 232
              },
              {
                "period": 8,
                "value": 234
              },
              {
                "period": 9,
                "value": 234
              },
              {
                "period": 10,
                "value": 234
              },
              {
                "period": 11,
                "value": 234
              },
              {
                "period": 12,
                "value": 234
              },
              {
                "period": 13,
                "value": 234
              },
              {
                "period": 14,
                "value": 234
              },
              {
                "period": 15,
                "value": 234
              },
              {
                "period": 16,
                "value": 234
              },
              {
                "period": 17,
                "value": 234
              },
              {
                "period": 18,
                "value": 234
              },
              {
                "period": 19,
                "value": 234
              },
              {
                "period": 20,
                "value": 234
              },
              {
                "period": 21,
                "value": 234
              },
              {
                "period": 22,
                "value": 234
              },
              {
                "period": 23,
                "value": 232
              },
              {
                "period": 24,
                "value": 232
              }
            ]
          },
          {
            "recommendationId": "4147f214-2aef-4392-8f05-aa484ad687b5",
            "description": "Tensión Mínima Requerida en Sogamoso B1 230 KV",
            "parameterString": "T,Min",
            "category": "TENSIONES",
            "piFormula": "('SOGAMO:230:Barra2:U:MvMoment')",
            "consignmentConsecutives": [
              "C0187352",
              "C0185059",
              "C0185103",
              "C0185057"
            ],
            "consignments": [
              {
                "consecutive": "C0187352",
                "elementName": "BL1 GUATIGUARA A PRIMAVERA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185059",
                "elementName": "PRIMAVERA CAMPO M050 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185103",
                "elementName": "Mod.Com - PRIMAVERA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0185057",
                "elementName": "BL1 PRIMAVERA A MALENA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 231
              },
              {
                "period": 2,
                "value": 231
              },
              {
                "period": 3,
                "value": 231
              },
              {
                "period": 4,
                "value": 231
              },
              {
                "period": 5,
                "value": 231
              },
              {
                "period": 6,
                "value": 231
              },
              {
                "period": 7,
                "value": 231
              },
              {
                "period": 8,
                "value": 233
              },
              {
                "period": 9,
                "value": 233
              },
              {
                "period": 10,
                "value": 233
              },
              {
                "period": 11,
                "value": 233
              },
              {
                "period": 12,
                "value": 233
              },
              {
                "period": 13,
                "value": 233
              },
              {
                "period": 14,
                "value": 233
              },
              {
                "period": 15,
                "value": 233
              },
              {
                "period": 16,
                "value": 233
              },
              {
                "period": 17,
                "value": 233
              },
              {
                "period": 18,
                "value": 233
              },
              {
                "period": 19,
                "value": 233
              },
              {
                "period": 20,
                "value": 233
              },
              {
                "period": 21,
                "value": 233
              },
              {
                "period": 22,
                "value": 233
              },
              {
                "period": 23,
                "value": 231
              },
              {
                "period": 24,
                "value": 231
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "a19a19aa-66e2-4ed1-83d3-05176a5cb826",
    "date": "2021-02-12T00:00:00",
    "consecutiveByDate": 14,
    "asociation": "MANTENIMIENTOS",
    "detailsByCategory": [
      {
        "categoryName": "RECOMENDACIONES OPERATIVAS ADICIONALES",
        "details": [
          {
            "recommendationId": "a19a19aa-66e2-4ed1-83d3-05176a5cb826",
            "description": "Previo a los movientos de TAPS del Transformador OCAÑA 1 360 MVA 500/220/34.5 KV, se debe verificar tensiones en Ocaña 500, 230 y 120 kV con el fin de no generar una sobre tensión sobre alguna de estas barras.",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0178793"
            ],
            "consignments": [
              {
                "consecutive": "C0178793",
                "elementName": "Mod.Com - OCAÑA 500 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          }
        ]
      }
    ]
  },
  {
    "id": "669fb940-becb-4a15-be8c-c39616d7119d",
    "date": "2021-02-12T00:00:00",
    "consecutiveByDate": 15,
    "asociation": "MANTENIMIENTOS",
    "detailsByCategory": [
      {
        "categoryName": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
        "details": [
          {
            "recommendationId": "669fb940-becb-4a15-be8c-c39616d7119d",
            "description": "Paipa - Sochagota 2 220 / Paipa - Sochagota 1 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('PAIPA:230:SOCHAG2:P:MvMoment')+('PAIPA:115:SOCHAG1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0186294"
            ],
            "consignments": [
              {
                "consecutive": "C0186294",
                "elementName": "BL1 SOCHAGOTA A PAIPA 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 200
              },
              {
                "period": 2,
                "value": 200
              },
              {
                "period": 3,
                "value": 200
              },
              {
                "period": 4,
                "value": 200
              },
              {
                "period": 5,
                "value": 200
              },
              {
                "period": 6,
                "value": 200
              },
              {
                "period": 7,
                "value": 200
              },
              {
                "period": 8,
                "value": 200
              },
              {
                "period": 9,
                "value": 200
              },
              {
                "period": 10,
                "value": 200
              },
              {
                "period": 11,
                "value": 200
              },
              {
                "period": 12,
                "value": 200
              },
              {
                "period": 13,
                "value": 200
              },
              {
                "period": 14,
                "value": 200
              },
              {
                "period": 15,
                "value": 200
              },
              {
                "period": 16,
                "value": 200
              },
              {
                "period": 17,
                "value": 200
              },
              {
                "period": 18,
                "value": 200
              },
              {
                "period": 19,
                "value": 200
              },
              {
                "period": 20,
                "value": 200
              },
              {
                "period": 21,
                "value": 200
              },
              {
                "period": 22,
                "value": 200
              },
              {
                "period": 23,
                "value": 200
              },
              {
                "period": 24,
                "value": 200
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "dba86bf1-3791-4b6b-bae7-f1f5de95498d",
    "date": "2021-02-12T00:00:00",
    "consecutiveByDate": 16,
    "asociation": "MANTENIMIENTOS",
    "detailsByCategory": [
      {
        "categoryName": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
        "details": [
          {
            "recommendationId": "dba86bf1-3791-4b6b-bae7-f1f5de95498d",
            "description": "Candelaria - Ternera 1 220 / Candelaria - Ternera 2 220",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('TCANDE:230:TERNER1:P:MvMoment')+('TCANDE:230:TERNER2:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187363",
              "C0187362"
            ],
            "consignments": [
              {
                "consecutive": "C0187363",
                "elementName": "BL1 PROELECTRICA A MEMBRILLAL 66 kV",
                "periods": "5 al 17",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0187362",
                "elementName": "BL1 PROELECTRICA A CARTAGENA 66 kV",
                "periods": "5 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 5,
                "value": 320
              },
              {
                "period": 6,
                "value": 320
              },
              {
                "period": 7,
                "value": 320
              },
              {
                "period": 8,
                "value": 320
              },
              {
                "period": 9,
                "value": 320
              },
              {
                "period": 10,
                "value": 320
              },
              {
                "period": 11,
                "value": 320
              },
              {
                "period": 12,
                "value": 320
              },
              {
                "period": 13,
                "value": 320
              },
              {
                "period": 14,
                "value": 320
              },
              {
                "period": 15,
                "value": 320
              },
              {
                "period": 16,
                "value": 320
              },
              {
                "period": 17,
                "value": 320
              }
            ]
          },
          {
            "recommendationId": "dba86bf1-3791-4b6b-bae7-f1f5de95498d",
            "description": "Cartagena 4 220/66 / Bosque - Bocagrande 1 66 (1)",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('CARTAG:230:Trafo04:P:MvMoment')+-('BOCAGR:66:BOSQUE1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187363",
              "C0187362"
            ],
            "consignments": [
              {
                "consecutive": "C0187363",
                "elementName": "BL1 PROELECTRICA A MEMBRILLAL 66 kV",
                "periods": "5 al 17",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0187362",
                "elementName": "BL1 PROELECTRICA A CARTAGENA 66 kV",
                "periods": "5 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 5,
                "value": 75
              },
              {
                "period": 6,
                "value": 75
              },
              {
                "period": 7,
                "value": 75
              },
              {
                "period": 8,
                "value": 75
              },
              {
                "period": 9,
                "value": 75
              },
              {
                "period": 10,
                "value": 75
              },
              {
                "period": 11,
                "value": 75
              },
              {
                "period": 12,
                "value": 75
              },
              {
                "period": 13,
                "value": 75
              },
              {
                "period": 14,
                "value": 75
              },
              {
                "period": 15,
                "value": 75
              },
              {
                "period": 16,
                "value": 75
              },
              {
                "period": 17,
                "value": 75
              }
            ]
          },
          {
            "recommendationId": "dba86bf1-3791-4b6b-bae7-f1f5de95498d",
            "description": "Ternera 1 220/110 / Bosque - Ternera 1 66 (1)",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('TERNER:230:ATraf01:P:MvMoment')+('BOSQUE:66:TERNER1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187363",
              "C0187362"
            ],
            "consignments": [
              {
                "consecutive": "C0187363",
                "elementName": "BL1 PROELECTRICA A MEMBRILLAL 66 kV",
                "periods": "5 al 17",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0187362",
                "elementName": "BL1 PROELECTRICA A CARTAGENA 66 kV",
                "periods": "5 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 5,
                "value": 100
              },
              {
                "period": 6,
                "value": 100
              },
              {
                "period": 7,
                "value": 100
              },
              {
                "period": 8,
                "value": 100
              },
              {
                "period": 9,
                "value": 100
              },
              {
                "period": 10,
                "value": 100
              },
              {
                "period": 11,
                "value": 100
              },
              {
                "period": 12,
                "value": 100
              },
              {
                "period": 13,
                "value": 100
              },
              {
                "period": 14,
                "value": 100
              },
              {
                "period": 15,
                "value": 100
              },
              {
                "period": 16,
                "value": 100
              },
              {
                "period": 17,
                "value": 100
              }
            ]
          }
        ]
      },
      {
        "categoryName": "RECOMENDACIONES OPERATIVAS ADICIONALES",
        "details": [
          {
            "recommendationId": "dba86bf1-3791-4b6b-bae7-f1f5de95498d",
            "description": "(1) Se considera la actuacion de los ESPS.",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0187362",
              "C0187363"
            ],
            "consignments": [
              {
                "consecutive": "C0187362",
                "elementName": "BL1 PROELECTRICA A CARTAGENA 66 kV",
                "periods": "5 al 17",
                "causalIdentification": "NI"
              },
              {
                "consecutive": "C0187363",
                "elementName": "BL1 PROELECTRICA A MEMBRILLAL 66 kV",
                "periods": "5 al 17",
                "causalIdentification": "NI"
              }
            ],
            "values": []
          }
        ]
      }
    ]
  },
  {
    "id": "60659037-44d8-465e-a613-59c49f43c0a5",
    "date": "2021-02-12T00:00:00",
    "consecutiveByDate": 17,
    "asociation": "MANTENIMIENTOS",
    "detailsByCategory": [
      {
        "categoryName": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
        "details": [
          {
            "recommendationId": "60659037-44d8-465e-a613-59c49f43c0a5",
            "description": "Copey - Valledupar 2 220 / Copey - Valledupar 1 220",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('COPEY:230:VALLED2:P:MvMoment')+('COPEY:230:VALLED1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0179308",
              "C0179307"
            ],
            "consignments": [
              {
                "consecutive": "C0179308",
                "elementName": "GUAJIRA - SANTA MARTA 2 220 kV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0179307",
                "elementName": "GUAJIRA - TERMOCOL 1 220 KV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 210
              },
              {
                "period": 2,
                "value": 210
              },
              {
                "period": 3,
                "value": 210
              },
              {
                "period": 4,
                "value": 210
              },
              {
                "period": 5,
                "value": 210
              },
              {
                "period": 6,
                "value": 210
              },
              {
                "period": 7,
                "value": 210
              },
              {
                "period": 8,
                "value": 210
              },
              {
                "period": 9,
                "value": 210
              },
              {
                "period": 10,
                "value": 210
              },
              {
                "period": 11,
                "value": 210
              },
              {
                "period": 12,
                "value": 210
              },
              {
                "period": 13,
                "value": 210
              },
              {
                "period": 14,
                "value": 210
              },
              {
                "period": 15,
                "value": 210
              },
              {
                "period": 16,
                "value": 210
              },
              {
                "period": 17,
                "value": 210
              },
              {
                "period": 18,
                "value": 210
              }
            ]
          },
          {
            "recommendationId": "60659037-44d8-465e-a613-59c49f43c0a5",
            "description": "Cuestecitas(TRC) - Valledupar 1 220",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "((-'VALLED:230:CUESTC1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0179308",
              "C0179307"
            ],
            "consignments": [
              {
                "consecutive": "C0179308",
                "elementName": "GUAJIRA - SANTA MARTA 2 220 kV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0179307",
                "elementName": "GUAJIRA - TERMOCOL 1 220 KV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 4
              },
              {
                "period": 2,
                "value": 4
              },
              {
                "period": 3,
                "value": 4
              },
              {
                "period": 4,
                "value": 4
              },
              {
                "period": 5,
                "value": 4
              },
              {
                "period": 6,
                "value": 4
              },
              {
                "period": 7,
                "value": 4
              },
              {
                "period": 8,
                "value": 4
              },
              {
                "period": 9,
                "value": 4
              },
              {
                "period": 10,
                "value": 4
              },
              {
                "period": 11,
                "value": 4
              },
              {
                "period": 12,
                "value": 4
              },
              {
                "period": 13,
                "value": 4
              },
              {
                "period": 14,
                "value": 4
              },
              {
                "period": 15,
                "value": 4
              },
              {
                "period": 16,
                "value": 4
              },
              {
                "period": 17,
                "value": 4
              },
              {
                "period": 18,
                "value": 4
              }
            ]
          },
          {
            "recommendationId": "60659037-44d8-465e-a613-59c49f43c0a5",
            "description": "Sabanalarga - Fundacion 1 220 + Sabanalarga - Fundacion 2 220 + Copey 1 500/220 kV + Copey 2 500/220 kV (2)",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('FUNDAC:230:SABANC1:P:MvMoment')+-('FUNDAC:230:SABANC2:P:MvMoment')+('COPEY:500:ATraf01:P:MvMoment')+('COPEY:500:ATraf02:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0161061"
            ],
            "consignments": [
              {
                "consecutive": "C0161061",
                "elementName": "BL3 SABANALARGA A FUNDACION 220 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 8,
                "value": 520
              },
              {
                "period": 9,
                "value": 520
              },
              {
                "period": 10,
                "value": 520
              },
              {
                "period": 11,
                "value": 520
              },
              {
                "period": 12,
                "value": 520
              },
              {
                "period": 13,
                "value": 520
              },
              {
                "period": 14,
                "value": 520
              },
              {
                "period": 15,
                "value": 520
              },
              {
                "period": 16,
                "value": 520
              },
              {
                "period": 17,
                "value": 520
              }
            ]
          },
          {
            "recommendationId": "60659037-44d8-465e-a613-59c49f43c0a5",
            "description": "Valledupar - Cuestecitas(TRC) 1 220",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-(-'VALLED:230:CUESTC1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0179307",
              "C0179308"
            ],
            "consignments": [
              {
                "consecutive": "C0179307",
                "elementName": "GUAJIRA - TERMOCOL 1 220 KV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0179308",
                "elementName": "GUAJIRA - SANTA MARTA 2 220 kV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 4
              },
              {
                "period": 2,
                "value": 4
              },
              {
                "period": 3,
                "value": 4
              },
              {
                "period": 4,
                "value": 4
              },
              {
                "period": 5,
                "value": 4
              },
              {
                "period": 6,
                "value": 4
              },
              {
                "period": 7,
                "value": 4
              },
              {
                "period": 8,
                "value": 4
              },
              {
                "period": 9,
                "value": 4
              },
              {
                "period": 10,
                "value": 4
              },
              {
                "period": 11,
                "value": 4
              },
              {
                "period": 12,
                "value": 4
              },
              {
                "period": 13,
                "value": 4
              },
              {
                "period": 14,
                "value": 4
              },
              {
                "period": 15,
                "value": 4
              },
              {
                "period": 16,
                "value": 4
              },
              {
                "period": 17,
                "value": 4
              },
              {
                "period": 18,
                "value": 4
              }
            ]
          }
        ]
      },
      {
        "categoryName": "PLANTA /  MW / UNIDADES",
        "details": [
          {
            "recommendationId": "60659037-44d8-465e-a613-59c49f43c0a5",
            "description": "MW Máx (GUAJIRA) (3)",
            "parameterString": "G,Max",
            "category": "PLANTA /  MW / UNIDADES",
            "piFormula": "((('GUAJIR:13.8:Gen1:P:MvMoment') + ('GUAJIR:13.8:Gen2:P:MvMoment')))",
            "consignmentConsecutives": [
              "C0179307",
              "C0179308"
            ],
            "consignments": [
              {
                "consecutive": "C0179307",
                "elementName": "GUAJIRA - TERMOCOL 1 220 KV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0179308",
                "elementName": "GUAJIRA - SANTA MARTA 2 220 kV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 106
              },
              {
                "period": 2,
                "value": 101
              },
              {
                "period": 3,
                "value": 100
              },
              {
                "period": 4,
                "value": 97
              },
              {
                "period": 5,
                "value": 94
              },
              {
                "period": 6,
                "value": 90
              },
              {
                "period": 7,
                "value": 82
              },
              {
                "period": 8,
                "value": 82
              },
              {
                "period": 9,
                "value": 88
              },
              {
                "period": 10,
                "value": 92
              },
              {
                "period": 11,
                "value": 95
              },
              {
                "period": 12,
                "value": 100
              },
              {
                "period": 13,
                "value": 103
              },
              {
                "period": 14,
                "value": 105
              },
              {
                "period": 15,
                "value": 107
              },
              {
                "period": 16,
                "value": 106
              },
              {
                "period": 17,
                "value": 100
              },
              {
                "period": 18,
                "value": 98
              }
            ]
          },
          {
            "recommendationId": "60659037-44d8-465e-a613-59c49f43c0a5",
            "description": "MW Mín (GUAJIRA) (3)",
            "parameterString": "G,Min",
            "category": "PLANTA /  MW / UNIDADES",
            "piFormula": "((('GUAJIR:13.8:Gen1:P:MvMoment') + ('GUAJIR:13.8:Gen2:P:MvMoment')))",
            "consignmentConsecutives": [
              "C0179308",
              "C0179307"
            ],
            "consignments": [
              {
                "consecutive": "C0179308",
                "elementName": "GUAJIRA - SANTA MARTA 2 220 kV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0179307",
                "elementName": "GUAJIRA - TERMOCOL 1 220 KV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 106
              },
              {
                "period": 2,
                "value": 101
              },
              {
                "period": 3,
                "value": 100
              },
              {
                "period": 4,
                "value": 97
              },
              {
                "period": 5,
                "value": 94
              },
              {
                "period": 6,
                "value": 90
              },
              {
                "period": 7,
                "value": 82
              },
              {
                "period": 8,
                "value": 82
              },
              {
                "period": 9,
                "value": 88
              },
              {
                "period": 10,
                "value": 92
              },
              {
                "period": 11,
                "value": 95
              },
              {
                "period": 12,
                "value": 100
              },
              {
                "period": 13,
                "value": 103
              },
              {
                "period": 14,
                "value": 105
              },
              {
                "period": 15,
                "value": 107
              },
              {
                "period": 16,
                "value": 106
              },
              {
                "period": 17,
                "value": 100
              },
              {
                "period": 18,
                "value": 98
              }
            ]
          },
          {
            "recommendationId": "60659037-44d8-465e-a613-59c49f43c0a5",
            "description": "Unidades equivalentes en (GUAJIRA + TERMONORTE) (1)",
            "parameterString": "G,un",
            "category": "PLANTA /  MW / UNIDADES",
            "piFormula": "((IF 'GUAJIR:230:TrfGen01:Iso Bb 1:Status' = \"Close\" THEN 0.75 ELSE 0)+(IF 'GUAJIR:230:TrfGen02:Iso Bb 1:Status'= \"Close\" THEN 0.75 ELSE 0)+(IF 'TERNOR:13.8:Gen01:CB:Status' = \"Close\" THEN 0.02 ELSE 0)+(IF 'TERNOR:13.8:Gen02:CB:Status' = \"Close\" THEN 0.02 ELSE 0)+(IF 'TERNOR:13.8:Gen03:CB:Status' = \"Close\" THEN 0.02 ELSE 0)+(IF 'TERNOR:13.8:Gen04:CB:Status' = \"Close\" THEN 0.02 ELSE 0)+(IF 'TERNOR:13.8:Gen05:CB:Status' = \"Close\" THEN 0.02 ELSE 0)+(IF 'TERNOR:13.8:Gen06:CB:Status' = \"Close\" THEN 0.02 ELSE 0)+(IF 'TERNOR:13.8:Gen07:CB:Status' = \"Close\" THEN 0.02 ELSE 0)+(IF 'TERNOR:13.8:Gen08:CB:Status' = \"Close\" THEN 0.02 ELSE 0)+(IF 'TERNOR:13.8:Gen09:CB:Status' = \"Close\" THEN 0.02 ELSE 0)+(IF 'TERNOR:13.8:Gen010:CB:Status' = \"Close\" THEN 0.02 ELSE 0))",
            "consignmentConsecutives": [
              "C0179307",
              "C0179308",
              "C0161061"
            ],
            "consignments": [
              {
                "consecutive": "C0179307",
                "elementName": "GUAJIRA - TERMOCOL 1 220 KV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0179308",
                "elementName": "GUAJIRA - SANTA MARTA 2 220 kV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0161061",
                "elementName": "BL3 SABANALARGA A FUNDACION 220 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 1
              },
              {
                "period": 2,
                "value": 1
              },
              {
                "period": 3,
                "value": 1
              },
              {
                "period": 4,
                "value": 1
              },
              {
                "period": 5,
                "value": 1
              },
              {
                "period": 6,
                "value": 1
              },
              {
                "period": 7,
                "value": 1
              },
              {
                "period": 8,
                "value": 1
              },
              {
                "period": 9,
                "value": 1
              },
              {
                "period": 10,
                "value": 1
              },
              {
                "period": 11,
                "value": 1
              },
              {
                "period": 12,
                "value": 1
              },
              {
                "period": 13,
                "value": 1
              },
              {
                "period": 14,
                "value": 1
              },
              {
                "period": 15,
                "value": 1
              },
              {
                "period": 16,
                "value": 1
              },
              {
                "period": 17,
                "value": 1
              },
              {
                "period": 18,
                "value": 1
              }
            ]
          }
        ]
      },
      {
        "categoryName": "RECOMENDACIONES OPERATIVAS ADICIONALES",
        "details": [
          {
            "recommendationId": "60659037-44d8-465e-a613-59c49f43c0a5",
            "description": "(1) Los pesos corresponden a GCM",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0179308",
              "C0179307",
              "C0161061"
            ],
            "consignments": [
              {
                "consecutive": "C0179308",
                "elementName": "GUAJIRA - SANTA MARTA 2 220 kV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0179307",
                "elementName": "GUAJIRA - TERMOCOL 1 220 KV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0161061",
                "elementName": "BL3 SABANALARGA A FUNDACION 220 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          },
          {
            "recommendationId": "60659037-44d8-465e-a613-59c49f43c0a5",
            "description": "(2) Este corte corresponde al límite de importación GCM",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0161061"
            ],
            "consignments": [
              {
                "consecutive": "C0161061",
                "elementName": "BL3 SABANALARGA A FUNDACION 220 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          },
          {
            "recommendationId": "60659037-44d8-465e-a613-59c49f43c0a5",
            "description": "(3) Esta generación de seguridad corresponde a la demanda de las subestaciones Guajira 220 kV, Cuestecitas 110 kV, Mina Inter 110 kV, Riohacha 110 kV y Maicao 110 kV.",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0179308",
              "C0179307"
            ],
            "consignments": [
              {
                "consecutive": "C0179308",
                "elementName": "GUAJIRA - SANTA MARTA 2 220 kV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0179307",
                "elementName": "GUAJIRA - TERMOCOL 1 220 KV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          },
          {
            "recommendationId": "60659037-44d8-465e-a613-59c49f43c0a5",
            "description": "En los periodos 8 y 17 no se cubre la contigencia de la línea Fundacion - Sabanalarga 1 220 kV durante las maniobras en que se encuentra abierto el anillo.",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0161061",
              "C0179308",
              "C0179307"
            ],
            "consignments": [
              {
                "consecutive": "C0161061",
                "elementName": "BL3 SABANALARGA A FUNDACION 220 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0179308",
                "elementName": "GUAJIRA - SANTA MARTA 2 220 kV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0179307",
                "elementName": "GUAJIRA - TERMOCOL 1 220 KV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          },
          {
            "recommendationId": "60659037-44d8-465e-a613-59c49f43c0a5",
            "description": "En los periodos 8 y 17 se debe operar máximo con 1 condesador en Fundación 220 kV durante el tiempo en que se encuentra abierto el anillo.",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0161061"
            ],
            "consignments": [
              {
                "consecutive": "C0161061",
                "elementName": "BL3 SABANALARGA A FUNDACION 220 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          },
          {
            "recommendationId": "60659037-44d8-465e-a613-59c49f43c0a5",
            "description": "Se debe pasar el control del reactor y el condensador de Cuestecitas a modo MANUAL.",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0179308",
              "C0179307"
            ],
            "consignments": [
              {
                "consecutive": "C0179308",
                "elementName": "GUAJIRA - SANTA MARTA 2 220 kV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0179307",
                "elementName": "GUAJIRA - TERMOCOL 1 220 KV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          }
        ]
      },
      {
        "categoryName": "TENSIONES",
        "details": [
          {
            "recommendationId": "60659037-44d8-465e-a613-59c49f43c0a5",
            "description": "Tensión Mínima Requerida en Copey 220 Barra 1",
            "parameterString": "T,Min",
            "category": "TENSIONES",
            "piFormula": "('COPEY:230:ATraf02:U:MvMoment')",
            "consignmentConsecutives": [
              "C0161061",
              "C0179307",
              "C0179308"
            ],
            "consignments": [
              {
                "consecutive": "C0161061",
                "elementName": "BL3 SABANALARGA A FUNDACION 220 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0179307",
                "elementName": "GUAJIRA - TERMOCOL 1 220 KV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0179308",
                "elementName": "GUAJIRA - SANTA MARTA 2 220 kV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 233
              },
              {
                "period": 2,
                "value": 233
              },
              {
                "period": 3,
                "value": 233
              },
              {
                "period": 4,
                "value": 233
              },
              {
                "period": 5,
                "value": 233
              },
              {
                "period": 6,
                "value": 233
              },
              {
                "period": 7,
                "value": 233
              },
              {
                "period": 8,
                "value": 233
              },
              {
                "period": 9,
                "value": 234
              },
              {
                "period": 10,
                "value": 234
              },
              {
                "period": 11,
                "value": 234
              },
              {
                "period": 12,
                "value": 234
              },
              {
                "period": 13,
                "value": 234
              },
              {
                "period": 14,
                "value": 234
              },
              {
                "period": 15,
                "value": 234
              },
              {
                "period": 16,
                "value": 234
              },
              {
                "period": 17,
                "value": 233
              },
              {
                "period": 18,
                "value": 233
              }
            ]
          },
          {
            "recommendationId": "60659037-44d8-465e-a613-59c49f43c0a5",
            "description": "Tensión Mínima Requerida en Cuestecitas ISA 220 Barra 1",
            "parameterString": "T,Min",
            "category": "TENSIONES",
            "piFormula": "('CUESTE:230:Barra1:U:MvMoment')",
            "consignmentConsecutives": [
              "C0179307",
              "C0161061",
              "C0179308"
            ],
            "consignments": [
              {
                "consecutive": "C0179307",
                "elementName": "GUAJIRA - TERMOCOL 1 220 KV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0161061",
                "elementName": "BL3 SABANALARGA A FUNDACION 220 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0179308",
                "elementName": "GUAJIRA - SANTA MARTA 2 220 kV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 230
              },
              {
                "period": 2,
                "value": 230
              },
              {
                "period": 3,
                "value": 230
              },
              {
                "period": 4,
                "value": 230
              },
              {
                "period": 5,
                "value": 230
              },
              {
                "period": 6,
                "value": 230
              },
              {
                "period": 7,
                "value": 230
              },
              {
                "period": 8,
                "value": 230
              },
              {
                "period": 9,
                "value": 230
              },
              {
                "period": 10,
                "value": 230
              },
              {
                "period": 11,
                "value": 230
              },
              {
                "period": 12,
                "value": 230
              },
              {
                "period": 13,
                "value": 230
              },
              {
                "period": 14,
                "value": 230
              },
              {
                "period": 15,
                "value": 230
              },
              {
                "period": 16,
                "value": 230
              },
              {
                "period": 17,
                "value": 230
              },
              {
                "period": 18,
                "value": 230
              }
            ]
          },
          {
            "recommendationId": "60659037-44d8-465e-a613-59c49f43c0a5",
            "description": "Tensión Mínima Requerida en Fund 220 shnt",
            "parameterString": "T,Min",
            "category": "TENSIONES",
            "piFormula": "('FUNDAC:230:BvCpa12:U:MvMoment')",
            "consignmentConsecutives": [
              "C0179308",
              "C0161061",
              "C0179307"
            ],
            "consignments": [
              {
                "consecutive": "C0179308",
                "elementName": "GUAJIRA - SANTA MARTA 2 220 kV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0161061",
                "elementName": "BL3 SABANALARGA A FUNDACION 220 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0179307",
                "elementName": "GUAJIRA - TERMOCOL 1 220 KV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 230
              },
              {
                "period": 2,
                "value": 230
              },
              {
                "period": 3,
                "value": 230
              },
              {
                "period": 4,
                "value": 230
              },
              {
                "period": 5,
                "value": 230
              },
              {
                "period": 6,
                "value": 230
              },
              {
                "period": 7,
                "value": 230
              },
              {
                "period": 8,
                "value": 230
              },
              {
                "period": 9,
                "value": 230
              },
              {
                "period": 10,
                "value": 230
              },
              {
                "period": 11,
                "value": 230
              },
              {
                "period": 12,
                "value": 230
              },
              {
                "period": 13,
                "value": 230
              },
              {
                "period": 14,
                "value": 230
              },
              {
                "period": 15,
                "value": 230
              },
              {
                "period": 16,
                "value": 230
              },
              {
                "period": 17,
                "value": 230
              },
              {
                "period": 18,
                "value": 230
              }
            ]
          },
          {
            "recommendationId": "60659037-44d8-465e-a613-59c49f43c0a5",
            "description": "Tensión Mínima Requerida en Guajira 220 Barra 1",
            "parameterString": "T,Min",
            "category": "TENSIONES",
            "piFormula": "('GUAJIR:230:Barra1:U:MvMoment')",
            "consignmentConsecutives": [
              "C0179308",
              "C0179307",
              "C0161061"
            ],
            "consignments": [
              {
                "consecutive": "C0179308",
                "elementName": "GUAJIRA - SANTA MARTA 2 220 kV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0179307",
                "elementName": "GUAJIRA - TERMOCOL 1 220 KV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0161061",
                "elementName": "BL3 SABANALARGA A FUNDACION 220 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 232
              },
              {
                "period": 2,
                "value": 232
              },
              {
                "period": 3,
                "value": 232
              },
              {
                "period": 4,
                "value": 232
              },
              {
                "period": 5,
                "value": 232
              },
              {
                "period": 6,
                "value": 232
              },
              {
                "period": 7,
                "value": 232
              },
              {
                "period": 8,
                "value": 232
              },
              {
                "period": 9,
                "value": 232
              },
              {
                "period": 10,
                "value": 232
              },
              {
                "period": 11,
                "value": 232
              },
              {
                "period": 12,
                "value": 232
              },
              {
                "period": 13,
                "value": 232
              },
              {
                "period": 14,
                "value": 232
              },
              {
                "period": 15,
                "value": 232
              },
              {
                "period": 16,
                "value": 232
              },
              {
                "period": 17,
                "value": 232
              },
              {
                "period": 18,
                "value": 232
              }
            ]
          },
          {
            "recommendationId": "60659037-44d8-465e-a613-59c49f43c0a5",
            "description": "Tensión Mínima Requerida en Termocol 220 - Barra 1",
            "parameterString": "T,Min",
            "category": "TENSIONES",
            "piFormula": "('TERCOL:230:Barra1:U:MvMoment')",
            "consignmentConsecutives": [
              "C0179307",
              "C0179308",
              "C0161061"
            ],
            "consignments": [
              {
                "consecutive": "C0179307",
                "elementName": "GUAJIRA - TERMOCOL 1 220 KV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0179308",
                "elementName": "GUAJIRA - SANTA MARTA 2 220 kV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0161061",
                "elementName": "BL3 SABANALARGA A FUNDACION 220 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 222
              },
              {
                "period": 2,
                "value": 222
              },
              {
                "period": 3,
                "value": 222
              },
              {
                "period": 4,
                "value": 222
              },
              {
                "period": 5,
                "value": 222
              },
              {
                "period": 6,
                "value": 222
              },
              {
                "period": 7,
                "value": 222
              },
              {
                "period": 8,
                "value": 222
              },
              {
                "period": 9,
                "value": 222
              },
              {
                "period": 10,
                "value": 222
              },
              {
                "period": 11,
                "value": 222
              },
              {
                "period": 12,
                "value": 222
              },
              {
                "period": 13,
                "value": 222
              },
              {
                "period": 14,
                "value": 222
              },
              {
                "period": 15,
                "value": 222
              },
              {
                "period": 16,
                "value": 222
              },
              {
                "period": 17,
                "value": 222
              },
              {
                "period": 18,
                "value": 222
              }
            ]
          },
          {
            "recommendationId": "60659037-44d8-465e-a613-59c49f43c0a5",
            "description": "Tensión Mínima Requerida en Valledupar Cuestecitas 220 1",
            "parameterString": "T,Min",
            "category": "TENSIONES",
            "piFormula": "('VALLED:230:CUESTC1:U:MvMoment')",
            "consignmentConsecutives": [
              "C0179308",
              "C0179307",
              "C0161061"
            ],
            "consignments": [
              {
                "consecutive": "C0179308",
                "elementName": "GUAJIRA - SANTA MARTA 2 220 kV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0179307",
                "elementName": "GUAJIRA - TERMOCOL 1 220 KV",
                "periods": "1 al 18",
                "causalIdentification": "STN"
              },
              {
                "consecutive": "C0161061",
                "elementName": "BL3 SABANALARGA A FUNDACION 220 kV",
                "periods": "1 al 17",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 228
              },
              {
                "period": 2,
                "value": 228
              },
              {
                "period": 3,
                "value": 228
              },
              {
                "period": 4,
                "value": 228
              },
              {
                "period": 5,
                "value": 228
              },
              {
                "period": 6,
                "value": 228
              },
              {
                "period": 7,
                "value": 228
              },
              {
                "period": 8,
                "value": 228
              },
              {
                "period": 9,
                "value": 228
              },
              {
                "period": 10,
                "value": 228
              },
              {
                "period": 11,
                "value": 228
              },
              {
                "period": 12,
                "value": 228
              },
              {
                "period": 13,
                "value": 228
              },
              {
                "period": 14,
                "value": 228
              },
              {
                "period": 15,
                "value": 228
              },
              {
                "period": 16,
                "value": 228
              },
              {
                "period": 17,
                "value": 228
              },
              {
                "period": 18,
                "value": 228
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "3ab404c2-dc4b-4114-aa50-fb77662ab51d",
    "date": "2021-02-12T00:00:00",
    "consecutiveByDate": 18,
    "asociation": "MANTENIMIENTOS",
    "detailsByCategory": [
      {
        "categoryName": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
        "details": [
          {
            "recommendationId": "3ab404c2-dc4b-4114-aa50-fb77662ab51d",
            "description": "Tebsa - Caracoli 1 220 / Tebsa - Sabanalarga 1 220 (3)",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('CARACO:230:TEBSA1:P:MvMoment')+-('SABANA:230:TEBSA1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187378"
            ],
            "consignments": [
              {
                "consecutive": "C0187378",
                "elementName": "MODULO TEBSA DIFERENCIAL BARRAS 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 360
              },
              {
                "period": 2,
                "value": 360
              },
              {
                "period": 3,
                "value": 360
              },
              {
                "period": 4,
                "value": 360
              },
              {
                "period": 5,
                "value": 360
              },
              {
                "period": 6,
                "value": 360
              },
              {
                "period": 7,
                "value": 360
              },
              {
                "period": 8,
                "value": 360
              },
              {
                "period": 9,
                "value": 360
              },
              {
                "period": 10,
                "value": 360
              },
              {
                "period": 11,
                "value": 360
              }
            ]
          },
          {
            "recommendationId": "3ab404c2-dc4b-4114-aa50-fb77662ab51d",
            "description": "Tebsa - Cordialidad 1 110 / Tebsa - El Rio 1 110",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('CORDIA:115:TEBSA1:P:MvMoment')+-(-'TEBSA:115:ELRIO01:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187378"
            ],
            "consignments": [
              {
                "consecutive": "C0187378",
                "elementName": "MODULO TEBSA DIFERENCIAL BARRAS 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 155
              },
              {
                "period": 2,
                "value": 155
              },
              {
                "period": 3,
                "value": 155
              },
              {
                "period": 4,
                "value": 155
              },
              {
                "period": 5,
                "value": 155
              },
              {
                "period": 6,
                "value": 155
              },
              {
                "period": 7,
                "value": 165
              },
              {
                "period": 8,
                "value": 165
              },
              {
                "period": 9,
                "value": 165
              },
              {
                "period": 10,
                "value": 165
              },
              {
                "period": 11,
                "value": 165
              }
            ]
          },
          {
            "recommendationId": "3ab404c2-dc4b-4114-aa50-fb77662ab51d",
            "description": "Tebsa - Sabanalarga 1 220 / Tebsa - Caracoli 1 220 (3)",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('SABANA:230:TEBSA1:P:MvMoment')+-('CARACO:230:TEBSA1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187378"
            ],
            "consignments": [
              {
                "consecutive": "C0187378",
                "elementName": "MODULO TEBSA DIFERENCIAL BARRAS 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 370
              },
              {
                "period": 2,
                "value": 370
              },
              {
                "period": 3,
                "value": 370
              },
              {
                "period": 4,
                "value": 370
              },
              {
                "period": 5,
                "value": 370
              },
              {
                "period": 6,
                "value": 370
              },
              {
                "period": 7,
                "value": 370
              },
              {
                "period": 8,
                "value": 370
              },
              {
                "period": 9,
                "value": 370
              },
              {
                "period": 10,
                "value": 370
              },
              {
                "period": 11,
                "value": 370
              }
            ]
          },
          {
            "recommendationId": "3ab404c2-dc4b-4114-aa50-fb77662ab51d",
            "description": "Tebsa 1 220/110 / Tebsa 5 220/110",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('TEBSA:230:ATraf01:P:MvMoment')+('TEBSA:230:ATraf05:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187378"
            ],
            "consignments": [
              {
                "consecutive": "C0187378",
                "elementName": "MODULO TEBSA DIFERENCIAL BARRAS 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 150
              },
              {
                "period": 2,
                "value": 150
              },
              {
                "period": 3,
                "value": 150
              },
              {
                "period": 4,
                "value": 150
              },
              {
                "period": 5,
                "value": 150
              },
              {
                "period": 6,
                "value": 150
              }
            ]
          },
          {
            "recommendationId": "3ab404c2-dc4b-4114-aa50-fb77662ab51d",
            "description": "Tebsa 1 220/110 + Tebsa 2 220/110 / Tebsa 5 220/110",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('TEBSA:230:ATraf01:P:MvMoment')+('TEBSA:230:ATraf02:P:MvMoment')+('TEBSA:230:ATraf05:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187378"
            ],
            "consignments": [
              {
                "consecutive": "C0187378",
                "elementName": "MODULO TEBSA DIFERENCIAL BARRAS 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 160
              },
              {
                "period": 2,
                "value": 162
              },
              {
                "period": 3,
                "value": 166
              },
              {
                "period": 4,
                "value": 160
              },
              {
                "period": 5,
                "value": 160
              },
              {
                "period": 6,
                "value": 160
              },
              {
                "period": 7,
                "value": 160
              },
              {
                "period": 8,
                "value": 160
              },
              {
                "period": 9,
                "value": 168
              },
              {
                "period": 10,
                "value": 175
              },
              {
                "period": 11,
                "value": 169
              }
            ]
          },
          {
            "recommendationId": "3ab404c2-dc4b-4114-aa50-fb77662ab51d",
            "description": "Tebsa 1 220/110 + Tebsa 2 220/110 + Tebsa 5 220/110 / Termoflores II - Oasis 1 110 (1) (2)",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('TEBSA:230:ATraf01:P:MvMoment')+('TEBSA:230:ATraf02:P:MvMoment')+('TEBSA:230:ATraf05:P:MvMoment')+-('OASIS:115:TFLOR21:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187378"
            ],
            "consignments": [
              {
                "consecutive": "C0187378",
                "elementName": "MODULO TEBSA DIFERENCIAL BARRAS 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 270
              },
              {
                "period": 2,
                "value": 270
              },
              {
                "period": 3,
                "value": 270
              },
              {
                "period": 4,
                "value": 270
              },
              {
                "period": 5,
                "value": 270
              },
              {
                "period": 6,
                "value": 270
              },
              {
                "period": 7,
                "value": 270
              },
              {
                "period": 8,
                "value": 270
              },
              {
                "period": 9,
                "value": 270
              },
              {
                "period": 10,
                "value": 270
              },
              {
                "period": 11,
                "value": 270
              }
            ]
          },
          {
            "recommendationId": "3ab404c2-dc4b-4114-aa50-fb77662ab51d",
            "description": "Tebsa 1 220/110 + Tebsa 5 220/110 / Termoflores II - Oasis 1 110  (1) (2)",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('TEBSA:230:ATraf01:P:MvMoment')+('TEBSA:230:ATraf05:P:MvMoment')+-('OASIS:115:TFLOR21:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187378"
            ],
            "consignments": [
              {
                "consecutive": "C0187378",
                "elementName": "MODULO TEBSA DIFERENCIAL BARRAS 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 255
              },
              {
                "period": 2,
                "value": 255
              },
              {
                "period": 3,
                "value": 255
              },
              {
                "period": 4,
                "value": 255
              },
              {
                "period": 5,
                "value": 255
              },
              {
                "period": 6,
                "value": 255
              }
            ]
          },
          {
            "recommendationId": "3ab404c2-dc4b-4114-aa50-fb77662ab51d",
            "description": "Tebsa 2 220/110 + Tebsa - Sabanalarga 1 220 / Tebsa - Caracoli 1 220",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('TEBSA:230:ATraf02:P:MvMoment')+-('SABANA:230:TEBSA1:P:MvMoment')+-('CARACO:230:TEBSA1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187378"
            ],
            "consignments": [
              {
                "consecutive": "C0187378",
                "elementName": "MODULO TEBSA DIFERENCIAL BARRAS 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 410
              },
              {
                "period": 2,
                "value": 410
              },
              {
                "period": 3,
                "value": 410
              },
              {
                "period": 4,
                "value": 410
              },
              {
                "period": 5,
                "value": 410
              },
              {
                "period": 6,
                "value": 410
              }
            ]
          },
          {
            "recommendationId": "3ab404c2-dc4b-4114-aa50-fb77662ab51d",
            "description": "Tebsa 2 220/110 + Tebsa 5 220/110 / Tebsa 1 220/110",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('TEBSA:230:ATraf02:P:MvMoment')+('TEBSA:230:ATraf05:P:MvMoment')+('TEBSA:230:ATraf01:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0187378"
            ],
            "consignments": [
              {
                "consecutive": "C0187378",
                "elementName": "MODULO TEBSA DIFERENCIAL BARRAS 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 7,
                "value": 155
              },
              {
                "period": 8,
                "value": 155
              },
              {
                "period": 9,
                "value": 168
              },
              {
                "period": 10,
                "value": 175
              },
              {
                "period": 11,
                "value": 169
              }
            ]
          }
        ]
      },
      {
        "categoryName": "PLANTA /  MW / UNIDADES",
        "details": [
          {
            "recommendationId": "3ab404c2-dc4b-4114-aa50-fb77662ab51d",
            "description": "MW Máx (Brrquilla 3-4)",
            "parameterString": "G,Max",
            "category": "PLANTA /  MW / UNIDADES",
            "piFormula": "((('TEBSA2:13.8:Gen3:P:MvMoment') + ('TEBSA2:13.8:Gen3:P:MvMoment')))",
            "consignmentConsecutives": [
              "C0187378"
            ],
            "consignments": [
              {
                "consecutive": "C0187378",
                "elementName": "MODULO TEBSA DIFERENCIAL BARRAS 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 100
              },
              {
                "period": 2,
                "value": 100
              },
              {
                "period": 3,
                "value": 100
              },
              {
                "period": 4,
                "value": 100
              },
              {
                "period": 5,
                "value": 100
              },
              {
                "period": 6,
                "value": 100
              },
              {
                "period": 7,
                "value": 100
              },
              {
                "period": 8,
                "value": 100
              },
              {
                "period": 9,
                "value": 100
              },
              {
                "period": 10,
                "value": 100
              },
              {
                "period": 11,
                "value": 100
              }
            ]
          },
          {
            "recommendationId": "3ab404c2-dc4b-4114-aa50-fb77662ab51d",
            "description": "MW Mín (Tebsa Gas 110)",
            "parameterString": "G,Min",
            "category": "PLANTA /  MW / UNIDADES",
            "piFormula": "((('TEBSA:13.8:Gen21:P:MvMoment') + ('TEBSA:13.8:Gen22:P:MvMoment')))",
            "consignmentConsecutives": [
              "C0187378"
            ],
            "consignments": [
              {
                "consecutive": "C0187378",
                "elementName": "MODULO TEBSA DIFERENCIAL BARRAS 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 100
              },
              {
                "period": 2,
                "value": 100
              },
              {
                "period": 3,
                "value": 100
              },
              {
                "period": 4,
                "value": 100
              },
              {
                "period": 5,
                "value": 100
              },
              {
                "period": 6,
                "value": 100
              },
              {
                "period": 7,
                "value": 100
              },
              {
                "period": 8,
                "value": 100
              },
              {
                "period": 9,
                "value": 100
              },
              {
                "period": 10,
                "value": 100
              },
              {
                "period": 11,
                "value": 110
              }
            ]
          },
          {
            "recommendationId": "3ab404c2-dc4b-4114-aa50-fb77662ab51d",
            "description": "MW Mín (TEBSA)",
            "parameterString": "G,Min",
            "category": "PLANTA /  MW / UNIDADES",
            "piFormula": "((('TEBSA:13.8:Gen11:P:MvMoment')+('TEBSA:13.8:Gen12:P:MvMoment')+('TEBSA:13.8:Gen13:P:MvMoment')+('TEBSA:13.8:Gen21:P:MvMoment')+('TEBSA:13.8:Gen22:P:MvMoment')+('TEBSA:18:Gen14:P:MvMoment')+('TEBSA:18:Gen24:P:MvMoment')) )",
            "consignmentConsecutives": [
              "C0187378"
            ],
            "consignments": [
              {
                "consecutive": "C0187378",
                "elementName": "MODULO TEBSA DIFERENCIAL BARRAS 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 333
              },
              {
                "period": 2,
                "value": 333
              },
              {
                "period": 3,
                "value": 333
              },
              {
                "period": 4,
                "value": 333
              },
              {
                "period": 5,
                "value": 333
              },
              {
                "period": 6,
                "value": 333
              },
              {
                "period": 7,
                "value": 333
              },
              {
                "period": 8,
                "value": 333
              },
              {
                "period": 9,
                "value": 333
              },
              {
                "period": 10,
                "value": 333
              },
              {
                "period": 11,
                "value": 357
              }
            ]
          },
          {
            "recommendationId": "3ab404c2-dc4b-4114-aa50-fb77662ab51d",
            "description": "Unidades en (Tebsa Gen 110 kV)",
            "parameterString": "G,un",
            "category": "PLANTA /  MW / UNIDADES",
            "piFormula": "((IF 'TEBSA:13.8:Gen021:CB:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'TEBSA:13.8:Gen022:CB:Status' = \"Close\" THEN 1 ELSE 0))",
            "consignmentConsecutives": [
              "C0187378"
            ],
            "consignments": [
              {
                "consecutive": "C0187378",
                "elementName": "MODULO TEBSA DIFERENCIAL BARRAS 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 1
              },
              {
                "period": 2,
                "value": 1
              },
              {
                "period": 3,
                "value": 1
              },
              {
                "period": 4,
                "value": 1
              },
              {
                "period": 5,
                "value": 1
              },
              {
                "period": 6,
                "value": 1
              },
              {
                "period": 7,
                "value": 1
              },
              {
                "period": 8,
                "value": 1
              },
              {
                "period": 9,
                "value": 1
              },
              {
                "period": 10,
                "value": 1
              },
              {
                "period": 11,
                "value": 1
              }
            ]
          }
        ]
      },
      {
        "categoryName": "RECOMENDACIONES OPERATIVAS ADICIONALES",
        "details": [
          {
            "recommendationId": "3ab404c2-dc4b-4114-aa50-fb77662ab51d",
            "description": "(1) Este corte representa el riesgo de disparo de la Barra 1 Tebsa 220 kV",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0187378"
            ],
            "consignments": [
              {
                "consecutive": "C0187378",
                "elementName": "MODULO TEBSA DIFERENCIAL BARRAS 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          },
          {
            "recommendationId": "3ab404c2-dc4b-4114-aa50-fb77662ab51d",
            "description": "(2) Este corte aplica si las barranquillas se encuentran despachadas en 0 MW.",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0187378"
            ],
            "consignments": [
              {
                "consecutive": "C0187378",
                "elementName": "MODULO TEBSA DIFERENCIAL BARRAS 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          },
          {
            "recommendationId": "3ab404c2-dc4b-4114-aa50-fb77662ab51d",
            "description": "(3) Este corte solamente aplica en el periodo de la maniobra de conexión o desconexión de la unidad de vapor de TEBSA ST14 (Dado que la maniobra deja en vacío el circuito Tebsa - Sabana 3 220 kV)",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0187378"
            ],
            "consignments": [
              {
                "consecutive": "C0187378",
                "elementName": "MODULO TEBSA DIFERENCIAL BARRAS 220 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          }
        ]
      }
    ]
  },
  {
    "id": "536b1d2b-cd78-45ad-9fbf-69104e7f3ccc",
    "date": "2021-02-12T00:00:00",
    "consecutiveByDate": 19,
    "asociation": "MANTENIMIENTOS",
    "detailsByCategory": [
      {
        "categoryName": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
        "details": [
          {
            "recommendationId": "536b1d2b-cd78-45ad-9fbf-69104e7f3ccc",
            "description": "San Carlos 4 230/500  + San Carlos 3 230/500  / San Carlos 2 230/500",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('SNCARL:500:ATraf04:P:MvMoment')+-('SNCARL:500:ATraf03:P:MvMoment')+-('SNCARL:500:ATraf02:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0179142"
            ],
            "consignments": [
              {
                "consecutive": "C0179142",
                "elementName": "Mod.Com - SAN CARLOS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 9,
                "value": 770
              },
              {
                "period": 10,
                "value": 770
              },
              {
                "period": 11,
                "value": 770
              },
              {
                "period": 12,
                "value": 770
              }
            ]
          }
        ]
      },
      {
        "categoryName": "PLANTA /  MW / UNIDADES",
        "details": [
          {
            "recommendationId": "536b1d2b-cd78-45ad-9fbf-69104e7f3ccc",
            "description": "MW Máx (PORCE II)",
            "parameterString": "G,Max",
            "category": "PLANTA /  MW / UNIDADES",
            "piFormula": "((('PORCE:13.8:Gen1:P:MvMoment')+('PORCE:13.8:Gen2:P:MvMoment')+('PORCE:13.8:Gen3:P:MvMoment')))",
            "consignmentConsecutives": [
              "C0179142"
            ],
            "consignments": [
              {
                "consecutive": "C0179142",
                "elementName": "Mod.Com - SAN CARLOS 230 kV",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 9,
                "value": 300
              },
              {
                "period": 10,
                "value": 260
              },
              {
                "period": 11,
                "value": 310
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "7215d05c-6fd0-434a-9dfd-8558d6f1dfea",
    "date": "2021-02-12T00:00:00",
    "consecutiveByDate": 20,
    "asociation": "MANTENIMIENTOS",
    "detailsByCategory": [
      {
        "categoryName": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
        "details": [
          {
            "recommendationId": "7215d05c-6fd0-434a-9dfd-8558d6f1dfea",
            "description": "NMonteria 1 230/110 / NMonteria 2 230/110",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('MONTER:230:ATraf01:P:MvMoment')+('MONTER:230:ATraf02:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0188133"
            ],
            "consignments": [
              {
                "consecutive": "C0188133",
                "elementName": "URRA 1 90 MVA 220/110/13.8 KV ",
                "periods": "13 al 14",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 13,
                "value": 135
              },
              {
                "period": 14,
                "value": 135
              }
            ]
          },
          {
            "recommendationId": "7215d05c-6fd0-434a-9dfd-8558d6f1dfea",
            "description": "Nueva Monteria - Rio Sinu 1 110",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('NMONTE:115:RSINU1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0188133"
            ],
            "consignments": [
              {
                "consecutive": "C0188133",
                "elementName": "URRA 1 90 MVA 220/110/13.8 KV ",
                "periods": "13 al 14",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 13,
                "value": 90
              },
              {
                "period": 14,
                "value": 90
              }
            ]
          }
        ]
      },
      {
        "categoryName": "TENSIONES",
        "details": [
          {
            "recommendationId": "7215d05c-6fd0-434a-9dfd-8558d6f1dfea",
            "description": "Tensión Mínima Requerida en Nueva Monteria Barra 1",
            "parameterString": "T,Min",
            "category": "TENSIONES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0188133"
            ],
            "consignments": [
              {
                "consecutive": "C0188133",
                "elementName": "URRA 1 90 MVA 220/110/13.8 KV ",
                "periods": "13 al 14",
                "causalIdentification": "NI"
              }
            ],
            "values": [
              {
                "period": 13,
                "value": 113
              },
              {
                "period": 14,
                "value": 113
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "26540c4f-9830-4135-821a-7a328abe6575",
    "date": "2021-02-12T00:00:00",
    "consecutiveByDate": 21,
    "asociation": "CORTES COPADOS",
    "detailsByCategory": [
      {
        "categoryName": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
        "details": [
          {
            "recommendationId": "26540c4f-9830-4135-821a-7a328abe6575",
            "description": "Bosque - Chambacú 1 66 kV / Bosque - Chambacú 2 66 kV (1)",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('BOSQUE:66:CHAMBA1:P:MvMoment')+('BOSQUE:66:CHAMBA2:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0000001"
            ],
            "consignments": [
              {
                "consecutive": "C0000001",
                "elementName": "CORTES COPADOS",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 70
              },
              {
                "period": 2,
                "value": 70
              },
              {
                "period": 3,
                "value": 70
              },
              {
                "period": 4,
                "value": 70
              },
              {
                "period": 5,
                "value": 70
              },
              {
                "period": 6,
                "value": 70
              },
              {
                "period": 7,
                "value": 70
              },
              {
                "period": 8,
                "value": 70
              },
              {
                "period": 9,
                "value": 70
              },
              {
                "period": 10,
                "value": 70
              },
              {
                "period": 11,
                "value": 70
              },
              {
                "period": 12,
                "value": 70
              },
              {
                "period": 13,
                "value": 70
              },
              {
                "period": 14,
                "value": 70
              },
              {
                "period": 15,
                "value": 70
              },
              {
                "period": 16,
                "value": 70
              },
              {
                "period": 17,
                "value": 70
              },
              {
                "period": 18,
                "value": 70
              },
              {
                "period": 19,
                "value": 70
              },
              {
                "period": 20,
                "value": 70
              },
              {
                "period": 21,
                "value": 70
              },
              {
                "period": 22,
                "value": 70
              },
              {
                "period": 23,
                "value": 70
              },
              {
                "period": 24,
                "value": 70
              }
            ]
          },
          {
            "recommendationId": "26540c4f-9830-4135-821a-7a328abe6575",
            "description": "CARIBE 2 (2)",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('CHINU:500:SABANI1:P:MvMoment')+('CHINU:500:SABANI2:P:MvMoment')+('OCANA:500:LALOMA1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0000001"
            ],
            "consignments": [
              {
                "consecutive": "C0000001",
                "elementName": "CORTES COPADOS",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 1200
              },
              {
                "period": 2,
                "value": 1200
              },
              {
                "period": 3,
                "value": 1200
              },
              {
                "period": 4,
                "value": 1200
              },
              {
                "period": 5,
                "value": 1200
              },
              {
                "period": 6,
                "value": 1200
              },
              {
                "period": 7,
                "value": 1200
              },
              {
                "period": 8,
                "value": 1200
              },
              {
                "period": 9,
                "value": 1200
              },
              {
                "period": 10,
                "value": 1200
              },
              {
                "period": 11,
                "value": 1200
              },
              {
                "period": 12,
                "value": 1200
              },
              {
                "period": 13,
                "value": 1200
              },
              {
                "period": 14,
                "value": 1200
              },
              {
                "period": 15,
                "value": 1200
              },
              {
                "period": 16,
                "value": 1200
              },
              {
                "period": 17,
                "value": 1200
              },
              {
                "period": 18,
                "value": 1200
              },
              {
                "period": 19,
                "value": 1200
              },
              {
                "period": 20,
                "value": 1200
              },
              {
                "period": 21,
                "value": 1200
              },
              {
                "period": 22,
                "value": 1207
              },
              {
                "period": 23,
                "value": 1209
              },
              {
                "period": 24,
                "value": 1200
              }
            ]
          },
          {
            "recommendationId": "26540c4f-9830-4135-821a-7a328abe6575",
            "description": "Chinu - Since 1 110",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(('CHINU:115:SINCE1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0000001"
            ],
            "consignments": [
              {
                "consecutive": "C0000001",
                "elementName": "CORTES COPADOS",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 72
              },
              {
                "period": 2,
                "value": 72
              },
              {
                "period": 3,
                "value": 72
              },
              {
                "period": 4,
                "value": 72
              },
              {
                "period": 5,
                "value": 72
              },
              {
                "period": 6,
                "value": 72
              },
              {
                "period": 7,
                "value": 72
              },
              {
                "period": 8,
                "value": 72
              },
              {
                "period": 9,
                "value": 72
              },
              {
                "period": 10,
                "value": 72
              },
              {
                "period": 11,
                "value": 72
              },
              {
                "period": 12,
                "value": 72
              },
              {
                "period": 13,
                "value": 72
              },
              {
                "period": 14,
                "value": 72
              },
              {
                "period": 15,
                "value": 72
              },
              {
                "period": 16,
                "value": 72
              },
              {
                "period": 17,
                "value": 72
              },
              {
                "period": 18,
                "value": 72
              },
              {
                "period": 19,
                "value": 72
              },
              {
                "period": 20,
                "value": 72
              },
              {
                "period": 21,
                "value": 72
              },
              {
                "period": 22,
                "value": 72
              },
              {
                "period": 23,
                "value": 72
              },
              {
                "period": 24,
                "value": 72
              }
            ]
          },
          {
            "recommendationId": "26540c4f-9830-4135-821a-7a328abe6575",
            "description": "Primavera - Bacata 1 500 T1",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('BACATA:500:PRIMAV1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0000001"
            ],
            "consignments": [
              {
                "consecutive": "C0000001",
                "elementName": "CORTES COPADOS",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 600
              },
              {
                "period": 2,
                "value": 600
              },
              {
                "period": 3,
                "value": 600
              },
              {
                "period": 4,
                "value": 600
              },
              {
                "period": 5,
                "value": 600
              },
              {
                "period": 6,
                "value": 600
              },
              {
                "period": 7,
                "value": 600
              },
              {
                "period": 8,
                "value": 600
              },
              {
                "period": 9,
                "value": 600
              },
              {
                "period": 10,
                "value": 600
              },
              {
                "period": 11,
                "value": 603
              },
              {
                "period": 12,
                "value": 611
              },
              {
                "period": 13,
                "value": 600
              },
              {
                "period": 14,
                "value": 600
              },
              {
                "period": 15,
                "value": 600
              },
              {
                "period": 16,
                "value": 600
              },
              {
                "period": 17,
                "value": 600
              },
              {
                "period": 18,
                "value": 600
              },
              {
                "period": 19,
                "value": 600
              },
              {
                "period": 20,
                "value": 600
              },
              {
                "period": 21,
                "value": 600
              },
              {
                "period": 22,
                "value": 600
              },
              {
                "period": 23,
                "value": 600
              },
              {
                "period": 24,
                "value": 600
              }
            ]
          },
          {
            "recommendationId": "26540c4f-9830-4135-821a-7a328abe6575",
            "description": "San Martin - Pasto 1 115 / San Martin - Catambuco 1 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('PASTO:115:SNMART1:P:MvMoment')+-('CATAMB:115:SNMART1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0000001"
            ],
            "consignments": [
              {
                "consecutive": "C0000001",
                "elementName": "CORTES COPADOS",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 55
              },
              {
                "period": 2,
                "value": 55
              },
              {
                "period": 3,
                "value": 55
              },
              {
                "period": 4,
                "value": 55
              },
              {
                "period": 5,
                "value": 55
              },
              {
                "period": 6,
                "value": 55
              },
              {
                "period": 7,
                "value": 55
              },
              {
                "period": 8,
                "value": 55
              },
              {
                "period": 9,
                "value": 55
              },
              {
                "period": 10,
                "value": 55
              },
              {
                "period": 11,
                "value": 55
              },
              {
                "period": 12,
                "value": 55
              },
              {
                "period": 13,
                "value": 55
              },
              {
                "period": 14,
                "value": 55
              },
              {
                "period": 15,
                "value": 55
              },
              {
                "period": 16,
                "value": 55
              },
              {
                "period": 17,
                "value": 55
              },
              {
                "period": 18,
                "value": 55
              },
              {
                "period": 19,
                "value": 55
              },
              {
                "period": 20,
                "value": 55
              },
              {
                "period": 21,
                "value": 55
              },
              {
                "period": 22,
                "value": 55
              },
              {
                "period": 23,
                "value": 55
              },
              {
                "period": 24,
                "value": 55
              }
            ]
          },
          {
            "recommendationId": "26540c4f-9830-4135-821a-7a328abe6575",
            "description": "Termoflores II - Oasis 1 110 / Termoflores I - Oasis 1 110",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('OASIS:115:TFLOR21:P:MvMoment')+-('OASIS:115:TFLOR1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0000001"
            ],
            "consignments": [
              {
                "consecutive": "C0000001",
                "elementName": "CORTES COPADOS",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 160
              },
              {
                "period": 2,
                "value": 160
              },
              {
                "period": 3,
                "value": 160
              },
              {
                "period": 4,
                "value": 160
              },
              {
                "period": 5,
                "value": 160
              },
              {
                "period": 6,
                "value": 160
              },
              {
                "period": 7,
                "value": 160
              },
              {
                "period": 8,
                "value": 160
              },
              {
                "period": 9,
                "value": 160
              },
              {
                "period": 10,
                "value": 160
              },
              {
                "period": 11,
                "value": 160
              },
              {
                "period": 12,
                "value": 160
              },
              {
                "period": 13,
                "value": 160
              },
              {
                "period": 14,
                "value": 160
              },
              {
                "period": 15,
                "value": 158
              },
              {
                "period": 16,
                "value": 160
              },
              {
                "period": 17,
                "value": 160
              },
              {
                "period": 18,
                "value": 160
              },
              {
                "period": 19,
                "value": 160
              },
              {
                "period": 20,
                "value": 160
              },
              {
                "period": 21,
                "value": 160
              },
              {
                "period": 22,
                "value": 160
              },
              {
                "period": 23,
                "value": 160
              },
              {
                "period": 24,
                "value": 160
              }
            ]
          },
          {
            "recommendationId": "26540c4f-9830-4135-821a-7a328abe6575",
            "description": "Tesalia - Jamondino 1 230 T2 / San Martin - Catambuco 1 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('JAMOND:230:TESALI1:P:MvMoment')+-('CATAMB:115:SNMART1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0000001"
            ],
            "consignments": [
              {
                "consecutive": "C0000001",
                "elementName": "CORTES COPADOS",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 260
              },
              {
                "period": 2,
                "value": 260
              },
              {
                "period": 3,
                "value": 260
              },
              {
                "period": 4,
                "value": 260
              },
              {
                "period": 5,
                "value": 260
              },
              {
                "period": 6,
                "value": 260
              },
              {
                "period": 7,
                "value": 260
              },
              {
                "period": 8,
                "value": 260
              },
              {
                "period": 9,
                "value": 260
              },
              {
                "period": 10,
                "value": 260
              },
              {
                "period": 11,
                "value": 260
              },
              {
                "period": 12,
                "value": 260
              },
              {
                "period": 13,
                "value": 260
              },
              {
                "period": 14,
                "value": 260
              },
              {
                "period": 15,
                "value": 260
              },
              {
                "period": 16,
                "value": 260
              },
              {
                "period": 17,
                "value": 260
              },
              {
                "period": 18,
                "value": 260
              },
              {
                "period": 19,
                "value": 260
              },
              {
                "period": 20,
                "value": 260
              },
              {
                "period": 21,
                "value": 260
              },
              {
                "period": 22,
                "value": 260
              },
              {
                "period": 23,
                "value": 260
              },
              {
                "period": 24,
                "value": 260
              }
            ]
          },
          {
            "recommendationId": "26540c4f-9830-4135-821a-7a328abe6575",
            "description": "Tesalia - Jamondino 1 230 T2 / San Martin - El Zaque 1 115",
            "parameterString": "C",
            "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
            "piFormula": "(-('JAMOND:230:TESALI1:P:MvMoment')+-('ELZAQU:115:SNMART1:P:MvMoment'))",
            "consignmentConsecutives": [
              "C0000001"
            ],
            "consignments": [
              {
                "consecutive": "C0000001",
                "elementName": "CORTES COPADOS",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 240
              },
              {
                "period": 2,
                "value": 240
              },
              {
                "period": 3,
                "value": 240
              },
              {
                "period": 4,
                "value": 240
              },
              {
                "period": 5,
                "value": 240
              },
              {
                "period": 6,
                "value": 240
              },
              {
                "period": 7,
                "value": 240
              },
              {
                "period": 8,
                "value": 240
              },
              {
                "period": 9,
                "value": 240
              },
              {
                "period": 10,
                "value": 240
              },
              {
                "period": 11,
                "value": 240
              },
              {
                "period": 12,
                "value": 240
              },
              {
                "period": 13,
                "value": 240
              },
              {
                "period": 14,
                "value": 240
              },
              {
                "period": 15,
                "value": 240
              },
              {
                "period": 16,
                "value": 240
              },
              {
                "period": 17,
                "value": 240
              },
              {
                "period": 18,
                "value": 240
              },
              {
                "period": 19,
                "value": 240
              },
              {
                "period": 20,
                "value": 240
              },
              {
                "period": 21,
                "value": 240
              },
              {
                "period": 22,
                "value": 240
              },
              {
                "period": 23,
                "value": 240
              },
              {
                "period": 24,
                "value": 240
              }
            ]
          }
        ]
      },
      {
        "categoryName": "PLANTA /  MW / UNIDADES",
        "details": [
          {
            "recommendationId": "26540c4f-9830-4135-821a-7a328abe6575",
            "description": "MW Máx (TERMOFLORES 4)",
            "parameterString": "G,Max",
            "category": "PLANTA /  MW / UNIDADES",
            "piFormula": "((('TFLOR:13.8:Gen42:P:MvMoment') +  ('TFLOR:18:Gen43:P:MvMoment') +  ('TFLOR:16.5:Gen44:P:MvMoment') ))",
            "consignmentConsecutives": [
              "C0000001"
            ],
            "consignments": [
              {
                "consecutive": "C0000001",
                "elementName": "CORTES COPADOS",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 19,
                "value": 250
              },
              {
                "period": 20,
                "value": 270
              },
              {
                "period": 21,
                "value": 270
              }
            ]
          },
          {
            "recommendationId": "26540c4f-9830-4135-821a-7a328abe6575",
            "description": "MW Mín (Tebsa Gas 110)",
            "parameterString": "G,Min",
            "category": "PLANTA /  MW / UNIDADES",
            "piFormula": "((('TEBSA:13.8:Gen21:P:MvMoment') + ('TEBSA:13.8:Gen22:P:MvMoment')))",
            "consignmentConsecutives": [
              "C0000001"
            ],
            "consignments": [
              {
                "consecutive": "C0000001",
                "elementName": "CORTES COPADOS",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 100
              },
              {
                "period": 2,
                "value": 100
              },
              {
                "period": 3,
                "value": 100
              },
              {
                "period": 4,
                "value": 100
              },
              {
                "period": 5,
                "value": 100
              },
              {
                "period": 6,
                "value": 100
              },
              {
                "period": 7,
                "value": 100
              },
              {
                "period": 8,
                "value": 100
              },
              {
                "period": 9,
                "value": 100
              },
              {
                "period": 10,
                "value": 100
              },
              {
                "period": 11,
                "value": 110
              },
              {
                "period": 20,
                "value": 105
              },
              {
                "period": 21,
                "value": 105
              }
            ]
          },
          {
            "recommendationId": "26540c4f-9830-4135-821a-7a328abe6575",
            "description": "MW Mín (TEBSA)",
            "parameterString": "G,Min",
            "category": "PLANTA /  MW / UNIDADES",
            "piFormula": "((('TEBSA:13.8:Gen11:P:MvMoment')+('TEBSA:13.8:Gen12:P:MvMoment')+('TEBSA:13.8:Gen13:P:MvMoment')+('TEBSA:13.8:Gen21:P:MvMoment')+('TEBSA:13.8:Gen22:P:MvMoment')+('TEBSA:18:Gen14:P:MvMoment')+('TEBSA:18:Gen24:P:MvMoment')) )",
            "consignmentConsecutives": [
              "C0000001"
            ],
            "consignments": [
              {
                "consecutive": "C0000001",
                "elementName": "CORTES COPADOS",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": [
              {
                "period": 1,
                "value": 333
              },
              {
                "period": 2,
                "value": 333
              },
              {
                "period": 3,
                "value": 333
              },
              {
                "period": 4,
                "value": 333
              },
              {
                "period": 5,
                "value": 333
              },
              {
                "period": 6,
                "value": 333
              },
              {
                "period": 7,
                "value": 333
              },
              {
                "period": 8,
                "value": 333
              },
              {
                "period": 9,
                "value": 333
              },
              {
                "period": 10,
                "value": 333
              },
              {
                "period": 11,
                "value": 357
              },
              {
                "period": 19,
                "value": 333
              },
              {
                "period": 20,
                "value": 351
              },
              {
                "period": 21,
                "value": 351
              },
              {
                "period": 22,
                "value": 333
              },
              {
                "period": 23,
                "value": 333
              },
              {
                "period": 24,
                "value": 333
              }
            ]
          }
        ]
      },
      {
        "categoryName": "RECOMENDACIONES OPERATIVAS ADICIONALES",
        "details": [
          {
            "recommendationId": "26540c4f-9830-4135-821a-7a328abe6575",
            "description": "(1) Valor hasta el cual el esquema suplementario (Bosque - Chambacú 66 kV) es suficiente.",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0000001"
            ],
            "consignments": [
              {
                "consecutive": "C0000001",
                "elementName": "CORTES COPADOS",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          },
          {
            "recommendationId": "26540c4f-9830-4135-821a-7a328abe6575",
            "description": "(2) Límite Importacion Caribe 2, medido en el modelo eléctrico.",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0000001"
            ],
            "consignments": [
              {
                "consecutive": "C0000001",
                "elementName": "CORTES COPADOS",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          },
          {
            "recommendationId": "26540c4f-9830-4135-821a-7a328abe6575",
            "description": "(3) Límite de importarcion Caribe 2 correspondiente al modelo de áreas.",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0000001"
            ],
            "consignments": [
              {
                "consecutive": "C0000001",
                "elementName": "CORTES COPADOS",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          },
          {
            "recommendationId": "26540c4f-9830-4135-821a-7a328abe6575",
            "description": "(4) Este traslado corresponde al proyecto para la conexión temporal del puente Caracolí-Silencio 110 kV.",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0000001"
            ],
            "consignments": [
              {
                "consecutive": "C0000001",
                "elementName": "CORTES COPADOS",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          },
          {
            "recommendationId": "26540c4f-9830-4135-821a-7a328abe6575",
            "description": "(5) Este traslado se debe a la indisponibilidad de la bahia de 13.8 kV en Chambacú.",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0000001"
            ],
            "consignments": [
              {
                "consecutive": "C0000001",
                "elementName": "CORTES COPADOS",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          },
          {
            "recommendationId": "26540c4f-9830-4135-821a-7a328abe6575",
            "description": "(6) Demanda no atendida por bajas tensiones en Mompox 110 kV.",
            "parameterString": "O",
            "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
            "piFormula": null,
            "consignmentConsecutives": [
              "C0000001"
            ],
            "consignments": [
              {
                "consecutive": "C0000001",
                "elementName": "CORTES COPADOS",
                "periods": "1 al 24",
                "causalIdentification": "STN"
              }
            ],
            "values": []
          }
        ]
      }
    ]
  }
]

const listConsigments: Array<any> = [
  {
    "item": 1,
    "consecutive": "C0190126",
    "periods": "1 al 24",
    "elementName": "BL1 BOLIVAR (CARTAGENA) A EL BOSQUE  220 kV",
    "causal": "STN",
    "values": []
  },
  {
    "item": 2,
    "consecutive": "C0189697",
    "periods": "1 al 24",
    "elementName": "BOLIVAR (CARTAGENA) – EL BOSQUE 1 220 kV ",
    "causal": "STN",
    "values": []
  },
  {
    "item": 3,
    "consecutive": "C0190127",
    "periods": "1 al 24",
    "elementName": "BL1 EL BOSQUE - BOLIVAR (CARTAGENA) 220 kV",
    "causal": "STN",
    "values": []
  }
]

const objectREceleEmit = {
  "id": "079239ae-acf0-4976-a7b6-56b6fb5c2250",
  "piFormula": "('TERNER:66:ZARAGO1:U:MvMoment')",
  "item": 1,
  "consecutive": [
    "C0190127",
    "C0189697"
  ],
  "description": "Tensión Mínima Requerida en Ternera Cap 1 66",
  "values": {
    "1": 125,
    "2": 125,
    "3": 125,
    "4": 125,
    "5": 125,
    "6": 125,
    "7": 125,
    "8": 125,
    "9": 67,
    "10": 67,
    "11": 67,
    "12": 67,
    "13": 67,
    "14": 67,
    "15": 67,
    "16": 67,
    "17": 67,
    "18": 67,
    "19": 67,
    "20": 67,
    "21": 67,
    "22": 67,
    "23": 67,
    "24": 67
  }
}

const objectDataContentEmit = {
  "data": {
    "id": "079239ae-acf0-4976-a7b6-56b6fb5c2250",
    "category": "",
    "piFormula": "('TERNER:66:ZARAGO1:U:MvMoment')",
    "item": 1,
    "consecutive": [
      "C0190127",
      "C0189697"
    ],
    "description": "Tensión Mínima Requerida en Ternera Cap 1 66",
    "values": {
      "1": 125,
      "2": 125,
      "3": 125,
      "4": 125,
      "5": 125,
      "6": 125,
      "7": 125,
      "8": 125,
      "9": 67,
      "10": 67,
      "11": 67,
      "12": 67,
      "13": 67,
      "14": 67,
      "15": 67,
      "16": 67,
      "17": 67,
      "18": 67,
      "19": 67,
      "20": 67,
      "21": 67,
      "22": 67,
      "23": 67,
      "24": 67
    }
  },
  "listConsignament": [
    {
      "description": "C0190126",
      "value": "C0190126"
    },
    {
      "description": "C0189697",
      "value": "C0189697"
    },
    {
      "description": "C0190127",
      "value": "C0190127"
    }
  ],
  "list": [
    {
      "description": 1,
      "value": 1
    },
    {
      "description": 2,
      "value": 2
    },
    {
      "description": 3,
      "value": 3
    },
    {
      "description": 4,
      "value": 4
    },
    {
      "description": 5,
      "value": 5
    },
    {
      "description": 6,
      "value": 6
    },
    {
      "description": 7,
      "value": 7
    },
    {
      "description": 8,
      "value": 8
    },
    {
      "description": 9,
      "value": 9
    },
    {
      "description": 10,
      "value": 10
    },
    {
      "description": 11,
      "value": 11
    },
    {
      "description": 12,
      "value": 12
    },
    {
      "description": 13,
      "value": 13
    },
    {
      "description": 14,
      "value": 14
    },
    {
      "description": 15,
      "value": 15
    },
    {
      "description": 16,
      "value": 16
    },
    {
      "description": 17,
      "value": 17
    },
    {
      "description": 18,
      "value": 18
    },
    {
      "description": 19,
      "value": 19
    },
    {
      "description": 20,
      "value": 20
    },
    {
      "description": 21,
      "value": 21
    },
    {
      "description": 22,
      "value": 22
    },
    {
      "description": 23,
      "value": 23
    },
    {
      "description": 24,
      "value": 24
    }
  ]
}
const objectDataOperationalEmit = {
  "recommendationId": "02db33f7-19d1-485b-99d5-c67d68331177",
  "recommendationDetailId": "e58bb38b-18ee-4c65-8841-c724d4959f19",
  "description": "(2) En caso de superar este corte.",
  "parameterString": "O",
  "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
  "piFormula": null,
  "consignmentConsecutives": [
    "C0189697"
  ],
  "consignments": [
    {
      "consecutive": "C0189697",
      "elementName": "BOLIVAR (CARTAGENA) – EL BOSQUE 1 220 kV ",
      "periods": "1 al 24",
      "causalIdentification": "STN",
      "deleted": false
    },
    {
      "consecutive": "C0190127",
      "elementName": "BL1 EL BOSQUE - BOLIVAR (CARTAGENA) 220 kV",
      "periods": "1 al 24",
      "causalIdentification": "STN",
      "deleted": true
    },
    {
      "consecutive": "C0190126",
      "elementName": "BL1 BOLIVAR (CARTAGENA) A EL BOSQUE  220 kV",
      "periods": "1 al 24",
      "causalIdentification": "STN",
      "deleted": true
    }
  ],
  "values": []
}

const objectDataUpdate = {
  "data": {
    "id": "079239ae-acf0-4976-a7b6-56b6fb5c2250",
    "piFormula": "('TERNER:66:ZARAGO1:U:MvMoment')",
    "item": 1,
    "consecutive": [
      "C0190127",
      "C0189697",
      "C0190126"
    ],
    "description": "Tensión Mínima Requerida en Ternera Cap 1 66y",
    "values": {
      "1": 125,
      "2": 125,
      "3": 125,
      "4": 125,
      "5": 125,
      "6": 125,
      "7": 125,
      "8": 125,
      "9": 67,
      "10": 67,
      "11": 67,
      "12": 67,
      "13": 67,
      "14": 67,
      "15": 67,
      "16": 67,
      "17": 67,
      "18": 67,
      "19": 67,
      "20": 67,
      "21": 67,
      "22": 67,
      "23": 67,
      "24": 67
    }
  },
  "values": [
    {
      "period": 1,
      "value": 125
    },
    {
      "period": 2,
      "value": 125
    },
    {
      "period": 3,
      "value": 125
    },
    {
      "period": 4,
      "value": 125
    },
    {
      "period": 5,
      "value": 125
    },
    {
      "period": 6,
      "value": 125
    },
    {
      "period": 7,
      "value": 125
    },
    {
      "period": 8,
      "value": 125
    },
    {
      "period": 9,
      "value": 67
    },
    {
      "period": 10,
      "value": 67
    },
    {
      "period": 11,
      "value": 67
    },
    {
      "period": 12,
      "value": 67
    },
    {
      "period": 13,
      "value": 67
    },
    {
      "period": 14,
      "value": 67
    },
    {
      "period": 15,
      "value": 67
    },
    {
      "period": 16,
      "value": 67
    },
    {
      "period": 17,
      "value": 67
    },
    {
      "period": 18,
      "value": 67
    },
    {
      "period": 19,
      "value": 67
    },
    {
      "period": 20,
      "value": 67
    },
    {
      "period": 21,
      "value": 67
    },
    {
      "period": 22,
      "value": 67
    },
    {
      "period": 23,
      "value": 67
    },
    {
      "period": 24,
      "value": 67
    }
  ]
}

const receleDataDayMock = {
  "id": "66a5a3de-5e62-4fde-88e2-974a0c83516e",
  "date": "2021-03-11T00:00:00",
  "consecutiveByDate": 1,
  "asociation": "MANTENIMIENTOS",
  "detailsByCategory": [
    {
      "categoryName": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
      "details": [
        {
          "recommendationId": "66a5a3de-5e62-4fde-88e2-974a0c83516e",
          "recommendationDetailId": "2223ac7e-d1e9-45d5-8d2b-23f16cd45303",
          "description": "Bolivar - Cartagena 1 220 / Sabanalarga - Ternera 2 220",
          "parameterString": "C",
          "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
          "piFormula": "(('BOLIVA:230:CARTAG1:P:MvMoment')+('SABANA:230:TERNER2:P:MvMoment'))",
          "consignmentConsecutives": [
            "C0190126",
            "C0189697",
            "C0190127"
          ],
          "consignments": [
            {
              "consecutive": "C0190126",
              "elementName": "BL1 BOLIVAR (CARTAGENA) A EL BOSQUE  220 kV",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            },
            {
              "consecutive": "C0189697",
              "elementName": "BOLIVAR (CARTAGENA) – EL BOSQUE 1 220 kV ",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            },
            {
              "consecutive": "C0190127",
              "elementName": "BL1 EL BOSQUE - BOLIVAR (CARTAGENA) 220 kV",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            }
          ],
          "values": [
            {
              "period": 1,
              "value": 235.123
            },
            {
              "period": 2,
              "value": 235
            },
            {
              "period": 3,
              "value": 235.34
            },
            {
              "period": 4,
              "value": 235
            },
            {
              "period": 5,
              "value": 235
            },
            {
              "period": 6,
              "value": 235
            },
            {
              "period": 7,
              "value": 235
            },
            {
              "period": 8,
              "value": 235
            },
            {
              "period": 9,
              "value": 235
            },
            {
              "period": 10,
              "value": 235
            },
            {
              "period": 11,
              "value": 235
            },
            {
              "period": 12,
              "value": 235
            },
            {
              "period": 13,
              "value": 235
            },
            {
              "period": 14,
              "value": 235
            },
            {
              "period": 15,
              "value": 235
            },
            {
              "period": 16,
              "value": 235
            },
            {
              "period": 17,
              "value": 235
            },
            {
              "period": 18,
              "value": 235
            },
            {
              "period": 19,
              "value": 235
            },
            {
              "period": 20,
              "value": 235
            },
            {
              "period": 21,
              "value": 235
            },
            {
              "period": 22,
              "value": 235
            },
            {
              "period": 23,
              "value": 235
            },
            {
              "period": 24,
              "value": 235
            }
          ]
        },
        {
          "recommendationId": "66a5a3de-5e62-4fde-88e2-974a0c83516e",
          "recommendationDetailId": "2806be2b-2ae5-438e-b2d2-ccbfabb81a64",
          "description": "Bosque - Chambacú 1 66 kV + Bosque - Chambacú 2 66 kV (2)",
          "parameterString": "C",
          "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
          "piFormula": "(('BOSQUE:66:CHAMBA1:P:MvMoment')+('BOSQUE:66:CHAMBA2:P:MvMoment'))",
          "consignmentConsecutives": [
            "C0190127",
            "C0189697",
            "C0190126"
          ],
          "consignments": [
            {
              "consecutive": "C0190127",
              "elementName": "BL1 EL BOSQUE - BOLIVAR (CARTAGENA) 220 kV",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            },
            {
              "consecutive": "C0189697",
              "elementName": "BOLIVAR (CARTAGENA) – EL BOSQUE 1 220 kV ",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            },
            {
              "consecutive": "C0190126",
              "elementName": "BL1 BOLIVAR (CARTAGENA) A EL BOSQUE  220 kV",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            }
          ],
          "values": [
            {
              "period": 1,
              "value": 75
            },
            {
              "period": 2,
              "value": 75
            },
            {
              "period": 3,
              "value": 75
            },
            {
              "period": 4,
              "value": 75
            },
            {
              "period": 5,
              "value": 75
            },
            {
              "period": 6,
              "value": 75
            },
            {
              "period": 7,
              "value": 75
            },
            {
              "period": 8,
              "value": 75
            },
            {
              "period": 9,
              "value": 75
            },
            {
              "period": 10,
              "value": 75
            },
            {
              "period": 11,
              "value": 75
            },
            {
              "period": 12,
              "value": 75
            },
            {
              "period": 13,
              "value": 75
            },
            {
              "period": 14,
              "value": 75
            },
            {
              "period": 15,
              "value": 75
            },
            {
              "period": 16,
              "value": 75
            },
            {
              "period": 17,
              "value": 75
            },
            {
              "period": 18,
              "value": 75
            },
            {
              "period": 19,
              "value": 75
            },
            {
              "period": 20,
              "value": 75
            },
            {
              "period": 21,
              "value": 75
            },
            {
              "period": 22,
              "value": 75
            },
            {
              "period": 23,
              "value": 75
            },
            {
              "period": 24,
              "value": 75
            }
          ]
        },
        {
          "recommendationId": "66a5a3de-5e62-4fde-88e2-974a0c83516e",
          "recommendationDetailId": "1c792157-9e13-4249-ac06-86e1bcbdd58c",
          "description": "Candelaria - Ternera 1 220 / Candelaria - Ternera 2 220",
          "parameterString": "C",
          "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
          "piFormula": "(('TCANDE:230:TERNER1:P:MvMoment')+('TCANDE:230:TERNER2:P:MvMoment'))",
          "consignmentConsecutives": [
            "C0190126",
            "C0189697",
            "C0190127"
          ],
          "consignments": [
            {
              "consecutive": "C0190126",
              "elementName": "BL1 BOLIVAR (CARTAGENA) A EL BOSQUE  220 kV",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            },
            {
              "consecutive": "C0189697",
              "elementName": "BOLIVAR (CARTAGENA) – EL BOSQUE 1 220 kV ",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            },
            {
              "consecutive": "C0190127",
              "elementName": "BL1 EL BOSQUE - BOLIVAR (CARTAGENA) 220 kV",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            }
          ],
          "values": [
            {
              "period": 1,
              "value": 300
            },
            {
              "period": 2,
              "value": 300
            },
            {
              "period": 3,
              "value": 300
            },
            {
              "period": 4,
              "value": 300
            },
            {
              "period": 5,
              "value": 300
            },
            {
              "period": 6,
              "value": 300
            },
            {
              "period": 7,
              "value": 300
            },
            {
              "period": 8,
              "value": 300
            },
            {
              "period": 9,
              "value": 300
            },
            {
              "period": 10,
              "value": 300
            },
            {
              "period": 11,
              "value": 300
            },
            {
              "period": 12,
              "value": 300
            },
            {
              "period": 13,
              "value": 300
            },
            {
              "period": 14,
              "value": 300
            },
            {
              "period": 15,
              "value": 300
            },
            {
              "period": 16,
              "value": 300
            },
            {
              "period": 17,
              "value": 300
            },
            {
              "period": 18,
              "value": 300
            },
            {
              "period": 19,
              "value": 300
            },
            {
              "period": 20,
              "value": 300
            },
            {
              "period": 21,
              "value": 300
            },
            {
              "period": 22,
              "value": 300
            },
            {
              "period": 23,
              "value": 300
            },
            {
              "period": 24,
              "value": 300
            }
          ]
        },
        {
          "recommendationId": "66a5a3de-5e62-4fde-88e2-974a0c83516e",
          "recommendationDetailId": "dd65eabd-9f61-4f82-9abe-4b6ebf1be47e",
          "description": "Ternera - Bosque 220 / Cartagena - Bocagrande 1 66 (1)",
          "parameterString": "C",
          "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
          "piFormula": "(-('BOSQUE:230:TERNER1:P:MvMoment')+('CARTAG:66:BOCAGR1:P:MvMoment'))",
          "consignmentConsecutives": [
            "C0189697",
            "C0190126",
            "C0190127"
          ],
          "consignments": [
            {
              "consecutive": "C0189697",
              "elementName": "BOLIVAR (CARTAGENA) – EL BOSQUE 1 220 kV ",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            },
            {
              "consecutive": "C0190126",
              "elementName": "BL1 BOLIVAR (CARTAGENA) A EL BOSQUE  220 kV",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            },
            {
              "consecutive": "C0190127",
              "elementName": "BL1 EL BOSQUE - BOLIVAR (CARTAGENA) 220 kV",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            }
          ],
          "values": [
            {
              "period": 1,
              "value": 155
            },
            {
              "period": 2,
              "value": 155
            },
            {
              "period": 3,
              "value": 155
            },
            {
              "period": 4,
              "value": 155
            },
            {
              "period": 5,
              "value": 155
            },
            {
              "period": 6,
              "value": 155
            },
            {
              "period": 7,
              "value": 155
            },
            {
              "period": 8,
              "value": 155
            },
            {
              "period": 9,
              "value": 155
            },
            {
              "period": 10,
              "value": 155
            },
            {
              "period": 11,
              "value": 155
            },
            {
              "period": 12,
              "value": 155
            },
            {
              "period": 13,
              "value": 155
            },
            {
              "period": 14,
              "value": 155
            },
            {
              "period": 15,
              "value": 155
            },
            {
              "period": 16,
              "value": 155
            },
            {
              "period": 17,
              "value": 155
            },
            {
              "period": 18,
              "value": 155
            },
            {
              "period": 19,
              "value": 155
            },
            {
              "period": 20,
              "value": 155
            },
            {
              "period": 21,
              "value": 155
            },
            {
              "period": 22,
              "value": 155
            },
            {
              "period": 23,
              "value": 155
            },
            {
              "period": 24,
              "value": 155
            }
          ]
        },
        {
          "recommendationId": "66a5a3de-5e62-4fde-88e2-974a0c83516e",
          "recommendationDetailId": "8f7af707-3beb-4b36-9ae1-769aea393cf2",
          "description": "Ternera - Bosque 220 / Ternera - Bosque 1 66 (1)",
          "parameterString": "C",
          "category": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
          "piFormula": "(-('BOSQUE:230:TERNER1:P:MvMoment')+-('BOSQUE:66:TERNER1:P:MvMoment'))",
          "consignmentConsecutives": [
            "C0190127",
            "C0190126",
            "C0189697"
          ],
          "consignments": [
            {
              "consecutive": "C0190127",
              "elementName": "BL1 EL BOSQUE - BOLIVAR (CARTAGENA) 220 kV",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            },
            {
              "consecutive": "C0190126",
              "elementName": "BL1 BOLIVAR (CARTAGENA) A EL BOSQUE  220 kV",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            },
            {
              "consecutive": "C0189697",
              "elementName": "BOLIVAR (CARTAGENA) – EL BOSQUE 1 220 kV ",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            }
          ],
          "values": [
            {
              "period": 1,
              "value": 125
            },
            {
              "period": 2,
              "value": 125
            },
            {
              "period": 3,
              "value": 125
            },
            {
              "period": 4,
              "value": 125
            },
            {
              "period": 5,
              "value": 125
            },
            {
              "period": 6,
              "value": 125
            },
            {
              "period": 7,
              "value": 125
            },
            {
              "period": 8,
              "value": 125
            },
            {
              "period": 9,
              "value": 125
            },
            {
              "period": 10,
              "value": 125
            },
            {
              "period": 11,
              "value": 127
            },
            {
              "period": 12,
              "value": 129
            },
            {
              "period": 13,
              "value": 129
            },
            {
              "period": 14,
              "value": 131
            },
            {
              "period": 15,
              "value": 134
            },
            {
              "period": 16,
              "value": 133
            },
            {
              "period": 17,
              "value": 129
            },
            {
              "period": 18,
              "value": 125
            },
            {
              "period": 19,
              "value": 126
            },
            {
              "period": 20,
              "value": 125
            },
            {
              "period": 21,
              "value": 125
            },
            {
              "period": 22,
              "value": 125
            },
            {
              "period": 23,
              "value": 125
            },
            {
              "period": 24,
              "value": 125
            }
          ]
        }
      ]
    },
    {
      "categoryName": "PLANTA /  MW / UNIDADES",
      "details": [
        {
          "recommendationId": "66a5a3de-5e62-4fde-88e2-974a0c83516e",
          "recommendationDetailId": "77406a76-5aa4-4cbe-af32-fcb4560058ae",
          "description": "Unidades equivalentes en (PROELÉCTRICA + TERMOCANDELARIA + CARTAGENA)",
          "parameterString": "G,un",
          "category": "PLANTA /  MW / UNIDADES",
          "piFormula": "((IF 'PROELE:66:TrfGen01:Iso Bb 1:Status' = \"Close\" THEN 0.3 ELSE 0)+(IF 'PROELE:66:TrfGen02:Iso Bb 1:Status' = \"Close\" THEN 0.3 ELSE 0)+(IF 'TCANDE:230:TfG1Bar1:CB 1:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'TCANDE:230:TfG2Bar2:CB 2:Status' = \"Close\" THEN 1 ELSE 0)+(IF 'CARTAG:13.8:Gen01:CB:Status' = \"Close\" THEN 0.3 ELSE 0)+(IF 'CARTAG:13.8:Gen02:CB:Status' = \"Close\" THEN 0.3 ELSE 0)+(IF 'CARTAG:13.8:Gen03:CB:Status' = \"Close\" THEN 0.3 ELSE 0))",
          "consignmentConsecutives": [
            "C0190126",
            "C0190127",
            "C0189697"
          ],
          "consignments": [
            {
              "consecutive": "C0190126",
              "elementName": "BL1 BOLIVAR (CARTAGENA) A EL BOSQUE  220 kV",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            },
            {
              "consecutive": "C0190127",
              "elementName": "BL1 EL BOSQUE - BOLIVAR (CARTAGENA) 220 kV",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            },
            {
              "consecutive": "C0189697",
              "elementName": "BOLIVAR (CARTAGENA) – EL BOSQUE 1 220 kV ",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            }
          ],
          "values": [
            {
              "period": 15,
              "value": 0.3
            },
            {
              "period": 16,
              "value": 0.3
            },
            {
              "period": 17,
              "value": 0.3
            },
            {
              "period": 18,
              "value": 0.3
            },
            {
              "period": 19,
              "value": 0.3
            },
            {
              "period": 20,
              "value": 0.3
            },
            {
              "period": 21,
              "value": 0.3
            },
            {
              "period": 22,
              "value": 0.3
            }
          ]
        }
      ]
    },
    {
      "categoryName": "RECOMENDACIONES OPERATIVAS ADICIONALES",
      "details": [
        {
          "recommendationId": "66a5a3de-5e62-4fde-88e2-974a0c83516e",
          "recommendationDetailId": "9997d0f9-ec19-4992-8574-3e6da90fa97d",
          "description": "(1) Este corte considera la actuación de los ESPS de Cartagena - Bocagrande 66 kV, Ternera - Bosque 66 kV y Chambacú. Si se supera este corte, los esquemas no son suficientes para aliviar las sobrecargas.",
          "parameterString": "O",
          "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
          "piFormula": null,
          "consignmentConsecutives": [
            "C0189697",
            "C0190126",
            "C0190127"
          ],
          "consignments": [
            {
              "consecutive": "C0189697",
              "elementName": "BOLIVAR (CARTAGENA) – EL BOSQUE 1 220 kV ",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            },
            {
              "consecutive": "C0190126",
              "elementName": "BL1 BOLIVAR (CARTAGENA) A EL BOSQUE  220 kV",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            },
            {
              "consecutive": "C0190127",
              "elementName": "BL1 EL BOSQUE - BOLIVAR (CARTAGENA) 220 kV",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            }
          ],
          "values": []
        },
        {
          "recommendationId": "66a5a3de-5e62-4fde-88e2-974a0c83516e",
          "recommendationDetailId": "0bff5455-8331-4b4e-b4be-c63d25707963",
          "description": "(2) En caso de superar este corte, el ESPS de la línea \"Ternera - Bosque 1 66kV\" deja de ser suficiente. Se puede controlar con TDC o DNA adicional de Chambacu 66 kV que no haga parte de los esquemas.",
          "parameterString": "O",
          "category": "RECOMENDACIONES OPERATIVAS ADICIONALES",
          "piFormula": null,
          "consignmentConsecutives": [
            "C0190126",
            "C0189697",
            "C0190127"
          ],
          "consignments": [
            {
              "consecutive": "C0190126",
              "elementName": "BL1 BOLIVAR (CARTAGENA) A EL BOSQUE  220 kV",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            },
            {
              "consecutive": "C0189697",
              "elementName": "BOLIVAR (CARTAGENA) – EL BOSQUE 1 220 kV ",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            },
            {
              "consecutive": "C0190127",
              "elementName": "BL1 EL BOSQUE - BOLIVAR (CARTAGENA) 220 kV",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            }
          ],
          "values": []
        }
      ]
    },
    {
      "categoryName": "TENSIONES",
      "details": [
        {
          "recommendationId": "66a5a3de-5e62-4fde-88e2-974a0c83516e",
          "recommendationDetailId": "079239ae-acf0-4976-a7b6-56b6fb5c2250",
          "description": "Tensión Mínima Requerida en Ternera Cap 1 66",
          "parameterString": "T,Min",
          "category": "TENSIONES",
          "piFormula": "('TERNER:66:ZARAGO1:U:MvMoment')",
          "consignmentConsecutives": [
            "C0190127",
            "C0189697"
          ],
          "consignments": [
            {
              "consecutive": "C0190127",
              "elementName": "BL1 EL BOSQUE - BOLIVAR (CARTAGENA) 220 kV",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            },
            {
              "consecutive": "C0189697",
              "elementName": "BOLIVAR (CARTAGENA) – EL BOSQUE 1 220 kV ",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            },
            {
              "consecutive": "C0190126",
              "elementName": "BL1 BOLIVAR (CARTAGENA) A EL BOSQUE  220 kV",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": true
            }
          ],
          "values": [
            {
              "period": 1,
              "value": 125
            },
            {
              "period": 2,
              "value": 125
            },
            {
              "period": 3,
              "value": 125
            },
            {
              "period": 4,
              "value": 125
            },
            {
              "period": 5,
              "value": 125
            },
            {
              "period": 6,
              "value": 125
            },
            {
              "period": 7,
              "value": 125
            },
            {
              "period": 8,
              "value": 125
            },
            {
              "period": 9,
              "value": 67
            },
            {
              "period": 10,
              "value": 67
            },
            {
              "period": 11,
              "value": 67
            },
            {
              "period": 12,
              "value": 67
            },
            {
              "period": 13,
              "value": 67
            },
            {
              "period": 14,
              "value": 67
            },
            {
              "period": 15,
              "value": 67
            },
            {
              "period": 16,
              "value": 67
            },
            {
              "period": 17,
              "value": 67
            },
            {
              "period": 18,
              "value": 67
            },
            {
              "period": 19,
              "value": 67
            },
            {
              "period": 20,
              "value": 67
            },
            {
              "period": 21,
              "value": 67
            },
            {
              "period": 22,
              "value": 67
            },
            {
              "period": 23,
              "value": 67
            },
            {
              "period": 24,
              "value": 67
            }
          ]
        }
      ]
    },
    {
      "categoryName": "AGC MW Máx",
      "details": [
        {
          "recommendationId": "66a5a3de-5e62-4fde-88e2-974a0c83516e",
          "recommendationDetailId": "079239ae-acf0-4976-a7b6-56b6fb5c2250",
          "description": "Tensión Mínima Requerida en Ternera Cap 1 66",
          "parameterString": "T,Min",
          "category": "TENSIONES",
          "piFormula": "('TERNER:66:ZARAGO1:U:MvMoment')",
          "consignmentConsecutives": [
            "C0190127",
            "C0189697"
          ],
          "consignments": [
            {
              "consecutive": "C0190127",
              "elementName": "BL1 EL BOSQUE - BOLIVAR (CARTAGENA) 220 kV",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            },
            {
              "consecutive": "C0189697",
              "elementName": "BOLIVAR (CARTAGENA) – EL BOSQUE 1 220 kV ",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            },
            {
              "consecutive": "C0190126",
              "elementName": "BL1 BOLIVAR (CARTAGENA) A EL BOSQUE  220 kV",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": true
            }
          ],
          "values": [
            {
              "period": 1,
              "value": 125
            },
            {
              "period": 2,
              "value": 125
            },
            {
              "period": 3,
              "value": 125
            },
            {
              "period": 4,
              "value": 125
            },
            {
              "period": 5,
              "value": 125
            },
            {
              "period": 6,
              "value": 125
            },
            {
              "period": 7,
              "value": 125
            },
            {
              "period": 8,
              "value": 125
            },
            {
              "period": 9,
              "value": 67
            },
            {
              "period": 10,
              "value": 67
            },
            {
              "period": 11,
              "value": 67
            },
            {
              "period": 12,
              "value": 67
            },
            {
              "period": 13,
              "value": 67
            },
            {
              "period": 14,
              "value": 67
            },
            {
              "period": 15,
              "value": 67
            },
            {
              "period": 16,
              "value": 67
            },
            {
              "period": 17,
              "value": 67
            },
            {
              "period": 18,
              "value": 67
            },
            {
              "period": 19,
              "value": 67
            },
            {
              "period": 20,
              "value": 67
            },
            {
              "period": 21,
              "value": 67
            },
            {
              "period": 22,
              "value": 67
            },
            {
              "period": 23,
              "value": 67
            },
            {
              "period": 24,
              "value": 67
            }
          ]
        }
      ]
    },
    {
      "categoryName": "TRASLADO DE CARGA - DEMANDA NO ANTENDIDA  (MW)",
      "details": [
        {
          "recommendationId": "66a5a3de-5e62-4fde-88e2-974a0c83516e",
          "recommendationDetailId": "079239ae-acf0-4976-a7b6-56b6fb5c2250",
          "description": "Tensión Mínima Requerida en Ternera Cap 1 66",
          "parameterString": "T,Min",
          "category": "TENSIONES",
          "piFormula": "('TERNER:66:ZARAGO1:U:MvMoment')",
          "consignmentConsecutives": [
            "C0190127",
            "C0189697"
          ],
          "consignments": [
            {
              "consecutive": "C0190127",
              "elementName": "BL1 EL BOSQUE - BOLIVAR (CARTAGENA) 220 kV",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            },
            {
              "consecutive": "C0189697",
              "elementName": "BOLIVAR (CARTAGENA) – EL BOSQUE 1 220 kV ",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            },
            {
              "consecutive": "C0190126",
              "elementName": "BL1 BOLIVAR (CARTAGENA) A EL BOSQUE  220 kV",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": true
            }
          ],
          "values": [
            {
              "period": 1,
              "value": 125
            },
            {
              "period": 2,
              "value": 125
            },
            {
              "period": 3,
              "value": 125
            },
            {
              "period": 4,
              "value": 125
            },
            {
              "period": 5,
              "value": 125
            },
            {
              "period": 6,
              "value": 125
            },
            {
              "period": 7,
              "value": 125
            },
            {
              "period": 8,
              "value": 125
            },
            {
              "period": 9,
              "value": 67
            },
            {
              "period": 10,
              "value": 67
            },
            {
              "period": 11,
              "value": 67
            },
            {
              "period": 12,
              "value": 67
            },
            {
              "period": 13,
              "value": 67
            },
            {
              "period": 14,
              "value": 67
            },
            {
              "period": 15,
              "value": 67
            },
            {
              "period": 16,
              "value": 67
            },
            {
              "period": 17,
              "value": 67
            },
            {
              "period": 18,
              "value": 67
            },
            {
              "period": 19,
              "value": 67
            },
            {
              "period": 20,
              "value": 67
            },
            {
              "period": 21,
              "value": 67
            },
            {
              "period": 22,
              "value": 67
            },
            {
              "period": 23,
              "value": 67
            },
            {
              "period": 24,
              "value": 67
            }
          ]
        }
      ]
    },
    {
      "categoryName": "DEMANDAS NO ATENDIDAS (MW)",
      "details": [
        {
          "recommendationId": "66a5a3de-5e62-4fde-88e2-974a0c83516e",
          "recommendationDetailId": "079239ae-acf0-4976-a7b6-56b6fb5c2250",
          "description": "Tensión Mínima Requerida en Ternera Cap 1 66",
          "parameterString": "T,Min",
          "category": "TENSIONES",
          "piFormula": "('TERNER:66:ZARAGO1:U:MvMoment')",
          "consignmentConsecutives": [
            "C0190127",
            "C0189697"
          ],
          "consignments": [
            {
              "consecutive": "C0190127",
              "elementName": "BL1 EL BOSQUE - BOLIVAR (CARTAGENA) 220 kV",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            },
            {
              "consecutive": "C0189697",
              "elementName": "BOLIVAR (CARTAGENA) – EL BOSQUE 1 220 kV ",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            },
            {
              "consecutive": "C0190126",
              "elementName": "BL1 BOLIVAR (CARTAGENA) A EL BOSQUE  220 kV",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": true
            }
          ],
          "values": [
            {
              "period": 1,
              "value": 125
            },
            {
              "period": 2,
              "value": 125
            },
            {
              "period": 3,
              "value": 125
            },
            {
              "period": 4,
              "value": 125
            },
            {
              "period": 5,
              "value": 125
            },
            {
              "period": 6,
              "value": 125
            },
            {
              "period": 7,
              "value": 125
            },
            {
              "period": 8,
              "value": 125
            },
            {
              "period": 9,
              "value": 67
            },
            {
              "period": 10,
              "value": 67
            },
            {
              "period": 11,
              "value": 67
            },
            {
              "period": 12,
              "value": 67
            },
            {
              "period": 13,
              "value": 67
            },
            {
              "period": 14,
              "value": 67
            },
            {
              "period": 15,
              "value": 67
            },
            {
              "period": 16,
              "value": 67
            },
            {
              "period": 17,
              "value": 67
            },
            {
              "period": 18,
              "value": 67
            },
            {
              "period": 19,
              "value": 67
            },
            {
              "period": 20,
              "value": 67
            },
            {
              "period": 21,
              "value": 67
            },
            {
              "period": 22,
              "value": 67
            },
            {
              "period": 23,
              "value": 67
            },
            {
              "period": 24,
              "value": 67
            }
          ]
        }
      ]
    },
    {
      "categoryName": "RECONFIGURACIONES",
      "details": [
        {
          "recommendationId": "66a5a3de-5e62-4fde-88e2-974a0c83516e",
          "recommendationDetailId": "079239ae-acf0-4976-a7b6-56b6fb5c2250",
          "description": "Tensión Mínima Requerida en Ternera Cap 1 66",
          "parameterString": "T,Min",
          "category": "TENSIONES",
          "piFormula": "('TERNER:66:ZARAGO1:U:MvMoment')",
          "consignmentConsecutives": [
            "C0190127",
            "C0189697"
          ],
          "consignments": [
            {
              "consecutive": "C0190127",
              "elementName": "BL1 EL BOSQUE - BOLIVAR (CARTAGENA) 220 kV",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            },
            {
              "consecutive": "C0189697",
              "elementName": "BOLIVAR (CARTAGENA) – EL BOSQUE 1 220 kV ",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            },
            {
              "consecutive": "C0190126",
              "elementName": "BL1 BOLIVAR (CARTAGENA) A EL BOSQUE  220 kV",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": true
            }
          ],
          "values": [
            {
              "period": 1,
              "value": 125
            },
            {
              "period": 2,
              "value": 125
            },
            {
              "period": 3,
              "value": 125
            },
            {
              "period": 4,
              "value": 125
            },
            {
              "period": 5,
              "value": 125
            },
            {
              "period": 6,
              "value": 125
            },
            {
              "period": 7,
              "value": 125
            },
            {
              "period": 8,
              "value": 125
            },
            {
              "period": 9,
              "value": 67
            },
            {
              "period": 10,
              "value": 67
            },
            {
              "period": 11,
              "value": 67
            },
            {
              "period": 12,
              "value": 67
            },
            {
              "period": 13,
              "value": 67
            },
            {
              "period": 14,
              "value": 67
            },
            {
              "period": 15,
              "value": 67
            },
            {
              "period": 16,
              "value": 67
            },
            {
              "period": 17,
              "value": 67
            },
            {
              "period": 18,
              "value": 67
            },
            {
              "period": 19,
              "value": 67
            },
            {
              "period": 20,
              "value": 67
            },
            {
              "period": 21,
              "value": 67
            },
            {
              "period": 22,
              "value": 67
            },
            {
              "period": 23,
              "value": 67
            },
            {
              "period": 24,
              "value": 67
            }
          ]
        }
      ]
    },
    {
      "categoryName": "DESCONEXION PREVENTIVA DE DEMANDA (MW)",
      "details": [
        {
          "recommendationId": "66a5a3de-5e62-4fde-88e2-974a0c83516e",
          "recommendationDetailId": "079239ae-acf0-4976-a7b6-56b6fb5c2250",
          "description": "Tensión Mínima Requerida en Ternera Cap 1 66",
          "parameterString": "T,Min",
          "category": "TENSIONES",
          "piFormula": "('TERNER:66:ZARAGO1:U:MvMoment')",
          "consignmentConsecutives": [
            "C0190127",
            "C0189697"
          ],
          "consignments": [
            {
              "consecutive": "C0190127",
              "elementName": "BL1 EL BOSQUE - BOLIVAR (CARTAGENA) 220 kV",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            },
            {
              "consecutive": "C0189697",
              "elementName": "BOLIVAR (CARTAGENA) – EL BOSQUE 1 220 kV ",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": false
            },
            {
              "consecutive": "C0190126",
              "elementName": "BL1 BOLIVAR (CARTAGENA) A EL BOSQUE  220 kV",
              "periods": "1 al 24",
              "causalIdentification": "STN",
              "deleted": true
            }
          ],
          "values": [
            {
              "period": 1,
              "value": 125
            },
            {
              "period": 2,
              "value": 125
            },
            {
              "period": 3,
              "value": 125
            },
            {
              "period": 4,
              "value": 125
            },
            {
              "period": 5,
              "value": 125
            },
            {
              "period": 6,
              "value": 125
            },
            {
              "period": 7,
              "value": 125
            },
            {
              "period": 8,
              "value": 125
            },
            {
              "period": 9,
              "value": 67
            },
            {
              "period": 10,
              "value": 67
            },
            {
              "period": 11,
              "value": 67
            },
            {
              "period": 12,
              "value": 67
            },
            {
              "period": 13,
              "value": 67
            },
            {
              "period": 14,
              "value": 67
            },
            {
              "period": 15,
              "value": 67
            },
            {
              "period": 16,
              "value": 67
            },
            {
              "period": 17,
              "value": 67
            },
            {
              "period": 18,
              "value": 67
            },
            {
              "period": 19,
              "value": 67
            },
            {
              "period": 20,
              "value": 67
            },
            {
              "period": 21,
              "value": 67
            },
            {
              "period": 22,
              "value": 67
            },
            {
              "period": 23,
              "value": 67
            },
            {
              "period": 24,
              "value": 67
            }
          ]
        }
      ]
    },
  ]
}