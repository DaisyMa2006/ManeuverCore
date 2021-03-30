import { Injectable } from '@angular/core';
import {IndexedDBAngular} from 'indexeddb-angular'
import {DbService} from 'src/app/db/indexeddb.service'
import _ from 'lodash'


@Injectable()
export class ElementPartnerControllerServiceMock {
    indexedDb:DbService
    db:IndexedDBAngular
    constructor() {
        this.indexedDb = new DbService();
    }


    index(){
        return Promise.resolve("ok");
    }

    getElementById(id):Promise<any>{
        return Promise.resolve("ok");
    }

    add(elements):Promise<any>{
        return Promise.resolve("ok");
    } 

    clean():Promise<any>{
        return Promise.resolve("ok");
    } 
      
}