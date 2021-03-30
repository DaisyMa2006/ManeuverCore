import { Injectable,EventEmitter } from '@angular/core';

@Injectable()
export class FlowServiceEvent{

    public onChangeStatusTypeId: EventEmitter<string> = new EventEmitter<string>();

    public changeStatusTypeId(id:string) {
        this.onChangeStatusTypeId.emit(id);
    }
}