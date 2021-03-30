import { Injectable,EventEmitter } from '@angular/core';

@Injectable()
export class VoltageServiceEvent{

    public onChangeElement: EventEmitter<any> = new EventEmitter<any>();
    public onCreateNextAction: EventEmitter<any> = new EventEmitter<any>();
    public onCreateNextActionRecommended: EventEmitter<any> = new EventEmitter<any>();
    public onRowDeselect: EventEmitter<any> = new EventEmitter<any>();
    public onChangeElementType: EventEmitter<any> = new EventEmitter<any>();
    
    public changeElement(data:any) {
        this.onChangeElement.emit(data);
    }

    public createNextAction(data:any) {
        this.onCreateNextAction.emit(data);
    }

    public createNextActionRecommended(data:any) {
        this.onCreateNextActionRecommended.emit(data);
    }

    public rowDeselectAction(data:any) {
        this.onRowDeselect.emit(data);
    }

    public changeElementType(data:any) {
        this.onChangeElementType.emit(data);
    }
}