import { Injectable,EventEmitter } from '@angular/core';

@Injectable()
export class TranslationServiceEvent{

    public onChangeTranslation: EventEmitter<string> = new EventEmitter<string>();

    public translationChanged(translate:any) {
        this.onChangeTranslation.emit(translate);
        }
    
}