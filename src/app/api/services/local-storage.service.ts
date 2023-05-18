import {Injectable} from '@angular/core';
import Utils from '@utils/utils';
import * as moment from 'moment';

@Injectable()
export class LocalStorageService{

    private utils = new Utils();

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
    create(localItemName, object) {
        localStorage.setItem(localItemName, JSON.stringify(object));
    }
    delete(localItemName) {
        localStorage.removeItem(localItemName);
    }
    read(localItemName) {
        return JSON.parse(localStorage.getItem(localItemName));
    }
    deleteTempory(localItemName){
        let itemStr = localStorage.getItem(localItemName);
        if (!itemStr) {
            return null;
        }
        const item = JSON.parse(itemStr);
        const now = new Date();
        if (moment(now) > moment(item.tempory)) {
            localStorage.removeItem(localItemName);
            itemStr = null;
        }
        return itemStr;
    }
    getArrayUnavailableElements(arrayFind, keyLocalStorage, keyCompareArrays){
        const elementsLocalStorage = this.deleteTempory(keyLocalStorage);
        if (elementsLocalStorage != null){
          const dataLocal = JSON.parse(elementsLocalStorage);
          const elementsToAdd = this.utils.getDifferenceArrays(dataLocal.unavailableElements, arrayFind, keyCompareArrays);
          if (elementsToAdd.length > 0){
            arrayFind = arrayFind.concat(elementsToAdd);
          }
        }
        return arrayFind;
    }
}
