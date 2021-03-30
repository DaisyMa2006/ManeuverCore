import { Injectable,EventEmitter } from '@angular/core';

@Injectable()
export class IndexedDBServiceEvent{

    public onCreated: EventEmitter<boolean> = new EventEmitter<boolean>();

    public created(value:boolean) {
        this.onCreated.emit(value);
    }
}