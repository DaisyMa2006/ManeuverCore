import { Injectable } from '@angular/core';
import { environment } from '@environments/environment';
import { existPermission, getUser, permissionByUserList } from '@sio/utility-auth';

@Injectable()
export class AuthenticationService {

    user() : object {
        return getUser();
    }

    hasUserPermissions(permission):boolean {
        return existPermission(permission);
    }

    hasUserRoles(role): boolean {
        const user = this.user() as any;
        const index = user != null ? user.roles.indexOf(role) : -1;
        return (index === -1) ? false : true;
    }

    objectPermissions(): any[] {
        let environmentObject = Object.values(environment.permissions);
        let validated = [];
        environmentObject.forEach(valid => {
            let environmenTemp = valid.split(' ').join('_');
            validated[environmenTemp] = this.hasUserPermissions(valid);
        })
        return validated;
    }
    token(): string {
        if (!localStorage.getItem('token')) {
            return null;
        }
        const token = localStorage.getItem('token');
        return (localStorage.getItem('token')) ? token : null;
    }
}
