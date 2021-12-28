import { Injectable,EventEmitter } from '@angular/core';

@Injectable()
export class IndexedDbServiceEventMock{

    public onLoadMatrix: EventEmitter<any> = new EventEmitter<any>();
    public onLoadElements: EventEmitter<any> = new EventEmitter<any>();

    public loadMatrix(data:any) {
        this.onLoadMatrix.emit(data);
    }

    public loadElements(data:any) {
        this.onLoadElements.emit(data);
    }
}