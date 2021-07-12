import { Injectable, EventEmitter } from '@angular/core';
import { UserModel } from '../model/user.model';

@Injectable()
export class UserServiceEvent {
    
  public onUpdateConnectedUsers: EventEmitter<Array<UserModel>> = new EventEmitter<Array<UserModel>>();
  
  constructor() { }

  public updateConnectedUsers(connectedUsers: Array<UserModel>) {
    this.onUpdateConnectedUsers.emit(connectedUsers);
  }

}