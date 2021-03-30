import { Injectable } from '@angular/core';
import { IndexedDBAngular } from 'indexeddb-angular'
import { DbService } from '../indexeddb.service'
import _ from 'lodash'
import { element } from '@angular/core/src/render3';


@Injectable()
export class ElementActionTypeControllerService {

    db: IndexedDBAngular
    constructor(indexedDb: DbService) {
        this.db = indexedDb.db;
    }


    index() {
        return this.db.getAll('elementsrestrictions')
            .then((elements) => { return elements[0] || [] }, (error) => { return [] });
    }

    getElementById(id): Promise<any> {
        return new Promise((resolve) => {
            this.db.getAll('elementsrestrictions')
                .then((data) => {
                    let elements = data[0].filter(item => item.value.id == id);
                    resolve(elements);
                });
        });
    }

    getElementByElementType(id): Promise<any> {
        return new Promise((resolve) => {
            this.db.getAll('elementsrestrictions')
                .then((data) => {
                    let elements = data[0].filter(item => item.elementType == id);
                    let transitions=[];
                    elements.forEach(element => {
                        transitions.push(element.actionType);
                    });
                    resolve(transitions);
                });
        });
    }

    getActionByElementType(id): Promise<any> {
        return new Promise((resolve) => {
            this.db.getAll('elementsrestrictions')
                .then((data) => {
                    let elements = data[0].filter(item => item.elementType == id);
                    let transitions=[];
                    elements.forEach(element => {
                        if (element.voltageControl)
                            transitions.push(element);
                    });
                    resolve(transitions);
                });
        });
    }

    getActionByElementTypeByActionId(id): Promise<any> {
        return new Promise((resolve) => {
            this.db.getAll('elementsrestrictions')
                .then((data) => {
                    let elements = data[0].filter(item => item.actionType.id == id)
                    resolve(elements);
                });
        });
    }

    getElementByElementIdType(id,type): Promise<any> {
        return new Promise((resolve) => {
            this.db.getAll('elementsrestrictions')
                .then((data) => {
                    let transitions = data[0].filter(e => e.elementType == id && e.actionType.typeId.toLocaleLowerCase() == type.toLocaleLowerCase())
                        .map(e => e.actionType);
                    if (transitions.length > 0){
                        resolve(transitions);
                    }
                    else
                        resolve(undefined);
            });
        });
    }

    add(elements): Promise<any> {
        return new Promise((resolve) => {
            this.db.add('elementsrestrictions', elements)
                    .then((saved) => { return resolve("ok") }, (error) => { return error; })
            // elements.forEach(item => {
            //     this.db.add('elementsrestrictions', item)
            //         .then((saved) => { return resolve("ok") }, (error) => { return error; })
            // });
        });
    }

    clean(): Promise<any> {
        return new Promise((resolve) => {
            this.db.clear('elementsrestrictions')
                .then((saved) => { return resolve("ok") }, (error) => { return error; })
        });
    }

}

