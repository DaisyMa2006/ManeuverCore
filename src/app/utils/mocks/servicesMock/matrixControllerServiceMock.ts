import { Injectable } from '@angular/core';
import _ from 'lodash';
import { DbService } from 'src/app/db/indexeddb.service';

@Injectable()
export class MatrixControllerServiceMock {
    indexedDb: DbService
    constructor() {
        this.indexedDb = new DbService();
    }

    createCollections(db) {
        
    }

    index() {
        return Promise.resolve("ok");
    }

    indexByCollectionIndex(index) {
        return Promise.resolve("ok");
    }

    getTransitions(): Promise<any> {
        return Promise.resolve("ok");
    }

    getTransitionsByCollectionIndex(index): Promise<any> {
        return Promise.resolve("ok");
    }

    getTransitionsByTypeTransitions(type): Promise<any> {
        return Promise.resolve("ok");
    }

    getMatrixByCollectionIndex(index): Promise<any> {
        return Promise.resolve("ok");
    }

    getMatrixByCollectionIndexWithTargets(index): Promise<any> {
        return Promise.resolve("ok");
    }

    getTransitionsWithTargets(): Promise<any> {
        return Promise.resolve("ok");
    }

    getTransitionsById(id): Promise<any> {
        return Promise.resolve("ok");
    }

    add(matrix): Promise<any> {
        return Promise.resolve("ok");
    }

    addById(matrix, index): Promise<any> {
        return Promise.resolve("ok");
    }

    cleanById(index): Promise<any> {
        return Promise.resolve("ok");
    }

    clean(): Promise<any> {
        return Promise.resolve("ok");
    }

    loadend(): Promise<any> {
        return Promise.resolve("ok");
    }

}
