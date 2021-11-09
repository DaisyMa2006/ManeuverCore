import { Injectable } from '@angular/core';
import { IndexedDBAngular } from 'indexeddb-angular'
import { DbService } from '../indexeddb.service'
import { Http, Response } from '@angular/http';

@Injectable()
export class ElementControllerService {
    db: IndexedDBAngular;

    constructor(indexedDb: DbService,
        private http: Http) {
        this.db = indexedDb.db;
    }

    async index() {
        let allElements: Array<any> = [];
        var i = 0;
        do {
            this.db.getAll('elements')
                .then((elements) => {
                    allElements = elements;
                    i = 5;
                }, (error) => {
                    allElements = []
                });
            i++;
            await this.sleep(3000);
        }
        while (i < 5 && allElements.length == 0);
 
        return Promise.resolve(allElements);
    }
 
    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    getElementById(id): Promise<any> {
        return new Promise((resolve) => {
            this.db.getAll('elements')
                .then((data) => {
                    let elements = data[0].filter(item => item.id == id);
                    resolve(elements);
                });
        });
    }

    private extractDataResponse(res: Response) {
        if (res.text() === 'true') {
            return {};
        }
        let body = res.json();
        return body || {};
    }

    private handleError(error: any): Promise<any> {
        return Promise.reject(error.message || error);
    }

    getElementByIdFlows(id): Promise<any> {
        return new Promise((resolve) => {
            this.db.getAll('elements')
                .then((data) => {
                    let elements = data[0].filter(item => item.id == id);
                    resolve(elements[0]);
                });
        });
    }

    getElementByActionTypeId(id): Promise<any> {
        return new Promise((resolve) => {
            this.db.getAll('elements')
                .then((data) => {
                    let elements = data[0].filter(item => item.id == id);
                    resolve(elements[0]);
                });
        });
    }

    add(elements): Promise<any> {
        return new Promise((resolve) => {
            this.db.add('elements', elements)
                .then((saved) => { return resolve("ok") }, (error) => { return error; })
        });
    }

    clean(): Promise<any> {
        return new Promise((resolve) => {
            this.db.clear('elements')
                .then((saved) => { return resolve("ok") }, (error) => { return error; })
        });
    }

}
