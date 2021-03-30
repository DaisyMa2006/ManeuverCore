import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ManeuverStateTracker {

  public ManeuverEditing: any;

  constructor() {
    this.ManeuverEditing = false;
  }

  SetManeuverEditing(value: boolean): void {
    this.ManeuverEditing = value;
  }

  GetManeuverEditing(): boolean {
    return this.ManeuverEditing;
  }
}
