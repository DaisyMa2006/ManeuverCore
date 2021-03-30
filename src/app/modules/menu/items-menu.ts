
import { SioMenuModel } from "src/app/shared/model/sio-menu.model";
import { environment } from "src/environments/environment";
import { assetUrl } from "src/single-spa/asset-url";

export const SioMttoMenu = [
    new SioMenuModel ({
        id: '1',
        name: "Inicio",
        image: assetUrl('img/iconos/ico_side_bar.svg'),
        givePermission: true,
        permission: null,
        path: "/",
        icon: "fa sio-icon",

    }),
    new SioMenuModel({
        id: '2',
        name: 'Dashboard',
        path: "/dashboard",
        icon: "fa sio-icon",
        image: assetUrl('img/iconos/ico-dashboard.svg'),
        givePermission: true
    }),
    new SioMenuModel({
        id: '3',
        name: 'Control de ejecuciones',
        path: "/maneuvers",
        icon: "fa sio-icon",
        image: assetUrl('img/iconos/ico-control_ejecuciones.svg'),
        givePermission: environment.permissions.VER_MODULO_CONTROL_DE_EJECUCIONES
    }),
    new SioMenuModel({
        id: '4',
        name: 'Eventos y maniobras',
        path: "/events-maneuvers",
        icon: "fa sio-icon",
        image: assetUrl('img/iconos/ico-eventos.svg'),
        givePermission: environment.permissions.VER_MODULO_EVENTOS
    }),
    new SioMenuModel({
        id: '5',
        name: 'Control de voltaje',
        path: "/voltage/N",
        icon: "fa sio-icon",
        image: assetUrl('img/iconos/ico-control-de-voltage.svg'),
        givePermission: environment.permissions.VER_MODULO_CONTROL_VOLTAJE
    }),
    new SioMenuModel({
        id: '6',
        name: 'Información operativa',
        path: "/maneuvers-actions",
        icon: "fa sio-icon",
        image: assetUrl('img/iconos/ico-informacion-operativa.svg'),
        givePermission: true
    }),
    new SioMenuModel({
        id: '7',
        name: 'Recomendaciones electricas',
        path: "/recele-reports",
        icon: "fa sio-icon",
        image: assetUrl('img/iconos/ico-recomendaciones-electricas.svg'),
        givePermission: true
    }),

    new SioMenuModel({
        id: '11',
        name: 'Generación',
        path: "/",
        icon: "fa sio-icon",
        image: assetUrl('img/iconos/ico-generacion.svg'),
        givePermission: true
    }),
    new SioMenuModel({
        id: '8',
        name: 'Maniobras típicas',
        path: "/typical-flows",
        icon: "fa sio-icon",
        image: assetUrl('img/iconos/ico-maniobras-tipicas.svg'),
        givePermission: true
    }),
    new SioMenuModel({
        id: '9',
        name: 'Listas maestras',
        path: "/master-list",
        icon: "fa sio-icon",
        image: assetUrl('img/iconos/ico-lista-maestras.svg'),
        givePermission: true
    }),
    new SioMenuModel({
        id: '10',
        name: 'Matrices de transición',
        path: "/create-matrix",
        icon: "fa sio-icon",
        image: assetUrl('img/iconos/ico-matrices-de-transicion.svg'),
        givePermission: true
    })
];