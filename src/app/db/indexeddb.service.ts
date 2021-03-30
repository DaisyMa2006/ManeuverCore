import { Injectable } from '@angular/core';
import { IndexedDBAngular } from 'indexeddb-angular'
import { environment } from '../../environments/environment'

import _ from 'lodash'

@Injectable()
export class DbService {

    private static instance: DbService = null;
    public db: IndexedDBAngular = new IndexedDBAngular(environment.db, 1);
    constructor() {
        // if (DbService.instance==null){
        //     this.db = new IndexedDBAngular(environment.db, 1);
        //     this.db.createStore(1, this.createCollections);    
        // }
        this.db.createStore(1, this.createCollections);
        return DbService.instance = DbService.instance || this;
    }

    createCollections(db) {
        db.currentTarget.result.createObjectStore('matrix', { keyPath: 'id', unique: true, autoIncrement: true });
        db.currentTarget.result.createObjectStore('aditionalfields', { keyPath: 'id', unique: true, autoIncrement: true });
        db.currentTarget.result.createObjectStore('elementsrestrictions', { keyPath: 'id', unique: true, autoIncrement: true });
        db.currentTarget.result.createObjectStore('elements', { keyPath: 'id', unique: true, autoIncrement: true });
    }

}
