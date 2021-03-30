import { Injectable,EventEmitter } from '@angular/core';
import { Component } from '@angular/compiler/src/core';

@Injectable()
export class ErrorServiceEvent{

    public onShowError: EventEmitter<any> = new EventEmitter<any>();
    public onHideError: EventEmitter<number> = new EventEmitter<number>();

    public showError(data:any) {
        this.onShowError.emit(data);
    }
    public hideError(index:number) {
     this.onHideError.emit(index);
    }
}