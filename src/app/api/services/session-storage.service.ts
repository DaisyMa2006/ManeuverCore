import {Injectable} from '@angular/core'

@Injectable()
export class SessionStorageService{

    constructor(){}

    setItem(key: string, value: any){
        sessionStorage.setItem(key, value);
    }

    getItem(key):any {
        return sessionStorage.getItem(key);
    }

    removeItem(key:string){
        sessionStorage.removeItem(key);
    }
}