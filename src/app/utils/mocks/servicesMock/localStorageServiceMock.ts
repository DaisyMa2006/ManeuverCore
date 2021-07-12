import {Injectable} from '@angular/core';

@Injectable()
export class LocalStorageServiceMock {

    constructor() {}

    getMatrixIds(): Array<any> {
        return [{id: '1'}];
    }

    setMatrixIds(ids){
        localStorage.setItem('matrixIds', JSON.stringify(ids));
    }

    removeMatrixIds() {
        localStorage.removeItem('matrixIds');
    }

    getAsociatedElements(): Array<any> {
        return new Array<any>();
    }

    setAsociatedElements(elements) {
        localStorage.setItem('asociatedElements', JSON.stringify(elements));
    }

    removeAsociatedElements() {
        localStorage.removeItem('asociatedElements');
    }
}
