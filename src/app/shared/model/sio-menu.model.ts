export class SioMenuModel {
    id: string;
    name: string;
    path: string;
    icon: string;
    image: string = '';
    pid: string = '';
    permission: any;
    givePermission: boolean = false;
    hasChild: boolean = false;

    constructor(data: any) {
        this.id = data.id;
        this.name = data.name;
        this.path = data.path;
        this.pid = data.pid;
        this.icon = data.icon;
        this.image = data.image;
        this.hasChild = data.hasChild;
        this.permission = data.permission;
        this.givePermission = data.givePermission;
    }
}
