import { Injectable, EventEmitter } from '@angular/core';

@Injectable()
export class ActionsServiceEventMock {

    data: string[] = [];

    public onChange: EventEmitter<Array<any>> = new EventEmitter<Array<any>>();
    public onChangeTime: EventEmitter<boolean> = new EventEmitter<boolean>();
    public onchangeValidateTransitions: EventEmitter<boolean> = new EventEmitter<boolean>();
    public onchangeValidateTransitionsWhenUpdateFlow: EventEmitter<boolean> = new EventEmitter<boolean>();
    public onchangeTransitionsActions: EventEmitter<boolean> = new EventEmitter<boolean>();
    public onChangeAditionalFields: EventEmitter<boolean> = new EventEmitter<boolean>();
    public onChangeShowTransitionsErrors: EventEmitter<boolean> = new EventEmitter<boolean>();
    public onChangeTransitionsWhenDeleteActions: EventEmitter<boolean> = new EventEmitter<boolean>();
    public onchangeErrorInTransition: EventEmitter<boolean> = new EventEmitter<boolean>();
    public onchangevalidateTransitionsForClone: EventEmitter<boolean> = new EventEmitter<boolean>();
    public onLoadSubSystems: EventEmitter<boolean> = new EventEmitter<boolean>();

    public change(data: Array<any>) {
        this.onChange.emit(data);
    }

    public changeTime(data: any) {
        this.onChangeTime.emit(data);
    }

    public validateTransitions(data: any) {
        this.onchangeValidateTransitions.emit(data);
    }

    public validateTransitionsWhenUpdateFlow(data: any) {
        this.onchangeValidateTransitionsWhenUpdateFlow.emit(data);
    }

    public transitionsActions(data: any) {
        this.onchangeTransitionsActions.emit(data);
    }

    public aditionalFields(data: any) {
        this.onChangeAditionalFields.emit(data);
    }

    public showTransitionsErrors(data: any) {
        this.onChangeShowTransitionsErrors.emit(data);
    }

    public showTransitionsErrorsWhenDeleteActions(data: any) {
        this.onChangeTransitionsWhenDeleteActions.emit(data);
    }

    public errorInTransition(data: any) {
        this.onchangeErrorInTransition.emit(data);
    }

    public validateTransitionsForClone(data: any) {
        this.onchangevalidateTransitionsForClone.emit(data);
    }

    public loadSubSystems(data: any) {
        this.onLoadSubSystems.emit(data);
    }
}