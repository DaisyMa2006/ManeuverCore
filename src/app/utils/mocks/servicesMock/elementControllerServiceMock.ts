import { Injectable } from '@angular/core';
import { DbService } from 'src/app/db/indexeddb.service';
import { elementsMockClass } from '@mocks/elementsMock';

@Injectable()
export class ElementControllerServiceMock {
    indexedDb: DbService
    constructor() {
        this.indexedDb = new DbService();
    }

    index() {
        let elementsMock = new elementsMockClass();
        return Promise.resolve([elementsMock.loadElementsIndexDbMock()]);
    }

    getElementById(id): Promise<any> {
        return Promise.resolve("ok");
    }

    getElementByIdFlows(id): Promise<any> {
        return Promise.resolve("ok");
    }

    getElementByActionTypeId(id): Promise<any> {
        return Promise.resolve("ok");
    }

    add(elements): Promise<any> {
        return Promise.resolve("ok");
    }

    clean(): Promise<any> {
        return Promise.resolve("ok");
    }

}
