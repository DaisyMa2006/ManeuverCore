
export class receleDashboardMock {
  loadReceleRecomendationsPiMock() {
    return recomendationsPi;
  }

  loadRecommendationsForDayMock() {
    return recommendationsForDayMock;
  }
}

const recomendationsPi: Array<any> = JSON.parse(`
[
  {
    "description": "Tensión Mínima Requerida en Jamondino 230 Barra1",
    "error": null,
    "isOk": true,
    "period": 16,
    "piValue": "10",
    "consignmentConsecutives": [
      "C0092806",
      "C004"
    ]
  },
  {
    "description": "Primavera 230/500 ",
    "error": null,
    "isOk": false,
    "period": 16,
    "piValue": "232",
    "consignmentConsecutives": [
      "C002",
      "C0092806"
    ]
  },
  {
    "description": "Primavera 230/500 ",
    "error": "Error: error en formula de Pi",
    "isOk": null,
    "period": 16,
    "piValue": null,
    "consignmentConsecutives": [
      "C003",
      "C0092806"
    ]
  }
]
`)

const recommendationsForDayMock: Array<any> = JSON.parse(`
[
  {
    "id": "d77d0790-cdfb-4c14-83c8-f148a1c13272",
    "date": "2020-12-29T00:00:00",
    "consecutiveByDate": 2,
    "asociation": "MANTENIMIENTOS",
    "showNextPeriodValues": false,
    "categories": [
      {
        "name": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
        "values": [
          {
            "consignmentConsecutives": [
              "C0188269"
            ],
            "description": "Yumbo - San Luis 1 115 / Yumbo - San Luis 2 115",
            "period": 10,
            "value": 200,
            "finishCurrentPeriod": false,
            "startNextPeriod": false
          },
          {
            "consignmentConsecutives": [
              "C0188270"
            ],
            "description": "Yumbo - San Luis 1 115 / Yumbo - San Luis 2 115",
            "period": 10,
            "value": 200.20,
            "finishCurrentPeriod": false,
            "startNextPeriod": false
          },
          {
            "consignmentConsecutives": [
              "C0188268"
            ],
            "description": "Yumbo 1 230/115 + Yumbo 3 230/115 + Yumbo - Pance 1 220 / Yumbo 4 230/115 (2)",
            "period": 10,
            "value": 200,
            "finishCurrentPeriod": false,
            "startNextPeriod": false
          }
        ]
      },
      {
        "name": "TENSIONES",
        "values": [
          {
            "consignmentConsecutives": [
              "C0188366"
            ],
            "description": "Tensión Mínima Requerida en San Bernardino 220",
            "period": 10,
            "value": 233,
            "finishCurrentPeriod": false,
            "startNextPeriod": false
          },
          {
            "consignmentConsecutives": [
              "C0188366"
            ],
            "description": "Tensión Mínima Requerida en Jamondino 230 Barra1",
            "period": 10,
            "value": 235,
            "finishCurrentPeriod": false,
            "startNextPeriod": false
          },
          {
            "consignmentConsecutives": [
              "C0188269"
            ],
            "description": "Tensión Mínima Requerida en Jamondino 230 Barra1",
            "period": 10,
            "value": 235,
            "finishCurrentPeriod": false,
            "startNextPeriod": false
          }
        ]
      },
      {
        "name": "PLANTA /  MW / UNIDADES",
        "values": [
          {
            "consignmentConsecutives": [
              "C0188269"
            ],
            "description": "Unidades equivalentes en (ALBAN + SALVAJINA + Calima 1-4 + TERMOCALI + TERMOVALLE)",
            "period": 10,
            "value": 1,
            "finishCurrentPeriod": false,
            "startNextPeriod": false
          },
          {
            "consignmentConsecutives": [
              "C0188366"
            ],
            "description": "Unidades en (BETANIA + QUIMBO)",
            "period": 10,
            "value": 1,
            "finishCurrentPeriod": false,
            "startNextPeriod": false
          },
          {
            "consignmentConsecutives": [
              "C0188270"
            ],
            "description": "Unidades equivalentes en (ALBAN + SALVAJINA + Calima 1-4 + TERMOCALI + TERMOVALLE)",
            "period": 10,
            "value": 1,
            "finishCurrentPeriod": false,
            "startNextPeriod": false
          }
        ]
      },
      {
        "name": "RECONFIGURACIONES",
        "values": [
          {
            "consignmentConsecutives": [
              "C0188269"
            ],
            "description": "Unidades equivalentes en (ALBAN + SALVAJINA + Calima 1-4 + TERMOCALI + TERMOVALLE)",
            "period": 1,
            "value": 1,
            "finishCurrentPeriod": false,
            "startNextPeriod": false
          },
          {
            "consignmentConsecutives": [
              "C0188366"
            ],
            "description": "Unidades en (BETANIA + QUIMBO)",
            "period": 1,
            "value": 1,
            "finishCurrentPeriod": false,
            "startNextPeriod": false
          },
          {
            "consignmentConsecutives": [
              "C0188270"
            ],
            "description": "Unidades equivalentes en (ALBAN + SALVAJINA + Calima 1-4 + TERMOCALI + TERMOVALLE)",
            "period": 1,
            "value": 1,
            "finishCurrentPeriod": false,
            "startNextPeriod": false
          }
        ]
      }
    ]
  },
  {
    "id": "1ec07824-3c28-4ea5-9c08-8e23a5c34e07",
    "date": "2020-12-29T00:00:00",
    "consecutiveByDate": 3,
    "asociation": "MANTENIMIENTOS",
    "showNextPeriodValues": false,
    "categories": [
      {
        "name": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
        "values": [
          {
            "consignmentConsecutives": [
              "C0187531"
            ],
            "description": "San Marcos - Buga 1 115 / San Marcos - Buga 2 115",
            "period": 10,
            "value": 110,
            "finishCurrentPeriod": false,
            "startNextPeriod": false
          },
          {
            "consignmentConsecutives": [
              "C0187531"
            ],
            "description": "Comp Serie 1 - Yumbo 2 230 / San Marcos 500/230",
            "period": 10,
            "value": 430,
            "finishCurrentPeriod": false,
            "startNextPeriod": false
          },
          {
            "consignmentConsecutives": [
              "C0187531"
            ],
            "description": "Guachal - Yumbo 1 115 / Guachal - Yumbo 2 115",
            "period": 10,
            "value": 220,
            "finishCurrentPeriod": false,
            "startNextPeriod": false
          }
        ]
      },
      {
        "name": "TENSIONES",
        "values": [
          {
            "consignmentConsecutives": [
              "C0187531"
            ],
            "description": "Tensión Mínima Requerida en Cartago 115",
            "period": 10,
            "value": 117,
            "finishCurrentPeriod": false,
            "startNextPeriod": false
          },
          {
            "consignmentConsecutives": [
              "C0187531"
            ],
            "description": "Tensión Mínima Requerida en San Marcos 115 Barra 1",
            "period": 10,
            "value": 117,
            "finishCurrentPeriod": false,
            "startNextPeriod": false
          },
          {
            "consignmentConsecutives": [
              "C0188857"
            ],
            "description": "Tensión Mínima Requerida en San Marcos 115 Barra 1",
            "period": 10,
            "value": 117,
            "finishCurrentPeriod": false,
            "startNextPeriod": false
          }
        ]
      }
    ]
  },
  {
    "id": "42ec753d-8074-4b09-ac44-d9e09df2fc61",
    "date": "2020-12-29T00:00:00",
    "consecutiveByDate": 14,
    "asociation": "CORTES COPADOS",
    "showNextPeriodValues": false,
    "categories": [
      {
        "name": "PLANTA /  MW / UNIDADES",
        "values": [
          {
            "consignmentConsecutives": [
              "C0000001"
            ],
            "description": "MW Máx (TEBSA)",
            "period": 10,
            "value": 623,
            "finishCurrentPeriod": false,
            "startNextPeriod": false
          },
          {
            "consignmentConsecutives": [
              "C0000001"
            ],
            "description": "MW Máx (Tebsa Gas 110)",
            "period": 10,
            "value": 110,
            "finishCurrentPeriod": false,
            "startNextPeriod": false
          }
        ]
      },
      {
        "name": "CORTES  /   LIMITES DE INTERCAMBIO Y CORTES (MW)",
        "values": [
          {
            "consignmentConsecutives": [
              "C0000001"
            ],
            "description": "Chinu - Since 1 110",
            "period": 10,
            "value": 72,
            "finishCurrentPeriod": false,
            "startNextPeriod": false
          },
          {
            "consignmentConsecutives": [
              "C0000001"
            ],
            "description": "Termoflores II - Oasis 1 110 / Termoflores I - Oasis 1 110",
            "period": 10,
            "value": 150,
            "finishCurrentPeriod": false,
            "startNextPeriod": false
          },
          {
            "consignmentConsecutives": [
              "C0000001"
            ],
            "description": "Primavera - Bacata 1 500 T1",
            "period": 10,
            "value": 600,
            "finishCurrentPeriod": false,
            "startNextPeriod": false
          },
          {
            "consignmentConsecutives": [
              "C0000001"
            ],
            "description": "Betania - Sur 115 / Betania - Seboruco 115",
            "period": 10,
            "value": 115,
            "finishCurrentPeriod": false,
            "startNextPeriod": false
          }
        ]
      }
    ]
  }
]
`)


