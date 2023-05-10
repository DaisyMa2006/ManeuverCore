import {EventEmitter, Injectable} from '@angular/core';

@Injectable()
export class ElementsServiceEvent {

  data: string[] = [];

  public onLoadElements: EventEmitter<boolean> = new EventEmitter<boolean>();

  public loadElements(data: any) {
    this.onLoadElements.emit(data);
  }

}
