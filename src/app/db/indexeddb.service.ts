import { Injectable } from '@angular/core';
import { IndexedDBAngular } from 'indexeddb-angular'
import { environment } from '../../environments/environment'
@Injectable()
export class DbService {

    private static instance: DbService = null;
    public db: IndexedDBAngular = new IndexedDBAngular(environment.db, 1);
    constructor() {
        this.db.createStore(1, this.createCollections);
        return DbService.instance = DbService.instance || this;
    }

    createCollections(db) {
    }

}
