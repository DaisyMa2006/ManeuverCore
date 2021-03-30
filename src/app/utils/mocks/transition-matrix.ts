export const getDependenciesMatrix: Array<any> = JSON.parse(`[
    {
        "id": "02d77d81-bd58-483d-c98d-08d7435a4046",
        "typeOriginId": "8ca5131a-b1c1-4365-b0cf-0b511930e0d8",
        "typeTargetId": "e40cd6ed-50a4-4163-9a51-77f67d67ef47",
        "dependencyGroupId": "a775b0e8-2ebe-4853-b0c7-cf1d17220dee",
        "typeOrigin": {
        "id": "8ca5131a-b1c1-4365-b0cf-0b511930e0d8",
        "type": null,
        "typeId": "e0f66166-36fb-48c0-a264-6b1b2f0c4dfe",
        "value": "Aterrizar Equipo",
        "description": "Aterrizar Equipo",
        "order": 4,
        "disabled": false
        },
        "typeTarget": {
        "id": "e40cd6ed-50a4-4163-9a51-77f67d67ef47",
        "type": null,
        "typeId": "e0f66166-36fb-48c0-a264-6b1b2f0c4dfe",
        "value": "Levantar Tierra",
        "description": "Levantar Tierra",
        "order": 19,
        "disabled": false
        },
        "dependencyGroup": {
        "id": "a775b0e8-2ebe-4853-b0c7-cf1d17220dee",
        "type": null,
        "typeId": "b9e01790-5d34-49ad-a411-aaf046acbc05",
        "value": "Matriz Maniobras 2",
        "description": "Matriz de Transición 2 para Acciones de Flujo de Maniobras",
        "order": 2,
        "disabled": false
        }
    },
    {
        "id": "83408005-ccab-4903-2d8f-08d809907f3a",
        "typeOriginId": "df866346-4a16-4aa9-86f9-2f83c8599ca7",
        "typeTargetId": "f1871341-78e5-40e0-b3ae-ac80c2c32916",
        "dependencyGroupId": "a775b0e8-2ebe-4853-b0c7-cf1d17220dee",
        "typeOrigin": {
        "id": "df866346-4a16-4aa9-86f9-2f83c8599ca7",
        "type": null,
        "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
        "value": "Cerrar",
        "description": "Cerrar",
        "order": 16,
        "disabled": false
        },
        "typeTarget": {
        "id": "f1871341-78e5-40e0-b3ae-ac80c2c32916",
        "type": null,
        "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
        "value": "Abrir",
        "description": "Abrir",
        "order": 1,
        "disabled": false
        },
        "dependencyGroup": {
        "id": "a775b0e8-2ebe-4853-b0c7-cf1d17220dee",
        "type": null,
        "typeId": "b9e01790-5d34-49ad-a411-aaf046acbc05",
        "value": "Matriz Maniobras 2",
        "description": "Matriz de Transición 2 para Acciones de Flujo de Maniobras",
        "order": 2,
        "disabled": false
        }
    },
    {
        "id": "13400747-c4b0-4b0a-8e02-08d81cf92a8d",
        "typeOriginId": "6a2b34a5-7690-4dc4-8d55-5d2e06d4ed62",
        "typeTargetId": "fe0e1fda-ec94-4690-be63-988f70cda139",
        "dependencyGroupId": "a775b0e8-2ebe-4853-b0c7-cf1d17220dee",
        "typeOrigin": {
        "id": "6a2b34a5-7690-4dc4-8d55-5d2e06d4ed62",
        "type": null,
        "typeId": "9df1d971-dbb3-4d25-8eaf-50aec928ef42",
        "value": "Bajar reactivos",
        "description": "Bajar reactivos [Bajar Q]",
        "order": 21,
        "disabled": false
        },
        "typeTarget": {
        "id": "fe0e1fda-ec94-4690-be63-988f70cda139",
        "type": null,
        "typeId": "e0f66166-36fb-48c0-a264-6b1b2f0c4dfe",
        "value": "Preparar Campo",
        "description": "Preparar Campo",
        "order": 18,
        "disabled": false
        },
        "dependencyGroup": {
        "id": "a775b0e8-2ebe-4853-b0c7-cf1d17220dee",
        "type": null,
        "typeId": "b9e01790-5d34-49ad-a411-aaf046acbc05",
        "value": "Matriz Maniobras 2",
        "description": "Matriz de Transición 2 para Acciones de Flujo de Maniobras",
        "order": 2,
        "disabled": false
        }
    },
    {
        "id": "b2f83826-aefa-493a-c98e-08d7435a4046",
        "typeOriginId": "e40cd6ed-50a4-4163-9a51-77f67d67ef47",
        "typeTargetId": "fe0e1fda-ec94-4690-be63-988f70cda139",
        "dependencyGroupId": "a775b0e8-2ebe-4853-b0c7-cf1d17220dee",
        "typeOrigin": {
        "id": "e40cd6ed-50a4-4163-9a51-77f67d67ef47",
        "type": null,
        "typeId": "e0f66166-36fb-48c0-a264-6b1b2f0c4dfe",
        "value": "Levantar Tierra",
        "description": "Levantar Tierra",
        "order": 19,
        "disabled": false
        },
        "typeTarget": {
        "id": "fe0e1fda-ec94-4690-be63-988f70cda139",
        "type": null,
        "typeId": "e0f66166-36fb-48c0-a264-6b1b2f0c4dfe",
        "value": "Preparar Campo",
        "description": "Preparar Campo",
        "order": 18,
        "disabled": false
        },
        "dependencyGroup": {
        "id": "a775b0e8-2ebe-4853-b0c7-cf1d17220dee",
        "type": null,
        "typeId": "b9e01790-5d34-49ad-a411-aaf046acbc05",
        "value": "Matriz Maniobras 2",
        "description": "Matriz de Transición 2 para Acciones de Flujo de Maniobras",
        "order": 2,
        "disabled": false
        }
    },
    {
        "id": "19f4a2be-22e0-40f4-c98b-08d7435a4046",
        "typeOriginId": "fe0e1fda-ec94-4690-be63-988f70cda139",
        "typeTargetId": "df866346-4a16-4aa9-86f9-2f83c8599ca7",
        "dependencyGroupId": "a775b0e8-2ebe-4853-b0c7-cf1d17220dee",
        "typeOrigin": {
        "id": "fe0e1fda-ec94-4690-be63-988f70cda139",
        "type": null,
        "typeId": "e0f66166-36fb-48c0-a264-6b1b2f0c4dfe",
        "value": "Preparar Campo",
        "description": "Preparar Campo",
        "order": 18,
        "disabled": false
        },
        "typeTarget": {
        "id": "df866346-4a16-4aa9-86f9-2f83c8599ca7",
        "type": null,
        "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
        "value": "Cerrar",
        "description": "Cerrar",
        "order": 16,
        "disabled": false
        },
        "dependencyGroup": {
        "id": "a775b0e8-2ebe-4853-b0c7-cf1d17220dee",
        "type": null,
        "typeId": "b9e01790-5d34-49ad-a411-aaf046acbc05",
        "value": "Matriz Maniobras 2",
        "description": "Matriz de Transición 2 para Acciones de Flujo de Maniobras",
        "order": 2,
        "disabled": false
        }
    },
    {
        "id": "adfb2f19-f7ee-4a1e-8e00-08d81cf92a8d",
        "typeOriginId": "f1871341-78e5-40e0-b3ae-ac80c2c32916",
        "typeTargetId": "8ca5131a-b1c1-4365-b0cf-0b511930e0d8",
        "dependencyGroupId": "a775b0e8-2ebe-4853-b0c7-cf1d17220dee",
        "typeOrigin": {
        "id": "f1871341-78e5-40e0-b3ae-ac80c2c32916",
        "type": null,
        "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
        "value": "Abrir",
        "description": "Abrir",
        "order": 1,
        "disabled": false
        },
        "typeTarget": {
        "id": "8ca5131a-b1c1-4365-b0cf-0b511930e0d8",
        "type": null,
        "typeId": "e0f66166-36fb-48c0-a264-6b1b2f0c4dfe",
        "value": "Aterrizar Equipo",
        "description": "Aterrizar Equipo",
        "order": 4,
        "disabled": false
        },
        "dependencyGroup": {
        "id": "a775b0e8-2ebe-4853-b0c7-cf1d17220dee",
        "type": null,
        "typeId": "b9e01790-5d34-49ad-a411-aaf046acbc05",
        "value": "Matriz Maniobras 2",
        "description": "Matriz de Transición 2 para Acciones de Flujo de Maniobras",
        "order": 2,
        "disabled": false
        }
    },
    {
        "id": "20ec2912-3ee8-400f-2d92-08d809907f3a",
        "typeOriginId": "f1871341-78e5-40e0-b3ae-ac80c2c32916",
        "typeTargetId": "df866346-4a16-4aa9-86f9-2f83c8599ca7",
        "dependencyGroupId": "a775b0e8-2ebe-4853-b0c7-cf1d17220dee",
        "typeOrigin": {
        "id": "f1871341-78e5-40e0-b3ae-ac80c2c32916",
        "type": null,
        "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
        "value": "Abrir",
        "description": "Abrir",
        "order": 1,
        "disabled": false
        },
        "typeTarget": {
        "id": "df866346-4a16-4aa9-86f9-2f83c8599ca7",
        "type": null,
        "typeId": "e8416b20-b71b-4025-b67a-375188f48353",
        "value": "Cerrar",
        "description": "Cerrar",
        "order": 16,
        "disabled": false
        },
        "dependencyGroup": {
        "id": "a775b0e8-2ebe-4853-b0c7-cf1d17220dee",
        "type": null,
        "typeId": "b9e01790-5d34-49ad-a411-aaf046acbc05",
        "value": "Matriz Maniobras 2",
        "description": "Matriz de Transición 2 para Acciones de Flujo de Maniobras",
        "order": 2,
        "disabled": false
        }
    }
]`);
