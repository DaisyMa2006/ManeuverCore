import { Injectable } from '@angular/core';
import {IndexedDBAngular} from 'indexeddb-angular'
import {DbService} from '../indexeddb.service'
import _ from 'lodash'


@Injectable()
export class AditionalFieldControllerService {

    db:IndexedDBAngular
    constructor(indexedDb:DbService) {
        this.db=indexedDb.db;
    }


    index(){
        return this.db.getAll('aditionalfields')
        .then((fields) => {return  fields[0]||[]}, (error) => {return []});
    }

    add(fields):Promise<any>{
        return new Promise((resolve)=>{
            this.db.add('aditionalfields',fields)
            .then((saved) => {return resolve("ok")},(error) => {return error;}) 
            // fields.forEach(item => {
            //     this.db.add('aditionalfields',item)
            //     .then((saved) => {return resolve("ok")},(error) => {return error;}) 
            // });
        });
  
    } 

    clean():Promise<any>{
        return new Promise((resolve)=>{
                this.db.clear('aditionalfields')
                .then((saved) => {return resolve("ok")},(error) => {return error;})
            });
    } 
      
}

    