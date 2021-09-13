import {Injectable} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { SioMenuModel } from '../shared/model/sio-menu.model';
declare var require: any
var $ = require('jquery');

@Injectable()
export class AuthenticationService {

    constructor(
        private route: ActivatedRoute,
        private router: Router,
    ) {
    }

    logout(): void {
        localStorage.clear();
        this.router.navigate(['/']);
    }

    user() {
        if (!localStorage.getItem('user')) {
            return null;
        }
        const user = JSON.parse(atob(localStorage.getItem('user')));
        return (localStorage.getItem('user')) ? user : null;
    }

    check(): boolean {
        return localStorage.getItem('user') ? true : false;
    }

    hasUserPermissions(permission) {
        const user = this.user();
        if (!user || !user['permissions']) {
            return false;
        }
        let boolPermission = user['permissions'].filter(item => item.titulo == permission);
        return (boolPermission && boolPermission.length > 0) ? true : false;
    }

    
    hasUserRoles(role) {
        const user = this.user() as any;
        const index = user != null ?  user.roles.indexOf(role) : -1;
        return (index === -1) ? false : true;
    }

    objectPermissions(){
        let  environmentObject = Object.values(environment.permissions);
        let validated = [];
        environmentObject.forEach(valid => {
            let environmenTemp = valid.split(' ').join('_');
            validated[environmenTemp] =  this.hasUserPermissions(valid);
        })
        return validated;
      }
    // Get list of visible sidebar's items 
    public getItemVisible(data: SioMenuModel[]): any[] {
        // Hide elements by visibility
        var nodesVisibles = [];
        if (data != undefined && data != null && data.length > 0) {
            for (let index = 0; index < data.length; index++) {
                const element = data[index];
                if (element.permission != null) {
                    if (this.hasUserPermissions(element.permission)) {
                        nodesVisibles.push(element);
                    }
                } else {
                    nodesVisibles.push(element);
                }
            }
        }
        return nodesVisibles;
    }
    islogged(){
        return JSON.parse(localStorage.getItem("islogged"));
    }

    login(){
        localStorage.setItem("islogged","true");
    }
    token(): string {
        if (!localStorage.getItem('token')) {
            return null;
        }
        const token = localStorage.getItem('token');
        return (localStorage.getItem('token')) ? token : null;
    }
}
