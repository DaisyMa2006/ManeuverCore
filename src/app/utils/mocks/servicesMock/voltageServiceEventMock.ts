import { Injectable, EventEmitter } from '@angular/core';
import { of } from 'rxjs/internal/observable/of';

@Injectable()
export class VoltageServiceEventMock {

    public onChangeElement: EventEmitter<any> = new EventEmitter<any>();
    public onCreateNextAction: EventEmitter<any> = new EventEmitter<any>();
    public onCreateNextActionRecommended: EventEmitter<any> = new EventEmitter<any>();
    public onRowDeselect: EventEmitter<any> = new EventEmitter<any>();
    public onChangeElementType: EventEmitter<any> = new EventEmitter<any>();

    public changeElement(data: any) {
        return of(data);
    }

    public createNextAction(data: any) {
        return of(data);
    }

    public createNextActionRecommended(data: any) {
        return of(data);
    }

    public rowDeselectAction(data: any) {
        return of(data);
    }

    public changeElementType(data: any) {
        return of(data);
    }
}