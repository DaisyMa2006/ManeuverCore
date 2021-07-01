import { Injectable,EventEmitter } from '@angular/core';

@Injectable()
export class FlowServiceEvent{

    public onChangeStatusTypeId: EventEmitter<string> = new EventEmitter<string>();
    public updateFlowWhenLoadActionsEvent: EventEmitter<boolean> = new EventEmitter<boolean>();

    public changeStatusTypeId(id:string) {
        this.onChangeStatusTypeId.emit(id);
    }

    public updateFlowWhenLoadActions(data: any) {
        this.updateFlowWhenLoadActionsEvent.emit(data);
    }
}