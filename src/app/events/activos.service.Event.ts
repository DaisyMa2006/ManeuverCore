import { Injectable,EventEmitter } from '@angular/core';
import { Component } from '@angular/compiler/src/core';

@Injectable()
export class ActivosServiceEvent{

    public onChangeComponent: EventEmitter<string> = new EventEmitter<string>();

    public ActivosChanged(name:string) {
        this.onChangeComponent.emit(name);
    }
}