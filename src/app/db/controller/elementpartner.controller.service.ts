import { Injectable } from '@angular/core';
import {IndexedDBAngular} from 'indexeddb-angular'
import {DbService} from '../indexeddb.service'
import _ from 'lodash'


@Injectable()
export class ElementPartnerControllerService {

    db:IndexedDBAngular
    constructor(indexedDb:DbService) {
        this.db=indexedDb.db;
    }


    index(){
        return this.db.getAll('elementspartners')
        .then((elements) => {return  elements||[]}, (error) => {return []});
    }

    getElementById(id):Promise<any>{
        return new Promise((resolve)=>{
            this.db.getAll('elementspartners')
            .then((data)=>{
                let elements=data.filter(item=>item.elementId==id);
                resolve(elements);
            });
        });
    }

    add(elements):Promise<any>{
        return new Promise((resolve)=>{
            elements.forEach(item => {
                this.db.add('elementspartners',item)
                .then((saved) => {return resolve("ok")},(error) => {return error;}) 
            });
        });
    } 

    clean():Promise<any>{
        return new Promise((resolve)=>{
                this.db.clear('elementspartners')
                .then((saved) => {return resolve("ok")},(error) => {return error;})
            });
    } 
      
}

    