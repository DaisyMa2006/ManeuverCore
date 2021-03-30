import { Injectable } from '@angular/core';
import { IndexedDBAngular } from 'indexeddb-angular'

import _ from 'lodash'

@Injectable()
export class DbServiceMock {

    private static instance: DbServiceMock = null;
    public db: IndexedDBAngular = new IndexedDBAngular('maneuverDb', 1);
    constructor() {
        
    }

    createCollections(db) {
    }

}