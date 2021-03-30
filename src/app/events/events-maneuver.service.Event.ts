import { Injectable, EventEmitter } from '@angular/core';

@Injectable()
export class EventManeuverServiceEvent {
  public peticionDateEvent: EventEmitter<boolean> = new EventEmitter<boolean>();
  public deleteEventsManeuvers: EventEmitter<boolean> = new EventEmitter<boolean>();
  public peticionEditDateEvent: EventEmitter<any> = new EventEmitter<any>();
  public peticionOpenModalEvent: EventEmitter<any> = new EventEmitter<any>();
  public cancelOnSelectTreeEvent: EventEmitter<any> = new EventEmitter<any>();

  constructor() { }

  public addEvent(data: boolean) {
    this.peticionDateEvent.emit(data);
  }

  public editDateEvent(data: any) {
    this.peticionEditDateEvent.emit(data);
  }

  public deleteEvents(data: boolean) {
    this.deleteEventsManeuvers.emit(data);
  }

  public openModalConfirmationExitSidebar(data: any) {
    this.peticionOpenModalEvent.emit(data);
  }

  public cancelOnSelectTree(data: any) {
    this.cancelOnSelectTreeEvent.emit(data);
  }

  public getActualUrl(router) {
    const urlTree = router.rawUrlTree;
    if (urlTree != undefined && urlTree != null) {
      const root = urlTree.root;
      if (root != undefined && root != null) {
        const children = root.children;
        if (children != undefined && children != null) {
          const primary = children.primary;
          if (primary != undefined && primary != null) {
            const segments = primary.segments;
            if (segments != undefined && segments != null && segments.length > 0) {
              return segments[0].path;
            }
          }
        }
      }
    }
    return '';
  }
  
  public validateUrl(url, data) {
    let valid = false;
    switch (url) {
      case 'maneuvers-edit':
        this.openModalConfirmationExitSidebar(data);
        break;
      case 'edit-typicals-flows-active':
        this.openModalConfirmationExitSidebar(data);
        break;
      default:
        valid = true;
    }
    return valid;
  }

}