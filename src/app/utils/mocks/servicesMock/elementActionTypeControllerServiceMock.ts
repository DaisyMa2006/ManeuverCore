import { Injectable } from '@angular/core';
import { DbService } from 'src/app/db/indexeddb.service';
import _ from 'lodash'


@Injectable()
export class ElementActionTypeControllerServiceMock {
    indexedDb: DbService
    constructor() {
        this.indexedDb = new DbService();
    }

    index() {
        return Promise.resolve("ok");
    }

    getElementById(id): Promise<any> {
        return Promise.resolve("ok");
    }

    getElementByElementType(id): Promise<any> {
        return Promise.resolve("ok");
    }

    getActionByElementType(id): Promise<any> {
        return Promise.resolve("ok");
    }

    getActionByElementTypeByActionId(id): Promise<any> {
        return Promise.resolve("ok");
    }

    getElementByElementIdType(id,type): Promise<any> {
        return Promise.resolve("ok");
    }

    add(elements): Promise<any> {
        return Promise.resolve("ok");
    }

    clean(): Promise<any> {
        return Promise.resolve("ok");
    }

}

