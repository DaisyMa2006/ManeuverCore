import { environment } from "src/environments/environment";

export class objectPermissionsMock{
    loadPermissions() {
        let  environmentObject = Object.values(environment.permissions);
        let validated = [];
        environmentObject.forEach(valid => {
            let environmenTemp = valid.split(' ').join('_');
            validated[environmenTemp] =  false;
        })
        return validated;
    }
}
