import { Injectable } from '@angular/core';
import { IndexedDBAngular } from 'indexeddb-angular';
import { DbService } from '../indexeddb.service';
import { map} from 'lodash';
import { mapValues } from 'lodash';
import { groupBy } from 'lodash';
import { keyBy } from 'lodash';
import { values } from 'lodash';
import { isNullOrUndefined } from 'util';
@Injectable()
export class MatrixControllerService {
    db: IndexedDBAngular
    indexedDb: DbService
    constructor(indexedDb: DbService) {
        this.db = indexedDb.db;
    }

    createCollections(db) {
        db.currentTarget.result.createObjectStore('matrix', { keyPath: 'id', unique: true, autoIncrement: true });
    }

    index() {
        return new Promise((resolve) => {
            // this.db = this.indexedDb.db;
            this.db.getAll('matrix')
                .then((matrix) => { resolve(matrix[0] || []) }, (error) => { resolve([]) });
        });
    }

    indexByCollectionIndex(index) {
        return this.db.getAll('matrix')
            .then((matrix) => { return matrix[0][index] || [] }, (error) => { return [] });
    }

    getTransitions(): Promise<any> {
        return new Promise((resolve) => {
            this.db.getAll('matrix')
                .then((matrix) => {
                    var data = []
                    var grouped = mapValues(groupBy(matrix[0][0], "typeOrigin.id"), v => keyBy(v, "typeOrigin.id"))
                    map(grouped, values).forEach(item => {
                        data.push(item[0].typeOrigin)
                    });
                    resolve(data)
                })
        });
    }

    getTransitionsByCollectionIndex(index): Promise<any> {
        return new Promise((resolve) => {
            this.db.getAll('matrix')
                .then((matrix) => {
                    var data = [];
                    var grouped = mapValues(groupBy(matrix[0][index], "typeOrigin.id"), v => keyBy(v, "typeOrigin.id"))
                    map(grouped, values).forEach(item => {
                        data.push({ id: item[0].typeOrigin.id, value: item[0].typeOrigin.id, description: item[0].typeOrigin.description })
                    });
                    resolve(data);
                })
        });
    }

    getTransitionsByTypeTransitions(type): Promise<any> {
        return new Promise((resolve) => {
            this.db.getAll('matrix')
                .then((matrix) => {
                    let matrixAllActions = [];
                    matrix[0].forEach(m => {
                        matrixAllActions = matrixAllActions.concat(m);
                    });
                    var data = [];
                    var grouped = mapValues(groupBy(matrixAllActions, "typeOrigin.id"), v => keyBy(v, "typeOrigin.id"))
                    // var grouped = mapValues(groupBy(matrix[0][0], "typeOrigin.id"), v => keyBy(v, "typeOrigin.id"))
                    map(grouped, values).forEach(item => {
                        if (item[0].typeOrigin.typeId == type.toLocaleLowerCase())
                            data.push({ id: item[0].typeOrigin.id, value: item[0].typeOrigin.value, description: item[0].typeOrigin.description })
                    });
                    resolve(data);
                })
        });
    }

    getMatrixByCollectionIndex(index): Promise<any> {
        return new Promise((resolve) => {
            this.db.getAll(`matrix${index}`)
                .then((matrix) => {
                    var data = []
                    var grouped = mapValues(groupBy(matrix[0][index], "typeOrigin.id"), v => keyBy(v, "typeOrigin.id"))
                    map(grouped, values).forEach(item => {
                        data.push(item[0].typeOrigin)
                    });
                    resolve(data)
                })
        });
    }

    getMatrixByCollectionIndexWithTargets(index): Promise<any> {
        return new Promise((resolve) => {
            this.db.getAll('matrix')
                .then((matrix) => {
                    resolve(matrix[0][index])
                })
        });
    }

    getTransitionsWithTargets(): Promise<any> {
        return new Promise((resolve) => {
            this.db.getAll('matrix')
                .then((matrix) => {
                    resolve(matrix[0][0])
                })
        });
    }

    getTransitionsById(id): Promise<any> {
        return new Promise((resolve) => {
            this.db.getAll('matrix')
                .then((matrix) => {
                    var data = matrix[0][0].filter(item => item.typeOrigin.id === id)
                    resolve(data)
                })
        });
    }

    add(matrix): Promise<any> {
        return new Promise((resolve) => {
            this.db.add('matrix', matrix)
                .then((saved) => { return resolve("ok") }, (error) => { return error; })
        });

    }

    addById(matrix, index): Promise<any> {
        return new Promise((resolve) => {
            this.db.add('matrix', matrix)
                .then((saved) => { return resolve("ok") }, (error) => { return error; })
            // matrix.forEach(item => {
            //     this.db.add(`matrix${index}`,item)
            //     .then((saved) => {return resolve("ok")},(error) => {return error;}) 
            // });
        });
    }

    cleanById(index): Promise<any> {
        return new Promise((resolve) => {
            this.db.clear(`matrix${index}`)
                .then((saved) => { return resolve("ok") }, (error) => { return error; })
        });
    }

    clean(): Promise<any> {
        return new Promise((resolve) => {
            this.db.clear('matrix')
                .then((saved) => { return resolve("ok") }, (error) => { return error; })
        });
    }

    loadend(): Promise<any> {
        return new Promise((resolve) => {
            if (!this.db)
                resolve(false);
            else
                resolve(true);
        });
    }

    getGroupedMatrix(): Promise<any> {
        return new Promise((resolve) => {
            this.db.getAll('matrix')
                .then((matrix) => {
                    let matrixAllActions = [];
                    matrix[0].forEach(m => {
                        matrixAllActions = matrixAllActions.concat(m);
                    });
                    var grouped = mapValues(groupBy(matrixAllActions, "typeOrigin.id"), v => keyBy(v, "typeOrigin.id"))
                    resolve(grouped);
                })
        });
    }

}
