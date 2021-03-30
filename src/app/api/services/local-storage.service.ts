import {Injectable} from '@angular/core'

@Injectable()
export class LocalStorageService{

    constructor(){}

    getMatrixIds():Array<any>{
        return JSON.parse(localStorage.getItem('matrixIds'));
    }

    setMatrixIds(ids){
        localStorage.setItem('matrixIds',JSON.stringify(ids));
    }

    removeMatrixIds(){
        localStorage.removeItem('matrixIds');
    }

    getAsociatedElements():Array<any>{
        return JSON.parse(localStorage.getItem('asociatedElements'));
    }

    setAsociatedElements(elements){
        localStorage.setItem('asociatedElements',JSON.stringify(elements));
    }

    removeAsociatedElements(){
        localStorage.removeItem('asociatedElements');
    }
}