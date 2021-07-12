export class AdditionalFieldsModalsMocks {
    loadSettledMock(){
       return settledMocks;
    }

    loadConsignmentsMock(){
        return consignmentsMock;
     }
 }

 const consignmentsMock: Array<any> = [
     {
        'id': 'C0017829',
        'element': {
        "elementId": "Beq0376",
        "elementType": "BarraEquivalente",
        "id": "Beq0376",
        "name": "BARRA CHIVOR 230 KV"
        },
        'maintenanceOrigin': 'Normal',
        'actualStatusId': 'EnEjecucion',
        'scheduledStartDate': '2020-10-21T17:38:51',
        'scheduledEndDate': '2020-10-29T12:38:51'
     },
     {
        'id': 'C0014572',
        'element': {
        "elementId": "Beq0376",
        "elementType": "BarraEquivalente",
        "id": "Beq0376",
        "name": "BARRA CHIVOR 230 KV"
        },
        'maintenanceOrigin': 'Normal',
        'actualStatusId': 'EnEjecucion',
        'scheduledStartDate': '2020-10-27T10:38:51',
        'scheduledEndDate': '2020-10-29T12:38:51'
     },
     {
        'id': 'C0015621',
        'element': {
        "elementId": "Beq0376",
        "elementType": "BarraEquivalente",
        "id": "Beq0376",
        "name": "BARRA CHIVOR 230 KV"
        },
        'maintenanceOrigin': 'Normal',
        'actualStatusId': 'EnEjecucion',
        'scheduledStartDate': '2020-10-10T20:38:51',
        'scheduledEndDate': '2020-10-29T12:38:51'
     },
     {
        'id': 'C0020772',
        'element': {
        "elementId": "Beq0376",
        "elementType": "BarraEquivalente",
        "id": "Beq0376",
        "name": "BARRA CHIVOR 230 KV"
        },
        'maintenanceOrigin': 'Normal',
        'actualStatusId': 'EnEjecucion',
        'scheduledStartDate': '2020-10-10T22:38:51',
        'scheduledEndDate': '2020-10-29T12:38:51'
     },
     {
        'id': 'C0019932',
        'element': {
        "elementId": "Beq0376",
        "elementType": "BarraEquivalente",
        "id": "Beq0376",
        "name": "BARRA CHIVOR 230 KV"
        },
        'maintenanceOrigin': 'Normal',
        'actualStatusId': 'EnEjecucion',
        'scheduledStartDate': '2020-10-24T11:38:51',
        'scheduledEndDate': '2020-10-29T12:38:51'
     }
 ]

 const settledMocks: Array<any> = [
    {
        'date': '2020-10-21T17:38:51',
        'number': '202044020001',
        'companyName': 'EMCALI - EMPRESAS MUNICIPALES DE CALI',
        'subject': 'SOLICITUD AUTORIZACION DE DATOS PERSONALES'
    },
    {
        'date': '2020-10-27T10:38:51',
        'number': '202044020002',
        'companyName': 'EMCALI - EMPRESAS MUNICIPALES DE CALI',
        'subject': 'SOLICITUD AUTORIZACION DE DATOS PERSONALES'
    },
    {
        'date': '2020-10-10T20:38:51',
        'number': '202044020003',
        'companyName': 'EMCALI - EMPRESAS MUNICIPALES DE CALI',
        'subject': 'SOLICITUD AUTORIZACION DE DATOS PERSONALES'
    },
    {
        'date': '2020-10-10T22:38:51',
        'number': '202044020004',
        'companyName': 'EMCALI - EMPRESAS MUNICIPALES DE CALI',
        'subject': 'SOLICITUD AUTORIZACION DE DATOS PERSONALES'
    },
    {
        'date': '2020-10-24T11:38:51',
        'number': '202044020005',
        'companyName': 'EMCALI - EMPRESAS MUNICIPALES DE CALI',
        'subject': 'SOLICITUD AUTORIZACION DE DATOS PERSONALES'
    },
    
];