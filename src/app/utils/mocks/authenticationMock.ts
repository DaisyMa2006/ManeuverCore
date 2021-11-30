import { Injectable } from '@angular/core';
import { environment } from '@environments/environment';
import { existPermission, getUser, permissionByUserList } from '@sio/utility-auth';

@Injectable()
export class AuthenticationMock {

    user(): object {
        return {
            roles: [
                "SIO_Administrador_XM"
            ]
        };
    }

    hasUserPermissions(permission): boolean {
        return true;
    }

    hasUserRoles(role): boolean {
        return true;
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
}
