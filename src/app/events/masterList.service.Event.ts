import { Injectable,EventEmitter } from '@angular/core';

@Injectable()
export class MasterListServiceEvent{

    data: string[] = [];

    public onChangeDependencies: EventEmitter<boolean> = new EventEmitter<boolean>();
    public onChangeColumns: EventEmitter<boolean> = new EventEmitter<boolean>();

    public loadDependencies(data: any){
        this.onChangeDependencies.emit(data);
    }

    public loadNewColumns(data: any){
        this.onChangeColumns.emit(data);
    }

    
}